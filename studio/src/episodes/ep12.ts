import {Episode} from '../template/types';
import words from './ep12.words.json';

// EP12 — The Martian (2015): the glove thruster. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/12-martian-glove/cut_clips.py. Footage: glove close-up, flies arm-first and off-centre, tumbles, Lewis catches him.

const C = (name: string) => `ep12/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep12/assets/${name}`;

export const ep12: Episode = {
  id: 'ep12',
  title: ['Physics Nerd reacts to', 'The Martian'],
  voiceover: 'ep12/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['works', 'rocket', 'partial'], red: ['spin', 'hand']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('02-thrust'), start: 9.0, label: 'Watney flying arm-first'}},
    {
      kind: 'vo', from: 0, to: 2.9,
      clip: {file: C('01-poke'), start: 0, label: 'Poking the glove'},
      overlays: [{type: 'meme', file: A('glove-puncture.jpg'), emoji: '', corner: 'inset', at: 'stab', dur: 1.2, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 2.9, to: 4.7,
      clip: {file: C('05-end'), start: 0.5, label: 'Watney in his helmet'},
      overlays: [{type: 'stamp', text: 'RESPECT', good: true, at: 'respect', dur: 1.0}],
    },
    {
      kind: 'vo', from: 4.7, to: 7.03,
      clip: {file: C('02-thrust'), start: 0, label: 'Lewis waiting, Watney jets toward her'},
      overlays: [{type: 'pop', text: 'IT WORKS', x: 50, y: 22, at: 'works', dur: 1.0, color: '#30D158'}],
    },
    {
      kind: 'vo', from: 7.03, to: 10.3,
      clip: {file: C('02-thrust'), start: 2.5, label: 'Jetting across'},
      overlays: [{type: 'pop', text: '~4 PSI', x: 50, y: 22, at: 'four', dur: 1.8, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 10.3, to: 14.17,
      clip: {file: C('02-thrust'), start: 6.0, label: 'Flying arm-first'},
      overlays: [
        {type: 'meme', file: M('flight_woah.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'pushes', dur: 1.8, volume: -40},
        {type: 'pop', text: 'TINY ROCKET', x: 50, y: 22, at: 'tiny', dur: 1.0, color: '#30D158'},
      ],
    },
    {
      kind: 'pause', from: 14.17, to: 18.41,
      clip: {file: C('02-thrust'), start: 10.5, label: 'Freeze: arm out, off-centre'},
      overlays: [
        {type: 'arrow', x1: 92, y1: 14, x2: 72, y2: 44, at: 'hand', dur: 2.0, label: 'THE HOLE', color: '#FF3B30'},
        {type: 'pop', text: 'NOT HIS MIDDLE', x: 50, y: 70, at: 'middle', dur: 0.9, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 18.41, to: 22.05,
      clip: {file: C('03-tumble'), start: 0, label: 'Tumbling over Mars'},
      overlays: [
        {type: 'pop', text: 'YOU SPIN', x: 50, y: 22, at: 'spin', dur: 1.0, color: '#FF3B30'},
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'straight', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 22.05, to: 24.58,
      clip: {file: C('03-tumble'), start: 4.0, label: 'Tumbling'},
      overlays: [{type: 'meme', file: A('deflated-balloon.jpg'), emoji: '', corner: 'inset', at: 'balloon', dur: 1.3, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 24.58, to: 28.84,
      clip: {file: C('04-catch'), start: 0, label: 'Lewis grabs him'},
      overlays: [
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'shows', dur: 1.8, volume: -40},
        {type: 'stamp', text: 'PARTIAL CREDIT', good: true, at: 'partial', dur: 1.0},
      ],
    },
    {
      kind: 'vo', from: 28.84, to: 31.5,
      clip: {file: C('04-catch'), start: 4.5, label: 'Catch and tether'},
      overlays: [{type: 'pop', text: 'VENTING OXYGEN', x: 50, y: 22, at: 'oxygen', dur: 1.2, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 31.5, to: 33.8,
      clip: {file: C('05-end'), start: 2.5, label: 'Watney and Lewis'},
      overlays: [{type: 'pop', text: 'PEAK WATNEY', x: 50, y: 22, at: 'Watney', dur: 1.2, color: '#FFD60A'}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('03-tumble'), start: 6.6, label: 'Tumbling over Mars (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_woman.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
