import {Episode} from '../template/types';
import words from './ep23v4.words.json';

// EP23 Spider-Man, the ferry (22 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep23_v4.mp4.
export const ep23v4: Episode = {
  id: 'ep23v4',
  title: ['Physics Nerd reacts to', 'Spider-Man: Homecoming'],
  voiceover: 'ep23/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["thousands"], red: ["water"]},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep23/clips/01-hold.mp4', start: 0, label: "3 s: Peter holds both halves (01-hold)"}},
    {kind: 'vo', from: 0, to: 2.58, clip: {file: 'ep23/clips/01-hold.mp4', start: 3, zoom: 0.06, label: "Kid. Let go of the boat."}},
    {kind: 'vo', from: 2.58, to: 5.48, clip: {file: 'ep23/clips/02-wide.mp4', start: 0, zoom: 0.06, label: "That ferry weighs thousands of tons, and he's holding it"}, overlays: [
      {type: 'pop', text: "THOUSANDS OF TONS", x: 50, y: 20, at: 0.94, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 5.48, to: 7.55, clip: {file: 'ep23/clips/01-hold.mp4', start: 0, rate: 0.966, label: "shut like a jacket with a broken zipper."}},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep23/clips/03-webs.mp4', start: 0, label: "2.5 s: webs straining (03-webs)"}},
    {kind: 'vo', from: 7.55, to: 10.08, clip: {file: 'ep23/clips/03-webs.mp4', start: 2, rate: 0.791, zoom: 0.06, label: "Say the webs are strong enough. What are they stuck"}},
    {kind: 'vo', from: 10.08, to: 12.85, clip: {file: 'ep23/clips/02-wide.mp4', start: 13, rate: 0.758, zoom: 0.06, label: "to? Railings. Benches. Paint."}, overlays: [
      {type: 'meme', file: 'ep23/assets/velcro.jpg', emoji: '', corner: 'inset', at: 1.82, dur: 0.91},
    ]},
    {kind: 'vo', from: 12.85, to: 16.08, clip: {file: 'ep23/clips/03-webs.mp4', start: 4, zoom: 0.06, label: "You didn't save the ferry. You're about to own a bench."}},
    {kind: 'vo', from: 16.08, to: 18.44, clip: {file: 'ep23/clips/02-wide.mp4', start: 1, rate: 0.847, zoom: 0.06, label: "And the boat is open down the middle. Webs"}},
    {kind: 'vo', from: 18.44, to: 21.72, clip: {file: 'ep23/clips/02-wide.mp4', start: 4, rate: 0.915, zoom: 0.06, label: "don't stop WATER. That's the one thing a boat has to do."}, overlays: [
      {type: 'arrow', x1: 50, y1: 16, x2: 50, y2: 48, at: 0.6, dur: 1.7},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep23/clips/04-ironman.mp4', start: 2, label: "2 s: Iron Man flies in (04-ironman)"}},
    {kind: 'vo', from: 21.72, to: 23.33, clip: {file: 'ep23/clips/04-ironman.mp4', start: 2.5, rate: 0.932, label: "Good. An adult."}},
    {kind: 'vo', from: 23.33, to: 25.76, clip: {file: 'ep23/clips/04-ironman.mp4', start: 2, rate: 0.823, zoom: 0.06, label: "Tony pushes it closed and welds it."}},
    {kind: 'vo', from: 25.76, to: 27.52, clip: {file: 'ep23/clips/02-wide.mp4', start: 0, rate: 0.568, label: "Then he yells at a teenager."}},
    {kind: 'vo', from: 27.52, to: 30.24, clip: {file: 'ep23/clips/05-tony.mp4', start: 0, zoom: 0.06, label: "I know that man. That's my dad with a leaky sink."}},
  ],
};
