# Meme cut-ins

Green screens go here **pre-keyed** as alpha WebM (`tools/key_greenscreen.py SRC NAME --start S --dur D`);
transparent stickers as PNG/WebP; cutaway photos go in `public/epNN/assets/`. Only reference files that exist.

Keyed reactions: `nick_young`, `laughing_dog`, `loading_lag`, `laughing_woman`, `kid_shocked`, `facepalm_walkaway`,
`laughing_duo`, `mourinho_no_comment` ("I prefer really not to speak").

Added 2026-12-18 (from the user's second get_memes.bat run; keyed alpha WebM unless noted):
- Streamer and face reactions (stand on the bottom edge, big): `speed_shocked` (hand on chin, then shocked, 12 s, the
  one Scene Mechanics uses most), `speed_laughing` (laughs then leans back), `speed_laugh_chair` (falls back in the
  chair), `flight_woah` (FlightReacts "woah woah"), `guy_hands_on_head` (shocked, both hands on head), `hart_what`
  (Kevin Hart "WHAT?!"), `roll_safe_think` (taps head: smart idea), `rock_eyebrow`, `owen_wow` ("wow" with newspaper),
  `okay_guy` (smiling "okay"), `cena_are_you_sure` (John Cena "are you sure about that?").
- Dancing cut outs: `drake_dance`, `mrbean_dance`, `coffin_dance` (the end of someone or something).
- Full window clips (MP4, `corner: 'full'`, with their own audio): `squidgame_cheer`, `scott_no_god_please_no`,
  `coyote_boulder_flat` (flattened by a boulder), `speed_cover_mouth` (Speed covers his mouth), `family_vin`
  (low res, keep short).
- SFX: `sfx/bruh.wav`.
Not usable from that run: the "shaq_explain" search found a video game character; the Kai Cenat searches found other
people. The .bat now retries those with new search words.

How Scene Mechanics places memes (rescanned 2026-12-18 from 20 of their videos, 1 fps frame sheets + transcripts).
The old rules here (one meme every 5 to 8 s, reactions only on silent beats, small corner reactions) were too sparse:
the user rejected EP16/EP26 partly for that. Our EP16 had 4 memes in 56 s; theirs average 10 to 15 per minute.
- **Density:** a new meme or cutaway every 3 to 5 s, the first one by 3 to 5 s in. Memes run UNDER the narration
  (it never stops for them); they are not saved for silent beats.
- **Literal cutaway on the word (about half of all memes):** the exact thing just said, cut in hard on that word for
  1 to 2 s. Either the whole window (Professor X on "professor", Newton on "Newton's", Kevin Hart on "Hart",
  John Cena on "John", Thanos on "Thanos") or a big card covering 60 to 80% of the window over the movie
  (battery, wiring, bowling ball, hockey puck, burning hands on "palms"). Several cards can stack in a grid while
  a list is read (AoT: tanks, reels, blades, cables).
- **Keyed streamer reaction:** a cut out streamer (Speed, Kai Cenat style) standing on the bottom edge, bottom left or
  centre, BIG (40 to 55% of the window width), staying 3 to 12 s while the clips keep cutting behind them and
  other overlays (numbers, speedometer, Tom and Jerry) appear on top. Muted or very low under narration.
  Swapping to a different reaction pose on the punch word is common.
- **Full window meme clip:** replaces the footage for 1 to 3 s (Squid Game crowd, Michael Scott "please no", Tom and
  Jerry pancake, "FAMILY" Vin Diesel). Plays its own audio only when it lands in a narration gap.
- **Stickers and text gags:** "REJECTED" stamp, "log out", fake newspaper, a number in big type over the meme.
- **Ending:** the last line gets a punchline meme (chiropractor "appointment", Drake format, Baymax nurse).
- Hard cuts in and out, no fades, no borders, no tilt. Never cover an arrow or a maths graphic with a card.
