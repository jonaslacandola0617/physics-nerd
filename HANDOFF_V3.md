# HANDOFF: Physics Nerd v3 ("Scene Mechanics quality"), 2026-12-12

**Read this before anything else.** It overrides STYLE_GUIDE.md, PLAYBOOK.md and the "HUD & 0s Hook v2" Drive docs
wherever they disagree. PROJECT_STATUS.md has the full history; this file is what to DO next.

## 0. Where the work is
Already merged into `main` (2026-12-12): template v3, memes, tools, SCRIPTS_V3 (EP16–55), the season docx files,
this handoff. NOT merged: the EP16/EP26 v3 test renders (the user rejected them); main keeps its older renders.
Do not merge `claude/nice-goodall-95bt35` again wholesale: it would bring those renders in.

## 1. What the user wants (in their words)
"I want it to feel human, I want the jokes to actually hit, I want people to relate... I want to be Scene Mechanics."
Viewers were calling the videos AI-generated. The user can't narrate themselves: the voice stays AI. Everything else
gets as human as possible.

## 1b. THE VOICE (decided 2026-12-12): ElevenLabs "Dar", not Fenrir
The user funded an ElevenLabs Starter plan (40,000 credits/month) and connected it to Claude (ElevenLabs MCP).
After two rounds of tests (`voice_test/`, 8 voices) the user picked **G_dar.mp3**: "sounds like one guy recording in
a room". Settings that produced it:
- voice **Dar, Southern California Male Voice**, `voice_id kElOjMT0wgigS1gvb4B1` (library voice; the user should
  "Add to my voices" in ElevenLabs so it stays available), model **eleven_v4**, no voice_settings changes.
- The writing matters as much as the voice: the winning take was written loose, like thinking out loud:
  `[chuckles] Bro just used a three million dollar car as a door. Okay so... that penthouse is maybe sixty feet long.
  And a Lykan needs like four hundred feet to hit a hundred. So in sixty feet he's doing, what, forty? [short pause] Tops.`
  Numbers as words, "okay so...", "like", "what, forty?", at most one audio tag per line ([chuckles], [sighs],
  [short pause]); no mood tags like [in disbelief] (round 1 used them and sounded like the old voice).
- Generate ONE take per EPISODE (all its lines in one prompt, one line per row, `generations_count` 1). It
  sounds more natural than line by line and costs the same. Write the loosened lines first to
  `episodes/vo_dar/S<season>_lines.md` (a `## EPNN` heading, then one line per row, exactly the text sent).
  One flow per season (S3: "Physics Nerd S3 voice (Dar)", `Jg6WA7Ga3xuTt1qCuksq`; S4: `jIQMO1h0hDonEJkBUmzC`; S5: `rVeNUDWylVy2z1K99GEX`; S6: `j5iBruItaZKjCDQDc7sC`; S1 and S2 share "Physics Nerd S1-S2 voice (Dar)", `Htftt77eVbkbg8dzcx6A`). Max ~5 generations run at
  once; extras queue by themselves. Never re-call a generation to "retry"; poll `creative_get_flow_run_status`.
- Download the mp3 (`url` field; host `elevenlabsusercontent.com` is allowed on the environment) to
  `episodes/vo_dar/sN_raw/epNN.mp3`, then split it into lines:
  `HF_HUB_DISABLE_XET=1 python3 -I tools/split_take.py episodes/vo_dar/S3_lines.md epNN episodes/vo_dar/s3_raw/epNN.mp3 episodes/vo_dar/s3_lines`
  (cuts in the middle of the longest real silence between lines; prints how many script words Whisper matched).
  Then `python3 -I tools/join_lines.py epNN episodes/vo_dar/s3_lines` -> `episodes/vo_dar/epNN.wav`, and the normal
  recipe (transcribe_words, prep_v2_vo: volume only). A flagged line: regenerate just that line, save it over
  `epNN_0X.wav`, join again.
- Review copies for the user: `episodes/vo_dar/review/S3_EPNN.mp3` (the raw take, -16 LUFS).
- Cost (MCP launch discount): S3 took ~2,700 credits, S4 ~2,500, S5 ~2,150, S6 ~2,050, S1+S2 (EP01–15) ~3,800 (all voiced 2026-12-12; S3 to S6 approved by the user), so all of EP01–55 ≈ 15,000.
- The AI Studio / Fenrir instructions below and in SCRIPTS_V3.md are the fallback only.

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
  The v3 test renders of EP16/EP26 were NOT accepted by the user and were kept off main (they live only on branch
`claude/nice-goodall-95bt35`). Redo both once v3 voices exist, and aim higher: the user wants it to feel human.
- Keyed reaction memes in `studio/public/memes/` (README there says which line each one fits).
- Tools: `tools/join_lines.py` (joins line-by-line TTS files), `tools/transcribe_words.py` (word timestamps),
  `tools/prep_v2_vo.py` (trim + volume only), `tools/key_greenscreen.py` (green screen → alpha WebM),
  `tools/master_audio.py` (−14 LUFS).

## 4. The new scripts
`episodes/SCRIPTS_V3.md`: EP01–EP55 (S1 to S6) rewritten by Claude with the rules at its top (same fact-checked
physics as v2). The user records them in AI Studio **one line per generation** (`ep16_01.wav`, `ep16_02.wav`, ...)
and uploads the folders to Drive `Audio/S1v3` to `Audio/S6v3` (S1 = EP01–05, S2 = EP06–15, then 10 per season).
EP01–15 were already rendered and some are uploaded: the user is redoing the ones not yet uploaded with these
scripts, so ask which before rebuilding. Their clips are already cut in `studio/public/ep01..ep15/clips/`; the
v3 lines were written to fit those clips. EP01–15 blocks carry their own `Upload:` and `Facts:` lines.

Word versions for the user's Drive script docs are in `episodes/docs_v3/` (one per season, with a
"Paste into AI Studio" list per episode). Regenerate after editing SCRIPTS_V3.md with
`python3 -I tools/scripts_to_docx.py OLD_SEASON.docx 3 OUT.docx` (the old season docx supplies titles, upload
titles and fact notes; for S1/S2 pass `-` instead of a docx). Drive doc IDs: S3 `1u6brIcqRhm26UT3_1lXj-YzdyRDa0wK4`, S4 `1R7LOStvHJasPbkEqgG6ckHfUqg33-gZ1`,
S5 `17764Phh8oT1YwDeTYLWQyeE-lKisILAY`, S6 `1NnCwLOoRcjXMNvVo6PWfgMIjbao5pIKL`.
If the user edits a doc in Drive, that doc wins: copy the changes back into SCRIPTS_V3.md before building.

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
- Nothing for the voice: the agent generates it with ElevenLabs Dar (section 1b). The user listens and flags bad lines.
- Cutaway photos for the `[PHOTO: ...]` cues (list at the bottom of this file). The ones already in
  `studio/public/epNN/assets/` and Drive `Images/` can be reused.
- Optional: a Google AI Studio API key as a **Network secret** on the cloud environment "physics-nerd"
  (host `generativelanguage.googleapis.com`, header `x-goog-api-key`). Then the agent can generate the voice lines
  itself (Fenrir, style prompt and per-line directions from SCRIPTS_V3.md). Never ask for the key in chat.

## 7. Rules that did NOT change
Volume-only edits on voices; never download from pirate sites; never commit full movies; Claude fact-checks
every number; commit clips, timelines and renders; keep replies to the user short, English only, no hyphens in prose.

## Photo shopping list (from SCRIPTS_V3.md)
EP01 fighter pilot in a G-suit · EP02 deadlift world record, crumbling brick wall · EP03 keychain, rooftop railing ·
EP04 car spinning its tires in snow · EP05 chicken drumstick, guy on a bicycle · EP06 crumpled race car, egg in a tin
can · EP07 rifle bullet, SR-71 · EP08 street light base bolts, nitrogen piston · EP09 Kevlar suit lining, baseball
bat · EP10 grain of rice · EP11 car, hood ornament · EP12 balloon flying off · EP13 stunt harness, hurricane,
paintball · EP14 city from above, spaghetti · EP15 aircraft carrier, coffee shop, giraffe ·
EP16 living room, toilet (have) · EP17 airport baggage scale, crushed soda can · EP18 belly flop · EP19 SS
Schenectady split tanker (1943, public domain photo) · EP20 Kip Thorne, crushed can · EP21 blender · EP22 limbo ·
EP23 velcro · EP24 Earth and Moon to scale · EP25 marathon runners, golden retriever · EP26 fighter jet, crash
barrier (have) · EP27 pizza falling apart · EP29 soda spraying · EP30 crash test dummy · EP31 bowling ball ·
EP32 gecko foot, peeling sticker · EP36 subway train · EP37 cracked egg · EP39 kite · EP40 beanbag ·
EP41 beach ball pushed underwater · EP42 capsized boat · EP43 tank shooting off · EP45 old camper RV ·
EP46 shoulder x-ray · EP48 jackhammer · EP49 crushed can · EP50 lobster pot · EP51 85 mph speedometer ·
EP54 blown out door · EP55 oven tray.
