import {Episode} from '../template/types';
import words from './ep23.words.json';

// EP23 — Spider-Man: Homecoming (2017): holding the ferry together. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/23-homecoming-ferry/cut_clips.py.

const C = (name: string) => `ep23/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep23/assets/${name}`;

export const ep23: Episode = {
  id: 'ep23',
  title: ['Physics Nerd reacts to', 'Spider-Man: Homecoming'],
  voiceover: 'ep23/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['backpack', 'stuck', 'painted'], red: ['velcro', 'snap']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-hold'), start: 0, label: 'Spidey between the two halves'}},
    {
      kind: 'vo', from: 0, to: 4.01,
      clip: {file: C('01-hold'), start: 1.99, label: 'Peter straining'},
      overlays: [
        {type: 'meme', file: A('subway.jpg'), emoji: '', corner: 'inset', at: 'train', dur: 1.0},
        {type: 'meme', file: A('backpack.jpg'), emoji: '', corner: 'inset', at: 'backpack', dur: 1.0, sfx: 'pop'},
      ],
    },
    {
      kind: 'vo', from: 4.01, to: 7.5,
      clip: {file: C('02-wide'), start: 0, label: 'The ferry splits open'},
      overlays: [{type: 'pop', text: 'THOUSANDS OF TONS', x: 50, y: 22, at: 'thousands', dur: 1.8, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 7.5, to: 11.63,
      clip: {file: C('03-webs'), start: 3.0, label: 'Peter holds the webs'},
      overlays: [{type: 'meme', file: M('speed_shocked.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 'Peter', dur: 2.4, volume: -40}],
    },
    {
      kind: 'vo', from: 11.63, to: 14.15,
      clip: {file: C('03-webs'), start: 0, label: 'Webs across the gap'},
      overlays: [{type: 'meme', file: M('okay_guy.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'fine', dur: 1.6, volume: -40}],
    },
    {kind: 'vo', from: 14.15, to: 15.72, clip: {file: C('02-wide'), start: 12.5, label: 'Webs on the deck'}},
    {
      kind: 'vo', from: 15.72, to: 19.4,
      clip: {file: C('03-webs'), start: 0, rate: 0.8, label: 'What the webs are stuck to'},
      overlays: [
        {type: 'pop', text: 'PAINTED RAILINGS', x: 50, y: 18, at: 'Painted', dur: 3.5, color: '#FFFFFF', size: 85},
        {type: 'pop', text: 'BENCHES', x: 50, y: 34, at: 'benches', dur: 2.1, color: '#FFFFFF', size: 85},
        {type: 'pop', text: 'THIN SHEET METAL', x: 50, y: 50, at: 'thin', dur: 1.2, color: '#FFFFFF', size: 85},
      ],
    },
    {
      kind: 'vo', from: 19.4, to: 23.53,
      clip: {file: C('02-wide'), start: 6.0, label: 'Water floods the car deck'},
      overlays: [
        {type: 'pop', text: 'HUNDREDS OF TONS', x: 50, y: 22, at: 'hundreds', dur: 1.6, color: '#FF3B30'},
        {type: 'meme', file: A('velcro.jpg'), emoji: '', corner: 'inset', at: 'Velcro', dur: 1.1, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 23.53, to: 28.2,
      clip: {file: C('04-ironman'), start: 0, rate: 0.85, label: 'Webs snap, Iron Man flies in'},
      overlays: [
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'honestly', dur: 1.6, volume: -40},
        {type: 'stamp', text: 'WEBS SNAP', good: false, at: 'snap', dur: 1.2},
      ],
    },
    {
      kind: 'vo', from: 28.2, to: 33.06,
      clip: {file: C('05-tony'), start: 0, rate: 0.59, label: 'Tony scolds Peter'},
      overlays: [
        {type: 'meme', file: M('drake_dance.webm'), emoji: '', corner: 'br', scale: 0.7, at: 'painted', dur: 2.2, volume: -40},
        {type: 'pop', text: 'HIRE THAT GUY', x: 50, y: 22, at: 'hire', dur: 1.2, color: '#FFD60A'},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('01-hold'), start: 3.5, label: 'Peter straining (under the meme)'},
      overlays: [{type: 'meme', file: M('squidgame_cheer.mp4'), emoji: '', corner: 'full', at: 0, dur: 2.0, start: 0.5, volume: -8}],
    },
  ],
};
