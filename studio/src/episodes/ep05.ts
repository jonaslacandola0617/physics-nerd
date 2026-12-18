import {Episode} from '../template/types';
import words from './ep05.words.json';

// EP05 — Jurassic Park (1993): the T-Rex chasing the Jeep. Script: episodes/vo_dar/S1_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/05-jurassicpark-trex/cut_clips.py. Footage: rex out of the trees, legs pumping, Muldoon driving, the mirror shot with the sticker.

const C = (name: string) => `ep05/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep05/assets/${name}`;

export const ep05: Episode = {
  id: 'ep05',
  title: ['Physics Nerd reacts to', 'Jurassic Park'],
  voiceover: 'ep05/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['86', 'convex', 'escorting'], red: ['snap', 'lizard']},
  beats: [
    {kind: 'play', dur: 2.9, clip: {file: C('04-must-go-faster'), start: 0, label: 'Malcolm: \'Must go faster.\''}},
    {
      kind: 'vo', from: 0, to: 2.83,
      clip: {file: C('05-jeep-gaining'), start: 0, label: 'Rex gaining, Jeep bouncing'},
      overlays: [{type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'losing', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 2.83, to: 6.9,
      clip: {file: C('03-rex-legs'), start: 0, label: 'Rex running, legs pumping'},
      overlays: [{type: 'pop', text: 'SCIENTISTS CHECKED', x: 50, y: 22, at: 'checked', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 6.9, to: 10.8,
      clip: {file: C('03-rex-legs'), start: 4.5, label: 'Rex legs mid-stride'},
      overlays: [{type: 'pop', text: '86% LEG MUSCLE', x: 50, y: 22, at: '86', dur: 1.8, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 10.8, to: 14.21,
      clip: {file: C('03-rex-legs'), start: 9.0, label: 'Rex running'},
      overlays: [{type: 'meme', file: A('chicken-legs.jpg'), emoji: '', corner: 'inset', at: 'drumstick', dur: 1.3, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 14.21, to: 17.9,
      clip: {file: C('05-jeep-gaining'), start: 3.0, label: 'Jeep bouncing'},
      overlays: [{type: 'pop', text: 'UNDER 20 MPH', x: 50, y: 22, at: '20', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 17.9, to: 20.99,
      clip: {file: C('01-chase-start'), start: 0, label: 'Rex emerges from the trees'},
      overlays: [
        {type: 'pop', text: 'BONES SNAP', x: 50, y: 22, at: 'snap', dur: 1.0, color: '#FF3B30'},
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'bones', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 20.99, to: 22.57,
      clip: {file: C('06-muldoon'), start: 0.6, label: 'Muldoon at the wheel'},
      overlays: [{type: 'meme', file: A('bicycle.jpg'), emoji: '', corner: 'inset', at: 'bike', dur: 1.2, sfx: 'pop'}],
    },
    {
      kind: 'pause', from: 22.57, to: 27.99,
      clip: {file: C('07-mirror'), start: 1.3, label: 'Freeze: mirror and the sticker'},
      overlays: [
        {type: 'pop', text: 'CONVEX MIRROR', x: 50, y: 22, at: 'convex', dur: 1.6, color: '#FFD60A'},
        {type: 'arrow', x1: 18, y1: 40, x2: 40, y2: 78, at: 'Objects', dur: 0.9, label: 'THE STICKER', color: '#FFD60A'},
        {type: 'stamp', text: 'ACCURATE', good: true, at: 'closer', dur: 1.0},
      ],
    },
    {
      kind: 'vo', from: 27.99, to: 30.92,
      clip: {file: C('09-jeep-off'), start: 0, label: 'Jeep speeding off'},
      overlays: [{type: 'pop', text: 'ESCORT MODE', x: 50, y: 22, at: 'escorting', dur: 1.0, color: '#30D158'}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('02-rex-roar'), start: 0, label: 'Rex roaring behind the Jeep (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_dog.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 1.8, volume: -6}],
    },
  ],
};
