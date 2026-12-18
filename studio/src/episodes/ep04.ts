import {Episode} from '../template/types';
import words from './ep04.words.json';

// EP04 — Fast Five (2011): dragging the vault. Script: episodes/vo_dar/S1_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/04-fastfive-vault/cut_clips.py. Footage: vault sliding flat with sparks, both Chargers pulling, burnout, crushed cop cars.

const C = (name: string) => `ep04/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep04/assets/${name}`;

export const ep04: Episode = {
  id: 'ep04',
  title: ['Physics Nerd reacts to', 'Fast Five'],
  voiceover: 'ep04/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['10', 'five', 'undefeated'], red: ['wheels', 'zero']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-open'), start: 0, label: 'Vault dragged past a cop car'}},
    {
      kind: 'vo', from: 0, to: 3.42,
      clip: {file: C('02-slide'), start: 0, label: 'Vault sliding, sparks underneath'},
      overlays: [{type: 'pop', text: 'THE WHOLE ROOM', x: 50, y: 22, at: 'whole', dur: 1.2, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 3.42, to: 8.31,
      clip: {file: C('03-pull'), start: 0, label: 'Both Chargers pulling on the bridge'},
      overlays: [
        {type: 'pop', text: '10 TONS', x: 50, y: 22, at: '10', dur: 1.4, color: '#FFD60A'},
        {type: 'pop', text: 'NO WHEELS', x: 50, y: 22, at: 'wheels', dur: 1.0, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 8.31, to: 12.14,
      clip: {file: C('02-slide'), start: 3.5, label: 'Steel on asphalt, sparks'},
      overlays: [
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'asphalt', dur: 1.8, volume: -40},
        {type: 'pop', text: '5 TONS OF PULL', x: 50, y: 22, at: 'five', dur: 1.4, color: '#FFD60A'},
      ],
    },
    {
      kind: 'pause', from: 12.14, to: 14.95,
      clip: {file: C('03-pull'), start: 4.1, label: 'Freeze: both Chargers, cables to the vault'},
      overlays: [
        {type: 'arrow', x1: 40, y1: 12, x2: 58, y2: 60, at: 'tires', dur: 2.2, label: 'TIRES', color: '#FF3B30'},
        {type: 'pop', text: 'GRIP: UNDER 1 TON EACH', x: 50, y: 70, at: 'tires', dur: 2.2, color: '#FF3B30', size: 72},
      ],
    },
    {
      kind: 'vo', from: 14.95, to: 17.4,
      clip: {file: C('05-burnout'), start: 0.5, label: 'Burnout smoke'},
      overlays: [{type: 'meme', file: A('tow-chain.jpg'), emoji: '', corner: 'inset', at: 'snow', dur: 1.2, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 17.4, to: 18.93,
      clip: {file: C('02-slide'), start: 7.5, label: 'Vault sliding'},
      overlays: [{type: 'pop', text: 'JUST LOUDER', x: 50, y: 22, at: 'louder', dur: 0.9, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 18.93, to: 23.8,
      clip: {file: C('06-reallife'), start: 0, label: 'Bridge, Dom, burnout, cops'},
      overlays: [
        {type: 'stamp', text: 'REAL LIFE', good: true, at: 'Real', dur: 1.0},
        {type: 'meme', file: M('mourinho_no_comment.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'cops', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 23.8, to: 27.2,
      clip: {file: C('07-cop-hit'), start: 1.0, label: 'Vault crushing a cop car'},
      overlays: [{type: 'pop', text: '10 TONS AT HIGHWAY SPEED', x: 50, y: 22, at: 'highway', dur: 1.4, color: '#FF3B30', size: 72}],
    },
    {
      kind: 'vo', from: 27.2, to: 30.34,
      clip: {file: C('08-cop-flip'), start: 0.3, label: 'Cop car flipped into the bay'},
      overlays: [{type: 'meme', file: M('coffin_dance.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'flattens', dur: 2.0, volume: -40}],
    },
    {
      kind: 'vo', from: 30.34, to: 34.39,
      clip: {file: C('09-dom-end'), start: 3.5, label: 'Charger crashing behind Dom'},
      overlays: [
        {type: 'pop', text: 'FRICTION: 0', x: 50, y: 22, at: 'Friction', dur: 1.4, color: '#FF3B30'},
        {type: 'pop', text: 'FAMILY: UNDEFEATED', x: 50, y: 22, at: 'Family', dur: 1.5, color: '#30D158', size: 80},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('06-reallife'), start: 7.0, label: 'Dom on the bridge (movie audio)'},
      overlays: [{type: 'meme', file: M('family_vin.mp4'), emoji: '', corner: 'inset', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
