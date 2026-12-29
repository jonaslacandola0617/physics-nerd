import {Episode} from '../template/types';
import words from './ep21v4.words.json';

// EP21 Indiana Jones, the nuke fridge (8 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep21_v4.mp4.
export const ep21v4: Episode = {
  id: 'ep21v4',
  title: ['Physics Nerd reacts to', 'Indiana Jones 4'],
  voiceover: 'ep21/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["nine"], red: ["for"]},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep21/clips/film1_v4.mp4', start: 0, label: "02-fridge 1-4: 3 s: Indy climbs into the fridge (02-fridge)"}},
    {kind: 'vo', from: 0, to: 3.52, clip: {file: 'ep21/clips/02-fridge.mp4', start: 3, rate: 0.852, zoom: 0.06, label: "There's a nuclear bomb outside, and he's emptying the fridge."}, overlays: [
      {type: 'meme', file: 'ep21/assets/mushroom-cloud.jpg', emoji: '', corner: 'inset', at: 0.66, dur: 1.5},
      {type: 'meme', file: 'ep21/assets/fridge-1950s.jpg', emoji: '', corner: 'inset', at: 2.57, dur: 0.91},
    ]},
    {kind: 'vo', from: 3.52, to: 8.01, clip: {file: 'ep21/clips/02-fridge.mp4', start: 4.9, rate: 0.468, zoom: 0.06, label: "Fine. It's lead lined. That would block some of the radiation. I'll allow it."}, overlays: [
      {type: 'arrow', x1: 48, y1: 28, x2: 76, y2: 50, at: 1.24, dur: 1.7},
      {type: 'stamp', text: "I'LL ALLOW IT", good: true, at: 3.54, dur: 0.91},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep21/clips/film2_v4.mp4', start: 0, label: "01-launch 1.3-3.8: 2.5 s: the fridge flies past the car (01-launch)"}},
    {kind: 'vo', from: 8.01, to: 9.84, clip: {file: 'ep21/clips/01-launch.mp4', start: 2, rate: 0.984, label: "The fridge just passed a car!"}},
    {kind: 'vo', from: 9.84, to: 16, clip: {file: 'ep21/clips/03-blast.mp4', start: 7, zoom: 0.06, label: "Fighter pilots start blacking out around nine G's. This is way past that, and his seat belt is a vegetable drawer."}, overlays: [
      {type: 'meme', file: 'ep26/assets/fighter-jet.jpg', emoji: '', corner: 'inset', at: 0.25, dur: 1.49},
      {type: 'pop', text: "~9 G: PILOTS BLACK OUT", x: 50, y: 20, at: 1.78, dur: 1.6, color: '#FFD60A'},
      {type: 'meme', file: 'ep21/assets/vegetable-drawer.jpg', emoji: '', corner: 'inset', at: 5.05, dur: 1.07},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep21/clips/film3_v4.mp4', start: 0, label: "01-launch 7-9: 2 s: the fridge slams and tumbles (04-tumble)"}},
    {kind: 'vo', from: 16, to: 19.7, clip: {file: 'ep21/clips/04-tumble.mp4', start: 0, zoom: 0.06, label: "Now it's bouncing. He's a smoothie. Somebody bring a straw."}, overlays: [
      {type: 'meme', file: 'ep21/assets/smoothie.jpg', emoji: '', corner: 'inset', at: 1.71, dur: 1.5},
    ]},
    {kind: 'vo', from: 19.7, to: 21.45, clip: {file: 'ep21/clips/05-cloud.mp4', start: 0, label: "He's fine. He's got his hat."}, overlays: [
      {type: 'meme', file: 'ep21/assets/fedora.jpg', emoji: '', corner: 'inset', at: 0.8, dur: 0.91},
    ]},
    {kind: 'vo', from: 21.45, to: 27.6, clip: {file: 'ep21/clips/05-cloud.mp4', start: 0, rate: 0.976, zoom: 0.06, label: "And now he's just standing there, looking at the mushroom cloud. Sir. That's the part the fridge was FOR."}, overlays: [
      {type: 'arrow', x1: 66, y1: 62, x2: 38, y2: 32, at: 2.76, dur: 1.7},
    ]},
  ],
};
