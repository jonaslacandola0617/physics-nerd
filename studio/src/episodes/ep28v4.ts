import {Episode} from '../template/types';
import words from './ep28v4.words.json';

// EP28 Gravity, letting go (3 February): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep28_v4.mp4.
export const ep28v4: Episode = {
  id: 'ep28v4',
  title: ['Physics Nerd reacts to', 'Gravity'],
  voiceover: 'ep28/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: [], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep28/clips/film1_v4.mp4', start: 0, label: "03-tangled 5-8: 3 s: she grabs the strap (03-tangled)"}},
    {kind: 'vo', from: 0, to: 2.24, clip: {file: 'ep28/clips/03-tangled.mp4', start: 8, rate: 0.893, zoom: 0.06, label: "Okay. She caught him."}},
    {kind: 'vo', from: 2.24, to: 4.45, clip: {file: 'ep28/clips/03-tangled.mp4', start: 13, rate: 0.905, zoom: 0.06, label: "They stopped. Everybody breathe."}, overlays: [
      {type: 'pop', text: "STOPPED", x: 50, y: 20, at: 0.09, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 4.45, to: 5.96, clip: {file: 'ep28/clips/03-tangled.mp4', start: 10, label: "So why is he still being"}, overlays: [
      {type: 'meme', file: 'memes/flight_woah.webm', emoji: '', corner: 'br', scale: 0.7, start: 0.2, volume: -80, at: 1.09, dur: 1.35},
    ]},
    {kind: 'vo', from: 5.96, to: 7.55, clip: {file: 'ep28/clips/01-letgo.mp4', start: 0, label: "pulled? By what?"}},
    {kind: 'vo', from: 7.55, to: 8.85, clip: {file: 'ep28/clips/03-tangled.mp4', start: 8, label: "There's no cliff. There's no"}, overlays: [
      {type: 'meme', file: 'ep28/assets/cliff-climber.jpg', emoji: '', corner: 'inset', at: 0.32, dur: 0.95},
    ]},
    {kind: 'vo', from: 8.85, to: 11.98, clip: {file: 'ep28/clips/05-float.mp4', start: 0, zoom: 0.06, label: "wind. Once you stop up there, you just... stay."}, overlays: [
      {type: 'pop', text: "SPEED: 0", x: 50, y: 20, at: 2.39, dur: 0.69, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep28/clips/film2_v4.mp4', start: 0, label: "01-letgo 0-2.5: 2.5 s: he lets go and drifts away (01-letgo)"}},
    {kind: 'vo', from: 11.98, to: 14.08, clip: {file: 'ep28/clips/01-letgo.mp4', start: 2.5, label: "Oh, good. He's leaving."}},
    {kind: 'vo', from: 14.08, to: 16.2, clip: {file: 'ep28/clips/03-tangled.mp4', start: 13, label: "One little tug on that strap, like opening a"}, overlays: [
      {type: 'meme', file: 'ep28/assets/hand-opening-drawer.jpg', emoji: '', corner: 'inset', at: 2.06, dur: 1.40},
    ]},
    {kind: 'vo', from: 16.2, to: 18.22, clip: {file: 'ep28/clips/01-letgo.mp4', start: 3, label: "drawer, and he floats right back to her."}},
    {kind: 'vo', from: 18.22, to: 20.05, clip: {file: 'ep28/clips/03-tangled.mp4', start: 15, rate: 0.929, label: "A DRAWER, George."}, overlays: [
      {type: 'pop', text: "ONE TUG", x: 50, y: 20, at: 0.41, dur: 1.37, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep28/clips/film3_v4.mp4', start: 0, label: "05-float 0-2: 2 s: he floats off alone (05-float)"}},
    {kind: 'vo', from: 20.05, to: 25.42, clip: {file: 'ep28/clips/05-float.mp4', start: 2, rate: 0.764, zoom: 0.06, label: "And now he's telling her how pretty the sun is. It's beautiful. I'm crying."}, overlays: [
      {type: 'meme', file: 'ep28/assets/sunrise-from-orbit.jpg', emoji: '', corner: 'inset', at: 1.88, dur: 1.40},
    ]},
    {kind: 'vo', from: 25.42, to: 27.52, clip: {file: 'ep28/clips/05-float.mp4', start: 4, label: "It makes no sense, and I'm crying."}, overlays: [
      {type: 'meme', file: 'ep28/assets/cut-onion.jpg', emoji: '', corner: 'inset', at: 0.65, dur: 1.40},
    ]},
  ],
};
