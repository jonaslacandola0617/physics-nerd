"""Join a v3 voice take that was generated LINE BY LINE in Google AI Studio into one episode take.

  python3 -I tools/join_lines.py ep16 DIR_WITH_LINES  [--gap 0.25]

DIR holds ep16_01.wav, ep16_02.wav, ... (one AI Studio generation per script line, in order; a re-done line
just replaces its file). Each line's leading/trailing silence below -45 dBFS is cut (10 ms kept), then the lines
are joined with --gap seconds of silence into DIR/../ep16.wav (24 kHz mono). No other processing: loudness is
handled afterwards by prep_v2_vo.py (volume only, the user's rule).

Then: transcribe_words.py -> prep_v2_vo.py -> build the timeline. The `play` beats (movie breaks marked ⏸ in
episodes/SCRIPTS_V3.md) go BETWEEN vo beats, so the joined file itself only needs short gaps.
"""
import subprocess
import sys
import tempfile
from pathlib import Path

ep, d = sys.argv[1], Path(sys.argv[2])
gap = float(sys.argv[sys.argv.index("--gap") + 1]) if "--gap" in sys.argv else 0.25
lines = sorted(d.glob(f"{ep}_*.wav"))
if not lines:
    sys.exit(f"no {ep}_NN.wav files in {d}")
out = d.parent / f"{ep}.wav"
trim = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.01,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.01,areverse"
with tempfile.TemporaryDirectory() as tmp:
    parts = []
    for i, f in enumerate(lines):
        p = Path(tmp) / f"l{i:02d}.wav"
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(f), "-af", trim, "-ac", "1", "-ar", "24000", str(p)], check=True)
        parts.append(p)
    sil = Path(tmp) / "gap.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", str(gap), str(sil)], check=True)
    lst = Path(tmp) / "list.txt"
    lst.write_text("".join(f"file '{p}'\n" + (f"file '{sil}'\n" if i < len(parts) - 1 else "") for i, p in enumerate(parts)))
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-c:a", "pcm_s16le", str(out)], check=True)
dur = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)], capture_output=True, text=True).stdout.strip()
print(f"{out}: {len(lines)} lines, {float(dur):.1f} s")
