# Physics Nerd: v3 scripts, EP01 to EP55 (Scene Mechanics style)

Written 2026-12-12 from the 20 Scene Mechanics reference Shorts (analysis: PROJECT_STATUS.md, "reference analysis").
Same physics as the v2 docs (every number below was already fact-checked there, plus three new ones noted with ✔).
What changed is **how it sounds**: a person reacting to a movie with a friend, not a narrator reading an essay.

## The rules these scripts follow (use them for EP36+ too)
1. **The movie goes first.** ~3 s of the scene with its own sound before the first word (17 of 20 references do this).
2. **Line 1 is a gut reaction**, 4 to 10 words, the thing a viewer would say out loud. Never a thesis statement.
3. **One number per line, max.** Then make it real: compare it to something people touch (a checked bag, a car tyre,
   a marathon, an airport delay). That comparison is where the relatability comes from.
4. **Short sentences.** If a line has a comma and a "which means", split it.
5. **⏸ = movie break.** 1.5 to 3 s where the movie plays with its own audio and nobody talks. Every script has 2 or 3.
   Wall-to-wall narration is the #1 "AI" tell.
6. **Banned** (they made v2 sound generated): "Forget X", "Here's the problem/catch", "To be fair" more than once,
   "like a" similes in every line, "Wait, should we audit X next?" closers, "At this point, X is just scared of him".
7. **Closer = a callback or a real-life jab**, 1 short line, ends on the punch word. No questions, no teasers.
8. **Mild language only** ("hell", "bro", "dude"). Scene Mechanics swears harder, but strong swearing in the first
   seconds can limit ads on YouTube. Not worth it.
9. ~100 to 130 spoken words. With the ⏸ breaks that lands at 50 to 60 s.

## How to make the voice (Google AI Studio, Fenrir)
- **Generate ONE LINE per generation**, not the whole script. Save as `ep16_01.wav`, `ep16_02.wav`, ... and upload
  the folder to Drive `Audio/S3v3` or `Audio/S4v3`. A bad line gets regenerated alone, no re-doing the episode.
  (The agent joins them with `tools/join_lines.py`.)
- Style prompt, same for every line:
  > A 22-year-old guy watching a movie with a friend and roasting the physics. Talking, not performing. Relaxed,
  > a little amused, natural speed, small pauses where he's thinking. Rhetorical questions go up at the end, punchlines
  > drop flat and dry. Not a narrator, not a voice actor, not a YouTuber voice.
- Each line below has a **(direction)**. Put it at the start of that generation, e.g.
  `Say this like you can't believe what you just saw: Bro just used a three million dollar car as a door.`
- Generate each line 2 or 3 times and keep the one that sounds least like reading. Throw out any take with a
  "radio" voice, a breath in the middle of a word, or a weird stress. That choice is the biggest quality lever you have.
- Write numbers as words in AI Studio exactly as they're written here ("sixty feet"), so it doesn't say "6 0".

## Legend for the edit column
`[PHOTO: x]` a big inset cutaway of x on that word (1.0 to 1.4 s). `[REACT: name]` a keyed reaction from
`studio/public/memes/` (README there). `[NUM: x]` plain bold number on the object. `[ARROW]` the one freeze with
a vector. `⏸ (n s, what)` the movie break.

---

## EP01 · Interstellar · docking the spinning ship
Upload: Why Interstellar's Docking Scene Should've Shredded The Ship 💀 | Banner: PHYSICS NERD REACTS TO INTERSTELLAR
Facts: CASE calls out 67, 68 RPM. ω = 7.12 rad/s, ring radius ~30 m, so ω²r ≈ 150+ G at the ring. Fighter pilots handle ~9 G with a G-suit. About 1 m off the axis it's ~5 G: enough to black out, survivable. 68 RPM is more than one full turn per second.
⏸ OPEN (3 s): the Endurance spinning, "It's not possible." "No. It's necessary."
1. (can't believe it) His plan is to park inside a spinning ceiling fan.
2. (explaining) CASE says sixty-eight RPM. That's more than one full spin every second. `[NUM: 68 RPM]` ✔
3. (counting it out) Out at the edge of that ring, that's over a hundred and fifty G. `[NUM: 150+ G]`
4. (relatable) Fighter pilots start blacking out around nine. `[PHOTO: fighter pilot in a G-suit]`
⏸ (2.5 s, the modules spinning past)
5. (dry) Those outer modules aren't a space station anymore. They're coming off. All of them.
6. (fair) But Cooper and Brand? They dock right in the middle. `[ARROW: center axis ≈ 5 G]`
7. (explaining, casual) In the middle, it's only a few G. Enough to make Brand pass out. Not enough to kill anybody.
⏸ (2 s, Brand blacks out)
8. (closer, dry) So the crew checks out. The ship is held together by Hans Zimmer's organ. `[REACT: laughing_duo]`

## EP02 · Spider-Man 2 · stopping the train
Upload: How Did Spider-Man Not Get Ripped In Half Here? 💀 | Banner: PHYSICS NERD REACTS TO SPIDER-MAN 2
Facts: 200 t at 70 mph (31.3 m/s) stopped in ~30 s: a ≈ 1.04 m/s², F ≈ 208 kN ≈ 21 tonnes force, ~10 t per arm. Deadlift world record ≈ 0.5 t (501 kg). Spider silk ~1 to 1.5 GPa: ~1 cm² carries ~10 t. Masonry anchors fail far below 10 t.
⏸ OPEN (3 s): Peter braking with his feet, sparks flying.
1. (can't believe it) Bro tried to stop a train with his shoes.
2. (deadpan) Okay. Webs. Much better.
3. (explaining) A packed subway train is about two hundred tons. `[NUM: 200 TONS]`
4. (counting it out) Stopping that takes around twenty tons of pull. That's ten tons on each arm. `[NUM: 10 TONS / ARM]`
5. (relatable) The deadlift world record is half a ton. With both arms. `[PHOTO: deadlift world record]`
⏸ (2.5 s, Peter screaming, arms stretched out) `[REACT: kid_shocked]`
6. (fair) And the webs? Real spider silk that thick could actually hold it.
7. (pointing it out) It's his shoulders. And those brick walls. Those go first. `[PHOTO: crumbling brick wall]`
⏸ (2 s, he passes out)
8. (closer) Passing out after is the most realistic thing he does all movie.

## EP03 · Captain America: Civil War · holding the helicopter
Upload: Captain America's Helicopter Scene Is Wrong For The WRONG Reason 💀 | Banner: PHYSICS NERD REACTS TO CIVIL WAR
Facts: The rotor carries the aircraft's own weight, so Cap only fights the excess lift: "over a thousand pounds" is conservative. Steve ~240 lb, so without an anchor he gets lifted. Building codes (IBC / OSHA) require a guardrail to resist 200 lb concentrated load. Check the footage: the line must match what his free hand grabs.
⏸ OPEN (3 s): Cap grabs the helicopter with one hand.
1. (impressed, joking) Bro's doing a bicep curl on a helicopter.
2. (explaining) The rotors already hold the helicopter up. Cap's only fighting the extra pull.
3. (dry) That's still over a thousand pounds. `[NUM: 1,000+ LB]`
4. (counting) And Steve weighs maybe two forty. `[NUM: 240 LB]`
5. (deadpan) So the helicopter doesn't stop. Cap just comes with it. Very muscular keychain. `[PHOTO: keychain]`
⏸ (2.5 s, the helicopter pulls, Cap strains)
6. (pointing it out) Oh, but he grabs the railing.
7. (relatable) Building code says a railing like that has to hold two hundred pounds. That's for you tripping. Not a helicopter. `[PHOTO: rooftop railing]`
⏸ (2 s, the helicopter crashes onto the roof)
8. (closer) The strongest Avenger in this scene is whoever welded that railing. `[REACT: facepalm_walkaway]`

## EP04 · Fast Five · dragging the vault
Upload: Why Fast Five's Vault Chase Makes Zero Sense 💀 | Banner: PHYSICS NERD REACTS TO FAST FIVE
Facts: 10 t vault, steel on asphalt μ ≈ 0.5, so ~5 t of pull. Charger ~1.9 t with ~48% on the rear wheels, μ ≈ 0.95: ~0.87 t of grip per car, ~1.7 t for both. 10 t at highway speed ≈ 4 MJ: it flattens the cop cars.
⏸ OPEN (3 s): the wall rips open, the vault slides out behind the Chargers.
1. (can't believe it) They didn't crack the safe. They stole the whole room.
2. (explaining) A steel vault that size is about ten tons. And it's not on wheels. `[NUM: ~10 TONS]`
3. (explaining) Dragging that on asphalt takes about five tons of pull. `[NUM: 5 TONS]`
4. (dry) Each Charger's tires give up before one ton. `[ARROW: 2 × <1 TON vs 5 TONS]`
5. (relatable) You've seen a car stuck in snow. Same thing. Just louder. `[PHOTO: car spinning its tires in snow]`
⏸ (2 s, the Chargers pull, engines screaming)
6. (deadpan) Real life? Two burnouts, a lot of smoke, and the cops just walking up.
7. (fair) Now, if you did get ten tons swinging at highway speed? Yeah. That flattens every cop car in Rio.
⏸ (2.5 s, the vault smashes the cop car) `[REACT: laughing_woman]`
8. (closer, dry) Friction: zero. Family: undefeated.

## EP05 · Jurassic Park · T. rex vs. the Jeep
Upload: Could A T. Rex Actually Catch That Jeep? 💀 | Banner: PHYSICS NERD REACTS TO JURASSIC PARK
Facts: Hutchinson & Garcia (Nature, 2002): a ~6 t T. rex would need ~86% of its body mass as leg muscle to run ~45 mph. Newer estimates (2007 to 2017) put top speed around 12 to 17 mph (≈ 20 to 28 km/h), above that the leg bones risk breaking. A Jeep Wrangler does well over 80 mph. Side mirrors on US cars are convex ("objects in mirror are closer than they appear").
⏸ OPEN (3 s): "Must go faster."
1. (confused) Why is the Jeep losing to a lizard?
2. (fun fact voice) Scientists actually checked. For a T. rex to run as fast as a car, its body would need to be eighty-six percent leg muscle. `[NUM: 86% LEGS]`
3. (deadpan) That's not a dinosaur. That's a drumstick with teeth. `[PHOTO: chicken drumstick]`
4. (explaining) Newer studies say its real top speed is under twenty miles an hour. Any faster and its own bones could snap. `[NUM: < 20 MPH]`
5. (relatable) That's a guy on a bike. `[PHOTO: guy on a bicycle]`
⏸ (2.5 s, the T. rex roars, the Jeep pulls ahead)
6. (fair) Credit where it's due. That mirror's convex. Objects really are closer than they appear.
⏸ (2 s, the mirror shot)
7. (closer, dry) It wasn't chasing them. It was escorting them. `[REACT: laughing_dog]`

## EP06 · Iron Man · tank shot and crash landing
Upload: Why Iron Man's Suit Would Actually KILL Tony Stark 💀 | Banner: PHYSICS NERD REACTS TO IRON MAN
Facts: ~100 mph (45 m/s) stopped in ~3 ft (1 m) ≈ 103 G. Race drivers (Kenny Bräck, ~214 G peak, 2003) survive 100+ G because the car crumples and restraints spread the load. A rigid shell doesn't: the brain still decelerates against the skull.
⏸ OPEN (3 s): the tank fires, Tony gets hit and slams into the desert.
1. (can't believe it) He just got shot out of the sky by a tank. And he stands up.
2. (explaining) The tank shell isn't even what kills him. It's the landing.
3. (counting it out) A hundred miles an hour, stopped in three feet of dirt. That's over a hundred G. `[NUM: 100+ G]`
4. (explaining) Race drivers survive hits like that. Because the car crumples around them. `[PHOTO: crumpled race car]`
⏸ (2 s, Tony lying in the crater)
5. (deadpan) A titanium suit doesn't crumple. Tony's an egg in a soup can. `[PHOTO: egg in a tin can]`
6. (fair) The suit surviving? Sure. Sci-fi metal. I'll buy it.
7. (wincing) But his brain still hits the inside of his skull at a hundred miles an hour.
⏸ (2.5 s, he walks away, the tank explodes behind him) `[REACT: kid_shocked]`
8. (closer, dry) That suit didn't save Tony. It just kept the mess tidy.

## EP07 · Top Gun: Maverick · the Mach 10 breakup
Upload: How Did Maverick Survive Breaking Up at Mach 10?! 💀 | Banner: PHYSICS NERD REACTS TO TOP GUN
Facts: Speed of sound at altitude ≈ 660 mph, so Mach 10 ≈ 6,600 mph. A rifle bullet ≈ 1,400 to 2,000 mph, so ~3×. Bill Weaver survived the 1966 SR-71 breakup at Mach 3.18, 78,800 ft; his crewmate Jim Zwayer did not. Dynamic pressure scales with v²: (10/3)² ≈ 11× at the same altitude. Thin air and a pressure suit are the only things on his side.
⏸ OPEN (3 s): Darkstar breaks apart at Mach 10.
1. (can't believe it) The jet exploded at Mach ten. And he walked into a diner.
2. (explaining) Mach ten up there is over six thousand miles an hour. `[NUM: 6,600 MPH]`
3. (relatable) That's about three times faster than a rifle bullet. `[PHOTO: rifle bullet]` ✔
⏸ (2.5 s, the fireball streaking across the sky)
4. (fun fact voice) The fastest breakup anyone ever survived was an S R seventy-one, in nineteen sixty-six. Mach three. `[PHOTO: SR-71 Blackbird]`
5. (serious) The pilot lived. His crewmate didn't.
6. (explaining) And wind blast grows with speed squared. So Mach ten hits about ten times harder than Mach three.
7. (fair) Okay, the air up there is thin, and he's in a pressure suit. That's the only reason the movie even tries.
⏸ (2 s, he stumbles into the diner, suit covered in dust)
8. (closer, dry) Grounded? NASA should be studying him. `[REACT: nick_young]`

## EP08 · The Dark Knight · flipping the truck
Upload: The Dark Knight's Truck Flip Is Real... Except For ONE Thing 💀 | Banner: PHYSICS NERD REACTS TO THE DARK KNIGHT
Facts: An empty semi tractor and trailer is ~15+ tons. Downtown streetlights are held by a few anchor bolts sized for wind load, not shock loads of tens of thousands of pounds. The flip was practical: a real truck on LaSalle Street, Chicago, launched by a nitrogen powered piston hidden in the trailer, no CGI.
⏸ OPEN (3 s): the truck flips end over end.
1. (can't believe it) Batman just front flipped an eighteen wheeler with a rope.
2. (explaining) Even empty, that truck is over fifteen tons. `[NUM: 15+ TONS]`
3. (pointing it out) And his anchor is... two street lights.
4. (explaining) A street light is bolted down to survive wind. Not a truck. `[PHOTO: street light base bolts]`
5. (dry) Those bolts snap, the poles come with him, and the truck keeps driving.
⏸ (2.5 s, the flip in slow motion) `[REACT: kid_shocked]`
6. (genuinely impressed) Now the flip? Real. Nolan flipped a real truck on a real Chicago street. No CGI.
7. (explaining) They hid a giant piston inside the trailer to launch it. `[PHOTO: nitrogen piston]`
⏸ (2 s, the Joker climbs out)
8. (closer, dry) Gotham bolts its street lights down better than its banks.

## EP09 · John Wick: Chapter 4 · the bulletproof suit
Upload: Could John Wick's Bulletproof Suit Actually Save Him? 💀 | Banner: PHYSICS NERD REACTS TO JOHN WICK 4
Facts: Kevlar lined "bulletproof suits" are sold by real tailors and can stop handgun rounds. Soft armor still transfers the impact (back face deformation): one stopped round feels like a hard baseball bat hit. Many hits through thin fabric means cracked ribs and trouble breathing, even with no penetration.
⏸ OPEN (3 s): Wick holds up his jacket, bullets slam into it.
1. (disbelief) He's using a blazer as a riot shield.
2. (fair) And honestly? Bulletproof suits are real. Tailors line them with Kevlar. `[PHOTO: Kevlar suit lining]`
3. (explaining) But stopping a bullet doesn't make it disappear. The hit still lands. The fabric dents right into your chest.
4. (relatable) Each one feels like taking a baseball bat to the chest. `[PHOTO: baseball bat]`
⏸ (2.5 s, the shots slamming into the jacket)
5. (counting it out) He takes like fifteen. That's fifteen bats. `[NUM: 15 BATS]`
6. (wincing) No blood, sure. But cracked ribs. No air. Good luck doing judo.
⏸ (2 s, Wick gets back up, calm) `[REACT: nick_young]`
7. (closer) The suit passes. The guy inside it doesn't.

## EP10 · Ant-Man · riding the flying ant
Upload: Ant-Man Broke Its OWN Physics Rule In The Same Movie 💀 | Banner: PHYSICS NERD REACTS TO ANT-MAN
Facts: In the film, Pym particles shrink the distance between atoms: same atoms, same mass. Scott plus suit ≈ 200 lb (~90 kg). A large winged carpenter ant ≈ 20 to 30 mg (a grain of rice ≈ 25 mg). 90 kg ÷ ~30 mg ≈ 3 million. "50 times" is the movie's own line.
⏸ OPEN (3 s): tiny Scott riding the ant through the sky.
1. (can't believe it) He's riding an ant. Like a motorcycle.
2. (explaining) The movie gives us the rule. Shrinking squeezes the atoms closer. Same atoms, same weight.
3. (dry) So tiny Scott still weighs about two hundred pounds. `[NUM: 200 LB]`
⏸ (2.5 s, Hank explaining the suit)
4. (explaining) A flying ant weighs about as much as a grain of rice. `[PHOTO: grain of rice]`
5. (counting) So that ant isn't lifting fifty times its weight. It's lifting three million. `[NUM: ×3,000,000]`
6. (fair) And the movie uses the rule when it wants to. That's why tiny Scott punches like a full sized guy.
⏸ (2 s, the tiny punch sends a guy flying) `[REACT: laughing_dog]`
7. (closer) Scott's not the hero. Put that ant on the Avengers.

## EP11 · The Avengers · Iron Man and the nuke
Upload: Nothing In This Iron Man Scene Obeys Physics 💀 | Banner: PHYSICS NERD REACTS TO THE AVENGERS
Facts: A subsonic cruise missile (Tomahawk class) ≈ 3,000 lb (about a car) at ~550 mph (about airliner cruise). Being caught over ~1 m gives the same deceleration as hitting the ground over ~1 m.
⏸ OPEN (3 s): Tony grabs the nuke midair.
1. (can't believe it) He grabbed a nuke like a runaway shopping cart.
2. (explaining) A cruise missile is about three thousand pounds. `[NUM: ~3,000 LB]`
3. (relatable) That's a whole car. Doing airliner speed. `[PHOTO: car]` ✔
4. (deadpan) You don't steer that. You become its hood ornament. `[PHOTO: hood ornament]`
⏸ (2.5 s, he turns it straight up)
5. (pointing it out) Also, his hands are inches from the rocket exhaust. Cool.
6. (explaining) Then the suit dies. He falls. Hulk catches him.
7. (wincing) Getting caught that fast hits you as hard as the ground. Just greener.
⏸ (2 s, Hulk roars, Tony wakes up) `[REACT: nick_young]`
8. (closer) He woke up because Hulk yelled at him. Doctors hate this one trick.

## EP12 · The Martian · the glove thruster
Upload: Would Stabbing Your Spacesuit Actually Work In Space? 💀 | Banner: PHYSICS NERD REACTS TO THE MARTIAN
Facts: NASA EMU suits run at ~4.3 psi of oxygen. Gas venting from a hole does make real thrust (a few newtons). From the hand, it's off the center of mass, so it makes torque (τ = r × F): tumbling, which the film shows.
⏸ OPEN (3 s): Watney stabs his glove.
1. (impressed, joking) His plan is to stab a hole in his own spacesuit. Respect.
2. (surprised) And honestly? That part works.
3. (explaining) A spacesuit holds about four psi. In a vacuum, that leak really pushes you like a tiny rocket. `[NUM: 4.3 PSI]`
4. (but) It's where the hole is. His hand. Not his middle.
5. (explaining) Push from the side and you don't fly straight. You spin. `[ARROW: thrust off center → spin]`
⏸ (2.5 s, he tumbles)
6. (relatable) Like letting go of a balloon before you tie it. `[PHOTO: balloon flying off]`
7. (fair) And the movie actually shows him spinning. So NASA gives partial credit.
⏸ (2 s, Lewis catches him)
8. (closer, dry) Venting your own oxygen to go faster. Most Mark Watney plan ever.

## EP13 · Mission: Impossible Rogue Nation · hanging off the plane
Upload: What Happens If You Actually Hang Onto A Plane Taking Off 💀 | Banner: PHYSICS NERD REACTS TO MISSION: IMPOSSIBLE
Facts: Tom Cruise really did the stunt 8 times, in a harness routed through the door, with scleral contact lenses against wind and debris. The A400M takes off at ~130 to 160 knots (~150 to 185 mph): Category 4 to 5 hurricane wind.
⏸ OPEN (3 s): the plane takes off with Ethan on the door.
1. (can't believe it) Tom Cruise actually did this. For real. Eight times.
2. (explaining) But real Tom had a harness bolted through the door. And special contact lenses. `[PHOTO: stunt harness]`
3. (dry) Ethan Hunt has a suit. And his fingertips.
⏸ (2.5 s, the plane climbing, Ethan hanging on)
4. (explaining) That plane takes off around a hundred and fifty miles an hour. `[NUM: ~150 MPH]`
5. (relatable) That's hurricane wind. In your face. While you hold on to painted metal. `[PHOTO: hurricane]`
6. (wincing) One pebble off the runway at that speed hits like a paintball to the forehead. `[PHOTO: paintball]`
⏸ (2 s, the door finally opens) `[REACT: laughing_duo]`
7. (closer) And his hair still looks good. Give that stylist a raise.

## EP14 · Avengers: Infinity War · Thor and the neutron star
Upload: Why Thor's Star Scene Should've Turned Him Into Spaghetti 💀 | Banner: PHYSICS NERD REACTS TO INFINITY WAR
Facts: Eitri calls it a neutron star. A neutron star is ~1.4 to 2 solar masses in a ball ~20 km (12 miles) across. Surface gravity ≈ 100 to 200 billion times Earth's. The gravity gradient (tides) stretches anything nearby; astronomers really call it spaghettification.
⏸ OPEN (3 s): Thor holds the iris open, the beam hits him.
1. (deadpan) That is not how neutron stars work.
2. (explaining) Everyone asks if Thor can take the heat. The heat's the easy part.
3. (explaining) A neutron star is more mass than the sun, crushed into a ball the size of a city. `[PHOTO: city from above]`
4. (counting) At the surface, its gravity is about a hundred billion times Earth's. `[NUM: ~100,000,000,000 G]`
5. (dry) Rocket's little pod doesn't park next to that. It gets eaten.
⏸ (2.5 s, the beam hits Thor)
6. (explaining) And gravity that strong doesn't just crush you. It stretches you. The side closer to the star gets pulled harder.
7. (fun fact voice) Scientists literally call it spaghettification. `[PHOTO: spaghetti]` ✔
⏸ (2 s, the axe takes shape)
8. (closer) Thor's fine. Whoever built a garage door next to a neutron star is the real god here.

## EP15 · Godzilla (2014) · walking through San Francisco
Upload: Why Godzilla Wouldn't Survive Two Steps In San Francisco 💀 | Banner: PHYSICS NERD REACTS TO GODZILLA
Facts: MonsterVerse Godzilla (2014): 355 ft, 90,000 tons (a Nimitz carrier is ~100,000 tons). Square cube law: double the size, weight ×8, bone cross section ×4. Streets are thin pavement over sewers and tunnels. A giraffe needs about twice a human's blood pressure to lift blood ~2 m; Godzilla's head sits ~15 stories above his heart.
⏸ OPEN (3 s): Godzilla steps through San Francisco.
1. (dry) San Francisco's road budget just died.
2. (explaining) This Godzilla weighs ninety thousand tons. That's an aircraft carrier. On two legs. `[PHOTO: aircraft carrier]` `[NUM: 90,000 TONS]`
3. (explaining) Make an animal twice as big, it gets eight times heavier. But its bones only get four times stronger. ✔
4. (dry) At his size, real bones snap just standing up.
⏸ (2.5 s, he roars)
5. (pointing it out) And city streets aren't solid rock. It's thin asphalt over sewers and subway tunnels.
6. (deadpan) One step and he's in the basement of a Starbucks. `[PHOTO: coffee shop]`
7. (fun fact voice) A giraffe needs double our blood pressure just to get blood up its neck. Godzilla's neck is fifteen stories. `[PHOTO: giraffe]` ✔
⏸ (2 s, close on his head)
8. (closer) The military didn't need missiles. Just let him walk two blocks.

## EP16 · Furious 7 · skyscraper jump
⏸ OPEN (3 s): glass bursts, the car flies out of tower 1.
1. (can't believe it) Bro just used a three million dollar car as a door.
2. (explaining, casual) Okay, that penthouse is maybe sixty feet long. `[NUM: 60 FT]`
3. (dry) A Lykan needs about four hundred feet to hit a hundred. In sixty feet, he's doing like forty. Tops. `[NUM: ~40 MPH]` ✔ (0 to 60 in 2.8 s ⇒ ~42 mph after 60 ft)
4. (deadpan) That's not a runway. That's a living room. `[PHOTO: living room]`
⏸ (2.5 s, the car flies between the towers)
5. (matter of fact) And it doesn't matter how slow the camera goes. Gravity doesn't do slow motion.
6. (counting it out) Even at a hundred miles an hour, that gap takes a full second. In one second you drop sixteen feet. `[ARROW: 150 FT gap, −16 FT]`
7. (laughing a bit) So he's not landing on the next floor. He's landing in somebody's bathroom. `[PHOTO: toilet]`
⏸ (2 s, crash into tower 2) `[REACT: laughing_woman]`
8. (unimpressed) Then he does it again. Twice. No brakes.
9. (closer, dry) Physics tried. Family won. `[REACT: facepalm_walkaway]`

## EP17 · Iron Man 2 · suitcase suit
⏸ OPEN (3 s): Pepper tosses the briefcase to Tony.
1. (impressed, joking) Pepper just threw two hundred pounds like it's a gym bag.
2. (explaining) A full metal suit is around a hundred fifty to two hundred pounds. Even in titanium. `[NUM: ~200 LB]`
3. (relatable, annoyed) Airlines charge you extra at fifty. Pepper's carrying four bags' worth. One hand. `[PHOTO: airport baggage scale]`
⏸ (2.5 s, the suit unfolds with its clanks)
4. (curious) And where does all of it go? Fold a whole suit into a briefcase and the plates end up thinner than a soda can.
5. (listing, dry) No room for motors. No wiring. No padding. Just Tony's ego. `[PHOTO: crushed soda can]`
6. (wincing) One hit from Whiplash and that suit folds back into a briefcase.
⏸ (2 s, Tony powers up)
7. (closer) Pepper Potts. Strongest Avenger. No further questions.

## EP18 · Inception · van off the bridge
⏸ OPEN (3 s): the van breaks through the rail in slow motion.
1. (genuinely impressed) Okay, Nolan actually got this part right.
2. (explaining) When the van falls, everyone inside falls with it. That's real weightlessness. That's why the hotel floats. Ten out of ten. `[NUM: 0 G ✔]`
⏸ (2.5 s, Arthur floating in the hallway)
3. (beat, then flat) And then the van hits the water.
4. (explaining) A fifty five foot drop puts you at around forty miles an hour. At forty, water doesn't move out of the way. It hits like a car crash. `[NUM: 55 FT · 40 MPH]`
5. (wincing) And everybody in there is asleep. No bracing. No airbags. Worst belly flop of your life, in a three ton metal box. `[PHOTO: belly flop]`
⏸ (2 s, the splash)
6. (asking, deadpan) So the kick wakes them up?
7. (closer) Yeah. In an ambulance.

## EP19 · Pacific Rim · cargo ship bat
⏸ OPEN (3 s): Gipsy drags the ship through the street.
1. (losing it) Bro is using a cargo ship as a baseball bat. `[REACT: kid_shocked]`
2. (honest) Look, coolest shot in the movie. But a ship isn't solid steel. It's a hollow box, built for water to hold up the whole bottom at once.
3. (explaining) Grab three hundred feet of ship by one end, and all that weight hangs off the middle. `[ARROW: weight down mid-hull]`
⏸ (2.5 s, the swing and the hit)
4. (matter of fact) It snaps before he finishes the swing. Real ships have broken in half sitting at the dock. `[PHOTO: SS Schenectady split in two, 1943 ✔]`
5. (laughing) It's like fighting a bear with a wet breadstick.
⏸ (2 s, the Kaiju goes down)
6. (closer) He didn't hit that Kaiju with a ship. He hit it with two.

## EP20 · Interstellar · the giant wave
⏸ OPEN (3 s): "Those aren't mountains. They're waves."
1. (dry) One hour here is seven years on Earth, and the ocean is ankle deep. Until it isn't.
2. (respect) And honestly? The wave is real science. Kip Thorne, actual Nobel Prize physicist, worked it out. A black hole that big can pull the ocean into a giant bulge. `[PHOTO: Kip Thorne]`
⏸ (2.5 s, the wave rises)
3. (serious) The problem is what's inside it. Four thousand feet of water, on a planet with thirty percent more gravity.
4. (relatable) At the bottom, that's over two thousand pounds per square inch. Your car tyre is thirty five. `[NUM: 2,300 PSI vs 35 PSI]`
5. (dry) The Ranger only lives because it surfs up the front. If that wave rolls over it, it's an aluminum pancake. `[PHOTO: crushed can]`
⏸ (2 s, the Ranger slides off the back)
6. (closer, half laughing) Also Doyle. Bro. You had one job. Run. `[REACT: facepalm_walkaway]`

## EP21 · Indiana Jones 4 · nuke fridge
⏸ OPEN (3 s): Indy climbs into the fridge.
1. (deadpan) Nuclear bomb goes off and Indy's first thought is... kitchen.
2. (fair) Everyone roasts the radiation. But a lead lined fridge would actually block some of that first flash. That part's not crazy.
⏸ (2.5 s, the blast launches the fridge)
3. (building) This is the crazy part. The blast throws a steel box from zero to hundreds of miles an hour in a split second.
4. (explaining) Fighter pilots black out around nine G's. This is way past that. In a metal box. With zero padding. `[NUM: 9 G]` ✔
5. (flat) He's not riding the shockwave. He's becoming a smoothie. `[PHOTO: blender]`
⏸ (2 s, the fridge tumbles down the hill)
6. (disbelief) Then it bounces down a rock hill like a dryer full of bricks, and he walks out with his hat on.
7. (closer) They don't make fridges like that anymore. Or archaeologists.

## EP22 · The Matrix · bullet dodge
⏸ OPEN (3 s): the agent fires, Neo leans back.
1. (preemptive, smiling) Yes, I know it's a simulation. Don't come for me.
2. (explaining) A Desert Eagle round crosses that roof in under twenty milliseconds. Your brain needs about two hundred just to notice the gun went off. `[NUM: 18 MS vs 200 MS]`
3. (dry) So he's ten times too slow before he even starts leaning.
⏸ (2.5 s, bullet time)
4. (pointing it out) But look at his feet. His whole body is behind his heels. Nothing is holding him up. `[ARROW: plumb line behind the heels]`
5. (laughing) In real life, that's not bullet time. That's a guy losing at limbo. `[PHOTO: limbo]`
⏸ (2 s, Neo drops to the floor)
6. (closer) Neo didn't need the red pill. He needed a chiropractor.

## EP23 · Spider-Man: Homecoming · the ferry
⏸ OPEN (3 s): the ferry splits, Peter grabs the webs.
1. (joking) Tobey stopped a train, so Tom said hold my backpack.
2. (explaining) That ferry weighs thousands of tons. It's splitting in half, both sides pulling away, and Peter's holding it with webs.
⏸ (2.5 s, the halves tilt)
3. (fine, let's say) Okay, say the webs hold. Look at what they're stuck to. `[ARROW: web anchors]`
4. (listing) Painted railings. Benches. Thin sheet metal. Hundreds of tons pulling on that? It peels right off. Like Velcro. `[PHOTO: velcro]`
5. (honest) And honestly, the movie knows. The webs snap and Tony has to bail him out.
⏸ (2 s, Iron Man's drones arrive)
6. (closer) Spider-Man couldn't hold that ferry. But whoever painted it? Hire that guy.

## EP24 · Empire Strikes Back · asteroid field
⏸ OPEN (3 s): the Falcon dives between rocks.
1. (correcting) Never tell Han the odds. Mostly because Threepio's are wrong.
2. (explaining) Real asteroid belts are almost empty. The average gap between big asteroids is around six hundred thousand miles. `[NUM: 600,000 MI]`
3. (relatable) That's more than twice the distance to the Moon. Stand on one asteroid and you can't even see the next one. `[PHOTO: Earth and Moon to scale]`
⏸ (2.5 s, TIE fighters hit rocks)
4. (dry) NASA has flown over a dozen spacecraft through the belt. Rocks they had to dodge? Zero.
5. (laughing) Han could fly through there on autopilot. Taking a nap.
⏸ (2 s, Threepio panicking)
6. (closer) Odds of hitting a rock in there? Basically zero. Odds Threepio stops talking? Also zero.

## EP25 · Fast & Furious 6 · endless runway
⏸ OPEN (3 s): the plane roars down the runway, cars on the wings.
1. (squinting) How long is this runway?
2. (explaining) This fight runs about thirteen minutes, and the plane is doing over a hundred miles an hour the whole time.
3. (counting) Do the math and the runway is about twenty six miles long. That's a marathon. `[NUM: ~26 MI]` `[PHOTO: marathon runners]`
⏸ (2.5 s, more runway)
4. (flat) The longest paved runway on Earth is three point four miles. `[NUM: 3.4 MI]`
5. (laughing) Then they try to hold back a four hundred ton plane with two cars and some harpoons. That's two golden retrievers versus a jumbo jet. `[PHOTO: golden retriever]`
⏸ (2 s, the explosion)
6. (closer, real life) Twenty six miles of runway. My airport can't even find me a gate.

## EP26 · Speed · the bus jump
⏸ OPEN (3 s): the bus flies across the gap.
1. (suspicious) Hold on. Where's the ramp?
⏸ (2.3 s) `[REACT: mourinho_no_comment "I prefer really not to speak"]`
2. (pointing it out) Look at the road. Dead flat. But the second the bus leaves, the nose goes up like a fighter jet. `[PHOTO: fighter jet takeoff]`
3. (explaining) Real physics says the opposite. The front wheels leave first, the back wheels are still on the road, so the nose drops.
⏸ (2 s, the bus at the edge)
4. (counting) At seventy miles an hour, fifty feet takes half a second. That's enough for gravity to drop a fifteen ton bus four feet. `[ARROW: ~4 FT drop]`
5. (wincing) So no flying. That bus goes nose first into concrete. `[PHOTO: crash test into barrier]`
⏸ (2 s, the bus lands)
6. (fun fact voice) Real story: the stunt used a hidden ramp, and the gap was added in post.
7. (closer) The bus didn't beat gravity. The editor did. `[REACT: laughing_duo]`

## EP27 · Age of Ultron · lifting Sokovia
⏸ OPEN (3 s): the city tears out of the ground.
1. (dry) Ultron read the entire internet and still skipped engineering class.
2. (explaining) That's hundreds of millions of tons of rock and city. Rock is great when you squish it. It's terrible when you bend it.
⏸ (2.5 s, the city rising)
3. (simple) Lift a two kilometer slab from the middle and the edges just... fall off.
4. (relatable) It's picking up a pizza with one finger in the middle. You keep the middle. The rest is on the floor. `[PHOTO: pizza falling]`
⏸ (2 s, debris falling off the edges)
5. (closer) Sokovia didn't fly. Downtown flew. The suburbs stayed home.

## EP28 · Gravity · Clooney lets go
⏸ OPEN (3 s): Clooney on the tether.
1. (blunt) George Clooney died for literally nothing.
2. (walking through it) Her foot catches the cords. They both stop. Fully stopped, next to the station.
3. (confused) And yet he's getting pulled away like he's hanging off a cliff.
⏸ (2.5 s, "you have to let me go")
4. (explaining) They're in orbit. Once they stop, nothing is pulling him. No cliff. No wind. Nothing.
5. (simple) One tiny tug on that rope, like lifting a soda can, and he floats right back to her.
⏸ (2 s, he unclips)
6. (closer) Newton's first law was right there, George. `[REACT: facepalm_walkaway]`

## EP29 · F9 · Pontiac in space
⏸ OPEN (3 s): the rocket fires on the Fiero.
1. (dry) NASA spent billions on rockets. Fast and Furious used duct tape.
2. (explaining) Getting to orbit isn't about going up. You have to go sideways, at seventeen thousand miles an hour. `[NUM: 17,500 MPH]`
3. (flat) That's why real rockets are almost ninety percent fuel. That little rocket gets a Pontiac maybe over a cloud.
⏸ (2.5 s, the car in space)
4. (fine, say they made it) And say they make it. The air inside the car pushes out at fifteen pounds per square inch. Over a whole windshield, that's tons. ✔ (~1.2 m² ≈ 13 tons)
5. (wincing) Those duct taped seams pop like a shaken soda. `[PHOTO: soda spraying]`
⏸ (2 s, Tej and Roman floating)
6. (closer, real life) Tej and Roman went to space in a Pontiac. I can't get my car through inspection.

## EP30 · The Dark Knight · catching Rachel
⏸ OPEN (3 s): Rachel falls, Batman dives after her.
1. (deadpan) Batman saved her from the pavement by slamming her into a taxi.
2. (generous) Okay, the cape flares out. Let's be nice and say they slow down to forty miles an hour.
⏸ (2.5 s, the cape opens)
3. (explaining) Now stop from forty in about one foot of taxi roof. That's over fifty G's. `[NUM: 50+ G]`
4. (dry) Crash test dummies get treated better than this. `[PHOTO: crash test dummy]`
⏸ (2 s, they hit the taxi)
5. (closer, dark) Rachel survived the Joker, a fall off a penthouse, and a taxi roof. And then... well. You know. `[REACT: kid_shocked]`

## EP31 · Armageddon · nuking the asteroid
⏸ OPEN (3 s): the drill rig on the asteroid.
1. (fun fact voice) NASA reportedly shows this movie to new managers. To count the mistakes.
2. (explaining) The asteroid is the size of Texas. About eight hundred miles wide. The plan? Drill eight hundred feet. `[NUM: 800 MI vs 800 FT]`
3. (dry) That's not deep. That's scratching the paint.
⏸ (2.5 s, drilling)
4. (explaining) Students in the UK did the math. Splitting a rock that size takes about a billion times the biggest nuke ever built.
5. (flat) One nuke, eight hundred feet down, is a firecracker on a bowling ball. `[PHOTO: bowling ball]`
⏸ (2 s, the explosion)
6. (closer) Bruce Willis didn't save Earth. He sent a slightly radioactive Texas at us.

## EP32 · Ghost Protocol · Burj climb
⏸ OPEN (3 s): Ethan's glove on the glass.
1. (surprised) Believe it or not, these gloves are kind of real.
2. (explaining) Stanford built gecko style pads with tiny wedges, and a grown man actually climbed a glass wall with them. `[PHOTO: gecko foot]`
⏸ (2.5 s, the climb)
3. (but) The catch is clean glass. Like, lab clean. This is Dubai. In the desert. That glass is covered in dust.
4. (explaining) And they hold when you hang straight down. Not when you swing out sideways like Spider-Man.
5. (simple) That pull pops them right off. Like a sticker. `[PHOTO: peeling sticker]`
⏸ (2 s, the glove fails)
6. (closer, fond) The craziest part? Tom Cruise actually hung off the real building. Tom Cruise is not okay.

## EP33 · Titanic · the door
⏸ OPEN (3 s): Rose on the panel, Jack in the water.
1. (tired of it) People have argued about this door for almost thirty years. And they're arguing the wrong thing.
2. (simple) Yes, two people fit. That was never the problem. The problem is floating.
⏸ (2.5 s, "I'll never let go")
3. (explaining) A board only holds up as much as the water it pushes aside. With just Rose, it's barely above water.
4. (explaining) Put Jack on it and the whole thing goes under. Now they're both in twenty eight degree water. `[NUM: 28°F]`
5. (pointing it out) The movie even shows it. He tries to climb on and it tips.
⏸ (2 s, the panel tips)
6. (fun fact voice) MythBusters found one fix. Tie her life jacket under the door.
7. (closer) So Rose wasn't selfish. Archimedes was.

## EP34 · Days of Future Past · Quicksilver
⏸ OPEN (3 s): the guards fire, time slows.
1. (dry) Quicksilver thinks he's pranking them. He just ended the whole room.
2. (explaining) Bullets go around seven hundred miles an hour. For them to look frozen, he's going thousands. Several times the speed of sound.
⏸ (2.5 s, him jogging through the kitchen)
3. (explaining) Now he moves a guy's head in a millisecond. Force is mass times acceleration. That's not a prank. That's getting hit by a train.
4. (flat) And breaking the sound barrier indoors? Every window in that kitchen is gone. `[REACT: kid_shocked]`
⏸ (2 s, the guards drop)
5. (closer) Good thing mutant powers come with a physics shield. Otherwise this is a horror movie.

## EP35 · Die Hard 2 · lighter on the fuel
⏸ OPEN (3 s): McClane drops the lighter.
1. (nostalgic) Peak nineties. Drop a lighter, blow up a plane.
2. (explaining) Except jet fuel isn't gasoline. It's basically kerosene, made on purpose to be hard to light.
⏸ (2.5 s, the flame starts)
3. (explaining) In a snowstorm, a puddle of cold jet fuel barely gives off vapor. Drop a lighter in it and it just... goes out. `[NUM: flash point 100°F]`
4. (dry) And even gasoline fire only crawls a few feet a second. That plane's doing over a hundred.
⏸ (2 s, the plane explodes)
5. (closer) Real ending: the bad guys fly off, and McClane's standing on a runway with a wet lighter.

## EP36 · The Avengers · Hulk punches the Leviathan
⏸ OPEN (3 s): "I'm always angry." Hulk punches the Leviathan.
1. (losing it) Bro. What is New York asphalt made of?
2. (explaining) That thing is an armored space whale. Thousands of tons, doing about forty miles an hour. `[NUM: ~40 MPH]`
3. (explaining) To stop it with one punch, all that momentum has to go through Hulk's feet and into the street.
⏸ (2.5 s, the Leviathan flips over him)
4. (simple) And Hulk can be as strong as he wants. The street isn't. `[ARROW: force through the legs into the road]`
5. (dry) That's regular asphalt over subway tunnels. He doesn't stop the whale. He goes through the road and catches the subway. `[PHOTO: subway train]`
⏸ (2 s, the Avengers circle up)
6. (closer) Strongest material in the MCU? Not vibranium. New York concrete.

## EP37 · The Batman · wingsuit crash
⏸ OPEN (3 s): the chute snags, he slams into the bridge and bounces off a bus.
1. (wincing) Okay. I love this movie. But Bruce is paralyzed.
2. (explaining) He hits concrete at around fifty five miles an hour, then bounces off a bus. `[NUM: ~55 MPH]`
⏸ (2.5 s, rolling down the road)
3. (preempting the comments) And yes, I know. "He's wearing armor."
4. (explaining) Armor stops knives and bullets. It doesn't stop your brain hitting the inside of your skull. Fifty five to zero in a tenth of a second is over twenty G's. `[NUM: 25 G]` ✔
5. (relatable) It's an egg in a steel box. The box is fine. The egg is not. `[PHOTO: cracked egg]`
⏸ (2 s, Batman groans and stands up)
6. (closer) That's not a limp. That's a medevac.

## EP38 · Superman (1978) · catching Lois
⏸ OPEN (3 s): Lois falls, Superman catches her.
1. (deadpan) Superman saved Lois from hitting the ground. By being the ground.
2. (explaining) She falls around ten stories. That's about sixty miles an hour when he grabs her. `[NUM: ~60 MPH]`
⏸ (2.5 s, "Easy, miss. I've got you.")
3. (explaining) And he stops her dead in about a foot. That's over a hundred G's. Into two arms made of steel. `[NUM: 100+ G]` ✔
4. (dry) Pavement or Superman. Same result. Better outfit.
5. (explaining) To actually save her, he dives down, matches her speed, and curves up slowly. `[ARROW: the gentle catch curve]`
⏸ (2 s, "You've got me? Who's got you?")
6. (closer) She asks who's got him. Wrong question. Who's got her spine?

## EP39 · The Martian · the dust storm
⏸ OPEN (3 s): the storm hits, the antenna takes Watney out.
1. (respect, then the twist) The Martian gets almost everything right. Except the first five minutes.
2. (explaining) Mars has air, but barely. Less than one percent of Earth's.
⏸ (2.5 s, the storm)
3. (explaining) So a hundred mile an hour storm on Mars pushes like a gentle breeze here. Under ten miles an hour. `[NUM: 100 MPH on Mars ≈ <10 MPH here]` ✔
4. (laughing) You can't tip a rocket with that. You can barely fly a kite. `[PHOTO: kite]`
5. (fun fact voice) And the author knows. Andy Weir said he made the storm up on purpose, just to strand Watney.
⏸ (2 s, Watney alone)
6. (closer, real life) Stranded on Mars by a light breeze. Honestly, same thing happens to my flights.

## EP40 · Captain America · the bouncing shield
⏸ OPEN (3 s, Civil War): the shield ricochets off the walls.
1. (suspicious) How is this shield bouncing?
2. (explaining) In the first movie, Howard Stark says vibranium is completely vibration absorbent. That's why Cap can take Thor's hammer and not fly into orbit.
⏸ (2.5 s, the hammer block from The Avengers, framed)
3. (explaining) But a bounce needs the energy to come back out. If the shield soaks up all of it, nothing comes back.
4. (dry) It hits the wall and drops. Like a wet beanbag. `[PHOTO: beanbag]`
⏸ (2 s, Peter: "That thing does not obey the laws of physics at all.")
5. (closer) Even Spider-Man said it. And the kid's right.

## EP41 · Pirates of the Caribbean · walking under the boat
⏸ OPEN (3 s): Jack and Will walk the sea floor under the boat.
1. (amused) Jack Sparrow's escape plan: walk across the ocean floor. Under a boat.
2. (explaining) That boat is trapping about a thousand liters of air. That pushes up with more than a ton. Literally a ton. `[NUM: 2,000+ LB UP]`
⏸ (2.5 s, the walk)
3. (explaining) Two guys weigh maybe three fifty together. Underwater, even less.
4. (laughing) They're not walking that boat down. That boat is taking them up. Fast. `[PHOTO: beach ball pushed underwater]`
⏸ (2 s, they come up on the beach)
5. (closer) Jack Sparrow didn't need a boat. He needed an anchor.

## EP42 · Godzilla vs. Kong · the aircraft carrier
⏸ OPEN (3 s): Godzilla climbs onto the carrier.
1. (shocked) Who let Godzilla on the boat? `[REACT: kid_shocked]`
2. (explaining) A Nimitz carrier weighs about a hundred thousand tons. Fully loaded. `[NUM: ~100,000 TONS]`
3. (explaining) Godzilla alone is officially around ninety nine thousand tons. Kong adds tens of thousands more.
⏸ (2.5 s, the fight on the deck)
4. (simple) So that's two monsters, heavier than the whole ship, standing on top of it.
5. (dry) Boats float by pushing water aside. This one runs out of water to push. It rolls over, and they're both swimming. `[PHOTO: capsized boat]`
⏸ (2 s, a punch lands)
6. (closer) The Navy spent billions on that ship. Godzilla used it as a boogie board.

## EP43 · Jaws · the scuba tank
⏸ OPEN (3 s): start RIGHT AFTER Brody's line (no swearing in the opening), the rifle aims.
1. (excited) One of the most famous shots in movie history. And it's wrong.
2. (explaining) A scuba tank is full of air. Normal air. It's not fuel. There's nothing in there to explode.
⏸ (2.5 s, the shot and the boom)
3. (fun fact voice) MythBusters actually tested this. They shot a scuba tank. No fireball.
4. (laughing) The air rushes out and the tank turns into a rocket. `[PHOTO: tank shooting off]`
⏸ (2 s, the shark sinks)
5. (closer) Brody doesn't blow up the shark. He gives it a jetpack.

## EP44 · Star Wars (1977) · space dogfights
⏸ OPEN (3 s): X-wings and TIE fighters scream past.
1. (smiling) Space battles sound amazing. Space would like a word.
2. (explaining) There's no air in space, so nothing carries the sound. Every blast, every explosion, every TIE fighter scream. Silent.
⏸ (2.5 s, a loud TIE fighter flyby)
3. (explaining) And the banking. Planes tilt their wings because the air pushes on them. No air, no push. Tilting an X-wing does nothing.
4. (cool) A real space fighter just spins around and flies backward while shooting.
⏸ (2 s, the trench run)
5. (closer, honest) Honestly though? A silent Death Star run would be terrifying. Lucas made the right call.

## EP45 · 2012 · outrunning the volcano
⏸ OPEN (3 s): Yellowstone erupts, the RV floors it.
1. (disbelief) John Cusack is outrunning a volcano. In an RV.
2. (explaining) That cloud is a pyroclastic flow. Gas, ash and rock moving at a hundred to over four hundred miles an hour. Faster than a Formula One car. `[NUM: 100 to 450 MPH]`
⏸ (2.5 s, the cloud behind them)
3. (explaining) And it's over a thousand degrees inside.
4. (dry) That RV does sixty. Downhill. With the wind. It's gone in seconds. `[PHOTO: old camper RV]`
⏸ (2 s, flaming rocks falling)
5. (closer) That's not an escape. That's how Pompeii happened.

## EP46 · Iron Man 3 · barrel of monkeys
⏸ OPEN (3 s): the passengers fall, the human chain forms.
1. (impressed) Barrel of monkeys. Great name. Terrible physics.
2. (explaining) Thirteen people in one chain. The person at the top is holding twelve people. That's over two thousand pounds. `[NUM: 2,000+ LB]`
⏸ (2.5 s, the chain falling)
3. (explaining) Then Tony pulls up before the water. That pull up adds two or three G's. Now it's four to six thousand pounds. On one arm.
4. (wincing) Tony zapping their hands so they can't let go doesn't help. The grip holds. The shoulder doesn't. `[PHOTO: shoulder x-ray]`
⏸ (2 s, everyone drops into the water)
5. (closer, dark) Everyone survived. The guy at the top just has really long arms now.

## EP47 · Fast X · driving down the dam
⏸ OPEN (3 s): the Charger goes over the dam wall.
1. (losing it) Dom is driving down a dam. Like, down. `[REACT: kid_shocked]`
2. (explaining) Tires grip because the car pushes into the road. On a wall, gravity pulls along the wall, not into it.
⏸ (2.5 s, the drive down)
3. (simple) No push, no grip. No grip, no steering, no gas, no brakes.
4. (dry) That's not driving anymore. That's falling with the radio on.
5. (explaining) An F1 car at serious speed makes enough downforce to stick. A Charger doesn't.
⏸ (2 s, the fireball)
6. (closer) Fast X: the first car chase that's technically skydiving.

## EP48 · John Wick: Chapter 2 · the silent subway fight
⏸ OPEN (3 s): suppressed shots across the station.
1. (confused) Why is nobody reacting to this?
2. (explaining) Silencers aren't silent. A suppressed nine millimeter is still around a hundred thirty decibels. `[NUM: ~130 dB]`
⏸ (2.5 s, the shots)
3. (relatable) That's louder than a jackhammer. Louder than a chainsaw. Inside a tiled tunnel, it echoes. `[PHOTO: jackhammer]`
4. (dry) And the commuters just... keep walking.
⏸ (2 s, Wick and Cassian on the stairs)
5. (closer) Actually, that's the most realistic part. New Yorkers would ignore it.

## EP49 · The Core · stepping outside
⏸ OPEN (3 s): the crew steps out into the giant geode.
1. (deadpan) They're deep in the Earth's mantle. And they just... stepped outside.
2. (explaining) Down there it's thousands of degrees. Hotter than surface lava.
⏸ (2.5 s, the crystal cave)
3. (explaining) And the pressure is hundreds of thousands of atmospheres. Solid rock flows like warm plastic.
4. (dry) A hollow crystal cave doesn't last down there. It gets squeezed shut. With them inside. `[PHOTO: crushed can]`
⏸ (2 s, the shiny suits)
5. (closer) The suits look great though. Ten out of ten for style.

## EP50 · Batman Begins · the microwave emitter
⏸ OPEN (3 s): the emitter flashes the water mains to steam.
1. (confused) So this machine boils water inside pipes. Through concrete.
2. (dry) Cool. You're sixty percent water. `[NUM: 60% WATER]`
⏸ (2.5 s, steam bursting from the street)
3. (explaining) Anything strong enough to boil water through steel pipes boils every person standing next to it. Ra's al Ghul included.
4. (flat) Gotham doesn't panic. Gotham steams. `[PHOTO: lobster pot]`
⏸ (2 s, the train with the emitter)
5. (closer) Best plan Ra's ever had: microwave Gotham. Worst plan: stand next to the microwave.

## EP51 · Back to the Future · 88 in a parking lot
⏸ OPEN (3 s): the DeLorean launches across the Twin Pines lot.
1. (nostalgic) Great Scott. That's a short parking lot.
2. (explaining) The real DeLorean had a hundred thirty horsepower. Zero to sixty took about ten seconds. `[NUM: 0–60 in ~10 s]`
⏸ (2.5 s, the run)
3. (explaining) After a full quarter mile, it was doing about eighty. Eighty eight needs even more road than that. `[NUM: ¼ MILE → ~80 MPH]`
4. (fun fact voice) And the real speedometer only went to eighty five. The movie had to build a fake one. `[PHOTO: 85 mph speedometer]`
⏸ (2 s, the fire trails)
5. (closer) Marty didn't need plutonium. He needed a longer parking lot.

## EP52 · Wanted · curving the bullet
⏸ OPEN (3 s): Wesley flicks his arm and the bullet curves.
1. (deadpan) Bro is throwing a curveball. With a gun.
2. (explaining) Once a bullet leaves the barrel, it goes straight. A tiny drop, a little wind. That's it.
⏸ (2.5 s, the curve)
3. (explaining) Swinging your arm adds maybe thirty miles an hour sideways. The bullet's doing eight hundred forward. It doesn't bend. It just goes straight, slightly to the side. `[NUM: 30 vs 800 MPH]`
4. (fun fact voice) MythBusters built a machine that whips a gun way faster than any human. The bullet still flew dead straight. `[REACT: facepalm_walkaway]`
⏸ (2 s, the bullet hits)
5. (closer) Curving bullets? Fake. Curving free kicks? That's just Beckham.

## EP53 · Return of the King · Mount Doom
⏸ OPEN (3 s): Frodo and Gollum fight over the lava.
1. (worried) Everyone's worried about the ring. I'm worried about the heat.
2. (explaining) Lava is around two thousand degrees. They're standing right over a lake of it. Inside a mountain. `[NUM: ~2,000°F]`
⏸ (2.5 s, the fight)
3. (explaining) Heat radiation climbs insanely fast with temperature. That close, their cloaks are smoking and their skin is blistering.
4. (dry) And the air in there is volcanic gas. Breathing it burns.
⏸ (2 s, Gollum falls)
5. (closer) Gollum fell in. Honestly, everyone in that room was already cooking.

## EP54 · Independence Day · the tunnel door
⏸ OPEN (3 s): the fireball rushes the tunnel, Boomer jumps.
1. (smiling) Everyone remembers the dog. Let's talk about the door.
2. (explaining) That blast moves faster than sound, with enough pressure to flatten buildings.
⏸ (2.5 s, the fire rushing through)
3. (explaining) And a tunnel doesn't protect you. It funnels the blast. It makes it worse.
4. (dry) That little maintenance door is coming off its hinges. And the fire eats the oxygen on its way past. `[PHOTO: blown out door]`
⏸ (2 s, Boomer makes it in)
5. (closer) Boomer survived anyway. Because in movies, the dog always survives.

## EP55 · The Day After Tomorrow · running from the cold
⏸ OPEN (3 s): the frost races down the hallway.
1. (deadpan) Jake Gyllenhaal is running from... the cold.
2. (explaining) That freezing air comes from way up high. But air that comes down gets squeezed, and squeezed air warms up. ✔
⏸ (2.5 s, the freeze wave)
3. (fun fact voice) That's the number one thing weather scientists hate about this movie.
4. (relatable) And even super cold air can't freeze stone in half a second. Air is bad at moving heat. It's why you can put your hand in a hot oven for a second, but you can't touch the tray. `[PHOTO: oven tray]`
⏸ (2 s, the door slams shut)
5. (closer) He survived by burning tax law books. Finally, a use for them.

---
✔ New facts not in the v2 docs (checked 2026-12-12): Lykan 0–60 in ~2.8 s ⇒ ~42 mph after 60 ft at constant
acceleration; SS Schenectady, a T2 tanker that split in two at its fitting dock in Portland, Oregon, January 1943;
fighter pilots tolerate ~9 G with a G-suit; a car windshield is ~1.2 m², so 14.7 psi on it ≈ 27,000 lb ≈ 13 tons;
Inception's van in free fall gives 0 G inside (the v2 doc's own point); EP37 24.6 m/s stopped in 0.1 s ≈ 25 G;
EP38 27 m/s stopped over 0.3 m ≈ 120 G; EP39 Mars air ≈ 0.6% of Earth's, so equal force needs √0.006 ≈ 0.08 of the
speed (100 mph ≈ 8 mph); EP55 sinking air warms by adiabatic compression (~10 °C per km).
EP01–15 (added 2026-12-12, same facts as their v2 scripts; `Upload:` and `Facts:` lines carry each episode's title and
notes): 68 RPM ≈ 1.13 turns per second; Mach 10 at altitude (~6,600 mph) ≈ 3× a rifle bullet (~1,400 to 2,000 mph);
a ~3,000 lb cruise missile ≈ a car, ~550 mph ≈ airliner cruise; "spaghettification" is the real astronomy term;
square cube law (2× size ⇒ 8× weight, 4× bone area); a giraffe's blood pressure is ~2× a human's.
