import {Episode} from '../template/types';
import words from './ep15.words.json';

// EP15 — Godzilla (2014): walking through San Francisco. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/15-godzilla-sanfrancisco/cut_clips.py. Footage: Golden Gate arrival, tanks open fire, streets, the head above the skyline.

const C = (name: string) => `ep15/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep15/assets/${name}`;

export const ep15: Episode = {
  id: 'ep15',
  title: ['Physics Nerd reacts to', 'Godzilla'],
  voiceover: 'ep15/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['90', 'eight', '15'], red: ['snap', 'sewers']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('05-roar'), start: 0, label: 'Godzilla at the Golden Gate'}},
    {
      kind: 'vo', from: 0, to: 2.98,
      clip: {file: C('04-street'), start: 0, label: 'Street, people fleeing'},
      overlays: [{type: 'meme', file: A('road-repair.jpg'), emoji: '', corner: 'inset', at: 'road', dur: 1.2, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 2.98, to: 6.3,
      clip: {file: C('03-walk'), start: 0, label: 'Tanks, the bridge'},
      overlays: [{type: 'pop', text: '90,000 TONS', x: 50, y: 22, at: '90', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 6.3, to: 9.17,
      clip: {file: C('02-bridge'), start: 0, label: 'Plates in the bay, at the bridge'},
      overlays: [
        {type: 'meme', file: A('aircraft-carrier.jpg'), emoji: '', corner: 'inset', at: 'aircraft', dur: 1.3, sfx: 'vine_boom'},
        {type: 'pop', text: 'ON 2 LEGS', x: 50, y: 22, at: 'legs', dur: 0.9, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 9.17, to: 12.5,
      clip: {file: C('06-head'), start: 0, label: 'Head above the skyline'},
      overlays: [{type: 'pop', text: '2× SIZE = 8× WEIGHT', x: 50, y: 22, at: 'eight', dur: 1.4, color: '#FFD60A', size: 72}],
    },
    {
      kind: 'vo', from: 12.5, to: 15.73,
      clip: {file: C('02-bridge'), start: 3.0, label: 'At the bridge'},
      overlays: [
        {type: 'pop', text: 'BONES: ONLY 4× STRONGER', x: 50, y: 22, at: 'four', dur: 1.4, color: '#FF3B30', size: 72},
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'bones', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'pause', from: 15.73, to: 19.46,
      clip: {file: C('01-tower'), start: 2.5, label: 'Freeze: between the skyscrapers'},
      overlays: [
        {type: 'arrow', x1: 25, y1: 20, x2: 70, y2: 72, at: 'bones', dur: 1.8, label: 'LEG BONES', color: '#FF3B30'},
        {type: 'pop', text: 'BONES SNAP', x: 50, y: 70, at: 'snap', dur: 1.4, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 19.46, to: 22.0,
      clip: {file: C('04-street'), start: 2.5, label: 'The street'},
      overlays: [{type: 'pop', text: 'NOT SOLID ROCK', x: 50, y: 22, at: 'solid', dur: 1.2, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 22.0, to: 25.19,
      clip: {file: C('03-walk'), start: 4.0, label: 'Tanks open fire'},
      overlays: [
        {type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'asphalt', dur: 1.6, volume: -40},
        {type: 'pop', text: 'SEWERS + SUBWAYS', x: 50, y: 22, at: 'sewers', dur: 1.4, color: '#FFD60A', size: 80},
      ],
    },
    {
      kind: 'vo', from: 25.19, to: 27.91,
      clip: {file: C('04-street'), start: 3.7, label: 'Street, people fleeing'},
      overlays: [{type: 'meme', file: A('coffee-shop.jpg'), emoji: '', corner: 'inset', at: 'Starbucks', dur: 1.3, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 27.91, to: 31.2,
      clip: {file: C('06-head'), start: 3.0, label: 'Head way above the skyline'},
      overlays: [{type: 'pop', text: '2× BLOOD PRESSURE', x: 50, y: 22, at: 'double', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 31.2, to: 34.92,
      clip: {file: C('06-head'), start: 5.0, label: 'The neck'},
      overlays: [
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'neck', dur: 1.8, volume: -40},
        {type: 'pop', text: '15 STORIES', x: 50, y: 22, at: '15', dur: 1.2, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 34.92, to: 38.37,
      clip: {file: C('02-bridge'), start: 7.5, label: 'At the bridge'},
      overlays: [
        {type: 'stamp', text: 'MISSILES: OPTIONAL', good: false, at: 'missiles', dur: 1.0},
        {type: 'pop', text: 'JUST LET HIM WALK', x: 50, y: 22, at: 'walk', dur: 0.8, color: '#30D158'},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('03-walk'), start: 8.5, label: 'Tanks open fire (movie audio)'},
      overlays: [{type: 'meme', file: M('speed_laugh_chair.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
