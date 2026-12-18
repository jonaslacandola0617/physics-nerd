import {Episode} from '../template/types';
import words from './ep28.words.json';

// EP28 — Gravity (2013): Kowalski lets go of the tether. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/28-gravity-tether/cut_clips.py.

const C = (name: string) => `ep28/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep28/assets/${name}`;

export const ep28: Episode = {
  id: 'ep28',
  title: ['Physics Nerd reacts to', 'Gravity'],
  voiceover: 'ep28/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['stopped', 'orbit', 'tug'], red: ['nothing', 'cliff']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-letgo'), start: 0, label: 'Clooney lets go'}},
    {
      kind: 'vo', from: 0, to: 2.78,
      clip: {file: C('05-float'), start: 0, label: 'Drifting off into the void'},
      overlays: [{type: 'meme', file: M('facepalm_walkaway.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'literally', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 2.78, to: 6.0,
      clip: {file: C('03-tangled'), start: 0, label: 'Caught in the parachute cords'},
      overlays: [{type: 'pop', text: 'FOOT CATCHES THE CORDS', x: 50, y: 22, at: 'foot', dur: 1.6, color: '#FFD60A', size: 80}],
    },
    {
      kind: 'vo', from: 6.0, to: 9.62,
      clip: {file: C('03-tangled'), start: 4.0, label: 'Tangled at the station'},
      overlays: [{type: 'stamp', text: 'FULLY STOPPED', good: true, at: 'fully', dur: 1.2}],
    },
    {
      kind: 'vo', from: 9.62, to: 12.76,
      clip: {file: C('03-tangled'), start: 10.0, label: 'Clooney on the tether'},
      overlays: [
        {type: 'meme', file: M('cena_are_you_sure.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'pulled', dur: 1.6, volume: -40},
        {type: 'meme', file: A('cliff-climber.jpg'), emoji: '', corner: 'inset', at: 'cliff', dur: 1.0, sfx: 'pop'},
      ],
    },
    {
      kind: 'pause', from: 12.76, to: 19.23,
      clip: {file: C('03-tangled'), start: 8.5, label: 'Freeze: two astronauts, one rope, in orbit', zoom: 0.05},
      overlays: [
        {type: 'pop', text: 'NOTHING PULLING HIM', x: 50, y: 18, at: 'nothing', dur: 3.6, color: '#FF3B30', size: 85},
        {type: 'pop', text: 'NO CLIFF', x: 50, y: 34, at: 'cliff', dur: 2.2, color: '#FFFFFF', size: 85},
        {type: 'pop', text: 'NO WIND', x: 50, y: 50, at: 'wind', dur: 1.4, color: '#FFFFFF', size: 85},
      ],
    },
    {
      kind: 'vo', from: 19.23, to: 24.45,
      clip: {file: C('03-tangled'), start: 13.0, rate: 0.7, label: 'Ryan reaching for him'},
      overlays: [
        {type: 'pop', text: 'ONE TINY TUG', x: 50, y: 22, at: 'tug', dur: 1.4, color: '#FFD60A'},
        {type: 'meme', file: A('soda-can.jpg'), emoji: '', corner: 'inset', at: 'soda', dur: 1.0, sfx: 'pop'},
      ],
    },
    {
      kind: 'vo', from: 24.45, to: 27.49,
      clip: {file: C('05-float'), start: 2.0, label: 'Floating away'},
      overlays: [
        {type: 'pop', text: "NEWTON'S 1ST LAW", x: 50, y: 22, at: "Newton's", dur: 1.8, color: '#FFD60A'},
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'right', dur: 1.6, volume: -40},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-float'), start: 4.0, label: 'Gone (under the meme)'},
      overlays: [{type: 'meme', file: M('scott_no_god_please_no.mp4'), emoji: '', corner: 'full', at: 0, dur: 2.0, start: 0.3, volume: -8}],
    },
  ],
};
