import {Episode} from '../template/types';
import words from './ep08.words.json';

// EP08 — The Dark Knight (2008): flipping the 18-wheeler. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/08-darkknight-truck/cut_clips.py. Footage: cables hook the truck, lampposts ripped out, the flip, Joker crawling out.

const C = (name: string) => `ep08/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep08/assets/${name}`;

export const ep08: Episode = {
  id: 'ep08',
  title: ['Physics Nerd reacts to', 'The Dark Knight'],
  voiceover: 'ep08/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['15', 'CGI', 'piston'], red: ['snap', 'rope']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('03-flip'), start: 0, label: 'The truck flips'}},
    {
      kind: 'vo', from: 0, to: 3.76,
      clip: {file: C('01-chase'), start: 0, label: 'Joker, Batpod, cables'},
      overlays: [
        {type: 'pop', text: '18-WHEELER', x: 50, y: 22, at: '18', dur: 1.2, color: '#FFD60A'},
        {type: 'pop', text: 'WITH A ROPE', x: 50, y: 22, at: 'rope', dur: 0.9, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 3.76, to: 6.8,
      clip: {file: C('03-flip'), start: 3.0, label: 'Truck on its roof'},
      overlays: [{type: 'pop', text: '15+ TONS', x: 50, y: 22, at: '15', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 6.8, to: 9.8,
      clip: {file: C('01-chase'), start: 9.9, label: 'Batpod weaving the cable'},
      overlays: [
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'anchor', dur: 1.8, volume: -40},
        {type: 'pop', text: 'ANCHOR: 2 STREETLIGHTS', x: 50, y: 22, at: 'two', dur: 1.4, color: '#FF3B30', size: 72},
      ],
    },
    {
      kind: 'pause', from: 9.8, to: 13.76,
      clip: {file: C('01-chase'), start: 10.45, label: 'Freeze: Batpod at the lamppost'},
      overlays: [
        {type: 'pop', text: 'BUILT FOR WIND', x: 50, y: 70, at: 'wind', dur: 1.0, color: '#30D158'},
        {type: 'stamp', text: 'NOT A TRUCK', good: false, at: 'truck', dur: 1.0},
      ],
    },
    {
      kind: 'vo', from: 13.76, to: 17.8,
      clip: {file: C('02-poles'), start: 0, label: 'Lampposts ripped out'},
      overlays: [
        {type: 'pop', text: 'BOLTS SNAP', x: 50, y: 22, at: 'snap', dur: 1.0, color: '#FF3B30'},
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'poles', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 17.8, to: 21.0,
      clip: {file: C('03-flip'), start: 0, label: 'The flip'},
      overlays: [{type: 'stamp', text: 'THE FLIP: REAL', good: true, at: 'real', dur: 1.0}],
    },
    {
      kind: 'vo', from: 21.0, to: 24.33,
      clip: {file: C('03-flip'), start: 5.5, label: 'Truck on its roof, smoke'},
      overlays: [
        {type: 'meme', file: M('owen_wow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'Chicago', dur: 1.8, volume: -40},
        {type: 'pop', text: 'NO CGI', x: 50, y: 22, at: 'CGI', dur: 1.0, color: '#30D158'},
      ],
    },
    {
      kind: 'vo', from: 24.33, to: 27.6,
      clip: {file: C('04-joker'), start: 0.2, label: 'Joker crawls out of the cab'},
      overlays: [{type: 'pop', text: 'HIDDEN PISTON', x: 50, y: 22, at: 'piston', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 27.6, to: 30.71,
      clip: {file: C('04-joker'), start: 3.6, label: 'Joker walking off'},
      overlays: [
        {type: 'meme', file: M('mourinho_no_comment.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'Gotham', dur: 2.0, volume: -40},
        {type: 'pop', text: 'BANKS: NOT SO MUCH', x: 50, y: 22, at: 'banks', dur: 0.9, color: '#FF3B30', size: 72},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-batpod'), start: 0.3, label: 'Batpod wall-bounce U-turn (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_duo.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
