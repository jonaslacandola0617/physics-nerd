"""Full pre-render audit of episodes: everything that can spoil a render, checked without rendering.

  python3 -I tools/audit_episode.py ep01 ep02 ...        # or: all  (every studio/src/episodes/epNN.ts)

Runs tools/check_timeline.py (voice cuts in silence, clip lengths, meme lengths, word anchors, files) and adds:
- VOICE COVER: vo/pause beats must cover the whole voiceover exactly once (no skipped or repeated narration).
- MEDIA: every clip, meme, image, sfx and the voiceover decodes from start to end with no ffmpeg error.
- AUDIO: play beats need a movie audio track; the voiceover must not clip.
- SHOTS: no shot shorter than 0.5 s (reads as a flicker); freezes at most 7.5 s.
- OVERLAP: two pops/stamps on screen at the same height at once, two memes in the same corner at once,
  an overlay that starts in the last 0.2 s or is cut short by the end of the video.
- MEME AUDIO: a meme whose own sound is louder than -30 dB must not play under the narration.
Exit code 0 only when every episode passes.
"""
import json, os, re, subprocess, sys
from functools import lru_cache

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'studio', 'public')
FPS, LEAD, TAIL = 30, 0.25, 0.2
NORM = lambda t: re.sub(r"[^a-z0-9']", '', t.lower())


def run(*a):
    return subprocess.run(a, capture_output=True, text=True)


@lru_cache(None)
def decode_errors(path):
    r = run('ffmpeg', '-v', 'error', '-xerror', '-i', path, '-f', 'null', '-')
    return (r.returncode != 0, r.stderr.strip()[:200])


@lru_cache(None)
def has_audio(path):
    return bool(run('ffprobe', '-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', path).stdout.strip())


@lru_cache(None)
def peak_db(path):
    m = re.search(r'max_volume: (-?[\d.]+) dB', run('ffmpeg', '-i', path, '-af', 'volumedetect', '-f', 'null', '-').stderr)
    return float(m.group(1)) if m else 0.0


def clean(words):  # same glueing as the template (Short.tsx cleanWords)
    out = []
    for w in words:
        if re.match(r'^[-%]|^\.\d', w['w']) and out:
            out[-1] = {**out[-1], 'w': out[-1]['w'] + w['w'], 'e': w['e']}
        else:
            out.append(dict(w))
    return out


def audit(ep_id):
    probs = []
    P = lambda kind, msg: probs.append(f'{kind:7s}{msg}')
    if run('python3', '-I', os.path.join(ROOT, 'tools', 'check_timeline.py'), ep_id).returncode:
        out = run('python3', '-I', os.path.join(ROOT, 'tools', 'check_timeline.py'), ep_id).stdout.strip().splitlines()
        for line in out[:-1]:
            P('TIMELN', line)
    ep = json.loads(run('node', os.path.join(ROOT, 'tools', 'episode_json.mjs'), ep_id).stdout)
    words = clean(ep['words'])
    beats = ep['beats']
    vo = os.path.join(PUB, ep['voiceover'])
    vo_len = float(run('ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', vo).stdout)

    # voice coverage
    segs = sorted((b['from'], b['to']) for b in beats if b['kind'] in ('vo', 'pause'))
    if not segs or segs[0][0] > 0.05:
        P('COVER', f'voice from 0.00 to {segs[0][0] if segs else vo_len:.2f}s is never played')
    for (a0, a1), (b0, b1) in zip(segs, segs[1:]):
        if b0 > a1 + 0.02:
            P('COVER', f'voice {a1:.2f}-{b0:.2f}s is skipped')
        if b0 < a1 - 0.02:
            P('COVER', f'voice {b0:.2f}-{a1:.2f}s plays twice')
    last = max((w['e'] for w in words), default=0)
    if segs and segs[-1][1] < last - 0.05:
        P('COVER', f'voice ends at {segs[-1][1]:.2f}s but the last word ends at {last:.2f}s')
    if peak_db(vo) > -0.1:
        P('AUDIO', f'voiceover peaks at {peak_db(vo)} dB (clipping)')

    # media + shots + overlay windows on the global timeline
    files = {vo}
    windows = []  # (start, end, overlay, beat_index)
    cursor, total = 0, 0
    frames = [round(((b['to'] - b['from'] + (LEAD + TAIL if b['kind'] == 'pause' else 0)) if b['kind'] in ('vo', 'pause') else b['dur']) * FPS) for b in beats]
    total = sum(frames)
    for i, (b, fr) in enumerate(zip(beats, frames), 1):
        c = b['clip']
        path = os.path.join(PUB, c['file'])
        files.add(path)
        if fr < 15:
            P('SHOT', f'beat {i} ({c["label"]}) is only {fr / FPS:.2f}s')
        if b['kind'] == 'pause':
            if fr / FPS > 7.5:
                P('SHOT', f'beat {i} freeze lasts {fr / FPS:.1f}s')
            name = os.path.splitext(os.path.basename(c['file']))[0]
            still = os.path.join(os.path.dirname(os.path.dirname(path)), 'freeze', f'{name}@{c.get("start", 0):g}.jpg')
            if not os.path.exists(still):
                P('FILE', f'freeze still missing: {os.path.relpath(still, PUB)}')
        if b['kind'] == 'play' and os.path.exists(path) and not has_audio(path):
            P('AUDIO', f'beat {i} plays movie audio but {os.path.basename(path)} has no audio track')
        lead = LEAD if b['kind'] == 'pause' else 0
        local = [{**w, 's': w['s'] - b['from'] + lead} for w in words if b['kind'] in ('vo', 'pause') and b['from'] - 0.05 <= w['s'] < b['to']]
        for o in b.get('overlays', []):
            at = o.get('at', 0)
            if isinstance(at, str):
                word, _, nth = at.partition('#')
                hits = [w for w in local if NORM(w['w']).startswith(NORM(word))]
                at = hits[max(0, int(nth or 1) - 1)]['s'] if len(hits) >= int(nth or 1) else 0
            s = cursor + round(at * FPS)
            d = round(o.get('dur', 1.5 if o['type'] == 'meme' else 2.5) * FPS)
            if o.get('file'):
                files.add(os.path.join(PUB, o['file']))
            if o['type'] == 'sfx' or o.get('sfx'):
                files.add(os.path.join(PUB, 'sfx', f'{o.get("name") or o.get("sfx")}.wav'))
            if s > total - 6:
                P('OVERLAP', f'beat {i} {o["type"]} "{o.get("text") or o.get("file")}" starts in the last 0.2s')
            elif s + d > total and (s + d - total) > 0.3 * d:
                P('OVERLAP', f'beat {i} {o["type"]} "{o.get("text") or o.get("file")}" is cut short by the end of the video')
            windows.append((s, min(s + d, total), o, i))
        cursor += fr

    for f in sorted(files):
        if not os.path.exists(f):
            P('FILE', f'missing {os.path.relpath(f, ROOT)}')
            continue
        if os.path.splitext(f)[1].lower() in ('.mp4', '.webm', '.wav', '.mp3', '.jpg', '.jpeg', '.png'):
            bad, err = decode_errors(f)
            if bad or err:
                P('MEDIA', f'{os.path.relpath(f, ROOT)} does not decode cleanly: {err}')

    def label(o):
        return o.get('text') or os.path.basename(o.get('file', '')) or o['type']

    for k, (s1, e1, o1, i1) in enumerate(windows):
        for s2, e2, o2, i2 in windows[k + 1:]:
            if min(e1, e2) - max(s1, s2) < 3:  # overlap shorter than 0.1 s is a hand-off
                continue
            t1, t2 = o1['type'], o2['type']
            if t1 == 'pop' and t2 == 'pop' and abs(o1.get('y', 50) - o2.get('y', 50)) < 10:
                P('OVERLAP', f'pops "{label(o1)}" (beat {i1}) and "{label(o2)}" (beat {i2}) on screen together at the same height')
            if t1 == 'stamp' and t2 == 'stamp':
                P('OVERLAP', f'stamps "{label(o1)}" and "{label(o2)}" on screen together')
            if t1 == 'meme' and t2 == 'meme' and o1.get('corner', 'br') == o2.get('corner', 'br'):
                P('OVERLAP', f'memes {label(o1)} and {label(o2)} share the {o1.get("corner", "br")} corner at the same time')

    vo_frames = []
    cursor = 0
    for b, fr in zip(beats, frames):
        if b['kind'] in ('vo', 'pause'):
            vo_frames.append((cursor, cursor + fr))
        cursor += fr
    for s, e, o, i in windows:
        f = o.get('file', '')
        if o['type'] == 'meme' and f.endswith(('.mp4', '.webm')) and o.get('volume', -18) > -30 and has_audio(os.path.join(PUB, f)):
            if any(min(e, b) - max(s, a) > 6 for a, b in vo_frames):
                P('MEMEAUD', f'beat {i} meme {label(o)} plays its sound at {o.get("volume", -18)} dB under the narration')

    print(f'{ep_id}: {total / FPS:.2f}s, {len(probs)} problem(s)')
    for p in probs:
        print('   ', p)
    return len(probs)


if __name__ == '__main__':
    ids = sys.argv[1:]
    if ids == ['all']:
        ids = sorted(f[:-3] for f in os.listdir(os.path.join(ROOT, 'studio', 'src', 'episodes')) if re.fullmatch(r'ep\d+\.ts', f))
    bad = sum(audit(e) > 0 for e in ids)
    print(f'\n{len(ids) - bad}/{len(ids)} episodes pass')
    sys.exit(1 if bad else 0)
