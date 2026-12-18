"""Check an episode timeline before rendering, and write the freeze-frame stills it needs.

  python3 -I tools/check_timeline.py ep16

- Voice cut points: every vo/pause beat edge must sit in a silence of the voiceover, never inside a word.
  For a bad edge it prints the nearest silent point to use instead.
- Clips: each beat must not run past the end of its clip file (start + seconds * rate).
- Memes: a video meme must be at least as long as its `dur` (from `start`).
- Freezes: writes public/<ep>/freeze/<clip>@<start>.jpg for every pause beat. The template shows that still
  instead of pausing a live video, which is what made Chrome paint the tiled glitch frame.
"""
import json, os, re, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, 'studio', 'public')
PAUSE_LEAD, PAUSE_TAIL = 0.25, 0.2


def dur(path):
    return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', path],
                                capture_output=True, text=True).stdout.strip() or 0)


def main(ep_id):
    ep = json.loads(subprocess.run(['node', os.path.join(ROOT, 'tools', 'episode_json.mjs'), ep_id],
                                   capture_output=True, text=True, check=True).stdout)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(PUB, ep['voiceover']), '-ac', '1', '-ar', '16000',
                          '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32)
    hop = 160  # 10 ms
    db = 20 * np.log10(np.array([np.sqrt((x[i:i + hop] ** 2).mean() + 1e-12) for i in range(0, len(x) - hop, hop)]))
    vo_len = len(x) / 16000

    def level(t):  # loudest 10 ms block within +-40 ms of t
        i = int(round(t * 100))
        return db[max(0, i - 4):i + 5].max() if i < len(db) else -120

    def nearest_quiet(t):
        for k in range(0, 60):
            for s in (t - k * 0.01, t + k * 0.01):
                if 0 < s < vo_len and level(s) < -42:
                    return round(s, 2)
        return None

    problems = 0
    # back-to-back vo beats play as one continuous voice piece (template VoiceLayer): that join is no split
    edges = set()
    bs = ep['beats']
    for i, b in enumerate(bs):
        if b['kind'] not in ('vo', 'pause'):
            continue
        prev, nxt = (bs[i - 1] if i else None), (bs[i + 1] if i + 1 < len(bs) else None)
        if not (b['kind'] == 'vo' and prev and prev['kind'] == 'vo' and abs(prev['to'] - b['from']) < 1e-3):
            edges.add(b['from'])
        if not (b['kind'] == 'vo' and nxt and nxt['kind'] == 'vo' and abs(nxt['from'] - b['to']) < 1e-3):
            edges.add(b['to'])
    for t in sorted(edges):
        if 0.05 < t < vo_len - 0.05 and level(t) > -42:
            problems += 1
            print(f'VOICE  cut at {t:.2f}s is inside speech ({level(t):.0f} dB); nearest silence {nearest_quiet(t)}')

    cursor = 0.0
    for i, b in enumerate(ep['beats'], 1):
        secs = b['to'] - b['from'] + (PAUSE_LEAD + PAUSE_TAIL if b['kind'] == 'pause' else 0) if b['kind'] in ('vo', 'pause') else b['dur']
        c = b['clip']
        if c.get('file'):
            path = os.path.join(PUB, c['file'])
            start = c.get('start', 0)
            if b['kind'] == 'pause':
                name = os.path.splitext(os.path.basename(c['file']))[0]
                still = os.path.join(os.path.dirname(os.path.dirname(path)), 'freeze', f'{name}@{start:g}.jpg')
                os.makedirs(os.path.dirname(still), exist_ok=True)
                subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(start), '-i', path, '-frames:v', '1', '-q:v', '2', still], check=True)
            else:
                need = start + secs * c.get('rate', 1)
                have = dur(path)
                if need > have + 0.02:
                    problems += 1
                    print(f'CLIP   beat {i} ({c["label"]}) needs {need:.2f}s of {os.path.basename(path)} but it is {have:.2f}s')
        bw = [w for w in ep['words'] if b['kind'] in ('vo', 'pause') and b['from'] - 0.05 <= w['s'] < b['to']]
        norm = lambda t: re.sub(r"[^a-z0-9']", '', t.lower())
        for o in b.get('overlays', []):
            if o.get('file') and not os.path.exists(os.path.join(PUB, o['file'])):
                problems += 1
                print(f'FILE   beat {i}: {o["file"]} does not exist')
            if isinstance(o.get('at'), str):
                word, _, nth = o['at'].partition('#')
                hits = [w for w in bw if norm(w['w']).startswith(norm(word))]
                if len(hits) < (int(nth) if nth else 1):
                    problems += 1
                    print(f'WORD   beat {i} ({c["label"]}): "{o["at"]}" is not spoken in this beat')
            if o['type'] == 'meme' and o.get('file', '').endswith(('.mp4', '.webm')):
                have = dur(os.path.join(PUB, o['file'])) - o.get('start', 0)
                if o.get('dur', 1.5) > have + 0.02:
                    problems += 1
                    print(f'MEME   {o["file"]} runs {o.get("dur", 1.5)}s but only {have:.2f}s is left after start')
        cursor += secs
    print(f'{ep_id}: {cursor:.2f}s, {problems} problem(s)')
    return problems


if __name__ == '__main__':
    sys.exit(1 if main(sys.argv[1]) else 0)
