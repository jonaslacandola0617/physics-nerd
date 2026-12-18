"""Find (and with --fix, mute) isolated clicks in voiceovers: a burst of 50 ms or less, louder than -35 dB,
with near-silence (under -55 dB) on both sides. These are generation artefacts between words, not speech.

  python3 -I tools/vo_clicks.py ep01 ep02 ...   [--fix]

--fix lowers only those few milliseconds to silence with 5 ms fades (a volume-only edit; the untouched take
stays in episodes/_studio_takes/).
"""
import subprocess, sys, os
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
fix = '--fix' in sys.argv
for ep in [a for a in sys.argv[1:] if not a.startswith('--')]:
    path = os.path.join(ROOT, 'studio', 'public', ep, 'vo.wav')
    info = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=sample_rate,channels', '-of', 'csv=p=0', path], capture_output=True, text=True).stdout.strip().split(',')
    sr, ch = int(info[0]), int(info[1])
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-f', 'f32le', '-'], capture_output=True).stdout
    x = np.frombuffer(raw, np.float32).reshape(-1, ch).copy()
    hop = sr // 200  # 5 ms
    n = len(x) // hop
    db = 20 * np.log10(np.sqrt((x[:n * hop] ** 2).mean(axis=1).reshape(n, hop).mean(axis=1)) + 1e-9)
    found = []
    i = 0
    while i < n:
        if db[i] > -35:
            j = i
            while j < n and db[j] > -55:
                j += 1
            k = i
            while k > 0 and db[k - 1] > -55:
                k -= 1
            if (j - k) * 5 <= 50 and k >= 30 and j + 30 <= n and db[k - 30:k].max() < -55 and db[j:j + 30].max() < -55:
                found.append((k, j))
            i = j + 1
        else:
            i += 1
    for k, j in found:
        print(f'{ep}: click at {k * 5 / 1000:.3f}-{j * 5 / 1000:.3f}s, peak {db[k:j].max():.0f} dB')
    if fix and found:
        f = int(0.005 * sr)
        g = np.ones(len(x))
        for k, j in found:
            a, b = max(0, k * hop - f), min(len(x), j * hop + f)
            g[a:b] = 0
            g[a - f:a] = np.linspace(1, 0, f) if a >= f else g[a - f:a]
            g[b:b + f] = np.linspace(0, 1, len(g[b:b + f]))
        y = (x * g[:, None]).astype(np.float32)
        tmp = path + '.tmp.wav'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', str(ch), '-i', '-', '-c:a', 'pcm_s16le', tmp], input=y.tobytes(), check=True)
        os.replace(tmp, path)
        print(f'{ep}: muted {len(found)} click(s)')
