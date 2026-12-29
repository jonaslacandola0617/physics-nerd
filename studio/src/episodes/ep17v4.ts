import {Episode} from '../template/types';
import words from './ep17v4.words.json';

// EP17 Iron Man 2, the suitcase suit (5 February): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep17_v4.mp4.
export const ep17v4: Episode = {
  id: 'ep17v4',
  title: ['Physics Nerd reacts to', 'Iron Man 2'],
  voiceover: 'ep17/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["fifty", "hundred", "two"], red: ["her", "throw"]},
  beats: [
    // film moment
    {kind: 'play', dur: 2.7, clip: {file: 'ep17/clips/film1_v4.mp4', start: 0, label: "01-toss 0-2.7: 3 s: Pepper throws the case (01-toss)"}},
    {kind: 'vo', from: 0, to: 1.61, clip: {file: 'ep17/clips/01-toss.mp4', start: 0.8, label: "Did she just THROW that?"}, overlays: [
      {type: 'meme', file: 'memes/speed_shocked.webm', emoji: '', corner: 'br', scale: 0.75, start: 5.2, volume: -80, at: 0.64, dur: 1.40},
    ]},
    {kind: 'vo', from: 1.61, to: 7.35, clip: {file: 'ep17/clips/02-case.mp4', start: 11, rate: 0.592, zoom: 0.06, label: "For a whole metal suit to fit in there, it has to be packed almost solid. That's around two hundred pounds."}, overlays: [
      {type: 'pop', text: "~200 LB", x: 50, y: 20, at: 4.49, dur: 1.41, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 7.35, to: 11.72, clip: {file: 'ep17/clips/02-case.mp4', start: 4, zoom: 0.06, label: "The airline gets mad at me over fifty. She did it from the back seat of a car."}, overlays: [
      {type: 'meme', file: 'ep17/assets/carry-on.jpg', emoji: '', corner: 'inset', at: 0.2, dur: 1.40},
      {type: 'pop', text: "AIRLINE LIMIT: 50 LB", x: 50, y: 20, at: 1.64, dur: 1.60, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep17/clips/film2_v4.mp4', start: 0, label: "03-plates 0-2.5: 2.5 s: the suit unfolds (03-plates)"}},
    {kind: 'vo', from: 11.72, to: 15.99, clip: {file: 'ep17/clips/03-plates.mp4', start: 3, rate: 0.937, zoom: 0.06, label: "This is a great scene. It is. I'm just asking where the motors are."}, overlays: [
      {type: 'meme', file: 'ep17/assets/electric-motor.jpg', emoji: '', corner: 'inset', at: 3.42, dur: 1.33},
    ]},
    {kind: 'vo', from: 15.99, to: 18.86, clip: {file: 'ep17/clips/03-plates.mp4', start: 7, zoom: 0.06, label: "And the wires. And the battery. There's no room"}, overlays: [
      {type: 'meme', file: 'ep17/assets/car-battery.jpg', emoji: '', corner: 'inset', at: 1.46, dur: 0.95},
    ]},
    {kind: 'vo', from: 18.86, to: 21.23, clip: {file: 'ep17/clips/02-case.mp4', start: 12, zoom: 0.06, label: "left in there. He'd have to leave out the pants."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep17/clips/film3_v4.mp4', start: 0, label: "04-done 0-2: 2 s: the mask closes (04-done)"}},
    {kind: 'vo', from: 21.23, to: 23.42, clip: {file: 'ep17/clips/04-done.mp4', start: 2, label: "And everyone's looking at Tony."}},
    {kind: 'vo', from: 23.42, to: 25.21, clip: {file: 'ep17/clips/01-toss.mp4', start: 0.7, label: "He stepped on a box."}},
    {kind: 'vo', from: 25.21, to: 28.08, clip: {file: 'ep17/clips/03-plates.mp4', start: 13, zoom: 0.06, label: "She pitched a refrigerator. Give HER the suit."}, overlays: [
      {type: 'meme', file: 'ep21/assets/fridge-1950s.jpg', emoji: '', corner: 'inset', at: 0.62, dur: 1.40},
      {type: 'stamp', text: "GIVE HER THE SUIT", good: true, at: 2.07, dur: 0.75},
    ]},
  ],
};
