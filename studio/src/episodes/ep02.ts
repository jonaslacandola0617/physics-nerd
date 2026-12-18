import {Episode} from '../template/types';
import words from './ep02.words.json';

// EP02 — Spider-Man 2 (2004): stopping the train. Script: episodes/vo_dar/S1_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/02-spiderman2-train/cut_clips.py. Footage: feet on the rails, webs to both buildings, arms straining, wall ripping, passing out.

const C = (name: string) => `ep02/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep02/assets/${name}`;

export const ep02: Episode = {
  id: 'ep02',
  title: ['Physics Nerd reacts to', 'Spider-Man 2'],
  voiceover: 'ep02/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['200', 'silk', 'realistic'], red: ['shoulders', 'walls']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('06-scream'), start: 0, label: 'Crucifix pose, screaming'}},
    {
      kind: 'vo', from: 0, to: 2.69,
      clip: {file: C('01-feet-brake'), start: 2.0, label: 'Feet planted on the rails'},
      overlays: [{type: 'meme', file: A('sneaker.jpg'), emoji: '', corner: 'inset', at: 'shoes', dur: 1.0, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 2.69, to: 6.61,
      clip: {file: C('03-webs-fire'), start: 0, label: 'Webs to both buildings'},
      overlays: [
        {type: 'meme', file: M('okay_guy.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'Okay', dur: 1.6, volume: -40},
        {type: 'pop', text: 'MUCH BETTER', x: 50, y: 22, at: 'Much', dur: 1.1, color: '#30D158'},
      ],
    },
    {
      kind: 'vo', from: 6.61, to: 9.82,
      clip: {file: C('04-train-wide'), start: 0, label: 'Train barrelling down the track'},
      overlays: [{type: 'pop', text: '200 TONS', x: 50, y: 22, at: '200', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 9.82, to: 12.8,
      clip: {file: C('01-feet-brake'), start: 5.0, label: 'Train front, feet dragging'},
      overlays: [{type: 'pop', text: '20 TONS OF PULL', x: 50, y: 22, at: '20', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 12.8, to: 15.09,
      clip: {file: C('03-webs-fire'), start: 5.6, label: 'Wide: arms out, webs both sides'},
      overlays: [
        {type: 'arrow', x1: 44, y1: 50, x2: 8, y2: 30, at: '10', dur: 2.0, label: '10 T', color: '#FF3B30'},
        {type: 'arrow', x1: 56, y1: 50, x2: 92, y2: 30, at: '10', dur: 2.0, label: '10 T', color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 15.09, to: 18.91,
      clip: {file: C('05-strain-arm'), start: 0, label: 'Suit tearing at the arm'},
      overlays: [
        {type: 'meme', file: A('deadlift.jpg'), emoji: '', corner: 'inset', at: 'deadlift', dur: 1.3, sfx: 'vine_boom'},
        {type: 'pop', text: 'HALF A TON', x: 50, y: 22, at: 'half', dur: 1.4, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 18.91, to: 23.95,
      clip: {file: C('03-webs-fire'), start: 1.0, label: 'Web lines streaming to the buildings'},
      overlays: [
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'Honestly', dur: 1.8, volume: -40},
        {type: 'pop', text: 'SPIDER SILK: HOLDS', x: 50, y: 22, at: 'silk', dur: 1.6, color: '#30D158'},
      ],
    },
    {
      kind: 'vo', from: 23.95, to: 25.6,
      clip: {file: C('07-strain-face'), start: 2.0, label: 'Teeth gritted'},
      overlays: [{type: 'pop', text: 'SHOULDERS', x: 50, y: 22, at: 'shoulders', dur: 1.0, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 25.6, to: 27.93,
      clip: {file: C('02-wall-rips'), start: 1.5, label: 'Window frame rips out of the wall'},
      overlays: [{type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'walls', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 27.93, to: 31.52,
      clip: {file: C('08-pass-out'), start: 1.0, label: 'Eyes roll back, collapses'},
      overlays: [{type: 'stamp', text: 'MOST REALISTIC PART', good: true, at: 'realistic', dur: 1.0}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('09-carried'), start: 3.0, label: 'Carried through the carriage (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_duo.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
