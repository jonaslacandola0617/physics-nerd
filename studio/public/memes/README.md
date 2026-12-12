# Meme cut-ins

Green screens go here **pre-keyed** as alpha WebM (`tools/key_greenscreen.py SRC NAME --start S --dur D`);
transparent stickers as PNG/WebP; cutaway photos go in `public/epNN/assets/`. Only reference files that exist.

Keyed reactions: `nick_young`, `laughing_dog`, `loading_lag`, `laughing_woman`, `kid_shocked`, `facepalm_walkaway`,
`laughing_duo`, `mourinho_no_comment` ("I prefer really not to speak").

How Scene Mechanics uses memes (see PROJECT_STATUS, reference analysis), and our rules:
- **Literal on the word**: a photo/clip of exactly what the narrator just said, `corner: 'inset'`, 1.0–1.4 s, hard cut.
- **Reaction person**: keyed `.webm` in `bl`/`br` (stands on the bottom edge), `scale` 0.4–0.62, 1.5–2.5 s, best on a
  `play` beat (movie audio, no narration) with the meme's own audio at about -2 to -10 dB.
- **Full-window reaction** (`corner: 'full'`) for ~1 s right after the first wow, at most once.
- One meme or cutaway every ~5–8 s; never on top of an `arrow`.
