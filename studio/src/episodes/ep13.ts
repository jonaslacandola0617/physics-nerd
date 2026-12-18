import {Episode} from '../template/types';
import words from './ep13.words.json';

// EP13 — Mission: Impossible – Rogue Nation (2015): hanging off the A400M. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/13-mi-plane-hang/cut_clips.py. Footage: business suit, gripping the door down the runway, takeoff, hanging above the fields, tumbling inside.

const C = (name: string) => `ep13/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep13/assets/${name}`;

export const ep13: Episode = {
  id: 'ep13',
  title: ['Physics Nerd reacts to', 'Mission: Impossible'],
  voiceover: 'ep13/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['real', '150', 'harness'], red: ['hurricane', 'paintball']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-takeoff'), start: 0, label: 'Hanging on the door at takeoff'}},
    {
      kind: 'vo', from: 0, to: 4.62,
      clip: {file: C('02-hang'), start: 0, label: 'On the door down the runway'},
      overlays: [
        {type: 'meme', file: M('owen_wow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'actually', dur: 1.8, volume: -40},
        {type: 'stamp', text: 'REAL. 8 TIMES.', good: true, at: 'eight', dur: 1.0},
      ],
    },
    {
      kind: 'vo', from: 4.62, to: 9.28,
      clip: {file: C('03-run'), start: 0, label: 'Sprint, wing, takeoff'},
      overlays: [
        {type: 'pop', text: 'BOLTED HARNESS', x: 50, y: 22, at: 'harness', dur: 1.4, color: '#30D158'},
        {type: 'pop', text: 'SPECIAL LENSES', x: 50, y: 22, at: 'contact', dur: 1.2, color: '#30D158'},
      ],
    },
    {
      kind: 'vo', from: 9.28, to: 12.98,
      clip: {file: C('05-airborne'), start: 0, label: 'A400M climbing'},
      overlays: [
        {type: 'meme', file: A('stressed-agent.jpg'), emoji: '', corner: 'inset', at: 'Ethan', dur: 1.2, sfx: 'pop'},
        {type: 'pop', text: 'SUIT + FINGERTIPS', x: 50, y: 22, at: 'fingertips', dur: 1.0, color: '#FF3B30', size: 80},
      ],
    },
    {
      kind: 'vo', from: 12.98, to: 16.28,
      clip: {file: C('03-run'), start: 6.0, label: 'Takeoff run'},
      overlays: [{type: 'pop', text: '150 MPH', x: 50, y: 22, at: '150', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'pause', from: 16.28, to: 21.27,
      clip: {file: C('05-airborne'), start: 8.4, label: 'Freeze: face in the wind'},
      overlays: [
        {type: 'arrow', x1: 90, y1: 16, x2: 64, y2: 52, at: 'hold', dur: 2.0, label: 'FINGERTIPS', color: '#FF3B30'},
        {type: 'pop', text: 'HURRICANE WIND', x: 50, y: 22, at: 'hurricane', dur: 1.4, color: '#FF3B30'},
        {type: 'pop', text: 'PAINTED METAL', x: 50, y: 70, at: 'painted', dur: 1.0, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 21.27, to: 25.7,
      clip: {file: C('02-hang'), start: 3.9, label: 'Hanging high above'},
      overlays: [
        {type: 'pop', text: 'ONE PEBBLE', x: 50, y: 22, at: 'pebble', dur: 1.2, color: '#FFD60A'},
        {type: 'meme', file: A('paintball.jpg'), emoji: '', corner: 'inset', at: 'paintball', dur: 1.2, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 25.7, to: 29.36,
      clip: {file: C('05-airborne'), start: 2.0, label: 'Hanging on'},
      overlays: [
        {type: 'pop', text: 'HAIR: PERFECT', x: 50, y: 22, at: 'hair', dur: 1.2, color: '#30D158'},
        {type: 'stamp', text: 'STYLIST MVP', good: true, at: 'stylist', dur: 1.0},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('06-inside'), start: 0.5, label: 'Tumbles inside (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_duo.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
