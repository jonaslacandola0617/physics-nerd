import {Episode} from '../template/types';
import words from './ep22.words.json';

// EP22 — The Matrix (1999): the rooftop bullet dodge. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/22-matrix-dodge/cut_clips.py.

const C = (name: string) => `ep22/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep22/assets/${name}`;

export const ep22: Episode = {
  id: 'ep22',
  title: ['Physics Nerd reacts to', 'The Matrix'],
  voiceover: 'ep22/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['simulation', 'feet', 'heels'], red: ['limbo', 'chiropractor']},
  beats: [
    {kind: 'play', dur: 2.6, clip: {file: C('01-dodge'), start: 3.0, label: 'Bullet time'}},
    {
      kind: 'vo', from: 0, to: 4.28,
      clip: {file: C('06-look'), start: 0, rate: 0.79, label: 'Neo on the roof'},
      overlays: [{type: 'meme', file: M('nick_young.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'simulation', dur: 1.8, volume: -40}],
    },
    {
      kind: 'vo', from: 4.28, to: 8.5,
      clip: {file: C('03-shot'), start: 2.0, label: 'The agent fires'},
      overlays: [{type: 'pop', text: 'UNDER 20 MS', x: 50, y: 22, at: '20', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 8.5, to: 11.86,
      clip: {file: C('04-bullets'), start: 0, label: 'Bullets ripple past'},
      overlays: [
        {type: 'pop', text: 'BRAIN: ~200 MS', x: 50, y: 22, at: '200', dur: 1.6, color: '#FF3B30'},
        {type: 'meme', file: M('loading_lag.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'notice', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 11.86, to: 15.37,
      clip: {file: C('01-dodge'), start: 4.0, label: 'Neo leans back'},
      overlays: [
        {type: 'pop', text: '10× TOO SLOW', x: 50, y: 22, at: '10', dur: 1.6, color: '#FF3B30'},
        {type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.95, at: 'leaning', dur: 1.5, volume: -40},
      ],
    },
    {
      kind: 'pause', from: 15.37, to: 20.11,
      clip: {file: C('01-dodge'), start: 6.5, label: 'Freeze: body behind the heels', zoom: 0.05},
      overlays: [
        {type: 'arrow', x1: 72, y1: 99, x2: 72, y2: 74, at: 'feet', dur: 4.0, label: 'FEET', color: '#FFFFFF'},
        {type: 'arrow', x1: 30, y1: 40, x2: 30, y2: 85, at: 'body', dur: 2.8, label: 'WEIGHT', color: '#FF3B30'},
        {type: 'pop', text: 'NOTHING HOLDING HIM UP', x: 50, y: 16, at: 'Nothing', dur: 1.6, color: '#FF3B30', size: 80},
      ],
    },
    {
      kind: 'vo', from: 20.11, to: 24.31,
      clip: {file: C('05-fall'), start: 0, label: 'Neo drops onto the roof'},
      overlays: [
        {type: 'stamp', text: 'NOT BULLET TIME', good: false, at: 'bullet', dur: 1.3},
        {type: 'meme', file: A('limbo.jpg'), emoji: '', corner: 'inset', at: 'limbo', dur: 1.2, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 24.31, to: 27.59,
      clip: {file: C('05-fall'), start: 3.0, label: 'Flat on the roof'},
      overlays: [{type: 'meme', file: M('speed_laughing.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'chiropractor', dur: 1.8, volume: -40}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('06-look'), start: 1.2, label: 'Neo looks around (movie audio)'},
      overlays: [{type: 'meme', file: M('mrbean_dance.webm'), emoji: '', corner: 'bl', scale: 0.75, at: 0, dur: 2.0, volume: -8}],
    },
  ],
};
