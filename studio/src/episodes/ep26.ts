import {Episode} from '../template/types';
import words from './ep26.words.json';

// EP26 — Speed (1994): the bus jumps the freeway gap. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/26-speed-bus/cut_clips.py.

const C = (name: string) => `ep26/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep26/assets/${name}`;

export const ep26: Episode = {
  id: 'ep26',
  title: ['Physics Nerd reacts to', 'Speed'],
  voiceover: 'ep26/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['ramp', 'flat', 'drops', 'editor'], red: ['concrete', 'post']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-jump'), start: 2.5, label: 'The bus flies off the ledge'}},
    {
      kind: 'vo', from: 0, to: 1.88,
      clip: {file: C('05-gap'), start: 5.0, label: 'Overhead: the gap'},
      overlays: [{type: 'meme', file: M('nick_young.webm'), emoji: '', corner: 'bl', scale: 0.62, at: "where's", dur: 1.8, volume: -40}],
    },
    {
      kind: 'vo', from: 1.88, to: 4.6,
      clip: {file: C('03-road'), start: 0, label: 'The bus on the flat freeway'},
      overlays: [{type: 'pop', text: 'DEAD FLAT', x: 50, y: 22, at: 'flat', dur: 1.2, color: '#FFFFFF'}],
    },
    {
      kind: 'vo', from: 4.6, to: 7.95,
      clip: {file: C('01-jump'), start: 3.0, rate: 0.75, label: 'Nose up off the ledge'},
      overlays: [{type: 'meme', file: A('fighter-jet.jpg'), emoji: '', corner: 'inset', at: 'fighter', dur: 1.0, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 7.95, to: 11.4,
      clip: {file: C('05-gap'), start: 0, label: 'The bus heads for the gap'},
      overlays: [{type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'opposite', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 11.4, to: 15.14,
      clip: {file: C('04-edge'), start: 0, rate: 0.26, label: 'Off the edge, slow-mo'},
      overlays: [{type: 'pop', text: 'NOSE DROPS', x: 50, y: 22, at: 'nose', dur: 1.4, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 15.14, to: 19.4,
      clip: {file: C('03-road'), start: 4.0, label: 'The speedometer, Jack'},
      overlays: [
        {type: 'pop', text: '70 MPH', x: 50, y: 22, at: '70', dur: 1.4, color: '#FFD60A'},
        {type: 'pop', text: '50 FT ≈ 0.5 S', x: 50, y: 22, at: '50', dur: 1.6, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 19.4, to: 24.41,
      clip: {file: C('02-air'), start: 0, rate: 0.5, label: 'The bus in the air, slow-mo'},
      overlays: [
        {type: 'meme', file: M('speed_shocked.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 'gravity', dur: 2.0, volume: -40},
        {type: 'pop', text: '15 TONS', x: 50, y: 22, at: '15', dur: 1.0, color: '#FFD60A'},
        {type: 'pop', text: '−4 FT', x: 50, y: 22, at: 'four', dur: 1.2, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 24.41, to: 28.58,
      clip: {file: C('06-land'), start: 0, label: 'The bus lands'},
      overlays: [
        {type: 'stamp', text: 'NO FLYING', good: false, at: 'flying', dur: 1.0},
        {type: 'meme', file: A('crash-barrier.jpg'), emoji: '', corner: 'inset', at: 'concrete', dur: 1.0, sfx: 'vine_boom'},
      ],
    },
    {kind: 'vo', from: 28.58, to: 29.52, clip: {file: C('03-road'), start: 9.0, label: 'Jack'}},
    {
      kind: 'vo', from: 29.52, to: 33.24,
      clip: {file: C('01-jump'), start: 0, label: 'Up to the edge'},
      overlays: [
        {type: 'pop', text: 'HIDDEN RAMP', x: 50, y: 22, at: 'hidden', dur: 1.5, color: '#FFD60A'},
        {type: 'pop', text: 'GAP ADDED IN POST', x: 50, y: 34, at: 'gap', dur: 1.6, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 33.24, to: 36.44,
      clip: {file: C('02-air'), start: 0, rate: 0.78, label: 'The jump again'},
      overlays: [{type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'editor', dur: 1.8, volume: -40}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('06-land'), start: 1.0, label: 'The bus rolls on (movie audio)'},
      overlays: [{type: 'meme', file: M('drake_dance.webm'), emoji: '', corner: 'bl', scale: 0.75, at: 0, dur: 2.0, volume: -8}],
    },
  ],
};
