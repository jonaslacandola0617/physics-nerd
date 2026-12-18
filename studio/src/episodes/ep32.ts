import {Episode} from '../template/types';
import words from './ep32.words.json';

// EP32 — Mission: Impossible – Ghost Protocol (2011): the Burj Khalifa climb. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/32-ghostprotocol-burj/cut_clips.py. Footage: no sandstorm in the trim (desert road used).

const C = (name: string) => `ep32/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep32/assets/${name}`;

export const ep32: Episode = {
  id: 'ep32',
  title: ['Physics Nerd reacts to', 'Ghost Protocol'],
  voiceover: 'ep32/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['real', 'gecko', 'clean'], red: ['dust', 'sticker']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('02-hang'), start: 0, label: 'A speck on the Burj Khalifa'}},
    {
      kind: 'vo', from: 0, to: 3.07,
      clip: {file: C('01-slap'), start: 2.0, label: 'Gloves on the glass'},
      overlays: [{type: 'stamp', text: 'KIND OF REAL', good: true, at: 'real', dur: 1.0}],
    },
    {
      kind: 'vo', from: 3.07, to: 6.6,
      clip: {file: C('03-climb'), start: 0, label: 'Climbing with the gloves'},
      overlays: [{type: 'meme', file: A('gecko-foot.jpg'), emoji: '', corner: 'inset', at: 'gecko', dur: 1.1, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 6.6, to: 10.03,
      clip: {file: C('03-climb'), start: 8.0, label: 'Climbing, wide'},
      overlays: [{type: 'meme', file: M('owen_wow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'climbed', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 10.03, to: 14.6,
      clip: {file: C('03-climb'), start: 20.0, label: 'Glove on the glass, close'},
      overlays: [
        {type: 'pop', text: 'CLEAN GLASS ONLY', x: 50, y: 22, at: 'clean', dur: 1.4, color: '#FFD60A'},
        {type: 'pop', text: 'LAB CLEAN', x: 50, y: 22, at: 'lab', dur: 1.2, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 14.6, to: 19.26,
      clip: {file: C('04-desert'), start: 0, label: 'The Dubai desert'},
      overlays: [
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'Dubai', dur: 1.6, volume: -40},
        {type: 'pop', text: 'DUST', x: 50, y: 22, at: 'dust', dur: 1.2, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 19.26, to: 24.67,
      clip: {file: C('05-glove'), start: 1.0, label: 'One dead glove, hanging one-handed'},
      overlays: [
        {type: 'pop', text: 'HANG STRAIGHT DOWN ✓', x: 50, y: 18, at: 'hang', dur: 3.2, color: '#30D158', size: 80},
        {type: 'pop', text: 'SWING SIDEWAYS ✗', x: 50, y: 34, at: 'swing', dur: 2.0, color: '#FF3B30', size: 80},
      ],
    },
    {
      kind: 'vo', from: 24.67, to: 28.41,
      clip: {file: C('06-swing'), start: 0, label: 'Swinging back in on the rope'},
      overlays: [
        {type: 'pop', text: 'POPS RIGHT OFF', x: 50, y: 22, at: 'pops', dur: 1.4, color: '#FF3B30'},
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'sticker', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 28.41, to: 35.27,
      clip: {file: C('03-climb'), start: 12.0, label: 'Tom Cruise, actually out there'},
      overlays: [
        {type: 'pop', text: 'HE ACTUALLY DID IT', x: 50, y: 22, at: 'actually', dur: 1.8, color: '#FFD60A'},
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'okay', dur: 1.6, volume: -40},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('02-hang'), start: 2.0, label: 'Hanging off the Burj (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_duo.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
