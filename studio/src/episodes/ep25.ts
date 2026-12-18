import {Episode} from '../template/types';
import words from './ep25.words.json';

// EP25 — Fast & Furious 6 (2013): the endless runway. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/25-fast6-runway/cut_clips.py.

const C = (name: string) => `ep25/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep25/assets/${name}`;

export const ep25: Episode = {
  id: 'ep25',
  title: ['Physics Nerd reacts to', 'Fast & Furious 6'],
  voiceover: 'ep25/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['runway', 'marathon', 'harpoons'], red: ['golden', 'gate']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('06-boom'), start: 0, label: 'The plane goes up'}},
    {
      kind: 'vo', from: 0, to: 1.95,
      clip: {file: C('04-lights'), start: 0, rate: 0.82, label: 'Runway lights'},
      overlays: [{type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.95, at: 'Wait', dur: 1.8, volume: -40}],
    },
    {
      kind: 'vo', from: 1.95, to: 4.9,
      clip: {file: C('01-runway'), start: 0, label: 'Cars racing under the plane'},
      overlays: [{type: 'pop', text: '13 MINUTES', x: 50, y: 22, at: '13', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 4.9, to: 7.63,
      clip: {file: C('03-endless'), start: 0, label: 'Still on the runway'},
      overlays: [{type: 'pop', text: '100+ MPH', x: 50, y: 22, at: '100', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 7.63, to: 11.04,
      clip: {file: C('03-endless'), start: 8.0, label: 'Still on the runway'},
      overlays: [
        {type: 'pop', text: '≈ 26 MILES', x: 50, y: 22, at: '26', dur: 1.8, color: '#FF3B30'},
        {type: 'meme', file: M('speed_shocked.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 'long', dur: 2.0, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 11.04, to: 12.41,
      clip: {file: C('03-endless'), start: 12.0, label: 'Still on the runway'},
      overlays: [{type: 'meme', file: A('marathon.jpg'), emoji: '', corner: 'inset', at: 'marathon', dur: 1.1, sfx: 'vine_boom'}],
    },
    {
      kind: 'pause', from: 12.41, to: 15.98,
      clip: {file: C('04-lights'), start: 0.6, label: 'Freeze: runway lights to the horizon', zoom: 0.05},
      overlays: [{type: 'pop', text: 'LONGEST ON EARTH: 3.4 MI', x: 50, y: 22, at: 'longest', dur: 2.8, color: '#FFD60A', size: 85}],
    },
    {
      kind: 'vo', from: 15.98, to: 19.5,
      clip: {file: C('05-harpoon'), start: 1.0, label: 'Harpoon guns fired into the plane'},
      overlays: [
        {type: 'pop', text: '400 TONS', x: 50, y: 22, at: '400', dur: 1.3, color: '#FF3B30'},
        {type: 'pop', text: 'VS 2 CARS', x: 50, y: 22, at: 'two', dur: 1.0, color: '#FFFFFF'},
      ],
    },
    {
      kind: 'vo', from: 19.5, to: 24.57,
      clip: {file: C('05-harpoon'), start: 5.0, label: 'Hanging on to the harpoon lines'},
      overlays: [
        {type: 'meme', file: A('golden-retrievers.jpg'), emoji: '', corner: 'inset', at: 'golden', dur: 1.3, sfx: 'pop'},
        {type: 'meme', file: M('laughing_woman.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'jumbo', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 24.57, to: 26.8,
      clip: {file: C('03-endless'), start: 3.0, label: 'Still on the runway'},
      overlays: [{type: 'pop', text: '26 MILES', x: 50, y: 22, at: '26', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 26.8, to: 28.8,
      clip: {file: C('07-out'), start: 1.0, label: 'Driving out of the fire'},
      overlays: [{type: 'meme', file: M('facepalm_walkaway.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'airport', dur: 1.8, volume: -40}],
    },
    // punchline
    {
      kind: 'play', dur: 1.9, clip: {file: C('07-out'), start: 3.5, label: 'Out of the fire (movie audio)'},
      overlays: [{type: 'meme', file: M('loading_lag.webm'), emoji: '', corner: 'bl', scale: 0.7, at: 0, dur: 1.85, volume: -10}],
    },
  ],
};
