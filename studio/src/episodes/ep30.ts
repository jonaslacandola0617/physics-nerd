import {Episode} from '../template/types';
import words from './ep30.words.json';

// EP30 — The Dark Knight (2008): Batman catches Rachel onto a taxi. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/30-darkknight-rachel/cut_clips.py. Footage: it IS a taxi and the driver is shown.

const C = (name: string) => `ep30/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep30/assets/${name}`;

export const ep30: Episode = {
  id: 'ep30',
  title: ['Physics Nerd reacts to', 'The Dark Knight'],
  voiceover: 'ep30/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['cape', 'nice', 'roof'], red: ['taxi', 'gs']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('03-cape'), start: 2.5, label: 'The fall between the towers'}},
    {
      kind: 'vo', from: 0, to: 2.5,
      clip: {file: C('01-catch'), start: 1.0, label: 'Batman dives after Rachel'},
      overlays: [{type: 'stamp', text: 'SAVED?', good: true, at: 'saved', dur: 1.0}],
    },
    {
      kind: 'vo', from: 2.5, to: 4.54,
      clip: {file: C('04-impact'), start: 0, rate: 0.49, label: 'Slam onto the taxi'},
      overlays: [{type: 'meme', file: A('taxi.jpg'), emoji: '', corner: 'inset', at: 'taxi', dur: 1.0, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 4.54, to: 9.84,
      clip: {file: C('03-cape'), start: 5.5, rate: 0.98, label: 'The cape flares'},
      overlays: [
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'nice', dur: 1.6, volume: -40},
        {type: 'pop', text: '40 MPH', x: 50, y: 22, at: '40', dur: 1.4, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 9.84, to: 13.4,
      clip: {file: C('04-impact'), start: 0, rate: 0.28, label: 'Onto the roof, slow-mo'},
      overlays: [
        {type: 'pop', text: '40 → 0 IN 1 FOOT', x: 50, y: 22, at: 'stop', dur: 2.0, color: '#FF3B30'},
        {type: 'meme', file: A('flattened-metal.jpg'), emoji: '', corner: 'inset', at: 'roof', dur: 0.9, sfx: 'pop'},
      ],
    },
    {
      kind: 'vo', from: 13.4, to: 15.31,
      clip: {file: C('02-roof'), start: 1.0, label: 'Rachel on the roof'},
      overlays: [
        {type: 'pop', text: '50+ G', x: 50, y: 22, at: '50', dur: 1.4, color: '#FF3B30'},
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'Gs', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 15.31, to: 17.75,
      clip: {file: C('02-roof'), start: 3.0, label: 'Catching their breath'},
      overlays: [{type: 'meme', file: A('crash-dummy.jpg'), emoji: '', corner: 'inset', at: 'Crash', dur: 1.2, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 17.75, to: 21.0,
      clip: {file: C('01-catch'), start: 2.0, label: 'The catch again'},
      overlays: [
        {type: 'pop', text: 'THE JOKER ✓', x: 50, y: 18, at: 'Joker', dur: 3.0, color: '#30D158', size: 85},
        {type: 'pop', text: 'PENTHOUSE FALL ✓', x: 50, y: 34, at: 'fall', dur: 2.2, color: '#30D158', size: 85},
      ],
    },
    {
      kind: 'vo', from: 21.0, to: 24.84,
      clip: {file: C('05-driver'), start: 0, rate: 0.53, label: 'The cab driver, window shattered'},
      overlays: [
        {type: 'pop', text: 'TAXI ROOF ✓', x: 50, y: 50, at: 'taxi', dur: 1.0, color: '#30D158', size: 85},
        {type: 'meme', file: M('mourinho_no_comment.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'then', dur: 1.8, volume: -40},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.2, clip: {file: C('02-roof'), start: 6.0, label: 'Rachel (movie audio)'},
      overlays: [{type: 'meme', file: M('coffin_dance.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0.1, dur: 2.1, volume: -8}],
    },
  ],
};
