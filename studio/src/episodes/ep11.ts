import {Episode} from '../template/types';
import words from './ep11.words.json';

// EP11 — The Avengers (2012): Iron Man carries the nuke. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/11-avengers-nuke/cut_clips.py. Footage: grips the missile body, pushes it up from the tail, the nuke in space, falls, Hulk catches him and roars.

const C = (name: string) => `ep11/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep11/assets/${name}`;

export const ep11: Episode = {
  id: 'ep11',
  title: ['Physics Nerd reacts to', 'The Avengers'],
  voiceover: 'ep11/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['3', 'airliner'], red: ['exhaust', 'dies']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('06-nuke'), start: 0.4, label: 'Nuke detonates in space'}},
    {
      kind: 'vo', from: 0, to: 2.7,
      clip: {file: C('02-missile'), start: 9.0, label: 'Iron Man grabs the missile'},
      overlays: [{type: 'meme', file: A('shopping-cart.jpg'), emoji: '', corner: 'inset', at: 'shopping', dur: 1.0, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 2.7, to: 5.35,
      clip: {file: C('02-missile'), start: 0, label: 'Launch'},
      overlays: [{type: 'pop', text: '3,000 LB', x: 50, y: 22, at: '3', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 5.35, to: 8.45,
      clip: {file: C('02-missile'), start: 3.0, label: 'The intercept'},
      overlays: [{type: 'pop', text: 'AIRLINER SPEED', x: 50, y: 22, at: 'airliner', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'pause', from: 8.45, to: 11.26,
      clip: {file: C('01-grab'), start: 1.5, label: 'Freeze: hugging the missile'},
      overlays: [
        {type: 'pop', text: "YOU DON'T STEER THAT", x: 50, y: 70, at: 'steer', dur: 1.2, color: '#FF3B30', size: 72},
        {type: 'meme', file: A('hood-ornament.jpg'), emoji: '', corner: 'inset', at: 'hood', dur: 1.2, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 11.26, to: 13.3,
      clip: {file: C('03-up'), start: 0.5, label: 'Pushing it up from the tail'},
      overlays: [{type: 'pop', text: 'INCHES AWAY', x: 50, y: 22, at: 'inches', dur: 0.8, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 13.3, to: 15.32,
      clip: {file: C('02-missile'), start: 10.0, label: 'Riding the missile'},
      overlays: [
        {type: 'pop', text: 'ROCKET EXHAUST', x: 50, y: 22, at: 'rocket', dur: 1.2, color: '#FF3B30'},
        {type: 'meme', file: M('okay_guy.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'Cool', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 15.32, to: 19.05,
      clip: {file: C('04-fall'), start: 0, label: 'Falls, Hulk catches him'},
      overlays: [
        {type: 'pop', text: 'SUIT DIES', x: 50, y: 22, at: 'dies', dur: 1.0, color: '#FF3B30'},
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'Hulk', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'pause', from: 19.05, to: 23.09,
      clip: {file: C('04-fall'), start: 6.1, label: 'Freeze: the catch'},
      overlays: [
        {type: 'pop', text: 'HITS LIKE THE GROUND', x: 50, y: 70, at: 'hard', dur: 1.4, color: '#FF3B30', size: 72},
        {type: 'pop', text: 'JUST GREENER', x: 50, y: 70, at: 'greener', dur: 0.9, color: '#30D158', size: 72},
      ],
    },
    {
      kind: 'vo', from: 23.09, to: 27.44,
      clip: {file: C('05-wake'), start: 0, label: 'Hulk roars, Tony wakes'},
      overlays: [
        {type: 'pop', text: 'HULK ROAR = CPR?', x: 50, y: 22, at: 'yelled', dur: 1.4, color: '#FFD60A'},
        {type: 'pop', text: 'DOCTORS HATE HIM', x: 50, y: 22, at: 'Doctors', dur: 1.4, color: '#30D158', size: 80},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-wake'), start: 4.5, label: 'Tony awake (movie audio)'},
      overlays: [{type: 'meme', file: M('speed_laughing.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
