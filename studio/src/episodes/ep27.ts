import {Episode} from '../template/types';
import words from './ep27.words.json';

// EP27 — Avengers: Age of Ultron (2015): lifting Sokovia. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/27-ultron-sokovia/cut_clips.py.

const C = (name: string) => `ep27/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep27/assets/${name}`;

export const ep27: Episode = {
  id: 'ep27',
  title: ['Physics Nerd reacts to', 'Age of Ultron'],
  voiceover: 'ep27/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['engineering', 'squish', 'middle'], red: ['bend', 'downtown']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('04-under'), start: 4.5, label: 'Rock hanging under the city'}},
    {
      kind: 'vo', from: 0, to: 4.35,
      clip: {file: C('06-ultron'), start: 0, label: 'Ultron'},
      overlays: [{type: 'meme', file: M('speed_laugh_chair.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'skipped', dur: 1.8, volume: -40}],
    },
    {
      kind: 'vo', from: 4.35, to: 8.2,
      clip: {file: C('01-lift'), start: 0, label: 'Sokovia tears out of the ground'},
      overlays: [{type: 'pop', text: 'HUNDREDS OF MILLIONS OF TONS', x: 50, y: 22, at: 'hundreds', dur: 2.0, color: '#FFD60A', size: 75}],
    },
    {
      kind: 'vo', from: 8.2, to: 11.99,
      clip: {file: C('03-wide'), start: 3.0, label: 'The city and the helicarrier'},
      overlays: [
        {type: 'pop', text: 'SQUISH IT: GREAT', x: 50, y: 18, at: 'squish', dur: 2.6, color: '#30D158', size: 85},
        {type: 'pop', text: 'BEND IT: TERRIBLE', x: 50, y: 34, at: 'bend', dur: 1.2, color: '#FF3B30', size: 85},
      ],
    },
    {
      kind: 'vo', from: 11.99, to: 17.49,
      clip: {file: C('04-under'), start: 4.5, label: 'Under the slab'},
      overlays: [
        {type: 'pop', text: '2 KM SLAB', x: 50, y: 22, at: 'two', dur: 1.5, color: '#FFD60A'},
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'edges', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 17.49, to: 23.31,
      clip: {file: C('03-wide'), start: 0, label: 'Above the clouds'},
      overlays: [
        {type: 'meme', file: A('pizza.jpg'), emoji: '', corner: 'inset', at: 'pizza', dur: 1.3, sfx: 'pop'},
        {type: 'meme', file: A('cheese-pull.jpg'), emoji: '', corner: 'inset', at: 'floor', dur: 1.0, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 23.31, to: 26.88,
      clip: {file: C('02-float'), start: 0, label: 'The city floating'},
      overlays: [{type: 'stamp', text: 'DOWNTOWN ONLY', good: false, at: 'downtown', dur: 1.2}],
    },
    {
      kind: 'vo', from: 26.88, to: 29.05,
      clip: {file: C('01-lift'), start: 3.0, label: 'The cliff edge'},
      overlays: [{type: 'meme', file: M('speed_laughing.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'suburbs', dur: 1.8, volume: -40}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-blast'), start: 1.5, label: 'The city breaks up (under the meme)'},
      overlays: [{type: 'meme', file: M('coyote_boulder_flat.mp4'), emoji: '', corner: 'full', at: 0, dur: 2.0, start: 3.0, volume: -8}],
    },
  ],
};
