import {Episode} from '../template/types';
import words from './ep20.words.json';

// EP20 — Interstellar (2014): the wave on Miller's planet. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/20-interstellar-wave/cut_clips.py.

const C = (name: string) => `ep20/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep20/assets/${name}`;

export const ep20: Episode = {
  id: 'ep20',
  title: ['Physics Nerd reacts to', 'Interstellar'],
  voiceover: 'ep20/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['ankle', 'science', 'bulge', 'surfs'], red: ['pancake', 'run']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('04-lift'), start: 0, label: 'The Ranger lifted by the wave'}},
    {
      kind: 'vo', from: 0, to: 3.2,
      clip: {file: C('01-waves'), start: 0, label: 'Cooper, then the lander in the shallows'},
      overlays: [{type: 'pop', text: '1 HOUR = 7 YEARS', x: 50, y: 22, at: 'hour', dur: 1.8, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 3.2, to: 6.66,
      clip: {file: C('02-wall'), start: 0, label: 'Flat, shallow ocean'},
      overlays: [
        {type: 'pop', text: 'ANKLE DEEP', x: 50, y: 22, at: 'ankle', dur: 1.2, color: '#FFFFFF'},
        {type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.95, at: 'until', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 6.66, to: 10.0,
      clip: {file: C('03-rolling'), start: 3.0, label: 'The wave on the horizon'},
      overlays: [{type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'honestly', dur: 1.8, volume: -40}],
    },
    {
      kind: 'vo', from: 10.0, to: 13.8,
      clip: {file: C('03-rolling'), start: 6.0, label: 'The swell rolls in'},
      overlays: [
        {type: 'pop', text: 'KIP THORNE · NOBEL PRIZE', x: 50, y: 22, at: 'Kip', dur: 2.2, color: '#FFD60A', size: 80},
        {type: 'meme', file: M('okay_guy.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'worked', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 13.8, to: 17.86,
      clip: {file: C('02-wall'), start: 7.5, rate: 0.89, label: 'The Ranger tipped up the wave face'},
      overlays: [{type: 'pop', text: 'TIDAL BULGE', x: 50, y: 22, at: 'bulge', dur: 1.2, color: '#FFD60A'}],
    },
    {
      kind: 'pause', from: 17.86, to: 24.38,
      clip: {file: C('03-rolling'), start: 14.0, label: 'Freeze: the crest', zoom: 0.05},
      overlays: [
        {type: 'arrow', x1: 85, y1: 88, x2: 85, y2: 14, at: '4,000', dur: 3.2, label: '4,000 FT', color: '#FFFFFF'},
        {type: 'pop', text: '+30% GRAVITY', x: 45, y: 22, at: '30', dur: 1.8, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 24.38, to: 27.9,
      clip: {file: C('04-lift'), start: 0, label: 'The Ranger lifted'},
      overlays: [{type: 'pop', text: '2,000+ PSI', x: 50, y: 22, at: '2,000', dur: 1.8, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 27.9, to: 30.42,
      clip: {file: C('04-lift'), start: 5.0, label: 'Cooper braces'},
      overlays: [{type: 'pop', text: 'CAR TIRE: 35 PSI', x: 50, y: 22, at: 'tire', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 30.42, to: 33.5,
      clip: {file: C('04-lift'), start: 7.0, label: 'The Ranger in the spray'},
      overlays: [{type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'surfs', dur: 2.0, volume: -40}],
    },
    {
      kind: 'vo', from: 33.5, to: 36.65,
      clip: {file: C('05-over'), start: 0, label: 'Off the back of the wave'},
      overlays: [{type: 'meme', file: A('pancakes.jpg'), emoji: '', corner: 'inset', at: 'pancake', dur: 1.1, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 36.65, to: 41.73,
      clip: {file: C('06-drain'), start: 0, rate: 0.43, label: 'Draining the flooded engines'},
      overlays: [
        {type: 'meme', file: M('facepalm_walkaway.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'Doyle', dur: 2.2, volume: -40},
        {type: 'stamp', text: 'ONE JOB', good: false, at: 'one', dur: 1.2},
      ],
    },
    // punchline: Doyle
    {
      kind: 'play', dur: 2.2, clip: {file: C('03-rolling'), start: 13.0, label: 'The wave rolls on'},
      overlays: [{type: 'meme', file: M('coffin_dance.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0.1, dur: 2.1, volume: -8}],
    },
  ],
};
