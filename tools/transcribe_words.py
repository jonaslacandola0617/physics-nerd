"""Word timestamps for voice takes (faster-whisper small.en).

  HF_HUB_DISABLE_XET=1 python3 -I tools/transcribe_words.py SRC_DIR DST_DIR      # every ep*.wav in SRC_DIR

Writes DST_DIR/epNN.words.json = [{w, s, e, p}, ...] (the input of prep_v2_vo.py).
Audio is decoded with ffmpeg to 16 kHz float: the installed PyAV is too new for faster-whisper's own loader.
Needs huggingface.co reachable the first time (the model download); the "physics-nerd" cloud environment allows it.
"""
import json
import subprocess
import sys
from pathlib import Path

import numpy as np
from faster_whisper import WhisperModel

src, dst = Path(sys.argv[1]), Path(sys.argv[2])
dst.mkdir(parents=True, exist_ok=True)
model = WhisperModel("small.en", device="cpu", compute_type="int8")
for f in sorted(src.glob("ep*.wav")):
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    segs, _ = model.transcribe(np.frombuffer(pcm, np.float32), word_timestamps=True)
    words = [{"w": w.word.strip(), "s": round(w.start, 2), "e": round(w.end, 2), "p": round(w.probability, 2)} for s in segs for w in s.words]
    (dst / f"{f.stem}.words.json").write_text(json.dumps(words))
    print(f.stem, len(words), "words", words[0]["s"] if words else "-", "->", words[-1]["e"] if words else "-", flush=True)
