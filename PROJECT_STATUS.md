# Physics Nerd — Project Status (handoff, 2026-11-24)

Start every new session with: **"Read PROJECT_STATUS.md and continue."**

> **2026-12-12: v3 ("Scene Mechanics quality") is the current plan. Read `HANDOFF_V3.md` FIRST**: new scripts
> (`episodes/SCRIPTS_V3.md`), new edit style, line-by-line voices. It overrides older style docs where they disagree.
> The work is on branch `claude/nice-goodall-95bt35`; merge it into `main` first (HANDOFF_V3.md §0).

Physics Nerd is the user's YouTube Shorts channel. Each episode is a short (≈50–68 s) **reaction** to an iconic movie scene with a quick physics breakdown, narrated by an AI voice. It's a reaction, not an explainer. No fake engineer/expert persona, no on-screen source citations. The user is budget-conscious: keep replies short.

**2026-12-29: all 20 V4 videos (EP16-35, Aaron voice, 5-7 pictures each) are rendered and checked: `renders/epNN_v4.mp4`. Not posted or scheduled. Photo credit lines for the descriptions: `episodes/V4_PHOTO_CREDITS.md`.**

## 2026-12-29: V4 scripts and edit plan for EP16-35 (planning only)
Sent by the user's laptop session: new scripts `episodes/SCRIPTS_V4.md`, shot plan `episodes/V4_EDIT_PLAN.md` (+ `.json`). It says the user no longer wants the
Dar voice and is choosing a new one. Waiting for: the voice, the EP29 last line fix, and the photos. V4 renders go to `renders/epNN_v4.mp4`. The posting
setup below still uses the November originals until the user says otherwise.

## 2026-12-27: POST THE ORIGINAL VIDEOS (user decision, read before replacing any render)
The user wants to keep and post the November videos, **not** the Dar rebuilds. The full original set of EP01-35 is at commit
`f1cc1f1fb06f524a4117e50916c460703b9fff33` under `renders/` (EP01-15 Google Vids voice, EP16-35 AI Studio Fenrir). On `main`,
`renders/ep16.mp4` is the later Dar version; the other 34 are still the originals. The social tool downloads from that commit, so
never rewrite history past it. `schedule.json` is Facebook only: EP14, EP05 (missed on Facebook), then EP16-35. The user no longer posts on TikTok or Instagram. The tool also schedules EP16-35 on YouTube (`src/youtube.mjs`, same dates, dry-run tested only). EP16-35 post copy: `brand/posts_ep16-35.html`; schedule: 30 Dec 2026 to 17 Feb 2027, Mon/Wed/Fri 8:00 am PHT (both sites; the tool clicks Schedule itself).
The Dar timelines, voices and Windows render kit stay in the repo; `2_RENDER_ALL.bat` makes the Dar versions, so don't post its output.
Known cosmetic flaw in the originals: a label touches a two-line caption for a moment in EP19 (~0:50) and EP29 (~0:22).

## Where things stand
- **EP01–EP15: all rendered** (`renders/epNN.mp4`), mastered to −14 LUFS, on `main`. Delivered to the user as two zips (EP01–08, EP09–15). Posts for YT/TikTok/FB are in `brand/posts_ep01-15.html` and in the Google Doc "Physics Nerd – Posts EP01–EP15" (in the user's Physics Nerd Drive folder).
- **EP16–EP25 (Season 3 doc): scripts ✅ passed final review** → `episodes/physics_nerd_scripts_ep16_to_ep25.md` (source Google Doc link at the top). Review notes and **footage trim windows** in `episodes/SCRIPTS_S4_REVIEW.md`. **Next:** the user records the 10 voices in Google Vids and trims the 10 movies (send them a .bat like `tools/windows/trim_movies_clean.bat` once they give the exact movie file names).
- Files named `SCRIPTS_S2_REVIEW.md` (EP06–10) and `SCRIPTS_S3_REVIEW.md` (EP11–15) are older reviews; all their fixes were applied.

## Rules the user set
- Gemini writes scripts; **Claude fact-checks every number and checks every line against the footage** (contact sheets). Nothing is recorded until the user approves the text.
- **Voice = Google AI Studio** from EP16 on (more expressive; WAV exports in Drive folder https://drive.google.com/drive/folders/1plOnUZT0X-GAhUfU4a841oAWycllP8v3). **The only edit allowed on a voice take is volume**: if it's quiet, raise it (gain + peak limiter) so the finished Short meets YouTube's loudness standard. No roomify (the user dislikes it), no breath-trimming, no EQ or other effects; the studio plays `studio/public/epNN/vo.wav` directly. EP01–15 used Google Vids + roomify. ElevenLabs is no longer used (no credits; old takes kept in `episodes/*/elevenlabs/` or `old*/`).
- **Never download from pirate streaming sites** (the user once asked to record from zxcstream.com: declined, stays declined). The user downloads movies themselves, trims them with ffmpeg (`-c copy`) using the .bat files in `tools/windows/`, and uploads only the trimmed scene files.
- Avoid movie copies with **burned-in subtitles or ad watermarks** ("Hollymoviehd", "ESub" releases had both). YTS / Pahe releases were clean. Check new files for this and for the audio language (one Dark Knight copy was a Telugu dub).
- Commit clips, timelines and renders; push to `main` (and the session branch). Never commit full movies (`videos/` is git-ignored; so is `package/`).

## Google Drive (all "Anyone with the link")
- **Physics Nerd (parent):** https://drive.google.com/drive/folders/1YeR6FiPNFc78i7PWgdVBq1xDPNNODgPp (subfolders: Videos, Images, Final Output)
- **Videos (trimmed scene files):** https://drive.google.com/drive/folders/140akuguZYs5zRXVnCVg0-2RJwY-q4GP6 (the clean copies are in its `clips_clean/` subfolder)
- **Voiceovers (Google Vids exports, "Ep N-…mp4"):** https://drive.google.com/drive/folders/1Zj2a2np450RrhKrmpiAfQBOqz3EI_X1N
- Listing: `gdown --json <folder-url>` (includes subfolders). Download one file:
  `curl -sSL -o out "https://drive.usercontent.google.com/download?id=<FILE_ID>&export=download&confirm=t"` (gdown's own download hits a blocked googleusercontent host).
- The Drive **connector** is a different Google account (`jlacandola0@…`) with view-only access to the parent folder; it *can* create small files there (Docs, text), but **uploads over 10 MB fail**. Deliver videos with SendUserFile (≤500 MB per file: split zips).

## Environment (cloud)
- Session runs in the `physics-nerd` environment. Allowed hosts include Drive (`drive.google.com`, `drive.usercontent.google.com`) and Hugging Face (`huggingface.co`, `cdn-lfs*.hf.co`, `cas-*.xethub.hf.co`, `us.aws.cdn.hf.co`) for Whisper. Run VO tools with `HF_HUB_DISABLE_XET=1`.
- Setup per fresh container: `cd studio && npm ci`; `pip install imageio-ffmpeg faster-whisper numpy gdown`.
- Remotion stills can't load Google Fonts here (Chrome doesn't trust the proxy CA; don't disable TLS checks), so **the cloud renderer session renders**; this session preps. Tell the user "render epNN from main".

## Episode pipeline (per episode)
1. Download the VO take → `episodes/_vids_takes/epNN.mp4`; transcribe and diff against the script word for word (Whisper misreads: check low-confidence words before flagging).
2. `HF_HUB_DISABLE_XET=1 python3 -I tools/fetch_vo.py episodes/NN-name epNN episodes/_vids_takes/epNN.mp4`
   (makes the words JSON), then copy the original WAV to `studio/public/epNN/vo.wav` and set `voiceover: 'epNN/vo.wav'`. **No tighten_vo / roomify** (see Rules). To move an existing timeline onto a new take: `python3 -I tools/retime_vo.py epNN old_words.json`, then make sure no VO beat runs longer than its clip.
3. Find the shots: **full-decode contact sheets** (`select='between(t,a,b)*not(mod(n,12))'` + `drawtext %{pts\:flt}` + `tile`, `-fps_mode vfr`). Fast seeking (`-ss` before `-i`) is unreliable on these trims. HDR sources (Ant-Man, the first Dark Knight file) need tone-mapping (zscale+tonemap=hable). `cropdetect` for letterbox.
4. Write `episodes/NN-name/cut_clips.py` with `tools/make_cutter.py` (`write(path, doc, 'epNN', {src: 'dir/file'}, {src: (w, h, yoff)}, clips, pre='', aud={src: '""'} for stereo)`); run it, then check freeze frames on a contact sheet.
5. Timeline `studio/src/episodes/epNN.ts` (beats: `play` / `vo` / `pause`; overlays `pop`, `stamp`, `meme`, `arrow`, `spin`, `versus`, `sfx`; `at:` a spoken word). Register it in `studio/src/Root.tsx`. Fix Whisper words in `epNN.words.json` (it drives captions) or via `captionFixes`.
6. `python3 -I tools/check_vo_cuts.py epNN --fix` until 0 cuts into the voice; `cd studio && npx tsc --noEmit`; commit and push.
7. Renderer: `npx remotion render epNN ../renders/epNN.mp4 --crf 20`, then `python3 -I tools/master_audio.py renders/epNN.mp4` (−14 LUFS). See `RENDER.md`.

## Episode table
| Ep | Film | Status |
|---|---|---|
| 01–15 | Interstellar, Spider-Man 2, Civil War, Fast Five, Jurassic Park, Iron Man, Top Gun: Maverick, The Dark Knight, John Wick 4, Ant-Man, The Avengers, The Martian, MI: Rogue Nation, Infinity War, Godzilla (2014) | ✅ rendered + mastered + posts written |
| 16–25 | Furious 7, Iron Man 2, Inception, Pacific Rim, Interstellar (wave), Indiana Jones 4, The Matrix, Homecoming, Empire Strikes Back, Fast & Furious 6 | ✅ scripts · ✅ voices · ✅ footage · ✅ VO/clips/timelines on main (`studio/src/episodes/ep16–25.ts`) · ❌ render |

## EP16–25 footage (Drive folder "S3": https://drive.google.com/drive/folders/1Ae1ab7ZSr6QSUCSQKZHxyOfWKkW4_1dW)
All 11 clips checked on contact sheets; all have English audio, no burned-in subs. Scene positions (clip time):
ep16 tower jump ~3:00–3:50 · ep17 case throw/suit-up ~11:00–12:00 · ep18a van chase + zero-g hotel, van leaves bridge near end · ep18b van hits water ~10:50 · ep19 ship-as-club ~11:00–11:50 · ep20 wave ~6:10–7:00 · ep21 fridge/nuke ~6:20–7:50 (audio track 1 is Hindi: use 0:a:1 English) · ep22 bullet dodge ~8:15–8:45 · ep23 ferry split ~7:00–9:30 · ep24 asteroid field ~0:00–2:30 · ep25 runway ~0:00–9:40 (720p; occasional burned-in caption on radio lines, e.g. "Pull up, pull up!!" ~4:57).
EP16–25 prep done (2026-11-24): VO takes in `episodes/_vids_takes/`, clips cut, timelines registered, 0 VO cuts, tsc clean. **Next: renderer session renders ep16–ep25 from main + masters to −14 LUFS.** Optional cutaway photos named in the script (e.g. shattered-glass.jpg) were replaced by emoji memes; the renderer can add real ones.
Take/footage mismatches noted, not fixed (already recorded): EP17 Pepper throws the case out of the Rolls onto the track (VO says "over a racetrack barrier"); EP21 the fridge tumbles across flat desert (VO says "down a rocky hill"); EP25 VO says "two regular cars".

## Open items
- EP16–25: footage checks listed in `SCRIPTS_S4_REVIEW.md` (e.g. EP16 gap/room size/"no brakes", EP17 does Pepper kiss the case, EP25 number of cars).
- Optional cutaway photos (the renderer has been adding them, e.g. `studio/public/ep15/assets/road-repair.jpg`).
- Channel art is done (`brand/`).

## 2026-11-25: EP16–25 re-voiced
AI Studio takes in `episodes/_studio_takes/`, timelines retimed (`tools/retime_vo.py`), short clips extended, 0 VO cuts, tsc clean. **The ep16–ep25 renders on main are from the old Google Vids voices: re-render ep16–ep25 and re-master.**
Levels: the AI Studio takes come in at about -19 to -21 LUFS. The user wants them raised like before: `studio/public/epNN/vo.wav` = the take + gain to ~-16.5 LUFS + a peak-only limiter (ffmpeg `volume=XdB,alimiter=limit=0.82`), nothing else. Originals stay in `episodes/_studio_takes/`. (`bedDb` exists in the template but is unused.)

## EP26–35 (doc "S4 - EP26-35")
Scripts copied to `episodes/physics_nerd_scripts_ep26_to_ep35.md`; review + footage windows in `episodes/SCRIPTS_EP26-35_REVIEW.md` (2026-11-25). ✅ Fixes applied, scripts approved. ✅ Voices recorded (AI Studio, Drive https://drive.google.com/drive/folders/15kRUj8pDkXRV2lJ8NtgSUSomgWCt_Hvt): originals in `episodes/_studio_takes/ep26–35.wav`, leveled copies (gain + peak limiter to ~-17 LUFS) in `studio/public/epNN/vo.wav`, words JSON done; all 10 match their scripts. Caption fixes needed: EP35 McLean→McClane, Valverde→Val Verde, lid→lit, coal→cold. Trim .bat batch 1 (8 movies) = `tools/windows/trim_s4_batch1.bat`, output clips_s4. Still missing: The Dark Knight (EP30) and X-Men: Days of Future Past (EP34). Note: the F9 copy is the Director's Cut and Titanic is "Extended", so their scenes may sit later than usual (windows padded).

### EP26–35 footage (Drive folder https://drive.google.com/drive/folders/1zaKKWtOycY8Y3ttdHc2CTLN1Y-MdLyON, local `videos/s4/`)
Checked on contact sheets; all English audio, no burned-in subs. Scene positions (clip time):
ep26-speed (re-cut 1:00–1:12) jump ~6:30 (bus over the gap ~392–394 s) · ep27-ultron-a lift ~4:02–4:22, floating city ~4:56–5:16 · ep27-ultron-b core destroyed ~0:20–1:00 · (ep27-ultron-lift = pre-battle, not needed) · ep28-gravity tether ~5:00–7:15 · ep29-f9-launch rocket fires / into space ~10:00–11:00 · ep29-f9 space + satellite 0:00–2:30 · ep31-armageddon-a drilling ~12:30–14:45 · ep31-armageddon-b nuke ~8:45–9:15 · ep32 Burj climb ~3:15–9:45 (sandstorm NOT in clip: use a photo/opening desert shot) · ep33 door 0:00–10:00 · ep35 lighter/flame trail ~0:12–0:26, explosion ~0:42–1:00.
ep30-darkknight (0:47–1:06, English DTS) Joker at the party ~2:30–5:30, Rachel's fall / Batman catch ~5:45–6:20 · ep34-xmen (0:37–0:56, 720p, English) Quicksilver kitchen ~12:45–14:15. **All 10 S4 movies trimmed and checked.**
**EP26–35 built (2026-11-25):** clips cut + checked on contact sheets, timelines registered in Root.tsx, 0 VO cuts, every VO beat covered by its clip, tsc clean. **Next: renderer session renders ep26–ep35 from main + masters to −14 LUFS** (and ep16–25 still need the re-render with the AI Studio voices).
Footage notes vs the script: EP27 the slab tapers to one core seen from below ("lift from the middle" holds); EP29 the ground launch isn't in the trim, the car is shown already in orbit; EP30 it IS a taxi and the driver is shown; EP32 no sandstorm in the trim (desert road used) and the ending is the rope swing, not a fingertip ledge; EP33 the moment Jack tries to climb on is just before the trim (VO line kept, panel shown); EP34 he does taste the flying food.

## EP36–55 (Season 5 + 6 docs, Drive .docx)
Scripts copied to `episodes/physics_nerd_scripts_ep36_to_ep45.md` / `..._ep46_to_ep55.md`; review in `episodes/SCRIPTS_EP36-55_REVIEW.md` (2026-11-29). No render planned for now (inventory full). ✅ Fixes applied (revised docs), scripts LOCKED for VO 2026-11-29. Footage ❓s get checked when the movies are trimmed. VO = AI Studio (Fenrir), volume-only edit.

## 2026-12-12: v2 rebuild of EP16–35 ("HUD & 0s Hook v2" docs + new Fenrir takes)
- **Source:** Drive folder https://drive.google.com/drive/folders/1MbFzXX7LrW218y3WYM0BTNqPlLrMjVjt (now "Anyone with the link"): `Audio/S3`, `Audio/S4` (epNN.wav, new Fenrir takes), `S3/S4 … [REVISED - HUD & 0s Hook v2].docx`. List it with `curl https://drive.google.com/embeddedfolderview?id=<folder>` (gdown chokes on the Google Docs in it); download files with the drive.usercontent URL above.
- **Script text barely changed** vs the 2026-11-25 takes: new "open loop" closer lines on EP17, EP22, EP28, EP30; EP21 drops "lethal G-forces". What changed is the **structure**: VO from 0.00 over moving footage (movie ducked to −18 dB, `voBedDb: -18`), freezes only on the math beats, one ~1.8 s movie-audio break, end on the last syllable (no trailing play beat). Every timeline is rebuilt, not retimed.
- **Environment:** this repo now has its own cloud environment "physics-nerd" (Drive + Hugging Face hosts). YouTube is NOT reachable from the cloud (its video CDN can't be allow-listed): meme packs come from the user's PC via `tools/windows/get_memes.bat` → Drive.
- **Rendering works in the cloud session now**: fonts are bundled in `studio/public/fonts` (`@remotion/fonts`), no Google Fonts fetch. Render with `--browser-executable=$(ls -d /opt/pw-browsers/chromium*/chrome-linux*/chrome | head -1)`.
- **Per episode:** transcribe the take (faster-whisper small.en, word timestamps; decode with ffmpeg to 16 kHz float, the installed PyAV is too new for faster-whisper's loader) → `python3 -I tools/prep_v2_vo.py epNN take.wav take.words.json` (copies the take to `_studio_takes`, trims leading/trailing silence, one gain to −16.5 LUFS + peak limiter, writes vo.wav + words JSON) → rebuild `epNN.ts` on the existing clips → `check_vo_cuts.py` → tsc → render → master.
- **Template v2 look ("editor", not "dashboard"):** floating Anton/Montserrat type with a thin outline + hard shadow, thin vectors with anchor dots, no cards/glows/spring bounce, captions white with only numbers + `emphasis` words coloured (max 2 per phrase), freeze = brightness 0.82 + vignette, whole-frame vignette + ~3% grain, no ❚❚/▶ glyph. Memes: `meme` overlay with `corner`/`scale`/`start`/`volume`/`sfx`; green screens are pre-keyed to alpha WebM with `tools/key_greenscreen.py` into `studio/public/memes/`. SFX names can be any file in `studio/public/sfx/`.
- **Pilots:** EP16 and EP26 rebuilt + rendered for review. EP17–25, EP27–35: VO takes downloaded and transcribed, waiting for pilot sign-off. Meme slots are left as comments in the timelines until the meme files exist.
- **2026-12-12 (later): pilot fixes.** One-frame glitches (a broken tile of the page on frozen frames) came from the in-browser grain (SVG noise + blend mode) and CSS filters on frozen video: grain removed, freeze darkening and vector shadows are plain layers now; scan renders with ffmpeg `signalstats` for single-frame YAVG spikes. Arrows are slightly bowed and draw on (hand-drawn feel).
- **Opening rule (decided per episode):** if the clip's first 2 s IS the event (loud, readable action), open with exactly 2.0 s of movie with its own sound, then a pause click and the hook on that frame (EP16, EP26). Start the voice at 0.00 only when the first 2 s would be setup, blur or dialogue and no clip shows the event fast. Never open on blur (EP26's old open did).
- **Memes in the repo:** `studio/public/memes/` nick_young, laughing_dog, loading_lag (keyed, auto-cropped); `studio/public/sfx/` vine_boom, metal_pipe, xp_error, xp_shutdown (trimmed, -20 LUFS). math_lady from Drive is an unusable preview video (watermark, no clean green). Still missing from YouTube: the 3 SFX packs, the 50-meme pack, disintegrating emoji: the user reruns the fixed `tools/windows/get_memes.bat` (needs Deno + current yt-dlp; writes memes_raw\download_log.txt).
- **Scripts read as AI:** across EP16–35, "Forget X" in 7 eps, "Here's the problem/catch" 6, a "like a..." simile in 10, same hook / to-be-fair / catch / pun-closer shape every time. Fix in S5+ scripts before VO; see the reply of 2026-12-12.
- **2026-12-12 (evening): Scene Mechanics reference analysis → template v3.** The user put 20 Scene Mechanics Shorts in Drive `SceneMechanics_Refs` (another creator's work: analysed in scratch only, never committed). Measured:
  - **Opening:** 17/20 let the movie play first and the narrator starts at **~3–5 s** (median 3.3 s); the 3 that "start at 0" open on movie dialogue, not narration. → open with ~2.5–3 s of movie with its own sound, then narrate.
  - **Pace:** 1.9–2.6 words/s with gaps where the movie plays between lines (EP16's take is ~3 words/s wall to wall). Runtime 55–90 s, ~45 s of it narration.
  - **Cuts:** the picture changes every ~1.4 s (sm08: 44 cuts/61 s, sm17: 60/90 s). Freeze frames are rare. Our v2 pilots had 8–10 s stretches on one frozen frame: the biggest visual tell.
  - **Captions:** ONE word at a time, white heavy caps with outline, at the bottom of the movie window. Numbers as digits.
  - **Memes = literal cutaways on the spoken word**, every ~3–6 s: (a) a big centred photo/clip covering ~80% of the window ("comparison" → SpongeBob reading, "88,000 tons" → a photo of the carrier, "palms" → burning hands, "Avengers" → the Avengers table); (b) a full-window reaction clip for ~1 s right after the first wow (Kevin Hart "who?"); (c) a keyed streamer/reaction person standing on the bottom-left edge, ~half the window, for 2–4 s while the movie runs, with their audio. Hard cuts in and out, no fades, no borders, no tilt.
  - **Numbers:** plain white/colour bold text on the object + a red curved arrow. Diagrams/real-world photos (Eddie Hall deadlifting for "1,100 lb") do the explaining.
  - **Script voice:** starts with a gut reaction ("What the hell is Dom on?", "Bro, that's not how air brakes work."), short sentences, swearing, pop-culture jabs ("brakes from Temu"), a real person/object for scale, "Possible? Sure. Would I bet my life on it? Nah." Persona title "ENGINEERING STUDENT REACTS TO".
- **Template v3:** captions one word at a time (Montserrat 900, 84 px, 9 px stroke); meme `corner: 'inset'` (big centred card, hard cut) and `'full'` (fills the box); keyed `.webm` in `bl`/`br` stands on the box's bottom edge (scale up to 0.62); `ClipRef.rate` (slow motion, so a 1–2 s clip can carry a 3–4 s line). EP16/EP26 rebuilt: cut every 2–4 s, ≤1 short freeze per math point, movie-audio breaks with reaction memes, Drive cutaway photos (`epNN/assets/*.jpg`) on the spoken word.
- **Memes now in the repo** (from the user's `memes_raw` on Drive, the 50-pack keyed with `tools/key_greenscreen.py`): `laughing_woman` (pack 20.0 s), `kid_shocked` (334.0), `facepalm_walkaway` (338.0), `laughing_duo` (414.4), `mourinho_no_comment` (296.1, "I prefer really not to speak"). Pack transcript says which clips have usable audio; others are unusable (off-colour dialogue, politicians, Chinese subtitles). Raw packs (50-pack 48 MB, voximir/thinkmedia SFX WAVs) stay on Drive, not in git. pack_reregy is private on YouTube (dropped from the .bat).
- **Gemini TTS from the cloud (planned):** generativelanguage.googleapis.com is reachable from the "physics-nerd" environment. The user adds their Google AI Studio key as a **Network secret** on that environment (host `generativelanguage.googleapis.com`, header `x-goog-api-key`), never in chat; a new session picks it up. Then voices can be generated line by line (Fenrir + the style prompt from the v2 docs) with real gaps between lines, instead of one wall-to-wall take.
- **Glitch check is mandatory after every render** (`signalstats` single-frame YAVG spikes, then look at each flagged frame): the tiled-page Chrome glitch can still hit a random frame (EP16 v3 frame 99, moving footage). Fix one bad frame without a full re-render: `npx remotion still epNN fix.png --frame=N` then ffmpeg `overlay=enable='eq(n\,N)'` with `-c:a copy`. Pillars and hard cuts in the movie also get flagged: compare with the source clip.
