import {Episode} from '../template/types';
import words from './ep14.words.json';

// EP14 — Avengers: Infinity War (2018): Thor and the neutron star. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/14-infinitywar-thor-star/cut_clips.py. Footage: rings around the star, Rocket's pod, Thor holding the iris, the beam, the pour.

const C = (name: string) => `ep14/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep14/assets/${name}`;

export const ep14: Episode = {
  id: 'ep14',
  title: ['Physics Nerd reacts to', 'Infinity War'],
  voiceover: 'ep14/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['easy', 'billion', 'spaghettification'], red: ['eaten', 'stretches']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('04-beam'), start: 0, label: 'Beam through the iris'}},
    {
      kind: 'vo', from: 0, to: 2.51,
      clip: {file: C('02-rings'), start: 0, label: 'Rings around the star'},
      overlays: [{type: 'stamp', text: 'NOT HOW IT WORKS', good: false, at: 'work', dur: 1.0}],
    },
    {
      kind: 'vo', from: 2.51, to: 6.9,
      clip: {file: C('02-rings'), start: 2.6, label: 'The star reignites'},
      overlays: [
        {type: 'pop', text: 'THE HEAT?', x: 50, y: 22, at: 'heat', dur: 1.0, color: '#FF3B30'},
        {type: 'pop', text: 'EASY PART', x: 50, y: 22, at: 'easy', dur: 0.9, color: '#30D158'},
      ],
    },
    {
      kind: 'vo', from: 6.9, to: 9.9,
      clip: {file: C('02-rings'), start: 7.0, label: 'The forge'},
      overlays: [{type: 'pop', text: 'MORE MASS THAN THE SUN', x: 50, y: 22, at: 'mass', dur: 1.4, color: '#FFD60A', size: 72}],
    },
    {
      kind: 'vo', from: 9.9, to: 12.53,
      clip: {file: C('03-pod'), start: 0, label: "Rocket's pod"},
      overlays: [
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'crushed', dur: 1.8, volume: -40},
        {type: 'pop', text: 'CITY-SIZED', x: 50, y: 22, at: 'city', dur: 0.9, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 12.53, to: 16.87,
      clip: {file: C('02-rings'), start: 10.5, label: 'Rings, the star'},
      overlays: [{type: 'pop', text: '100 BILLION × g', x: 50, y: 22, at: 'billion', dur: 1.8, color: '#FF3B30', size: 90}],
    },
    {
      kind: 'vo', from: 16.87, to: 21.19,
      clip: {file: C('03-pod'), start: 3.0, label: 'The pod'},
      overlays: [
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'pod', dur: 1.4, volume: -40},
        {type: 'pop', text: 'POD: EATEN', x: 50, y: 22, at: 'eaten', dur: 0.9, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 21.19, to: 24.8,
      clip: {file: C('04-beam'), start: 0.5, label: 'Thor in the beam'},
      overlays: [{type: 'pop', text: 'IT STRETCHES YOU', x: 50, y: 22, at: 'stretches', dur: 1.2, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 24.8, to: 28.21,
      clip: {file: C('03-pod'), start: 7.0, label: 'The pod near the star'},
      overlays: [{type: 'pop', text: 'NEAR SIDE PULLED HARDER', x: 50, y: 22, at: 'pulled', dur: 1.2, color: '#FFD60A', size: 72}],
    },
    {
      kind: 'vo', from: 28.21, to: 31.21,
      clip: {file: C('05-pour'), start: 0, label: 'The pour'},
      overlays: [
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'literally', dur: 1.0, volume: -40},
        {type: 'meme', file: A('spaghetti.jpg'), emoji: '', corner: 'inset', at: 'spaghettification', dur: 1.3, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 31.21, to: 33.0,
      clip: {file: C('04-beam'), start: 3.4, label: 'Thor in the light'},
      overlays: [{type: 'stamp', text: "THOR'S FINE", good: true, at: 'fine', dur: 1.0}],
    },
    {
      kind: 'vo', from: 33.0, to: 36.38,
      clip: {file: C('01-iris'), start: 0.5, label: 'Thor holding the iris'},
      overlays: [
        {type: 'pop', text: 'A GARAGE DOOR?', x: 50, y: 22, at: 'garage', dur: 1.2, color: '#FFD60A'},
        {type: 'pop', text: 'REAL GOD: THE ENGINEER', x: 50, y: 22, at: 'god', dur: 0.7, color: '#30D158', size: 72},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('02-rings'), start: 12.0, label: 'The star (movie audio)'},
      overlays: [{type: 'meme', file: M('mrbean_dance.webm'), emoji: '', corner: 'br', scale: 0.85, at: 0, dur: 2.0, volume: -8}],
    },
  ],
};
