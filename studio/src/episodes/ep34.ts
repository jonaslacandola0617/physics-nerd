import {Episode} from '../template/types';
import words from './ep34.words.json';

// EP34 — X-Men: Days of Future Past (2014): Quicksilver in the Pentagon kitchen. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/34-xmen-quicksilver/cut_clips.py. Footage: he tastes the flying food, runs along the walls, moves
// guards' arms and flicks a cap, bullets hang in the air; time resumes and guards go flying.

const C = (name: string) => `ep34/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep34/assets/${name}`;

export const ep34: Episode = {
  id: 'ep34',
  title: ['Physics Nerd reacts to', 'X-Men: Days of Future Past'],
  voiceover: 'ep34/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['thousands', 'sound', 'physics'], red: ['ended', 'train', 'horror']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('03-walls'), start: 9.0, label: 'Quicksilver running along the wall'}},
    {
      kind: 'vo', from: 0, to: 3.93,
      clip: {file: C('01-stroll'), start: 0, label: 'Quicksilver, goggles on'},
      overlays: [{type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'ended', dur: 1.4, volume: -40}],
    },
    {
      kind: 'vo', from: 3.93, to: 7.6,
      clip: {file: C('03-walls'), start: 13.5, label: 'Bullets hanging in the air'},
      overlays: [{type: 'pop', text: '700 MPH', x: 50, y: 22, at: '700', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 7.6, to: 11.45,
      clip: {file: C('03-walls'), start: 0, label: 'Running through the kitchen'},
      overlays: [
        {type: 'pop', text: 'THOUSANDS OF MPH', x: 50, y: 22, at: 'thousands', dur: 1.4, color: '#FFD60A', size: 80},
        {type: 'meme', file: M('owen_wow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'sound', dur: 1.5, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 11.45, to: 14.3,
      clip: {file: C('03-walls'), start: 5.6, label: 'Poking the guard\'s face'},
      overlays: [{type: 'pop', text: 'IN 1 MILLISECOND', x: 50, y: 22, at: 'millisecond', dur: 1.2, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 14.3, to: 19.51,
      clip: {file: C('04-guards'), start: 9.0, label: 'Moving the guards around'},
      overlays: [
        {type: 'pop', text: 'F = m × a', x: 50, y: 22, at: 'Force', dur: 2.2, color: '#FFD60A', size: 110},
        {type: 'meme', file: A('train.jpg'), emoji: '', corner: 'inset', at: 'train', dur: 1.2, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 19.51, to: 24.26,
      clip: {file: C('05-snap'), start: 0, label: 'Time resumes, guards go flying'},
      overlays: [
        {type: 'pop', text: 'SONIC BOOM. INDOORS.', x: 50, y: 22, at: 'barrier', dur: 1.6, color: '#FF3B30', size: 80},
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.7, at: 'window', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 24.26, to: 28.63,
      clip: {file: C('01-stroll'), start: 4.5, label: 'Tasting the flying food'},
      overlays: [
        {type: 'pop', text: 'PHYSICS SHIELD', x: 50, y: 22, at: 'physics', dur: 1.5, color: '#30D158'},
        {type: 'stamp', text: 'HORROR MOVIE', good: false, at: 'horror', dur: 1.0},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('02-poke'), start: 3.0, label: 'Fixing the guard\'s aim (movie audio)'},
      overlays: [{type: 'meme', file: M('speed_laughing.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
