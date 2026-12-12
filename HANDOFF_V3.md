# HANDOFF: Physics Nerd v3 ("Scene Mechanics quality"), 2026-12-12

**Read this before anything else.** It overrides STYLE_GUIDE.md, PLAYBOOK.md and the "HUD & 0s Hook v2" Drive docs
wherever they disagree. PROJECT_STATUS.md has the full history; this file is what to DO next.

## 0. First step: get the work onto main
All of this lives on branch `claude/nice-goodall-95bt35` (pushed). Merge it into `main` before starting:
`git fetch origin claude/nice-goodall-95bt35 && git checkout main && git merge --no-edit FETCH_HEAD && git push origin main`

## 1. What the user wants (in their words)
"I want it to feel human, I want the jokes to actually hit, I want people to relate... I want to be Scene Mechanics."
Viewers were calling the videos AI-generated. The user can't narrate themselves: the voice stays AI (Google AI
Studio, Fenrir). Everything else gets as human as possible.

## 2. What we learned from 20 Scene Mechanics Shorts (measured, not guessed)
| | Scene Mechanics | Our v2 pilots |
|---|---|---|
| Narrator starts | ~3–5 s in (movie plays first, its own sound) | 0.00 s |
| Picture changes | every ~1.4 s | 8–10 s on one frozen frame |
| Talking | ~2.2 words/s, the movie gets breaks | ~3 words/s, wall to wall |
| Captions | one word at a time | 1–3 word phrases |
| Memes | a literal photo/clip of the word just said, big (~80% of the window), hard cut, every 3–6 s; a keyed reaction person standing in a bottom corner during movie breaks, with their audio | small corner stickers |
| Numbers | plain bold text on the object + red arrow | same (kept) |
| Script | gut reaction first, short lines, real-world comparisons, casual jabs | essay shape, repeated phrases |

## 3. What's already built (template v3, in `studio/`)
- Captions: one word at a time (`Captions.tsx`).
- Meme overlay `corner`: `'inset'` (big centred cutaway, hard cut), `'full'` (fills the box), keyed `.webm` in
  `'bl'`/`'br'` stands on the bottom edge (scale up to 0.62). Volume in dB per meme.
- `ClipRef.rate`: slow motion, so a 1–2 s clip can carry a 3–4 s line (keep `start + dur*rate` inside the clip!).
- EP16 and EP26 rebuilt in this style (`src/episodes/ep16.ts`, `ep26.ts`): **copy their pattern** for every episode.
  Renders: `renders/ep16.mp4`, `renders/ep26.mp4` (still on the OLD v2 voice: they're redone once v3 voices exist).
- Keyed reaction memes in `studio/public/memes/` (README there says which line each one fits).
- Tools: `tools/join_lines.py` (joins line-by-line TTS files), `tools/transcribe_words.py` (word timestamps),
  `tools/prep_v2_vo.py` (trim + volume only), `tools/key_greenscreen.py` (green screen → alpha WebM),
  `tools/master_audio.py` (−14 LUFS).

## 4. The new scripts
`episodes/SCRIPTS_V3.md`: EP16–EP35 rewritten by Claude with the rules at its top (same fact-checked physics as
v2). The user records them in AI Studio **one line per generation** (`ep16_01.wav`, `ep16_02.wav`, ...) and uploads
the folders to Drive `Audio/S3v3` and `Audio/S4v3`. For EP36–55 (S5/S6, locked v2 docs, no voices yet): rewrite them
with the same rules BEFORE the user records anything.

## 5. Per-episode recipe (v3)
1. Download the line files from Drive (see PROJECT_STATUS "Drive access"; `embeddedfolderview` + `drive.usercontent` URLs).
2. `python3 -I tools/join_lines.py epNN DIR` → `epNN.wav` (lines joined with 0.25 s gaps).
3. `HF_HUB_DISABLE_XET=1 python3 -I tools/transcribe_words.py DIR_WITH_epNN.wav OUT` → words JSON.
4. `python3 -I tools/prep_v2_vo.py epNN epNN.wav OUT/epNN.words.json` (installs vo.wav + words; volume only).
5. Timeline `studio/src/episodes/epNN.ts`, following ep16.ts:
   - `play` 2.5–3 s of the event first (never open on blur/dialogue).
   - Each script line = one or two `vo` beats over MOVING footage; cut to another clip/start every 2–4 s; use
     `rate: 0.5–0.75` for short clips. `pause` (freeze) only for the one `[ARROW]` per episode, ≤ 6 s.
   - Every `⏸` in the script = a `play` beat (movie audio) between vo beats. Put the `[REACT: ...]` meme there
     (`corner: 'bl'`, scale 0.45–0.62, its own audio at −2 to −10 dB).
   - `[PHOTO: x]` = `meme` with `corner: 'inset'`, `at: '<the word>'`, `dur: 1.0–1.4`. Photos go in
     `studio/public/epNN/assets/`. `at` matches the CAPTION text (after `captionFixes`), not the raw Whisper word.
   - `[NUM: x]` = `pop` at y≈24, 1.2–2 s.
6. `npx tsc --noEmit -p studio`, render with
   `npx remotion render epNN ../renders/epNN.mp4 --crf 20 --browser-executable=$(ls -d /opt/pw-browsers/chromium*/chrome-linux*/chrome | head -1)`
   (a 55 s episode takes ~20 min here: run it in the background with a 40 min timeout), then
   `python3 -I tools/master_audio.py renders/epNN.mp4`.
7. **QA, every render:** 1 fps contact sheet (look at it), and the single-frame glitch scan from PROJECT_STATUS
   (Chrome sometimes renders one frame as a tiled mess; patch that frame with `remotion still` + ffmpeg overlay).
   Flags on movie pillars/hard cuts are false alarms: compare with the source clip.

## 6. Still needed from the user
- v3 voices for EP16–35 (line by line, see the top of SCRIPTS_V3.md).
- Cutaway photos for the `[PHOTO: ...]` cues (list at the bottom of this file). The ones already in
  `studio/public/epNN/assets/` and Drive `Images/S3`, `Images/S4` can be reused.
- Optional: a Google AI Studio API key as a **Network secret** on the cloud environment "physics-nerd"
  (host `generativelanguage.googleapis.com`, header `x-goog-api-key`). Then the agent can generate the voice lines
  itself (Fenrir, style prompt and per-line directions from SCRIPTS_V3.md). Never ask for the key in chat.

## 7. Rules that did NOT change
Volume-only edits on voices; never download from pirate sites; never commit full movies; Claude fact-checks
every number; commit clips, timelines and renders; keep replies to the user short, English only, no hyphens in prose.

## Photo shopping list (from SCRIPTS_V3.md)
EP16 living room, toilet (have) · EP17 airport baggage scale, crushed soda can · EP18 belly flop · EP19 SS
Schenectady split tanker (1943, public domain photo) · EP20 Kip Thorne, crushed can · EP21 blender · EP22 limbo ·
EP23 velcro · EP24 Earth and Moon to scale · EP25 marathon runners, golden retriever · EP26 fighter jet, crash
barrier (have) · EP27 pizza falling apart · EP29 soda spraying · EP30 crash test dummy · EP31 bowling ball ·
EP32 gecko foot, peeling sticker.
