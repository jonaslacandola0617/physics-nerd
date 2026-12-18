import {Episode} from '../template/types';
import words from './ep21.words.json';

// EP21 — Indiana Jones and the Kingdom of the Crystal Skull (2008): nuke the fridge. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/21-indy4-fridge/cut_clips.py. Footage note: the fridge tumbles across flat desert (VO: "rock hill").

const C = (name: string) => `ep21/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep21/assets/${name}`;

export const ep21: Episode = {
  id: 'ep21',
  title: ['Physics Nerd reacts to', 'Indiana Jones 4'],
  voiceover: 'ep21/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['kitchen', 'lead-lined', 'padding', 'hat'], red: ['smoothie', 'archeologists']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-launch'), start: 1.5, label: 'The fridge flies over the car'}},
    {
      kind: 'vo', from: 0, to: 3.32,
      clip: {file: C('05-cloud'), start: 0, label: 'Indy vs the mushroom cloud'},
      overlays: [{type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'Nuclear', dur: 1.4, volume: -40}],
    },
    {
      kind: 'vo', from: 3.32, to: 4.27,
      clip: {file: C('02-fridge'), start: 0, label: 'Indy opens the fridge'},
      overlays: [{type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'kitchen', dur: 2.2, volume: -40}],
    },
    {
      kind: 'vo', from: 4.27, to: 8.5,
      clip: {file: C('02-fridge'), start: 1.0, label: 'Indy empties it and climbs in'},
      overlays: [{type: 'meme', file: M('laughing_woman.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'roasts', dur: 1.8, volume: -40}],
    },
    {
      kind: 'vo', from: 8.5, to: 12.02,
      clip: {file: C('02-fridge'), start: 5.35, label: 'LEAD LINED, the door slams'},
      overlays: [
        {type: 'pop', text: 'BLOCKS SOME OF THE FLASH', x: 50, y: 22, at: 'block', dur: 1.8, color: '#FFD60A', size: 85},
        {type: 'stamp', text: 'NOT CRAZY', good: true, at: 'crazy', dur: 1.2},
      ],
    },
    {
      kind: 'vo', from: 12.02, to: 13.78,
      clip: {file: C('03-blast'), start: 1.0, label: 'The blast hits'},
      overlays: [{type: 'pop', text: 'THE CRAZY PART', x: 50, y: 22, at: 'crazy', dur: 1.3, color: '#FF3B30'}],
    },
    {kind: 'play', dur: 1.6, clip: {file: C('03-blast'), start: 2.0, label: 'The blast wave flattens the town (movie audio)'}},
    {
      kind: 'vo', from: 13.78, to: 19.33,
      clip: {file: C('03-blast'), start: 6.9, rate: 0.9, label: 'The fridge flies past the car'},
      overlays: [
        {type: 'pop', text: '0 → HUNDREDS OF MPH', x: 50, y: 22, at: 'zero', dur: 1.8, color: '#FF3B30', size: 90},
        {type: 'meme', file: M('speed_shocked.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 'hundreds', dur: 2.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 19.33, to: 23.6,
      clip: {file: C('01-launch'), start: 7.4, rate: 0.37, label: 'The fridge in the sky, slow-mo'},
      overlays: [
        {type: 'pop', text: 'PILOTS BLACK OUT AT 9 G', x: 50, y: 22, at: 'nine', dur: 1.8, color: '#FFD60A', size: 85},
        {type: 'stamp', text: 'WAY PAST', good: false, at: 'past', dur: 1.0},
      ],
    },
    {
      kind: 'vo', from: 23.6, to: 26.5,
      clip: {file: C('04-tumble'), start: 0, label: 'The fridge slams down'},
      overlays: [{type: 'pop', text: 'ZERO PADDING', x: 50, y: 22, at: 'zero', dur: 1.4, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 26.5, to: 29.65,
      clip: {file: C('03-blast'), start: 12.5, rate: 0.63, label: 'The fridge falls from the sky'},
      overlays: [{type: 'meme', file: A('smoothie.jpg'), emoji: '', corner: 'inset', at: 'smoothie', dur: 1.2, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 29.65, to: 33.3,
      clip: {file: C('04-tumble'), start: 0.3, rate: 0.9, label: 'Tumbling, Indy rolls out'},
      overlays: [{type: 'meme', file: A('dryer.jpg'), emoji: '', corner: 'inset', at: 'dryer', dur: 1.1, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 33.3, to: 35.21,
      clip: {file: C('05-cloud'), start: 1.0, label: 'Indy walks off'},
      overlays: [{type: 'stamp', text: 'HAT STILL ON', good: true, at: 'hat', dur: 1.2}],
    },
    {
      kind: 'vo', from: 35.21, to: 38.73,
      clip: {file: C('05-cloud'), start: 3.0, rate: 0.85, label: 'Indy and the mushroom cloud'},
      overlays: [{type: 'meme', file: M('owen_wow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'archeologists', dur: 1.6, volume: -40}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('04-tumble'), start: 1.6, label: 'Indy crawls out (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_dog.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 0, dur: 1.8, volume: -6}],
    },
  ],
};
