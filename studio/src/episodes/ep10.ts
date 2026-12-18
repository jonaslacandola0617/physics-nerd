import {Episode} from '../template/types';
import words from './ep10.words.json';

// EP10 — Ant-Man (2015): riding the flying ant. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/10-antman-ant/cut_clips.py (HDR tone-mapped). Footage: Scott riding the ant, Hank explaining, sugar cubes, the punch on Falcon.

const C = (name: string) => `ep10/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep10/assets/${name}`;

export const ep10: Episode = {
  id: 'ep10',
  title: ['Physics Nerd reacts to', 'Ant-Man'],
  voiceover: 'ep10/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['200', 'grain', 'Avengers'], red: ['million']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('07-ride-sky'), start: 0.6, label: 'POV on the ant'}},
    {
      kind: 'vo', from: 0, to: 2.78,
      clip: {file: C('01-ride-close'), start: 0, label: 'Scott on the flying ant'},
      overlays: [{type: 'meme', file: A('motorcycle.jpg'), emoji: '', corner: 'inset', at: 'motorcycle', dur: 1.0, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 2.78, to: 6.0,
      clip: {file: C('03-hank'), start: 0, label: 'Hank explains atomic distance'},
      overlays: [{type: 'pop', text: "THE MOVIE'S RULE", x: 50, y: 22, at: 'rule', dur: 1.2, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 6.0, to: 9.13,
      clip: {file: C('04-sugar'), start: 0, label: 'Sugar cubes, ants in formation'},
      overlays: [
        {type: 'pop', text: 'ATOMS CLOSER', x: 50, y: 22, at: 'atoms', dur: 1.2, color: '#FFD60A'},
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'Same', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 9.13, to: 12.45,
      clip: {file: C('02-ride-helmet'), start: 0, label: 'Scott in the helmet'},
      overlays: [{type: 'pop', text: 'STILL ~200 LB', x: 50, y: 22, at: '200', dur: 1.4, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 12.45, to: 16.0,
      clip: {file: C('05-ride-night'), start: 0, label: 'Night ride past the cars'},
      overlays: [{type: 'meme', file: A('grain-of-rice.jpg'), emoji: '', corner: 'inset', at: 'grain', dur: 1.4, sfx: 'vine_boom'}],
    },
    {
      kind: 'pause', from: 16.0, to: 21.05,
      clip: {file: C('01-ride-close'), start: 2.6, label: 'Freeze: the ant carrying Scott'},
      overlays: [
        {type: 'pop', text: '50× ITS WEIGHT?', x: 50, y: 22, at: '50', dur: 1.6, color: '#FFD60A'},
        {type: 'pop', text: '3,000,000×', x: 50, y: 70, at: 'million', dur: 1.4, color: '#FF3B30', size: 110},
      ],
    },
    {
      kind: 'vo', from: 21.05, to: 23.6,
      clip: {file: C('02-ride-helmet'), start: 3.5, label: 'Scott riding'},
      overlays: [{type: 'meme', file: M('cena_are_you_sure.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'wants', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 23.6, to: 26.8,
      clip: {file: C('06-punch'), start: 0, label: 'Tiny Scott decks Falcon'},
      overlays: [{type: 'pop', text: 'FULL-SIZED PUNCH', x: 50, y: 22, at: 'punches', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 26.8, to: 30.48,
      clip: {file: C('05-ride-night'), start: 0.5, label: 'Night ride'},
      overlays: [{type: 'pop', text: 'AVENGERS-TIER ANT', x: 50, y: 22, at: 'Avengers', dur: 0.9, color: '#30D158'}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('06-punch'), start: 4.0, label: 'The punch (movie audio)'},
      overlays: [{type: 'meme', file: M('speed_laugh_chair.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
