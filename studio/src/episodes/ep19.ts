import {Episode} from '../template/types';
import words from './ep19.words.json';

// EP19 — Pacific Rim (2013): Gipsy Danger swings a cargo ship at a kaiju. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/19-pacificrim-ship/cut_clips.py.

const C = (name: string) => `ep19/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep19/assets/${name}`;

export const ep19: Episode = {
  id: 'ep19',
  title: ['Physics Nerd reacts to', 'Pacific Rim'],
  voiceover: 'ep19/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['hollow', 'middle', 'dock'], red: ['snaps', 'breadstick', 'two']},
  beats: [
    {kind: 'play', dur: 2.4, clip: {file: C('01-swing'), start: 0, label: 'Gipsy swings the ship'}},
    {
      kind: 'vo', from: 0, to: 3.86,
      clip: {file: C('03-ship'), start: 9.0, label: 'The swing'},
      overlays: [{type: 'meme', file: A('baseball-bat.jpg'), emoji: '', corner: 'inset', at: 'baseball', dur: 1.0, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 3.86, to: 8.6,
      clip: {file: C('03-ship'), start: 0, label: 'Dragging the ship through the street'},
      overlays: [
        {type: 'meme', file: M('owen_wow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'coolest', dur: 1.6, volume: -40},
        {type: 'pop', text: 'NOT SOLID STEEL', x: 50, y: 22, at: 'solid', dur: 1.6, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 8.6, to: 13.44,
      clip: {file: C('02-held'), start: 0, rate: 0.41, label: 'The ship held up by one end'},
      overlays: [
        {type: 'pop', text: 'HOLLOW BOX', x: 50, y: 22, at: 'hollow', dur: 1.6, color: '#FFD60A'},
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'water', dur: 2.2, volume: -40},
      ],
    },
    {
      kind: 'pause', from: 13.44, to: 18.17,
      clip: {file: C('02-held'), start: 1.0, label: 'Freeze: 300 ft of ship hanging from one end', zoom: 0.05},
      overlays: [
        {type: 'arrow', x1: 57, y1: 88, x2: 57, y2: 10, at: '300', dur: 2.4, label: '300 FT', color: '#FFFFFF'},
        {type: 'pop', text: 'ALL THE WEIGHT → THE MIDDLE', x: 50, y: 50, at: 'weight', dur: 2.0, color: '#FF3B30', size: 80},
      ],
    },
    {
      kind: 'vo', from: 18.17, to: 21.2,
      clip: {file: C('03-ship'), start: 11.5, label: 'The ship smashes into the kaiju'},
      overlays: [{type: 'stamp', text: 'SNAPS', good: false, at: 'snaps', dur: 1.3}],
    },
    {
      kind: 'vo', from: 21.2, to: 23.99,
      clip: {file: C('04-hull'), start: 0, rate: 0.39, label: 'The hull, slow-mo'},
      overlays: [
        {type: 'pop', text: 'REAL SHIPS BREAK IN HALF', x: 50, y: 22, at: 'broken', dur: 1.8, color: '#FFD60A', size: 85},
        {type: 'meme', file: M('speed_shocked.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 'half', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 23.99, to: 26.78,
      clip: {file: C('01-swing'), start: 0, rate: 0.87, label: 'The swing again'},
      overlays: [{type: 'meme', file: A('breadstick.jpg'), emoji: '', corner: 'inset', at: 'breadstick', dur: 1.2, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 26.78, to: 29.98,
      clip: {file: C('03-ship'), start: 12.0, rate: 0.78, label: 'The hit, close'},
      overlays: [{type: 'stamp', text: 'TWO SHIPS', good: false, at: 'two', dur: 1.0}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('02-held'), start: 0, label: 'The ship, held up (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_duo.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
