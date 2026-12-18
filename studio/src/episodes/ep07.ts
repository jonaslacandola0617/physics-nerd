import {Episode} from '../template/types';
import words from './ep07.words.json';

// EP07 — Top Gun: Maverick (2022): surviving the Mach 10 breakup. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/07-topgun-mach10/cut_clips.py. Footage: gauge at 10.3, the Darkstar breaking up, the fireball, the pressure suit, the diner.

const C = (name: string) => `ep07/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep07/assets/${name}`;

export const ep07: Episode = {
  id: 'ep07',
  title: ['Physics Nerd reacts to', 'Top Gun: Maverick'],
  voiceover: 'ep07/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['6', '1966', 'pressure'], red: ['squared', 'harder']},
  beats: [
    {kind: 'play', dur: 2.6, clip: {file: C('06-diner'), start: 8.2, label: '\'Where am I?\' (movie audio)'}},
    {
      kind: 'vo', from: 0, to: 2.6,
      clip: {file: C('01-breakup'), start: 0, label: 'Mach 10.3, the jet breaks up'},
      overlays: [{type: 'pop', text: 'MACH 10', x: 50, y: 22, at: 'Mach', dur: 1.2, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 2.6, to: 4.48,
      clip: {file: C('06-diner'), start: 0, label: 'Maverick in the diner'},
      overlays: [{type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'walked', dur: 1.6, volume: -40}],
    },
    {
      kind: 'vo', from: 4.48, to: 7.93,
      clip: {file: C('02-darkstar'), start: 0, label: 'Darkstar at the edge of space'},
      overlays: [{type: 'pop', text: '6,000+ MPH', x: 50, y: 22, at: '6', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 7.93, to: 10.7,
      clip: {file: C('03-speed'), start: 0, label: 'Climbing, alarms'},
      overlays: [{type: 'pop', text: '3× A RIFLE BULLET', x: 50, y: 22, at: 'three', dur: 1.6, color: '#FFD60A', size: 80}],
    },
    {
      kind: 'vo', from: 10.7, to: 14.3,
      clip: {file: C('03-speed'), start: 3.0, label: 'Climbing, breakup'},
      overlays: [{type: 'pop', text: 'RECORD: SR-71', x: 50, y: 22, at: 'SR', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 14.3, to: 17.67,
      clip: {file: C('05-suit'), start: 0, label: 'Pressure-suit helmet'},
      overlays: [{type: 'pop', text: '1966 · MACH 3', x: 50, y: 22, at: '1966', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 17.67, to: 20.11,
      clip: {file: C('05-suit'), start: 3.5, label: 'Pressure-suit helmet'},
      overlays: [
        {type: 'pop', text: 'PILOT: LIVED', x: 50, y: 18, at: 'lived', dur: 1.6, color: '#30D158', size: 80},
        {type: 'pop', text: "CREWMATE: DIDN'T", x: 50, y: 32, at: 'crewmate', dur: 1.0, color: '#FF3B30', size: 80},
      ],
    },
    {
      kind: 'vo', from: 20.11, to: 23.2,
      clip: {file: C('04-streak'), start: 0, label: 'Fireball across the sky'},
      overlays: [{type: 'pop', text: 'WIND BLAST ∝ SPEED²', x: 50, y: 22, at: 'squared', dur: 1.2, color: '#FFD60A', size: 80}],
    },
    {
      kind: 'vo', from: 23.2, to: 26.39,
      clip: {file: C('03-speed'), start: 7.0, label: 'The jet breaking up'},
      overlays: [
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'hits', dur: 1.8, volume: -40},
        {type: 'pop', text: '10× HARDER', x: 50, y: 22, at: 'harder', dur: 1.0, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 26.39, to: 29.4,
      clip: {file: C('02-darkstar'), start: 3.5, label: 'Thin air at the edge of space'},
      overlays: [{type: 'pop', text: 'THIN AIR', x: 50, y: 22, at: 'thin', dur: 1.2, color: '#64D2FF'}],
    },
    {
      kind: 'vo', from: 29.4, to: 32.91,
      clip: {file: C('05-suit'), start: 5.0, label: 'Pressure suit'},
      overlays: [
        {type: 'pop', text: 'PRESSURE SUIT', x: 50, y: 22, at: 'pressure', dur: 1.4, color: '#30D158'},
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'only', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 32.91, to: 35.89,
      clip: {file: C('06-diner'), start: 3.0, label: 'Maverick at the counter'},
      overlays: [
        {type: 'stamp', text: 'GROUNDED?', good: false, at: 'Grounded', dur: 1.0},
        {type: 'pop', text: 'NASA, STUDY HIM', x: 50, y: 22, at: 'NASA', dur: 1.4, color: '#30D158'},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('06-diner'), start: 11.5, label: 'The kid staring (movie audio)'},
      overlays: [{type: 'meme', file: M('speed_laughing.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
