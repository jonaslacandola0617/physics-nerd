import {Episode} from '../template/types';
import words from './ep09.words.json';

// EP09 — John Wick: Chapter 4 (2023): the bulletproof suit. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/09-johnwick-suit/cut_clips.py (Osaka Continental fight). Footage: jacket up as a shield, rifles firing, Wick on the glass, unbothered.

const C = (name: string) => `ep09/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep09/assets/${name}`;

export const ep09: Episode = {
  id: 'ep09',
  title: ['Physics Nerd reacts to', 'John Wick: Chapter 4'],
  voiceover: 'ep09/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['Kevlar', 'baseball'], red: ['lands', 'ribs']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('05-rifles'), start: 0, label: 'Gunmen open fire'}},
    {
      kind: 'vo', from: 0, to: 2.42,
      clip: {file: C('01-shield'), start: 0, label: 'Jacket up as a shield'},
      overlays: [{type: 'meme', file: A('riot-shield.jpg'), emoji: '', corner: 'inset', at: 'riot', dur: 1.0, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 2.42, to: 7.22,
      clip: {file: C('02-fight'), start: 0, label: 'Advancing behind the jacket'},
      overlays: [
        {type: 'stamp', text: 'BULLETPROOF SUITS: REAL', good: true, at: 'real', dur: 1.0},
        {type: 'pop', text: 'KEVLAR LINING', x: 50, y: 22, at: 'Kevlar', dur: 1.2, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 7.22, to: 10.8,
      clip: {file: C('03-fight2'), start: 0, label: 'The fight'},
      overlays: [{type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'disappear', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 10.8, to: 14.47,
      clip: {file: C('06-drum'), start: 0, label: 'Still fighting'},
      overlays: [{type: 'pop', text: 'THE HIT STILL LANDS', x: 50, y: 22, at: 'lands', dur: 1.4, color: '#FF3B30', size: 80}],
    },
    {
      kind: 'vo', from: 14.47, to: 17.63,
      clip: {file: C('02-fight'), start: 5.0, label: 'Advancing'},
      overlays: [{type: 'meme', file: A('baseball-bat.jpg'), emoji: '', corner: 'inset', at: 'baseball', dur: 1.4, sfx: 'vine_boom'}],
    },
    {
      kind: 'pause', from: 17.63, to: 21.3,
      clip: {file: C('04-floor'), start: 2.0, label: 'Freeze: Wick down on the glass'},
      overlays: [
        {type: 'pop', text: '×15', x: 50, y: 22, at: '15', dur: 1.4, color: '#FF3B30', size: 120},
        {type: 'pop', text: '15 BATS', x: 50, y: 70, at: 'bats', dur: 0.9, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 21.3, to: 24.0,
      clip: {file: C('06-drum'), start: 4.0, label: 'Fighting on'},
      overlays: [{type: 'pop', text: 'CRACKED RIBS', x: 50, y: 22, at: 'cracked', dur: 1.4, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 24.0, to: 26.71,
      clip: {file: C('03-fight2'), start: 4.0, label: 'The fight'},
      overlays: [
        {type: 'pop', text: 'NO AIR', x: 50, y: 22, at: 'air', dur: 0.9, color: '#FF3B30'},
        {type: 'meme', file: M('nick_young.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'judo', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 26.71, to: 30.24,
      clip: {file: C('07-calm'), start: 2.0, label: 'Wick, unbothered'},
      overlays: [
        {type: 'stamp', text: 'SUIT: PASSES', good: true, at: 'passes', dur: 1.0},
        {type: 'pop', text: "GUY: DOESN'T", x: 50, y: 22, at: 'doesn', dur: 0.9, color: '#FF3B30'},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('07-calm'), start: 5.6, label: 'Wick (movie audio)'},
      overlays: [{type: 'meme', file: M('facepalm_walkaway.webm'), emoji: '', corner: 'br', scale: 0.85, at: 0, dur: 2.0, volume: -8}],
    },
  ],
};
