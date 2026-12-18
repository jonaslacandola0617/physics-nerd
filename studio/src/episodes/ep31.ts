import {Episode} from '../template/types';
import words from './ep31.words.json';

// EP31 — Armageddon (1998): nuke the asteroid from 800 feet down. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/31-armageddon-nuke/cut_clips.py.

const C = (name: string) => `ep31/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep31/assets/${name}`;

export const ep31: Episode = {
  id: 'ep31',
  title: ['Physics Nerd reacts to', 'Armageddon'],
  voiceover: 'ep31/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['mistakes', 'texas', 'paint'], red: ['billion', 'firecracker']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-split'), start: 3.0, label: 'The asteroid blows apart'}},
    {
      kind: 'vo', from: 0, to: 4.8,
      clip: {file: C('03-drill'), start: 0, label: 'The drill rig'},
      overlays: [{type: 'meme', file: M('speed_laugh_chair.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'mistakes', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 4.8, to: 8.8,
      clip: {file: C('03-drill'), start: 4.0, label: 'The asteroid surface, the crew'},
      overlays: [
        {type: 'pop', text: 'SIZE OF TEXAS', x: 50, y: 22, at: 'Texas', dur: 1.2, color: '#FFD60A'},
        {type: 'pop', text: '~800 MILES WIDE', x: 50, y: 22, at: '800', dur: 1.6, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 8.8, to: 12.41,
      clip: {file: C('03-drill'), start: 13.0, label: 'Drilling'},
      overlays: [
        {type: 'meme', file: M('cena_are_you_sure.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'plan', dur: 1.4, volume: -40},
        {type: 'pop', text: 'DRILL 800 FT', x: 50, y: 22, at: 'Drill', dur: 1.6, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 12.41, to: 15.19,
      clip: {file: C('03-drill'), start: 16.6, label: 'Harry in the helmet'},
      overlays: [{type: 'stamp', text: 'NOT DEEP', good: false, at: 'deep', dur: 1.2}],
    },
    {
      kind: 'vo', from: 15.19, to: 19.0,
      clip: {file: C('01-split'), start: 6.0, label: 'The asteroid and the shuttle'},
      overlays: [{type: 'pop', text: 'UK STUDENTS DID THE MATH', x: 50, y: 22, at: 'students', dur: 1.8, color: '#FFFFFF', size: 80}],
    },
    {
      kind: 'vo', from: 19.0, to: 23.05,
      clip: {file: C('04-nuke'), start: 4.5, label: 'The detonation'},
      overlays: [
        {type: 'pop', text: '~1 BILLION × THE BIGGEST NUKE', x: 50, y: 22, at: 'billion', dur: 2.0, color: '#FF3B30', size: 75},
        {type: 'meme', file: M('speed_shocked.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 'biggest', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 23.05, to: 28.0,
      clip: {file: C('04-nuke'), start: 0, rate: 0.9, label: 'The countdown'},
      overlays: [
        {type: 'pop', text: '1 NUKE · 800 FT', x: 50, y: 22, at: 'one', dur: 1.8, color: '#FFD60A'},
        {type: 'meme', file: A('firecracker-bowling-ball.jpg'), emoji: '', corner: 'inset', at: 'firecracker', dur: 1.3, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 28.0, to: 32.6,
      clip: {file: C('06-cheer'), start: 0, rate: 0.87, label: 'Earth celebrates'},
      overlays: [{type: 'meme', file: A('radioactive-texas.jpg'), emoji: '', corner: 'inset', at: 'radioactive', dur: 1.3, sfx: 'pop'}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-rock'), start: 0, label: 'The glowing asteroid (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_dog.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 0, dur: 1.8, volume: -6}],
    },
  ],
};
