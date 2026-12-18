"""Snap Whisper word times onto the voiceover's real speech, sentence by sentence.

  python3 -I tools/snap_words.py ep16

Whisper's word starts drift (often 0.2-0.5 s early at a sentence start), which makes captions and word-timed
memes land early and puts beat cuts inside words. This finds the speech runs between pauses (>= 0.15 s below
-42 dB) and linearly re-maps the words of each run onto it. Rewrites studio/src/episodes/<ep>.words.json.
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def speech_runs(wav, total):
    log = subprocess.run(['ffmpeg', '-v', 'info', '-i', wav, '-af', 'silencedetect=n=-42dB:d=0.15', '-f', 'null', '-'],
                         capture_output=True, text=True).stderr
    starts = [float(v) for v in re.findall(r'silence_start: ([0-9.]+)', log)]
    ends = [float(v) for v in re.findall(r'silence_end: ([0-9.]+)', log)]
    sil = list(zip(starts, ends + [total] * (len(starts) - len(ends))))
    runs, t = [], 0.0
    for s, e in sil:
        if s > t + 0.05:
            runs.append((t, s))
        t = e
    if t < total - 0.05:
        runs.append((t, total))
    return runs


def main(ep):
    wav = os.path.join(ROOT, 'studio', 'public', ep, 'vo.wav')
    path = os.path.join(ROOT, 'studio', 'src', 'episodes', f'{ep}.words.json')
    words = json.load(open(path))
    total = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', wav],
                                 capture_output=True, text=True).stdout)
    runs = speech_runs(wav, total)
    # Whisper drifts by a roughly constant amount: find the shift that puts the most word middles inside speech,
    # then give each word to the run nearest its shifted middle
    def dist(m):
        return min(0 if a <= m <= b else min(abs(m - a), abs(m - b)) for a, b in runs)
    shifts = [i / 100 for i in range(-60, 61, 2)]
    shift = min(shifts, key=lambda sh: (sum(dist((w['s'] + w['e']) / 2 + sh) for w in words), abs(sh)))
    print(f'whisper drift: {shift:+.2f}s')
    groups = [[] for _ in runs]
    for w in words:
        m = (w['s'] + w['e']) / 2 + shift
        k = min(range(len(runs)), key=lambda i: 0 if runs[i][0] <= m <= runs[i][1] else min(abs(m - runs[i][0]), abs(m - runs[i][1])))
        groups[k].append(w)
    for (a, b), g in zip(runs, groups):
        if not g:
            continue
        s0, e0 = g[0]['s'], g[-1]['e']
        k = (b - a) / max(e0 - s0, 1e-3)
        for w in g:
            w['s'] = round(a + (w['s'] - s0) * k, 2)
            w['e'] = round(a + (w['e'] - s0) * k, 2)
        print(f'{a:6.2f}-{b:6.2f}  ' + ' '.join(w['w'] for w in g))
    json.dump(words, open(path, 'w'), indent=0)


if __name__ == '__main__':
    main(sys.argv[1])
