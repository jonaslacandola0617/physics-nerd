"""Split one ElevenLabs episode take into per-line files (epNN_01.wav, epNN_02.wav, ...).

  HF_HUB_DISABLE_XET=1 python3 -I tools/split_take.py LINES.md epNN TAKE.mp3 OUT_DIR

LINES.md has a "## EPNN" heading followed by one script line per row (the exact text sent to ElevenLabs,
e.g. episodes/vo_dar/S3_lines.md). The take is transcribed with faster-whisper (word timestamps), the script
words are matched to the heard words, and each cut goes in the middle of the longest silence (under -45 dB) between the
last word of one line and the first word of the next. Output: 24 kHz mono 16-bit wav per line, untouched audio (no processing;
join_lines.py trims and prep_v2_vo.py sets volume, the user's volume-only rule).
"""
import difflib
import re
import subprocess
import sys
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

lines_md, ep, take, out = Path(sys.argv[1]), sys.argv[2].lower(), Path(sys.argv[3]), Path(sys.argv[4])
out.mkdir(parents=True, exist_ok=True)
block = re.search(rf"^## {ep.upper()}\n(.*?)(?=\n## |\Z)", lines_md.read_text(), re.S | re.M)
if not block:
    sys.exit(f"{ep.upper()} not in {lines_md}")
lines = [ln.strip() for ln in block.group(1).strip().splitlines() if ln.strip()]


def norm(t):
    return re.sub(r"[^a-z0-9']", "", t.lower().replace("’", "'"))


script = []  # (line index, normalized word)
for i, ln in enumerate(lines):
    for w in re.sub(r"\[[^\]]*\]", " ", ln).split():
        if norm(w):
            script.append((i, norm(w)))

pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(take), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
model = WhisperModel("small.en", device="cpu", compute_type="int8")
segs, _ = model.transcribe(np.frombuffer(pcm, np.float32), word_timestamps=True)
heard = [(norm(w.word), w.start, w.end) for s in segs for w in s.words if norm(w.word)]
dur = len(pcm) / 4 / 16000

sm = difflib.SequenceMatcher(None, [w for _, w in script], [w for w, _, _ in heard], autojunk=False)
line_of_heard = {}
for a, b, n in sm.get_matching_blocks():
    for k in range(n):
        line_of_heard[b + k] = script[a + k][0]

sig = np.frombuffer(pcm, np.float32)
cuts = [0.0]
for i in range(len(lines) - 1):
    last = max((h for h, l in line_of_heard.items() if l == i), default=None)
    first = min((h for h, l in line_of_heard.items() if l == i + 1), default=None)
    if last is None or first is None or first <= last:
        sys.exit(f"{ep}: could not place the cut after line {i + 1}; check the take")
    # Whisper's word edges can be off by a few hundred ms, so look at the audio itself: from the start of the
    # last word of line i to the end of the first word of line i+1, find the longest run of quiet 10 ms frames
    # (under -45 dB) and cut in its middle.
    lo, hi = heard[last][1], heard[first][2]
    db = [(t, 20 * np.log10(np.sqrt(np.mean(sig[int(t * 16000):int(t * 16000) + 320] ** 2)) + 1e-9))
          for t in np.arange(lo, hi, 0.01) if int(t * 16000) + 320 <= len(sig)]
    runs, start = [], None
    for k, (t, d) in enumerate(db + [(hi, 0.0)]):
        if d < -45 and start is None:
            start = t
        elif d >= -45 and start is not None:
            runs.append((start, t)); start = None
    if not runs:
        sys.exit(f"{ep}: no silence between lines {i + 1} and {i + 2}; check the take")
    a, b = max(runs, key=lambda r: r[1] - r[0])
    cuts.append((a + b) / 2 + 0.01)
cuts.append(dur)

for i in range(len(lines)):
    f = out / f"{ep}_{i + 1:02d}.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(take), "-ss", f"{cuts[i]:.3f}", "-to", f"{cuts[i + 1]:.3f}",
                    "-ac", "1", "-ar", "24000", "-c:a", "pcm_s16le", str(f)], check=True)
matched = len(line_of_heard)
print(f"{ep}: {len(lines)} lines, cuts at {', '.join(f'{c:.2f}' for c in cuts[1:-1])} s; "
      f"{matched}/{len(script)} script words matched")
