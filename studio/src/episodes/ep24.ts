import {Episode} from '../template/types';
import words from './ep24.words.json';

// EP24 — The Empire Strikes Back (1980): the asteroid field. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/24-empire-asteroids/cut_clips.py.

const C = (name: string) => `ep24/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep24/assets/${name}`;

export const ep24: Episode = {
  id: 'ep24',
  title: ['Physics Nerd reacts to', 'The Empire Strikes Back'],
  voiceover: 'ep24/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['empty', 'moon', 'autopilot'], red: ['wrong', 'zero']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-field'), start: 0, label: 'Into the asteroid field'}},
    {
      kind: 'vo', from: 0, to: 4.0,
      clip: {file: C('05-odds'), start: 0, label: 'C-3PO'},
      overlays: [{type: 'stamp', text: 'WRONG', good: false, at: 'wrong', dur: 1.0}],
    },
    {
      kind: 'vo', from: 4.0, to: 7.5,
      clip: {file: C('03-ties'), start: 0, label: 'Asteroids tumbling'},
      overlays: [{type: 'pop', text: 'ALMOST EMPTY', x: 50, y: 22, at: 'empty', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 7.5, to: 11.06,
      clip: {file: C('03-ties'), start: 7.0, label: 'TIE fighters weave through'},
      overlays: [
        {type: 'pop', text: '~600,000 MILES APART', x: 50, y: 22, at: '600,000', dur: 2.0, color: '#FFD60A', size: 90},
        {type: 'meme', file: M('flight_woah.webm'), emoji: '', corner: 'br', scale: 0.7, at: 'miles', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 11.06, to: 14.5,
      clip: {file: C('04-surface'), start: 4.0, label: 'Skimming the asteroid surface'},
      overlays: [{type: 'pop', text: '2× EARTH → MOON', x: 50, y: 22, at: 'twice', dur: 1.8, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 14.5, to: 17.27,
      clip: {file: C('03-ties'), start: 11.0, label: 'The Falcon over the surface'},
      overlays: [{type: 'meme', file: A('blindfold.jpg'), emoji: '', corner: 'inset', at: "can't", dur: 1.1, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 17.27, to: 21.0,
      clip: {file: C('01-field'), start: 0, label: 'The Falcon dodging rocks'},
      overlays: [{type: 'pop', text: 'NASA: 12+ PROBES', x: 50, y: 22, at: 'NASA', dur: 1.8, color: '#FFFFFF'}],
    },
    {
      kind: 'vo', from: 21.0, to: 23.18,
      clip: {file: C('03-ties'), start: 2.0, label: 'A rock swings past'},
      overlays: [
        {type: 'stamp', text: 'ZERO', good: true, at: 'Zero', dur: 1.0},
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'Rocks', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 23.18, to: 27.29,
      clip: {file: C('04-surface'), start: 5.0, label: 'Down the trench'},
      overlays: [
        {type: 'pop', text: 'AUTOPILOT', x: 50, y: 22, at: 'autopilot', dur: 1.4, color: '#FFD60A'},
        {type: 'meme', file: 'ep18/assets/nap.jpg', emoji: '', corner: 'inset', at: 'nap', dur: 1.0, sfx: 'pop'},
      ],
    },
    {
      kind: 'vo', from: 27.29, to: 30.8,
      clip: {file: C('03-ties'), start: 4.0, label: 'Asteroids drifting'},
      overlays: [{type: 'pop', text: 'ODDS: ~0', x: 50, y: 22, at: 'Basically', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 30.8, to: 33.83,
      clip: {file: C('05-odds'), start: 1.0, label: 'C-3PO, still talking'},
      overlays: [
        {type: 'meme', file: M('speed_laugh_chair.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'talking', dur: 1.6, volume: -40},
        {type: 'stamp', text: 'ALSO ZERO', good: false, at: 'Also', dur: 1.0},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-odds'), start: 2.3, label: 'C-3PO (movie audio)'},
      overlays: [{type: 'meme', file: M('mourinho_no_comment.webm'), emoji: '', corner: 'br', scale: 0.8, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
