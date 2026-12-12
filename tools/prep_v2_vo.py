"""Install a v2 (Fenrir, Google AI Studio) voiceover take for an episode.

  python3 -I tools/prep_v2_vo.py ep16 path/to/ep16.wav path/to/ep16.words.json

1. Copies the untouched take to episodes/_studio_takes/epNN.wav.
2. 0.00 s hook: finds the first sound above -45 dBFS and trims everything before it (minus 10 ms), so the
   first syllable lands on frame 0. Trailing silence after the last word is trimmed too (0.25 s kept).
3. Volume only (the user's rule): measures integrated loudness and applies one gain to reach TARGET_LUFS,
   with a peak-only limiter. No EQ, no compression, no room tone.
4. Writes studio/public/epNN/vo.wav and studio/src/episodes/epNN.words.json (Whisper words shifted by the trim).
The words JSON input is faster-whisper output on the untouched take: [{w, s, e, p?}, ...].
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TARGET_LUFS = -16.5
THRESH_DB = -45.0


def run(*args):
    return subprocess.run(args, capture_output=True, text=True, check=True)


def lead_and_tail(wav: Path):
    out = run("ffmpeg", "-nostats", "-i", str(wav), "-af", f"silencedetect=n={THRESH_DB}dB:d=0.02", "-f", "null", "-").stderr
    dur = float(run("ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(wav)).stdout)
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    lead = ends[0] if starts and starts[0] < 0.01 and ends else 0.0
    tail_start = starts[-1] if starts and (len(ends) < len(starts)) else dur
    return max(0.0, lead - 0.01), tail_start, dur


def lufs(wav: Path, start: float, end: float) -> float:
    out = run("ffmpeg", "-nostats", "-ss", f"{start}", "-to", f"{end}", "-i", str(wav), "-af", "ebur128", "-f", "null", "-").stderr
    return float(re.findall(r"I:\s+(-?[\d.]+) LUFS", out)[-1])


def main():
    ep, take, words_path = sys.argv[1], Path(sys.argv[2]), Path(sys.argv[3])
    takes = ROOT / "episodes" / "_studio_takes"
    takes.mkdir(parents=True, exist_ok=True)
    shutil.copyfile(take, takes / f"{ep}.wav")

    words = json.loads(words_path.read_text())
    lead, tail_start, dur = lead_and_tail(take)
    end = min(dur, max(tail_start, words[-1]["e"]) + 0.25)
    gain = TARGET_LUFS - lufs(take, lead, end)

    out = ROOT / "studio" / "public" / ep / "vo.wav"
    out.parent.mkdir(parents=True, exist_ok=True)
    run("ffmpeg", "-y", "-v", "error", "-ss", f"{lead:.3f}", "-to", f"{end:.3f}", "-i", str(take),
        "-af", f"volume={gain:.2f}dB,alimiter=limit=0.82:level=false", "-c:a", "pcm_s16le", str(out))

    shifted = [{"w": w["w"], "s": round(max(0.0, w["s"] - lead), 2), "e": round(max(0.0, w["e"] - lead), 2)} for w in words]
    (ROOT / "studio" / "src" / "episodes" / f"{ep}.words.json").write_text(json.dumps(shifted, indent=0))
    print(f"{ep}: trimmed {lead:.3f}s lead, end {end:.2f}s, gain {gain:+.1f} dB, length {end - lead:.2f}s, "
          f"now {lufs(out, 0, end - lead):.1f} LUFS")


if __name__ == "__main__":
    main()
