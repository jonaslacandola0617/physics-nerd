"""QA a rendered episode against its timeline: report only the glitches and audio breaks the edit did not intend.

  python3 -I tools/qa_render.py ep01 renders/ep01.mp4        (works on half-scale draft renders too)

Finds the same events as tools/scan_render.py (a frame unlike both neighbours; a sudden audio drop or jump),
then explains each one from the timeline:
- a cut, freeze click or resume, an overlay/meme/SFX starting or ending, a voice word starting or ending;
- the movie clip itself: the same flash or the same sound jump is in the source clip at that moment.
Anything left is printed as UNEXPLAINED. Exit code 1 if anything is unexplained, or the length or audio is off.
"""
import json, os, re, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'studio', 'public')
FPS, LEAD, TAIL = 30, 0.25, 0.2
W, H = 96, 170
NORM = lambda t: re.sub(r"[^a-z0-9']", '', t.lower())


def gray_frames(path, ss=None, t=None, w=W, h=H):
    cmd = ['ffmpeg', '-v', 'error']
    if ss is not None:
        cmd += ['-ss', f'{max(0, ss):.3f}']
    cmd += ['-i', path]
    if t is not None:
        cmd += ['-t', f'{t:.3f}']
    cmd += ['-vf', f'fps={FPS},scale={w}:{h},format=gray', '-f', 'rawvideo', '-']
    raw = subprocess.run(cmd, capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, h, w).astype(float)


def db_track(path, ss=None, t=None):
    cmd = ['ffmpeg', '-v', 'error']
    if ss is not None:
        cmd += ['-ss', f'{max(0, ss):.3f}']
    cmd += ['-i', path]
    if t is not None:
        cmd += ['-t', f'{t:.3f}']
    raw = subprocess.run(cmd + ['-vn', '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32)
    hop = 160
    if len(x) < hop * 2:
        return np.array([-120.0])
    r = np.sqrt(np.add.reduceat(x[:len(x) // hop * hop] ** 2, np.arange(0, len(x) // hop * hop, hop)) / hop + 1e-12)
    return 20 * np.log10(r)


def glitches(v):
    d = lambda a, b: np.abs(v[a] - v[b]).mean()
    out = []
    for n in range(1, len(v) - 1):
        a, b, c = d(n - 1, n), d(n, n + 1), d(n - 1, n + 1)
        if a > 8 and b > 8 and c < 0.5 * min(a, b):
            out.append(n)
    return out


def audio_events(db):
    ev = []
    for i in range(1, len(db)):
        if db[i - 1] - db[i] > 18 and db[i - 1] > -35:
            ev.append(('drop', i * 0.01, db[i - 1], db[i]))
        if db[i] - db[i - 1] > 20 and db[i] > -30:
            ev.append(('jump', i * 0.01, db[i - 1], db[i]))
    return ev


def main(ep_id, render):
    ep = json.loads(subprocess.run(['node', os.path.join(ROOT, 'tools', 'episode_json.mjs'), ep_id], capture_output=True, text=True, check=True).stdout)
    words = ep['words']
    beats = ep['beats']
    marks = []  # seconds on the render timeline where a change is intended
    spans = []  # (start, end, beat, clip seconds at start, rate)
    cur = 0.0
    for b in beats:
        secs = round(((b['to'] - b['from'] + (LEAD + TAIL if b['kind'] == 'pause' else 0)) if b['kind'] in ('vo', 'pause') else b['dur']) * FPS) / FPS
        marks.append(cur)
        lead = LEAD if b['kind'] == 'pause' else 0
        if b['kind'] in ('vo', 'pause'):
            for w in words:
                if b['from'] - 0.05 <= w['s'] < b['to']:
                    marks += [cur + lead + w['s'] - b['from'], cur + lead + min(w['e'], b['to']) - b['from']]
        local = [{**w, 's': w['s'] - b['from'] + lead} for w in words if b['kind'] in ('vo', 'pause') and b['from'] - 0.05 <= w['s'] < b['to']]
        for o in b.get('overlays', []):
            at = o.get('at', 0)
            if isinstance(at, str):
                word, _, nth = at.partition('#')
                hits = [w for w in local if NORM(w['w']).startswith(NORM(word))]
                at = hits[max(0, int(nth or 1) - 1)]['s'] if hits else 0
            s = cur + round(at * FPS) / FPS
            marks += [s, s + o.get('dur', 1.5 if o['type'] == 'meme' else 2.5)]
        spans.append((cur, cur + secs, b))
        cur += secs
    total = cur
    near = lambda t, tol: any(abs(t - m) <= tol for m in marks)

    def source_at(t):
        for s, e, b in spans:
            if s <= t < e:
                c = b['clip']
                return b, os.path.join(PUB, c['file']), c.get('start', 0) + (t - s) * c.get('rate', 1), s, e
        return None, None, None, None, None

    problems = []
    dur = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', render], capture_output=True, text=True).stdout)
    if abs(dur - total) > 0.15:
        problems.append(f'LENGTH render is {dur:.2f}s, timeline is {total:.2f}s')
    v = gray_frames(render)
    for n in glitches(v):
        t = n / FPS
        if near(t, 1.5 / FPS):
            continue
        b, src, st, s, e = source_at(t)
        if b is not None and b['kind'] != 'pause':
            sv = gray_frames(src, st - 3 / FPS, 7 / FPS)
            if len(sv) >= 3 and glitches(sv):
                continue
        problems.append(f'GLITCH frame {n} ({t:.2f}s) in beat "{b["clip"]["label"] if b else "?"}"')
    db = db_track(render)
    if db.max() < -40:
        problems.append('AUDIO the render is silent')
    for kind, t, a, z in audio_events(db):
        if near(t, 0.12):
            continue
        b, src, st, s, e = source_at(t)
        if b is not None and b['kind'] != 'pause':
            sd = db_track(src, st - 0.3, 0.6)
            if any(k == kind and abs(tt - 0.3) <= 0.07 for k, tt, _, _ in audio_events(sd)):
                continue
            if b['kind'] == 'play' and len(sd) > 1 and (sd.max() - sd.min()) > 18:
                continue  # loud movie moment (shot, crash) under a play beat
        problems.append(f'AUDIO {kind} at {t:.2f}s ({a:.0f} -> {z:.0f} dB) in beat "{b["clip"]["label"] if b else "?"}"')
    print(f'{ep_id}: {dur:.2f}s render, {len(problems)} unexplained')
    for p in problems:
        print('   ', p)
    return len(problems)


if __name__ == '__main__':
    sys.exit(1 if main(sys.argv[1], sys.argv[2]) else 0)
