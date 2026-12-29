# V4 edit plan: EP16-35 (2026-12-29)

Shot plan for `SCRIPTS_V4.md`, in posting order. Every clip was looked at one frame per second, and every range below was
checked against the real clip length. `V4_EDIT_PLAN.json` is the same plan for the build step.
**This is a plan, not finished timelines.** `studio/src/episodes/epNN.ts` needs word timings, so those get written once the
voice exists. Seconds for the voice are estimates (2.5 words a second). No voice was made, nothing was rendered, and the
current timelines, renders, `schedule.json`, YouTube and Facebook were not touched.

## Needs an answer before the voice is recorded
1. **EP29, last line is wrong for the movie.** It says the plan was to crash. In our own clip they plan to use magnets; crashing
   was the backup.
2. **EP20, "They walked".** No clip shows them walking. Send a new cut, or accept a boots photo.
3. **EP26, "Everyone's cheering"** and **EP27, "People are RUNNING up there".** No clip shows either.
4. **EP18, the opening.** `01-hang` starts with the van already touching the water. A longer cut would fix it.
5. **EP31, "splits perfectly down the middle".** The clips show a blast and a ring, never two halves.
6. **EP33, "Look at the edge".** The named clip is a face close-up, so another shot is used. It is dark but it works.

## Rules used
- Film moments: movie sound, nothing on top.
- Voice lines: a new shot, photo, number or arrow about every 2 seconds on average (counted per episode below).
- 9 to 15 photos, labels and arrows per episode. The request was about 6 to 10, so drop the weakest first if a cut feels busy.
- No reaction faces in any episode. One is allowed; none was needed.
- Labels stay in the top third (y 18-34), captions stay at the bottom, and nothing else goes below y 60. That prevents the overlap seen
  in EP19, 29, 32 and 33. Two labels never share the screen; when two cues are close, the first one ends early.
- Photos sit in the centre at about 80% width for 1 to 2 s, starting on the word shown.
- `[directions]` and `(picture: ...)` are left out of captions. `(picture: ...)` must also be left out of the text sent to ElevenLabs.
- Voice gets volume changes only. Renders go to `renders/epNN_v4.mp4`.

## Photos
Existing ones are named without "new:". Ones marked `new:` still have to be found (list under each episode). I found no written photo
licence rule in the repo, so the proposal is: free for commercial use (Pexels, Unsplash, Pixabay, NASA, public domain), with the source link
written down next to the file. EP20's black hole image needs a credit (EHT, CC BY 4.0).

## Voice budget
All 20 scripts are 10,733 characters including the directions. One line fixed later costs only that line.

## Status
| Episode | Length | On-screen extras | Ready for the voice? |
|---|---|---|---|
| EP32 Mission: Impossible, the Burj climb (4 January) | ~52 s | 11 | Yes |
| EP30 The Dark Knight, catching Rachel (6 January) | ~46 s | 13 | Yes |
| EP21 Indiana Jones, the nuke fridge (8 January) | ~44 s | 12 | Yes |
| EP22 The Matrix, the bullet dodge (11 January) | ~47 s | 11 | Yes |
| EP34 X-Men, Quicksilver's kitchen (13 January) | ~48 s | 13 | Yes |
| EP18 Inception, the van (15 January) | ~44 s | 11 | Yes; the opening clip should be recut |
| EP19 Pacific Rim, the ship (18 January) | ~47 s | 10 | Yes |
| EP20 Interstellar, the giant wave (20 January) | ~50 s | 13 | Yes, if the boots photo is fine for "walked" |
| EP23 Spider-Man, the ferry (22 January) | ~48 s | 10 | Yes |
| EP24 Star Wars, the asteroid field (25 January) | ~43 s | 9 | Yes |
| EP25 Fast & Furious 6, the runway (27 January) | ~44 s | 12 | Yes |
| EP26 Speed, the bus jump (29 January) | ~46 s | 14 | Yes, if a crowd photo is fine for "cheering" |
| EP27 Avengers: Age of Ultron, the flying city (1 February) | ~45 s | 10 | Yes, but nobody is shown running |
| EP28 Gravity, letting go (3 February) | ~41 s | 10 | Yes |
| EP17 Iron Man 2, the suitcase suit (5 February) | ~47 s | 12 | Yes |
| EP29 F9, the car in space (8 February) | ~51 s | 13 | **No: fix the last line first** |
| EP16 Furious 7, the skyscraper jump (10 February) | ~51 s | 13 | Yes |
| EP31 Armageddon, the nuke (12 February) | ~47 s | 12 | Yes, but the split isn't shown |
| EP33 Titanic, the door (15 February) | ~51 s | 15 | Yes |
| EP35 Die Hard 2, the lighter (17 February) | ~50 s | 12 | Yes |

## EP32 Mission: Impossible, the Burj climb (4 January)

About 52 s. Something new every 1.9 s of narration. Photos: 5, of which 4 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `04-desert` 8.5-11.5 | movie sound, nothing on top | 3 s: he steps out onto the ledge (04-desert) |
| 2 | VOICE | ~2.3 | `04-desert` 11.5-15.5 | zoom: slow push to the drop | No. Nope. Go back inside. |
| 3 | VOICE | ~8.7 | `01-slap` 0-2.4<br>`02-hang` 0-4.1 | photo gecko-foot.jpg on "pads"; new:climbing-wall-of-glass.jpg (plain tall glass facade) on "glass"; num:"STANFORD, 2014" on "Stanford" | The gloves are the believable part. Stanford made climbing pads like that, and a guy really went up a glass wall. |
| 4 | VOICE | ~3.9 | `04-desert` 0-4.5 | new:dusty-window.jpg (finger mark in window dust) on "desert" | Clean glass, though. This building is in a desert. |
| 5 | FILM | 2.0 | `01-slap` 5-7 | movie sound, nothing on top | 2 s: he throws a glove away (01-slap) |
| 6 | VOICE | ~5.9 | `01-slap` 7-9.7<br>`03-climb` 20-22 | num:"1 GLOVE LEFT" on "HALF" | One glove died, so he threw it away. That was HALF the plan, man. |
| 7 | VOICE | ~4.7 | `03-climb` 22-27 | arrow:to his bare hand on "sweaty" | Now it's one glove and one sweaty hand. On a window. |
| 8 | VOICE | ~5.9 | `05-glove` 2-6<br>`05-glove` 10.5-12.5 | arrow:straight down along the arm on "down"; new:laundry-on-a-line.jpg on "laundry" | And those pads grip when you pull straight down. He's swinging around like laundry. |
| 9 | FILM | 2.0 | `05-glove` 7-9 | movie sound, nothing on top | 2 s: his legs kicking (05-glove) |
| 10 | VOICE | ~6.3 | `06-swing` 6-10 | arrow:to the window frame on "frame" | Now he's jumping for the window. And he hits the frame. Of course he does. |
| 11 | VOICE | ~7.1 | `02-hang` 1-4.1<br>`06-swing` 1.2-4<br>`06-swing` 11-14 | num:"REALLY HIM (ON A CABLE)" on "building"; new:empty-chair.jpg on "sit" | Worst part? Tom Cruise really hung off that building. For a movie. I need to sit down. |

**Notes**
- The scene has the glove dying, the throw and the frame hit: all three jokes match the picture.
- "Really hung off that building" is true, but he was on a cable. The small label keeps it honest.

**Photos to find:** climbing-wall-of-glass.jpg (plain tall glass facade), dusty-window.jpg (finger mark in window dust), laundry-on-a-line.jpg, empty-chair.jpg

## EP30 The Dark Knight, catching Rachel (6 January)

About 46 s. Something new every 1.6 s of narration. Photos: 5, of which 3 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-catch` 0-3 | movie sound, nothing on top | 3 s: Rachel goes out the window, Batman dives (01-catch) |
| 2 | VOICE | ~3.9 | `03-cape` 1.5-5 | num:"2 PEOPLE FALLING" on "two" | He jumped too. Great. Now there's two of them. |
| 3 | VOICE | ~7.5 | `03-cape` 6-10.7 | arrow:to the open cape on "opens"; num:"~40 MPH" on "forty" | Okay, the cape opens. That helps. Let's be nice and say they're down to forty miles an hour. |
| 4 | FILM | 2.0 | `01-catch` 4.3-6.3 | movie sound, nothing on top | 2 s: they hit the taxi (04-impact) |
| 5 | VOICE | ~5.1 | `04-impact` 0-1<br>`02-roof` 0-3 | photo taxi.jpg on "taxi"; stamp:"SAVED (BY A CAR)" on "CAR" | Into a taxi. He saved her from the street with a CAR. |
| 6 | VOICE | ~8.7 | `03-cape` 8-10.7<br>`02-roof` 1-4 | num:"40 to 0 IN 1 FOOT" on "Forty"; num:"50+ G" on "fifty"; photo flattened-metal.jpg on "crash" | Forty to zero in about a foot of roof is over fifty G's. He basically hugged her through a car crash. |
| 7 | VOICE | ~4.3 | `05-driver` 0-2<br>`04-impact` 0-1 | new:spilled-coffee.jpg on "coffee" | And look at the driver. He was drinking his coffee. |
| 8 | FILM | 2.0 | `02-roof` 3-5 | movie sound, nothing on top | 2 s: Rachel and Batman on the roof (02-roof) |
| 9 | VOICE | ~4.3 | `02-roof` 5-10 | arrow:to her hair on "Hair's"; new:office-chair.jpg on "chair" | She's fine. Hair's fine. My back hurts from my chair. |
| 10 | VOICE | ~5.1 | `03-cape` 0-3<br>`01-catch` 0-2.5 | arrow:up at the window on "upstairs"; new:party-guests-with-champagne.jpg on "guests" | Hang on. The Joker's still upstairs. With all the guests. Batman? Buddy? |

**Notes**
- `04-impact` is only 1.0 s long, so the 2 s film moment uses `01-catch` 4.3-6.3 (same crash, longer).
- There is no clip of the Joker or the guests. The last line plays over the broken window plus a photo.
- These clips are very dark. Labels must be bright; check them on a phone.

**Photos to find:** spilled-coffee.jpg, office-chair.jpg, party-guests-with-champagne.jpg

## EP21 Indiana Jones, the nuke fridge (8 January)

About 44 s. Something new every 1.9 s of narration. Photos: 7, of which 2 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `02-fridge` 1-4 | movie sound, nothing on top | 3 s: Indy climbs into the fridge (02-fridge) |
| 2 | VOICE | ~4.3 | `02-fridge` 3-6 | photo fridge-1950s.jpg on "fridge"; photo mushroom-cloud.jpg on "bomb" | There's a nuclear bomb outside, and he's emptying the fridge. |
| 3 | VOICE | ~5.9 | `02-fridge` 4-7 | arrow:to the LEAD LINED plate on "lead"; stamp:"I'LL ALLOW IT" on "allow" | Fine. It's lead lined. That would block some of the radiation. I'll allow it. |
| 4 | FILM | 2.5 | `01-launch` 1.3-3.8 | movie sound, nothing on top | 2.5 s: the fridge flies past the car (01-launch) |
| 5 | VOICE | ~2.7 | `01-launch` 3-5 | arrow:to the fridge in the sky on "passed" | The fridge just passed a car! |
| 6 | VOICE | ~8.7 | `03-blast` 7-15 | num:"~9 G: PILOTS BLACK OUT" on "nine"; photo fighter-jet (ep26/fighter-jet.jpg) on "pilots"; new:vegetable-drawer.jpg on "vegetable" | Fighter pilots start blacking out around nine G's. This is way past that, and his seat belt is a vegetable drawer. |
| 7 | FILM | 2.0 | `01-launch` 7-9 | movie sound, nothing on top | 2 s: the fridge slams and tumbles (04-tumble) |
| 8 | VOICE | ~4.3 | `04-tumble` 0-3.7 | photo smoothie.jpg on "smoothie"; new:drinking-straw.jpg on "straw" | Now it's bouncing. He's a smoothie. Somebody bring a straw. |
| 9 | VOICE | ~2.7 | `05-cloud` 0-3 | photo fedora.jpg on "hat" | He's fine. He's got his hat. |
| 10 | VOICE | ~7.9 | `05-cloud` 0-6 | zoom: slow push to Indy and the cloud; arrow:to the cloud on "cloud" | And now he's just standing there, looking at the mushroom cloud. Sir. That's the part the fridge was FOR. |

**Notes**
- The cue "Indy climbs into the fridge" isn't in the clip: he empties it. That suits the first line, so nothing is lost.
- `04-tumble` has no fridge in it (dust, then Indy crawling). The crash moment uses `01-launch` 7-9, where the fridge hits the ground.
- 9 G is about where trained pilots in G-suits struggle; people without training pass out nearer 5. The line is fair as written.

**Photos to find:** vegetable-drawer.jpg, drinking-straw.jpg

## EP22 The Matrix, the bullet dodge (11 January)

About 47 s. Something new every 1.9 s of narration. Photos: 4, of which 2 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `03-shot` 4-7 | movie sound, nothing on top | 3 s: the agent fires, Neo leans back (03-shot) |
| 2 | VOICE | ~3.9 | `03-shot` 0-2<br>`06-look` 0-3.4 | num:"SIMULATION. YES." on "simulation" | I know it's a simulation. Let me have this. |
| 3 | VOICE | ~8.3 | `03-shot` 2-5<br>`01-dodge` 0-4 | num:"BULLET: 18 MS" on "eighteen"; num:"YOUR BRAIN: 200 MS" on "two"; new:human-brain-model.jpg on "brain" | That bullet crosses the roof in about eighteen milliseconds. Your brain needs around two hundred to notice a loud noise. |
| 4 | VOICE | ~3.9 | `01-dodge` 4-7 | zoom: push on Neo's face | So right now, Neo should still be thinking, huh. |
| 5 | FILM | 2.5 | `04-bullets` 0.5-3 | movie sound, nothing on top | 2.5 s: bullets rippling past (04-bullets) |
| 6 | VOICE | ~7.1 | `01-dodge` 5-9.5 | arrow:down through his heels on "feet"; num:"BALANCE POINT" on "heels" | And look at his feet. Everything he owns is behind his heels. What's holding him up? Confidence? |
| 7 | VOICE | ~6.7 | `04-bullets` 0.5-5 | photo plank.jpg on "home"; new:man-fallen-on-floor.jpg on "floor" | Try it at home. You'll be on the floor before your arms do the cool thing. |
| 8 | FILM | 2.0 | `05-fall` 0.5-2.5 | movie sound, nothing on top | 2 s: Neo drops onto the roof (05-fall) |
| 9 | VOICE | ~2.7 | `05-fall` 3-6.6 | arrow:down on "Gravity" | There it is. Gravity remembered him. |
| 10 | VOICE | ~7.1 | `05-fall` 1.9-3.5<br>`05-fall` 4-6.6 | arrow:to the bullet mark on "hit"; photo limbo.jpg on "limbo" | And after all that, he STILL got hit. Best limbo of all time, and it didn't work. |

**Notes**
- Facts and picture agree: `05-fall` even shows the bullet mark at about 2 s, right for "he STILL got hit".
- 200 ms is the usual figure for seeing something. For a sound it's nearer 150 ms. The point still holds.

**Photos to find:** human-brain-model.jpg, man-fallen-on-floor.jpg

## EP34 X-Men, Quicksilver's kitchen (13 January)

About 48 s. Something new every 1.9 s of narration. Photos: 7, of which 6 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-stroll` 6-9 | movie sound, nothing on top | 3 s: Quicksilver tastes the flying food (01-stroll) |
| 2 | VOICE | ~3.5 | `02-poke` 0-3 | arrow:to the muzzle flash on "shooting"; photo soup.jpg on "soup" | People are shooting and he's trying the soup. |
| 3 | VOICE | ~8.3 | `03-walls` 9-14<br>`03-walls` 14-19.6 | num:"THOUSANDS OF MPH" on "thousands"; new:restaurant-kitchen.jpg on "kitchen" | For bullets to hang there like that, he has to move at thousands of miles an hour. In a kitchen. |
| 4 | VOICE | ~4.3 | `04-guards` 7-11 | num:"SONIC BOOM" on "sonic"; new:stack-of-plates.jpg on "plates" | That's several sonic booms. Indoors. Next to the good plates. |
| 5 | FILM | 2.0 | `02-poke` 5-7 | movie sound, nothing on top | 2 s: he moves a guard's arm (02-poke) |
| 6 | VOICE | ~5.9 | `04-guards` 2-6 | arrow:to his hand on the guard on "touch"; new:dented-car-door.jpg on "accident" | No, don't touch the guard. At that speed, a poke is a car accident. |
| 7 | VOICE | ~4.3 | `04-guards` 12-16 | new:skeleton-model.jpg on "skeleton" | He just rearranged a man's whole skeleton for a joke. |
| 8 | FILM | 2.0 | `05-snap` 2.5-4.5 | movie sound, nothing on top | 2 s: the guards go flying (05-snap) |
| 9 | VOICE | ~7.9 | `01-stroll` 1-6 | arrow:to the headphones on "headphones"; new:cassette-player.jpg on "song" | And wait. He's got headphones on. The whole room is frozen, but the song is playing at normal speed? |
| 10 | VOICE | ~7.1 | `01-stroll` 5-9.5<br>`04-guards` 8-11 | new:cassette-tape.jpg on "tape"; stamp:"TAPE: 1x  HIM: 1000x" on "fast" | The tape isn't fast. HE'S fast. I believed everything else, and the tape is what broke me. |

**Notes**
- Whisper hears "Time in a Bottle" in `01-stroll`. The film moment and the last joke use that shot, so a music claim is possible. The original video used the same clip.
- One person moving makes one long boom, not several. It's a joke, but a physics viewer may comment. Your call.

**Photos to find:** restaurant-kitchen.jpg, stack-of-plates.jpg, dented-car-door.jpg, skeleton-model.jpg, cassette-player.jpg, cassette-tape.jpg

## EP18 Inception, the van (15 January)

About 44 s. Something new every 1.8 s of narration. Photos: 7, of which 4 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 2.5 | `01-hang` 0-2.5 | movie sound, nothing on top | 3 s: the van falls past the bridge (01-hang) |
| 2 | VOICE | ~4.3 | `04-fall` 0-2<br>`04-fall` 4-6 | photo nap.jpg on "wake"; photo car-crash (ep26/crash-barrier.jpg) on "accident" | So the plan to wake up is... a car accident. |
| 3 | VOICE | ~7.9 | `02-zerog` 0-6 | num:"FREE FALL = WEIGHTLESS" on "weightless"; new:parabolic-flight.jpg (NASA, public domain) on "floating" | I'll give Nolan this one. When the van falls, everyone inside is weightless. So the floating hotel makes sense. |
| 4 | FILM | 2.5 | `02-zerog` 4-6.5 | movie sound, nothing on top | 2.5 s: the crew floating (02-zerog) |
| 5 | VOICE | ~3.5 | `02-zerog` 6.8-10 | new:grocery-bags.jpg on "groceries" | Look at them. Peaceful. Tied up like groceries. |
| 6 | VOICE | ~5.9 | `01-hang` 0-2.5<br>`04-fall` 0-4 | num:"REAL FALL: ~2 S" on "two"; new:hourglass.jpg on "half" | That real drop takes about two seconds. Nolan makes it last half the movie. |
| 7 | FILM | 2.0 | `03-impact` 0.5-2.5 | movie sound, nothing on top | 2 s: the splash (03-impact) |
| 8 | VOICE | ~7.5 | `03-impact` 2.5-5.7<br>`04-fall` 6-7.5 | num:"40 MPH" on "forty"; photo belly-flop.jpg on "move" | And that's water at forty miles an hour. At that speed, water doesn't move over. It hits back. |
| 9 | VOICE | ~1.9 | `02-zerog` 8-11 | num:"NOBODY BRACED" on "braced" | Nobody braced. They're ASLEEP. |
| 10 | VOICE | ~6.3 | `05-wake` 0-4.7 | new:alarm-clock.jpg on "Mondays" | Then they wake up underwater, totally calm. I wake up worse than that on Mondays. |

**Notes**
- `01-hang` doesn't show the van falling past the bridge. It is 2.5 s long and starts with the nose already at the water. A longer cut from the trimmed scene file would fix the opening.
- The zero gravity clip shows sleeping faces and tied hands, not the floating hotel crew. "Tied up like groceries" works; "look at them floating" is weaker than it reads.
- The photo `ambulance.jpg` isn't needed any more.

**Photos to find:** parabolic-flight.jpg (NASA, public domain), grocery-bags.jpg, hourglass.jpg, alarm-clock.jpg

## EP19 Pacific Rim, the ship (18 January)

About 47 s. Something new every 1.8 s of narration. Photos: 7, of which 5 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `03-ship` 1.5-4.5 | movie sound, nothing on top | 3 s: Gipsy walks in dragging the ship (03-ship) |
| 2 | VOICE | ~3.5 | `03-ship` 3.5-6 | new:rowing-boat.jpg on "boat"; new:boxing-gloves.jpg on "fist" | He brought a boat. To a fist fight. |
| 3 | VOICE | ~5.5 | `03-ship` 9-11.3<br>`03-ship` 6-8 | zoom: slow push on the ship | Coolest shot in the movie. I hate that I have to do this. |
| 4 | VOICE | ~10.7 | `03-ship` 4-9<br>`03-ship` 0-2.5 | new:empty-cardboard-box.jpg on "box"; arrow:along the whole bottom on "bottom"; arrow:to the one hand on "hand" | A ship is a big hollow box. It's built for water to hold up the whole bottom at once. Not for one hand on the end. |
| 5 | FILM | 2.4 | `01-swing` 0-2.4 | movie sound, nothing on top | 2.5 s: the swing (01-swing) |
| 6 | VOICE | ~7.1 | `02-held` 0-2<br>`03-ship` 6-8 | new:ss-schenectady-1943.jpg (public domain) on "cracked" | Real ships have cracked in half just tied up at the dock. Nobody was even swinging them. |
| 7 | VOICE | ~4.7 | `01-swing` 0-2.4<br>`03-ship` 9.5-11 | arrow:to the end he holds on "front" | So he winds up, he swings, and he's holding... the front. |
| 8 | FILM | 2.0 | `03-ship` 11.3-13.3 | movie sound, nothing on top | 2 s: the hit (03-ship, last part) |
| 9 | VOICE | ~3.9 | `03-ship` 12-14.5 | photo baseball-bat.jpg on "bat"; photo crushed-can (ep17/crushed-can.jpg) on "soda" | It's a baseball bat made of a soda can. |
| 10 | VOICE | ~3.9 | `03-ship` 9.5-11<br>`03-ship` 3-4 | new:man-filling-out-form.jpg on "form" | And somewhere, there's a captain filling out a form. |

**Notes**
- Only about 10 different seconds of ship footage exist, so shots repeat. The photos carry the middle.
- The "holding the front" joke looks right: the raised end is in his hand and the funnel is at the low end.
- SS Schenectady (1943) cracked at the dock, so that line is true.

**Photos to find:** rowing-boat.jpg, boxing-gloves.jpg, empty-cardboard-box.jpg, ss-schenectady-1943.jpg (public domain), man-filling-out-form.jpg

## EP20 Interstellar, the giant wave (20 January)

About 50 s. Something new every 1.7 s of narration. Photos: 5, of which 5 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.5 | `01-waves` 0-3.5 | movie sound, nothing on top | 3 s: "Those aren't mountains." (01-waves) |
| 2 | VOICE | ~3.1 | `01-waves` 3.5-5.3 | arrow:to the "mountains" on "still" | Then why are we still standing here? |
| 3 | VOICE | ~6.3 | `03-rolling` 13-16.4<br>`01-waves` 1-3 | num:"1 HOUR = 7 YEARS" on "hour"; new:calendar-pages.jpg on "years"; new:muddy-boots-walking.jpg on "WALKED" | An hour on this planet is seven years at home. They walked. They WALKED, man. |
| 4 | VOICE | ~7.5 | `03-rolling` 0-5 | new:black-hole-image.jpg (EHT, CC BY 4.0) on "black"; arrow:up the wave on "bulge" | The wave is fair, though. A black hole that big really could pull an ocean into a bulge. |
| 5 | FILM | 2.5 | `02-wall` 0-2.5 | movie sound, nothing on top | 2.5 s: the wave rises (02-wall) |
| 6 | VOICE | ~10.7 | `02-wall` 2.5-8<br>`03-rolling` 1-5 | num:"4,000 FT" on "four"; num:"2,000+ PSI" on "two"; new:car-tire-gauge.jpg on "tire" | That's about four thousand feet of water. Under it, the pressure is over two thousand pounds on every square inch. Your car tire has thirty five. |
| 7 | VOICE | ~3.9 | `04-lift` 2-5 | arrow:under the wave on "under" | So the only plan is, don't be under it. |
| 8 | FILM | 2.0 | `05-over` 0-2 | movie sound, nothing on top | 2 s: the ship tumbles off the back (05-over) |
| 9 | VOICE | ~1.5 | `04-lift` 11-13 | num:"ALIVE" on "alive" | Okay. They're alive. |
| 10 | VOICE | ~8.7 | `05-over` 2-3.6<br>`06-drain` 0-1.3<br>`04-lift` 14-17 | num:"7 YEARS AN HOUR" on "seven"; new:people-waiting-bus-stop.jpg on "bus" | And now they have to wait for the engine to dry. At seven years an hour. I've had shorter bus rides. |

**Notes**
- "They walked" isn't in any clip. It needs a new cut of them wading, or the boots photo stands in.
- `06-drain` has black bars top and bottom and jumps to Cooper shouting after about 1.4 s. It needs a cropped copy.
- `05-over` shows the ship's nose, then a dark blur. It doesn't clearly read as tumbling off the back.

**Photos to find:** calendar-pages.jpg, muddy-boots-walking.jpg, black-hole-image.jpg (EHT, CC BY 4.0), car-tire-gauge.jpg, people-waiting-bus-stop.jpg

## EP23 Spider-Man, the ferry (22 January)

About 48 s. Something new every 1.9 s of narration. Photos: 6, of which 5 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-hold` 0-3 | movie sound, nothing on top | 3 s: Peter holds both halves (01-hold) |
| 2 | VOICE | ~2.7 | `01-hold` 3-6 | arrow:to both arms on "boat" | Kid. Let go of the boat. |
| 3 | VOICE | ~7.5 | `02-wide` 0-3<br>`01-hold` 0-2 | num:"THOUSANDS OF TONS" on "thousands"; new:broken-jacket-zipper.jpg on "zipper" | That ferry weighs thousands of tons, and he's holding it shut like a jacket with a broken zipper. |
| 4 | FILM | 2.5 | `03-webs` 0-2.5 | movie sound, nothing on top | 2.5 s: webs straining (03-webs) |
| 5 | VOICE | ~5.9 | `03-webs` 2-4<br>`02-wide` 13-15.1 | arrow:to where the web is stuck on "stuck"; new:ferry-railing.jpg on "Railings"; photo velcro.jpg on "Paint" | Say the webs are strong enough. What are they stuck to? Railings. Benches. Paint. |
| 6 | VOICE | ~4.7 | `03-webs` 4-8 | new:lone-park-bench.jpg on "bench" | You didn't save the ferry. You're about to own a bench. |
| 7 | VOICE | ~8.7 | `02-wide` 1-3<br>`02-wide` 4-7 | arrow:to the water pouring in on "WATER" | And the boat is open down the middle. Webs don't stop WATER. That's the one thing a boat has to do. |
| 8 | FILM | 2.0 | `04-ironman` 2-4 | movie sound, nothing on top | 2 s: Iron Man flies in (04-ironman) |
| 9 | VOICE | ~1.5 | `04-ironman` 2.5-4 | zoom: push on Iron Man | Good. An adult. |
| 10 | VOICE | ~9.9 | `04-ironman` 2-4<br>`02-wide` 0-1<br>`05-tony` 0-2.9 | new:welding-sparks.jpg on "welds"; new:leaky-sink.jpg on "sink" | Tony pushes it closed and welds it. Then he yells at a teenager. I know that man. That's my dad with a leaky sink. |

**Notes**
- No clip shows Tony pushing the ferry closed or welding it. The photo covers "welds".
- `05-tony` is only 2.9 s for a line of about 9 s, so it plays slowed down and shares the line with two photos.

**Photos to find:** broken-jacket-zipper.jpg, ferry-railing.jpg, lone-park-bench.jpg, welding-sparks.jpg, leaky-sink.jpg

## EP24 Star Wars, the asteroid field (25 January)

About 43 s. Something new every 2.2 s of narration. Photos: 4, of which 3 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-field` 0-3 | movie sound, nothing on top | 3 s: the ship dives between rocks (01-field) |
| 2 | VOICE | ~3.1 | `01-field` 2-4.2 | arrow:circling the rocks on "crowded" | Why is it so crowded in here? |
| 3 | VOICE | ~9.1 | `03-ties` 0-5 | num:"~600,000 MILES APART" on "six"; new:earth-and-moon-to-scale.jpg (NASA, public domain) on "Moon" | In our asteroid belt, the big ones are around six hundred thousand miles apart. That's more than two trips to the Moon. |
| 4 | VOICE | ~7.5 | `04-surface` 3-9 | photo blindfold.jpg on "asleep"; new:space-probe.jpg (NASA, public domain) on "probes"; num:"12+ PROBES, 0 HITS" on "dozen" | You could fly through it asleep. NASA has sent over a dozen probes through, and nobody yelled once. |
| 5 | FILM | 2.5 | `03-ties` 8.3-10.8 | movie sound, nothing on top | 2.5 s: a fighter hits a rock (03-ties) |
| 6 | VOICE | ~5.9 | `03-ties` 11-15 | stamp:"FOUND ONE" on "found" | That guy found one. In real life, hitting a rock out there takes talent. |
| 7 | FILM | 2.0 | `05-odds` 2.2-4.2 | movie sound, nothing on top | 2 s: "Never tell me the odds." (05-odds) |
| 8 | VOICE | ~7.5 | `05-odds` 0-2.2<br>`04-surface` 0-3 | num:"3,720 TO 1" on "math"; new:raised-hand-classroom.jpg on "listens" | No, tell him. The robot did the math. Nobody EVER listens to the one who did the math. |
| 9 | VOICE | ~2.7 | `04-surface` 9.5-11.6 | zoom: slow push, then out on the last word | And yes, I'm taking that personally. |

**Notes**
- Han's line starts at about 2.4 s in `05-odds`, so the film moment is timed to it.
- Everything matches the picture. The clips are dark; keep labels bright.

**Photos to find:** earth-and-moon-to-scale.jpg (NASA, public domain), space-probe.jpg (NASA, public domain), raised-hand-classroom.jpg

## EP25 Fast & Furious 6, the runway (27 January)

About 44 s. Something new every 1.7 s of narration. Photos: 6, of which 5 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-runway` 1-4 | movie sound, nothing on top | 3 s: cars racing under the plane (01-runway) |
| 2 | VOICE | ~2.3 | `04-lights` 0-1.6 | arrow:down the runway on "runway" | How long is this runway? |
| 3 | VOICE | ~5.9 | `01-runway` 0-3<br>`03-endless` 5-9 | num:"100+ MPH x 13 MIN" on "thirteen" | The plane's doing over a hundred, and this fight goes on for thirteen minutes. |
| 4 | VOICE | ~5.9 | `03-endless` 0-5 | num:"20+ MILES" on "twenty"; num:"LONGEST REAL: ~3" on "three"; photo marathon.jpg on "more" | That's more than twenty miles of runway. The longest real ones are about three. |
| 5 | FILM | 2.5 | `03-endless` 9-11.5 | movie sound, nothing on top | 2.5 s: still on the runway (03-endless) |
| 6 | VOICE | ~4.7 | `03-endless` 12-16.3 | new:gas-station-at-night.jpg on "gas"; new:restroom-sign.jpg on "bathroom" | Still going. They've passed two gas stations. Somebody needs the bathroom. |
| 7 | FILM | 2.0 | `05-harpoon` 1-3 | movie sound, nothing on top | 2 s: harpoons into the plane (05-harpoon) |
| 8 | VOICE | ~7.1 | `05-harpoon` 4-9 | new:small-dogs-on-leashes.jpg on "dogs"; new:horse.jpg on "horse" | Now they've tied a few cars to it. That's a bunch of small dogs walking a horse. |
| 9 | FILM | 2.0 | `07-out` 0-2 | movie sound, nothing on top | 2 s: a car bursts out of the wreck (07-out) |
| 10 | VOICE | ~3.5 | `07-out` 2-4 | arrow:to the car in the flames on "nose" | And he drives out through the nose. Sure. |
| 11 | VOICE | ~4.7 | `07-out` 3-6.2 | num:"20+ MILES" on "Twenty"; new:lost-luggage-carousel.jpg on "bag" | Twenty miles, and somebody at that airport still lost my bag. |

**Notes**
- `05-harpoon` 2-4 is almost black. The film moment reads by sound more than picture; it may need brightening.
- `07-out` shows the car leaving the fire, not clearly "through the nose".
- 13 minutes at just over 100 mph is about 22 miles, so the sum is right.

**Photos to find:** gas-station-at-night.jpg, restroom-sign.jpg, small-dogs-on-leashes.jpg, horse.jpg, lost-luggage-carousel.jpg

## EP26 Speed, the bus jump (29 January)

About 46 s. Something new every 1.4 s of narration. Photos: 3, of which 2 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-jump` 2.5-5.5 | movie sound, nothing on top | 3 s: the bus leaves the ledge (01-jump) |
| 2 | VOICE | ~2.3 | `02-air` 0-1.5 | arrow:where a ramp would be on "ramp" | Hold on. Where's the ramp? |
| 3 | VOICE | ~7.5 | `03-road` 2-4<br>`03-road` 7-9<br>`05-gap` 4-7 | num:"FLAT" on "flat"; arrow:along the road on "Look"; arrow:up from the edge on "up" | The road is flat. Look at it. Flat. And the bus goes up like it heard good news. |
| 4 | FILM | 2.0 | `02-air` 0-2 | movie sound, nothing on top | 2 s: nose up in the air (02-air) |
| 5 | VOICE | ~7.9 | `04-edge` 0-1<br>`01-jump` 3-5.5<br>`02-air` 0-2 | num:"FRONT WHEELS: NOTHING UNDER THEM" on "front"; arrow:down at the nose on "DOWN" | The front wheels leave first. The back ones are still on the road. So the nose should go DOWN. |
| 6 | VOICE | ~7.1 | `03-road` 4-7<br>`05-gap` 6-12 | num:"70 MPH" on "seventy"; num:"50 FT = 0.5 S" on "fifty"; num:"4 FT DROP" on "drop"; photo crash-barrier.jpg on "concrete" | At seventy, that fifty foot gap takes half a second. That's a four foot drop. Into concrete. |
| 7 | FILM | 2.0 | `06-land` 2.3-4.3 | movie sound, nothing on top | 2 s: the bus lands (06-land) |
| 8 | VOICE | ~2.3 | `06-land` 3.5-5.1 | new:cheering-crowd.jpg on "cheering" | Everyone's cheering. Good for them. |
| 9 | VOICE | ~6.7 | `05-gap` 0-4<br>`05-gap` 7-11 | new:stunt-ramp.jpg on "ramp"; arrow:to the gap on "hole" | The real stunt had a ramp. They hid it. Then they painted the hole in later. |
| 10 | VOICE | ~5.1 | `01-jump` 3-5.5<br>`02-air` 1-2.5 | stamp:"TOLD YOU" on "right" | So I was right, and it only cost me the whole movie. |

**Notes**
- No clip shows the passengers cheering. The photo stands in, or the line plays on the landing.
- `01-jump` has someone swearing in the first 2 s. The film moment starts at 2.5 s, after it.
- The last seconds of `06-land` are the bus smashing barriers: strong, use it.

**Photos to find:** cheering-crowd.jpg, stunt-ramp.jpg

## EP27 Avengers: Age of Ultron, the flying city (1 February)

About 45 s. Something new every 1.8 s of narration. Photos: 4, of which 3 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-lift` 0-3 | movie sound, nothing on top | 3 s: the city tears out of the ground (01-lift) |
| 2 | VOICE | ~5.9 | `01-lift` 2-5.5<br>`04-under` 8-10 | arrow:up from the middle on "middle"; photo pizza.jpg on "pizza" | He's picking up a city. From the middle. Has he ever held a pizza? |
| 3 | VOICE | ~9.1 | `04-under` 9-14<br>`01-lift` 0-3 | arrow:squeezing from both sides on "squeeze"; arrow:bending down at the edges on "bend"; new:cracked-concrete-slab.jpg on "edges" | Rock is great when you squeeze it. It's terrible when you bend it. Lift the center, and the edges just break off. |
| 4 | FILM | 2.5 | `04-under` 5-7.5 | movie sound, nothing on top | 2.5 s: debris falling from the slab (03-wide) |
| 5 | VOICE | ~3.5 | `03-wide` 0-3 | arrow:to the car on the edge on "parked" | See? There goes a street. Somebody parked there. |
| 6 | FILM | 2.0 | `04-under` 0.8-2.8 | movie sound, nothing on top | 2 s: the underside (04-under) |
| 7 | VOICE | ~7.1 | `02-float` 0-3.8<br>`01-lift` 2-5 | num:"PERFECTLY LEVEL" on "level"; new:wobbly-table-napkin.jpg on "table" | And everything's still level. People are RUNNING up there. My table wobbles with a napkin under it. |
| 8 | FILM | 2.0 | `05-blast` 4-6 | movie sound, nothing on top | 2 s: the core breaks up (05-blast) |
| 9 | VOICE | ~6.7 | `05-blast` 0-4<br>`05-blast` 6-8 | num:"ABOVE THE GROUND" on "Above" | Then the good guys fix it. By blowing it up. In the sky. Above the ground. |
| 10 | VOICE | ~3.5 | `06-ultron` 1-5 | new:umbrella-in-rain.jpg on "umbrella" | So now it's raining downtown. Take an umbrella. |

**Notes**
- No clip shows the city tearing out of the ground: `01-lift` starts with it already in the sky.
- `03-wide` has no falling debris. It does show a car parked at the broken edge, so it now sits under "Somebody parked there". The falling dirt is in `04-under` 5-8, used for the film moment.
- No clip shows people running, though the script leans on it.

**Photos to find:** cracked-concrete-slab.jpg, wobbly-table-napkin.jpg, umbrella-in-rain.jpg

## EP28 Gravity, letting go (3 February)

About 41 s. Something new every 1.5 s of narration. Photos: 5, of which 4 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `03-tangled` 5-8 | movie sound, nothing on top | 3 s: she grabs the strap (03-tangled) |
| 2 | VOICE | ~3.5 | `03-tangled` 8-10<br>`03-tangled` 13-15 | num:"STOPPED" on "stopped" | Okay. She caught him. They stopped. Everybody breathe. |
| 3 | VOICE | ~3.9 | `03-tangled` 10-12<br>`01-letgo` 0-2 | arrow:the way he is pulled, with a "?" on "pulled" | So why is he still being pulled? By what? |
| 4 | VOICE | ~5.9 | `03-tangled` 8-10<br>`05-float` 0-4 | photo cliff-climber.jpg on "cliff"; new:windsock.jpg on "wind"; num:"SPEED: 0" on "stay" | There's no cliff. There's no wind. Once you stop up there, you just... stay. |
| 5 | FILM | 2.5 | `01-letgo` 0-2.5 | movie sound, nothing on top | 2.5 s: he lets go and drifts away (01-letgo) |
| 6 | VOICE | ~2.7 | `01-letgo` 2.5-5 | zoom: push on his face | No! Why would you do that? |
| 7 | VOICE | ~7.1 | `03-tangled` 13-16.7<br>`01-letgo` 3-6 | arrow:back toward her on "tug"; new:hand-opening-drawer.jpg on "drawer" | One little tug on that strap, like opening a drawer, and he floats right back to her. |
| 8 | VOICE | ~1.5 | `03-tangled` 15-16.7 | num:"ONE TUG" on "DRAWER" | A DRAWER, George. |
| 9 | FILM | 2.0 | `05-float` 0-2 | movie sound, nothing on top | 2 s: he floats off alone (05-float) |
| 10 | VOICE | ~5.9 | `05-float` 2-6.1 | new:sunrise-from-orbit.jpg (NASA, public domain) on "sun" | And now he's telling her how pretty the sun is. It's beautiful. I'm crying. |
| 11 | VOICE | ~2.7 | `05-float` 4-6.1 | new:tissue-box.jpg on "crying" | I'm so mad, and I'm crying. |

**Notes**
- `03-tangled` 5-8 is her leg catching in the parachute cords. "She grabs the strap" isn't clearly shown.
- Whisper thinks it hears swearing somewhere in `03-tangled` (it may be noise). Listen to 5-8 s before rendering.
- Known argument: some viewers say the cords were still stretching, so there was a pull. Expect it in the comments.

**Photos to find:** windsock.jpg, hand-opening-drawer.jpg, sunrise-from-orbit.jpg (NASA, public domain), tissue-box.jpg

## EP17 Iron Man 2, the suitcase suit (5 February)

About 47 s. Something new every 1.7 s of narration. Photos: 6, of which 4 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 2.7 | `01-toss` 0-2.7 | movie sound, nothing on top | 3 s: Pepper throws the case (01-toss) |
| 2 | VOICE | ~2.3 | `05-pepper` 0-0.5<br>`01-toss` 1-2.7 | arrow:to the case on "THROW" | Did she just THROW that? |
| 3 | VOICE | ~8.7 | `02-case` 11-14.4<br>`03-plates` 0-2 | num:"~200 LB" on "two"; arrow:to the closed case on "solid" | For a whole metal suit to fit in there, it has to be packed almost solid. That's around two hundred pounds. |
| 4 | VOICE | ~7.5 | `02-case` 4-9 | num:"AIRLINE LIMIT: 50 LB" on "fifty"; photo carry-on.jpg on "airline" | The airline gets mad at me over fifty. She did it from the back seat of a car. |
| 5 | FILM | 2.5 | `03-plates` 0-2.5 | movie sound, nothing on top | 2.5 s: the suit unfolds (03-plates) |
| 6 | VOICE | ~5.9 | `03-plates` 3-7 | new:electric-motor.jpg on "motors" | This is a great scene. It is. I'm just asking where the motors are. |
| 7 | VOICE | ~7.9 | `03-plates` 7-10<br>`02-case` 12-14.4 | new:tangled-wires.jpg on "wires"; new:car-battery.jpg on "battery"; new:pair-of-jeans.jpg on "pants" | And the wires. And the battery. There's no room left in there. He'd have to leave out the pants. |
| 8 | FILM | 2.0 | `04-done` 0-2 | movie sound, nothing on top | 2 s: the mask closes (04-done) |
| 9 | VOICE | ~2.3 | `04-done` 2-4.2 | arrow:to Tony on "Tony" | And everyone's looking at Tony. |
| 10 | VOICE | ~5.5 | `01-toss` 0.7-2.7<br>`03-plates` 13-16.2 | photo fridge (ep21/fridge-1950s.jpg) on "refrigerator"; stamp:"GIVE HER THE SUIT" on "HER" | He stepped on a box. She pitched a refrigerator. Give HER the suit. |

**Notes**
- `05-pepper` is half a second and `01-toss` 2.8 s, so Pepper's throw is shown three times. A longer cut would help.
- The 200 lb is an estimate, and the script says "around". Fine.
- `trophy.jpg` and `shoulder-xray.jpg` aren't needed any more.

**Photos to find:** electric-motor.jpg, tangled-wires.jpg, car-battery.jpg, pair-of-jeans.jpg

## EP29 F9, the car in space (8 February)

About 51 s. Something new every 1.7 s of narration. Photos: 4, of which 4 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-boost` 0-3 | movie sound, nothing on top | 3 s: the car fires its rocket over Earth (01-boost) |
| 2 | VOICE | ~7.5 | `03-space` 8-12 | num:"PONTIAC" on "Pontiac"; new:earth-from-orbit.jpg (NASA, public domain) on "space" | I'm not mad. I'm just going to read you what I'm looking at. It's a Pontiac. In space. |
| 3 | VOICE | ~7.9 | `03-space` 0-4 | num:"17,000 MPH, SIDEWAYS" on "seventeen"; arrow:sideways on "Sideways"; new:old-car-dashboard.jpg on "seventy" | To stay up there you need to go seventeen thousand miles an hour. Sideways. My car shakes at seventy. |
| 4 | FILM | 2.5 | `02-float` 0-2.5 | movie sound, nothing on top | 2.5 s: the taped car floating (02-float) |
| 5 | VOICE | ~1.9 | `02-float` 0.5-3.3 | arrow:to the tape on "tape" | Is that duct tape? |
| 6 | VOICE | ~7.5 | `03-space` 5-8<br>`03-space` 12-14 | num:"10+ TONS OUTWARD" on "tons"; arrow:outward from the glass on "pushes"; new:badly-wrapped-gift.jpg on "gift" | The air inside pushes out on that windshield with over ten tons. Tape can't hold my gift wrapping. |
| 7 | FILM | 2.0 | `05-helmet` 0-2 | movie sound, nothing on top | 2 s: Roman in his helmet (05-helmet) |
| 8 | VOICE | ~7.5 | `05-helmet` 1-4<br>`03-space` 14-15.8 | new:old-diving-suit.jpg on "DIVING"; arrow:inward, then outward on "pressure" | And those are DIVING suits. Those keep the pressure out. Up here you need it to stay in. |
| 9 | VOICE | ~3.5 | `03-space` 4-5<br>`05-helmet` 2-4 | stamp:"INSIDE OUT" on "inside" | So they've got the right idea, inside out. |
| 10 | FILM | 2.0 | `06-smash` 0.5-2.5 | movie sound, nothing on top | 2 s: they hit the satellite (06-smash) |
| 11 | VOICE | ~5.9 | `06-smash` 2-5<br>`01-boost` 1-3 | stamp:"THE PLAN" on "plan" | And the plan was to crash. All that, and the plan was to crash. |

**Notes**
- FACT PROBLEM: the last line says the plan was to crash. In our own clip `03-space` they say "let's power up these magnets and fry them". Crashing was the backup after that failed. Please change the line before the voice is made.
- The helmet clip is a close-up through glass. I can't tell if it's Roman or Tej; the voice doesn't name him, so nothing breaks.
- `cloud.jpg` isn't needed any more.

**Photos to find:** earth-from-orbit.jpg (NASA, public domain), old-car-dashboard.jpg, badly-wrapped-gift.jpg, old-diving-suit.jpg

## EP16 Furious 7, the skyscraper jump (10 February)

About 51 s. Something new every 1.7 s of narration. Photos: 5, of which 5 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 2.7 | `01-exit` 0-2.7 | movie sound, nothing on top | 3 s: the car leaves tower one (01-exit) |
| 2 | VOICE | ~2.3 | `02-rev` 0-2 | new:apartment-door.jpg on "door" | The door was right there. |
| 3 | VOICE | ~10.7 | `02-rev` 2-9 | num:"$3,400,000" on "three"; num:"60 FT" on "sixty"; num:"~40 MPH" on "forty"; new:living-room.jpg on "living" | That car costs over three million dollars, and he had maybe sixty feet of living room to speed up in. That gets you to about forty. |
| 4 | FILM | 2.5 | `03-slowmo` 0-2.5 | movie sound, nothing on top | 2.5 s: between the towers (03-slowmo) |
| 5 | VOICE | ~5.9 | `04-towers` 0-1.8<br>`03-slowmo` 2.5-6 | num:"40 MPH" on "forty"; arrow:down between the towers, "-100 FT" on "drops" | At forty, he drops around a hundred feet before he reaches the next building. |
| 6 | VOICE | ~4.7 | `03-slowmo` 5-7<br>`05-land` 0-1.4 | new:office-meeting-room.jpg on "meeting" | So he does make it across. To a much lower meeting. |
| 7 | FILM | 2.0 | `06-crash` 0-2 | movie sound, nothing on top | 2 s: he smashes into tower two (06-crash) |
| 8 | VOICE | ~5.5 | `07-gallery` 2-6 | num:"NO BRAKES" on "brakes"; arrow:to the next tower on "again" | And there are no brakes, so now he has to do it again. |
| 9 | FILM | 2.0 | `07-gallery` 7-9 | movie sound, nothing on top | 2 s: through the statues (07-gallery) |
| 10 | VOICE | ~5.1 | `07-gallery` 10-12.1<br>`07-gallery` 7-9 | new:terracotta-warriors.jpg on "statues"; num:"2,000 YEARS" on "two" | Not the statues! Those waited two thousand years for a quiet room. |
| 11 | VOICE | ~7.5 | `08-dom` 0-1.8<br>`09-fall` 0-2.4 | new:insurance-paperwork.jpg on "insurance" | He jumps out, and the car falls out of the building. Try explaining that to the insurance guy. |

**Notes**
- Facts check: 60 ft gives about 40 mph, and crossing 150 ft at 40 mph takes 2.5 s, a drop of about 105 ft.
- `contract.jpg` can stand in for the insurance paperwork. `toilet.jpg` isn't needed any more.

**Photos to find:** apartment-door.jpg, living-room.jpg, office-meeting-room.jpg, terracotta-warriors.jpg, insurance-paperwork.jpg

## EP31 Armageddon, the nuke (12 February)

About 47 s. Something new every 1.7 s of narration. Photos: 4, of which 4 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `03-drill` 0-3 | movie sound, nothing on top | 3 s: the drilling rig (03-drill) |
| 2 | VOICE | ~5.5 | `05-rock` 0-2<br>`03-drill` 15-17 | num:"18 DAYS" on "eighteen"; new:map-of-texas.jpg on "Texas" | A rock the size of Texas, and they noticed it eighteen days before. |
| 3 | VOICE | ~5.9 | `03-drill` 4-6<br>`03-drill` 10-13 | num:"800 MILES WIDE" on "miles"; num:"800 FEET DEEP" on "FEET" | It's about eight hundred miles wide. The plan is to drill eight hundred FEET. |
| 4 | VOICE | ~5.5 | `03-drill` 1-4 | arrow:tiny scratch on the rock on "scratch"; new:scratched-wood-floor.jpg on "couch" | That's not a hole. That's a scratch. I've done worse moving a couch. |
| 5 | FILM | 2.5 | `04-nuke` 5-7.5 | movie sound, nothing on top | 2.5 s: the bomb goes off (04-nuke) |
| 6 | VOICE | ~8.7 | `04-nuke` 7.5-11<br>`01-split` 4-6 | num:"x 1,000,000,000" on "billion"; new:tsar-bomba-replica.jpg on "bomb" | Students in England did the math. To split that thing, you need about a billion times the biggest bomb ever built. |
| 7 | VOICE | ~1.5 | `04-nuke` 2-4 | num:"USED: 1" on "one" | They used one. |
| 8 | FILM | 2.0 | `01-split` 7-9 | movie sound, nothing on top | 2 s: the halves rush past (01-split) |
| 9 | VOICE | ~4.3 | `01-split` 8-11 | new:cookie-broken-in-half.jpg on "cookie" | And it splits perfectly down the middle. Like a cookie. |
| 10 | VOICE | ~7.9 | `06-cheer` 0-4<br>`01-split` 6-8 | num:"2 OF THEM" on "two"; arrow:to the second half on "second" | Now there are two of them, each half of Texas, and everybody's hugging. Can somebody check the second one? |

**Notes**
- No clip shows two halves rushing past. `01-split` shows the blast, then a glowing ring around the rock. "Splits perfectly down the middle" has no picture except the ring opening.
- `firecracker-bowling-ball.jpg` and `radioactive-texas.jpg` aren't needed any more.

**Photos to find:** map-of-texas.jpg, scratched-wood-floor.jpg, tsar-bomba-replica.jpg, cookie-broken-in-half.jpg

## EP33 Titanic, the door (15 February)

About 51 s. Something new every 1.9 s of narration. Photos: 8, of which 5 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `01-panel` 0-3 | movie sound, nothing on top | 3 s: Rose on the panel, Jack in the water (01-panel) |
| 2 | VOICE | ~5.1 | `02-room` 4-8 | num:"~30 YEARS" on "thirty"; new:chair-pulled-out.jpg on "Sit" | I've been arguing about this door for almost thirty years. Sit down. |
| 3 | VOICE | ~5.1 | `02-room` 8-11<br>`01-panel` 1-4 | num:"ROOM: YES" on "room"; new:pencil-floor-plan.jpg on "drawings" | Yes, there's room. I've seen the drawings. Room was never the problem. |
| 4 | FILM | 2.5 | `03-waterline` 0-2.5 | movie sound, nothing on top | 2.5 s: Rose on the panel, Jack holding on (03-waterline) |
| 5 | VOICE | ~8.7 | `02-room` 6-11 | arrow:to the waterline on "edge"; num:"+1 PERSON" on "Add"; photo pool-float.jpg on "sinks" | Look at the edge. With one person, it's barely above the water. Add Jack, and it sinks under both of them. |
| 6 | VOICE | ~8.7 | `05-sink` 1-7 | num:"28°F" on "twenty"; photo frozen-face.jpg on "water"; new:heart-necklace.jpg on "necklace" | And that water is twenty eight degrees. So then nobody gets to be old and throw a necklace in the sea. |
| 7 | FILM | 2.0 | `04-hands` 1-3 | movie sound, nothing on top | 2 s: their hands (04-hands) |
| 8 | VOICE | ~5.5 | `02-room` 14-17.9 | new:life-jacket.jpg on "jacket"; stamp:"IT WORKED" on "held" | BUT. MythBusters tied her life jacket underneath, and it held them both up. |
| 9 | VOICE | ~5.1 | `03-waterline` 3-6 | arrow:to her life jacket on "her" | So he had a way. It was on her the whole time. |
| 10 | VOICE | ~5.1 | `05-sink` 8-14 | new:pencil-sketch-portrait.jpg on "drew"; photo life-jacket (reuse) on "jacket" | He drew her for an hour, and he never noticed the jacket. |

**Notes**
- `03-waterline` is a close-up of Rose's face. The edge of the panel and the water can't be seen, so "Look at the edge" plays on `02-room` 6-11, where the waterline shows.
- `04-hands` shows Jack's face more than their hands.
- Very dark blue footage. Labels must be bright and stay in the top third.

**Photos to find:** chair-pulled-out.jpg, pencil-floor-plan.jpg, heart-necklace.jpg, life-jacket.jpg, pencil-sketch-portrait.jpg

## EP35 Die Hard 2, the lighter (17 February)

About 50 s. Something new every 1.9 s of narration. Photos: 7, of which 4 still to find.

| # | Type | Sec | Film (clip, from-to in seconds) | On screen | Line |
|---|---|---|---|---|---|
| 1 | FILM | 3.0 | `03-zippo` 0.5-3.5 | movie sound, nothing on top | 3 s: McClane flicks the lighter (03-zippo) |
| 2 | VOICE | ~6.7 | `03-zippo` 3-6<br>`05-plane` 1-4 | num:"PLANE vs LIGHTER" on "lighter" | He's going to blow up a plane with a lighter. In the snow. Go on, then. |
| 3 | VOICE | ~7.9 | `04-snow` 0-3.6<br>`03-zippo` 6-10 | new:oil-lamp.jpg on "lamp"; num:"LIGHTS ABOVE ~100°F" on "hundred"; photo match-in-water.jpg on "light" | Jet fuel isn't gasoline. It's closer to lamp oil. Below about a hundred degrees, it doesn't want to light. |
| 4 | VOICE | ~4.7 | `04-snow` 0.5-3.6 | new:snowman.jpg on "snowman" | That's snow. It's freezing. He'd have better luck burning the snowman. |
| 5 | FILM | 2.5 | `01-trail` 1.7-4.2 | movie sound, nothing on top | 2.5 s: the flame races down the trail (02-race) |
| 6 | VOICE | ~11.5 | `02-race` 0-2.2<br>`05-plane` 0-4.3 | num:"FIRE: A FEW FT/S" on "few"; photo snail.jpg on "ground"; num:"PLANE: 100+ MPH" on "hundred" | And look at it go! It's chasing a plane. Fire on the ground moves a few feet a second. That plane's doing over a hundred miles an hour. |
| 7 | FILM | 2.0 | `06-boom` 5.5-7.5 | movie sound, nothing on top | 2 s: the explosion (06-boom) |
| 8 | VOICE | ~2.3 | `07-mcclane` 0-2.5 | stamp:"IMPOSSIBLE" on "Impossible" | Yes! I mean, no. Impossible. |
| 9 | VOICE | ~7.1 | `07-mcclane` 2.5-4.6<br>`03-zippo` 9-13 | photo plane-island.jpg on "gone"; new:puddle.jpg on "puddle" | In real life the bad guys are gone, and he's a wet man yelling at a puddle. |
| 10 | VOICE | ~2.7 | `06-boom` 6.5-8.3 | new:christmas-tree.jpg on "Christmas" | Still watching it every Christmas, though. |

**Notes**
- `03-zippo` has McClane's famous swear line somewhere in the first 5.5 s, under the film moment. Mute the word or pick the silent part.
- `02-race` is 2.2 s, so the 2.5 s film moment uses `01-trail` 1.7-4.2 (same flame).
- In `07-mcclane` he's laughing, not yelling at a puddle. The puddle photo carries the joke.

**Photos to find:** oil-lamp.jpg, snowman.jpg, puddle.jpg, christmas-tree.jpg
