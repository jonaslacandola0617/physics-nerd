How the V4 timelines (`studio/src/episodes/epNNv4.ts`) were made: `plan.txt` (shots and on-screen extras per script line, `@word` = the spoken word they start on),
`arrows.json` (arrow positions placed by eye) and `build.py`, which joins them with the ElevenLabs word times. The scripts use temporary paths from the
session that ran them (S = scratch folder with words.json from `episodes/vo_aaron/`), so edit the .ts files directly for small changes.
`studio/v4-stills.mjs OUT_DIR SCALE ep32v4[:frame,frame]` renders still frames for checking.
