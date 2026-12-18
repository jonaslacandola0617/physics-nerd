import {Episode} from '../template/types';
import words from './ep01.words.json';

// EP01 — Interstellar (2014): docking with the spinning Endurance. Script: episodes/vo_dar/S1_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/01-interstellar-docking/cut_clips.py. Footage: the Endurance spinning, the Ranger matching spin, Cooper and Brand straining, the clamps locking.

const C = (name: string) => `ep01/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep01/assets/${name}`;

export const ep01: Episode = {
  id: 'ep01',
  title: ['Physics Nerd reacts to', 'Interstellar'],
  voiceover: 'ep01/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['68', '150', 'few'], red: ['coming', 'kill']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-spin-topdown'), start: 0, label: 'Endurance spinning'}},
    {
      kind: 'vo', from: 0, to: 4.02,
      clip: {file: C('04-from-ranger'), start: 0, label: 'Ranger closing in'},
      overlays: [{type: 'pop', text: 'SPINNING CEILING FAN', x: 50, y: 22, at: 'ceiling', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 4.02, to: 9.7,
      clip: {file: C('08-spin-far'), start: 0, label: 'Endurance spinning, side view'},
      overlays: [
        {type: 'pop', text: '68 RPM', x: 50, y: 22, at: '68', dur: 1.6, color: '#FFD60A'},
        {type: 'meme', file: M('owen_wow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'second', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'pause', from: 9.7, to: 13.3,
      clip: {file: C('01-spin-topdown'), start: 3.45, label: 'Freeze: the whole ring'},
      overlays: [
        {type: 'arrow', x1: 85, y1: 12, x2: 63, y2: 44, at: 'edge', dur: 2.4, label: 'THE EDGE', color: '#FFD60A'},
        {type: 'pop', text: '150 G', x: 50, y: 70, at: '150', dur: 1.6, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 13.3, to: 15.76,
      clip: {file: C('10-blackout'), start: 0, label: 'Brand blacking out'},
      overlays: [
        {type: 'meme', file: A('fighter-jet-9g.jpg'), emoji: '', corner: 'inset', at: 'Fighter', dur: 1.3, sfx: 'pop'},
        {type: 'pop', text: 'PILOTS BLACK OUT: 9 G', x: 50, y: 22, at: '9', dur: 1.0, color: '#FF3B30', size: 72},
      ],
    },
    {
      kind: 'vo', from: 15.76, to: 20.89,
      clip: {file: C('07-modules-boom'), start: 0, label: 'Spinning modules'},
      overlays: [
        {type: 'meme', file: A('station-shrapnel.jpg'), emoji: '', corner: 'inset', at: 'coming', dur: 1.0, sfx: 'vine_boom'},
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'All', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 20.89, to: 23.74,
      clip: {file: C('09-thrusters-axis'), start: 0, label: 'Ranger on the hub, spin axis'},
      overlays: [{type: 'pop', text: 'DEAD CENTER', x: 50, y: 22, at: 'middle', dur: 1.2, color: '#30D158'}],
    },
    {
      kind: 'vo', from: 23.74, to: 26.2,
      clip: {file: C('05-modules-zoom'), start: 0, label: 'Modules spinning, hub centred'},
      overlays: [{type: 'pop', text: 'ONLY A FEW G', x: 50, y: 22, at: 'few', dur: 1.3, color: '#30D158'}],
    },
    {
      kind: 'vo', from: 26.2, to: 29.33,
      clip: {file: C('06-cooper-brand'), start: 2.0, label: 'Brand straining'},
      overlays: [
        {type: 'pop', text: 'PASS OUT: YES', x: 50, y: 18, at: 'pass', dur: 1.2, color: '#FFD60A', size: 72},
        {type: 'pop', text: 'DIE: NO', x: 50, y: 32, at: 'kill', dur: 1.2, color: '#30D158', size: 72},
      ],
    },
    {
      kind: 'vo', from: 29.33, to: 30.86,
      clip: {file: C('11-clamps-lock'), start: 0, label: 'Ranger clamped in'},
      overlays: [{type: 'stamp', text: 'CREW CHECKS OUT', good: true, at: 'checks', dur: 1.0}],
    },
    {
      kind: 'vo', from: 30.86, to: 33.48,
      clip: {file: C('12-survivable'), start: 2.05, label: 'The ring holding together'},
      overlays: [{type: 'meme', file: A('space-pipe-organ.jpg'), emoji: '', corner: 'inset', at: 'Hans', dur: 1.4, sfx: 'vine_boom'}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('01-spin-topdown'), start: 4.0, label: 'Endurance spinning (movie audio)'},
      overlays: [{type: 'meme', file: M('speed_laugh_chair.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
