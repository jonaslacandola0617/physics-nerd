import {Episode} from '../template/types';
import words from './ep33.words.json';

// EP33 — Titanic (1997): could Jack have fit on the door? Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/33-titanic-door/cut_clips.py. Footage: Rose on the wall panel, Jack in the water holding on, their
// hands, Rose sliding off into the water.

const C = (name: string) => `ep33/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep33/assets/${name}`;

export const ep33: Episode = {
  id: 'ep33',
  title: ['Physics Nerd reacts to', 'Titanic'],
  voiceover: 'ep33/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['Archimedes', 'MythBusters', 'floating'], red: ['wrong', 'tips', 'selfish']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-panel'), start: 0, label: 'Rose on the door, Jack in the water'}},
    {
      kind: 'vo', from: 0, to: 5.63,
      clip: {file: C('02-room'), start: 0, label: 'The door, wide'},
      overlays: [
        {type: 'pop', text: 'ALMOST 30 YEARS', x: 50, y: 22, at: '30', dur: 1.8, color: '#FFD60A', size: 80},
        {type: 'meme', file: M('cena_are_you_sure.webm'), emoji: '', corner: 'br', scale: 0.7, at: 'wrong', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'pause', from: 5.63, to: 11.05,
      clip: {file: C('01-panel'), start: 1.0, label: 'Freeze: the door'},
      overlays: [
        {type: 'arrow', x1: 30, y1: 30, x2: 50, y2: 58, at: 'two', dur: 3.5, label: 'ROOM FOR TWO?', color: '#FFD60A'},
        {type: 'pop', text: 'FLOATING ≠ HOLDING UP', x: 50, y: 82, at: 'floating', dur: 1.0, color: '#FF3B30', size: 72},
      ],
    },
    {
      kind: 'vo', from: 11.05, to: 17.73,
      clip: {file: C('03-waterline'), start: 0, label: 'Rose on the board, right at the waterline'},
      overlays: [
        {type: 'meme', file: A('pool-float.jpg'), emoji: '', corner: 'inset', at: 'board', dur: 1.3, sfx: 'pop'},
        {type: 'pop', text: 'BARELY ABOVE WATER', x: 50, y: 22, at: 'barely', dur: 1.3, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 17.73, to: 22.99,
      clip: {file: C('04-hands'), start: 0, label: 'Jack in the water'},
      overlays: [
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'under', dur: 1.4, volume: -40},
        {type: 'meme', file: A('frozen-face.jpg'), emoji: '', corner: 'inset', at: '28', dur: 1.3, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 22.99, to: 26.79,
      clip: {file: C('02-room'), start: 13.0, label: 'Rose on the door'},
      overlays: [{type: 'stamp', text: 'IT TIPS', good: false, at: 'tips', dur: 1.0}],
    },
    {
      kind: 'vo', from: 26.79, to: 31.26,
      clip: {file: C('05-sink'), start: 8.0, label: 'The frozen water, wide'},
      overlays: [
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.7, at: 'MythBusters', dur: 1.8, volume: -40},
        {type: 'pop', text: 'LIFE JACKET UNDER IT', x: 50, y: 22, at: 'jacket', dur: 1.4, color: '#30D158'},
      ],
    },
    {
      kind: 'vo', from: 31.26, to: 34.46,
      clip: {file: C('05-sink'), start: 0, label: 'Jack, frozen'},
      overlays: [
        {type: 'pop', text: 'SELFISH?', x: 50, y: 22, at: 'selfish', dur: 0.9, color: '#FF3B30'},
        {type: 'pop', text: 'NO. ARCHIMEDES.', x: 50, y: 22, at: 'Archimedes', dur: 1.1, color: '#FFD60A'},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-sink'), start: 11.5, label: 'Rose in the water (movie audio)'},
      overlays: [{type: 'meme', file: M('coffin_dance.webm'), emoji: '', corner: 'br', scale: 0.85, at: 0, dur: 2.0, volume: -8}],
    },
  ],
};
