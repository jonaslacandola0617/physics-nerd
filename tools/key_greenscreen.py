"""Cut one meme out of a green-screen video and key out the green, ready for a corner `meme` overlay.

  python3 -I tools/key_greenscreen.py SRC.mp4 OUT_NAME --start 12.3 --dur 1.6 [--color 0x00FF00] [--sim 0.16] [--blend 0.08]

Writes studio/public/memes/OUT_NAME.webm: VP9 with an alpha channel (green removed, green spill cleaned off the
edges), its own audio kept as Opus, max 720 px wide. Use it in an episode as
  {type: 'meme', file: 'memes/OUT_NAME.webm', emoji: '', corner: 'tr', scale: 0.4, at: 'word', dur: 1.5}
The template plays the meme's audio at -18 dB under the voice (override with `volume`).

Tune --sim (how far from pure green still counts as green) if edges show a green halo (raise it) or the subject
gets holes (lower it). A preview PNG on a checkerboard is written next to it as OUT_NAME.preview.png (git-ignored);
look at it before using the meme.
Compilation videos: find the meme's start time first (a contact sheet helps), then cut with --start/--dur.
"""
import argparse
import subprocess

import numpy as np
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("src")
    ap.add_argument("name")
    ap.add_argument("--start", type=float, default=0.0)
    ap.add_argument("--dur", type=float, default=1.8)
    ap.add_argument("--color", default="0x00FF00")
    ap.add_argument("--sim", type=float, default=0.16)
    ap.add_argument("--blend", type=float, default=0.08)
    a = ap.parse_args()

    out = ROOT / "studio" / "public" / "memes" / f"{a.name}.webm"
    out.parent.mkdir(parents=True, exist_ok=True)
    # auto-crop: union bounding box of the opaque pixels over the whole cut, plus a small margin
    iw, ih = (int(v) for v in subprocess.run(
        ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", a.src],
        capture_output=True, text=True, check=True).stdout.strip().split(","))
    w = min(720, iw)
    h = int(ih * w / iw) // 2 * 2
    key = f"scale={w}:{h},fps=30,chromakey={a.color}:{a.sim}:{a.blend}"
    raw = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{a.start}", "-t", f"{a.dur}", "-i", a.src,
                          "-vf", key + ",format=rgba,alphaextract,fps=10", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
                         capture_output=True, check=True).stdout
    alpha = np.frombuffer(raw, np.uint8).reshape(-1, h, w).max(axis=0) > 40
    ys, xs = np.nonzero(alpha)
    m = 12
    x0, x1 = max(0, xs.min() - m), min(w, xs.max() + m + 1)
    y0, y1 = max(0, ys.min() - m), min(h, ys.max() + m + 1)
    cw, ch = (x1 - x0) // 2 * 2, (y1 - y0) // 2 * 2
    vf = f"{key},crop={cw}:{ch}:{x0}:{y0},despill=type=green:mix=0.6:expand=0.1,format=yuva420p"
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{a.start}", "-t", f"{a.dur}", "-i", a.src, "-vf", vf,
                    "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "0", "-crf", "30", "-row-mt", "1",
                    "-auto-alt-ref", "0", "-c:a", "libopus", "-b:a", "96k", str(out)], check=True)
    # preview: middle frame over a checkerboard, so leftover green or holes are obvious
    prev = out.with_suffix(".preview.png")
    mid = int(a.dur * 15)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-c:v", "libvpx-vp9", "-i", str(out),
                    "-filter_complex", f"[0:v]select=eq(n\\,{mid}),format=rgba,setpts=0[fg];"
                    f"color=c=0xBBBBBB:s={cw}x{ch}:d=1,format=rgba[bg];"
                    "[bg][fg]overlay=0:0:format=auto",
                    "-frames:v", "1", str(prev)], check=True)
    print(f"wrote {out.relative_to(ROOT)} {cw}x{ch} ({out.stat().st_size // 1024} KB), preview {prev.name}")


if __name__ == "__main__":
    main()
