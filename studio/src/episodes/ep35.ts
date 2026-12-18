import {Episode} from '../template/types';
import words from './ep35.words.json';

// EP35 — Die Hard 2 (1990): lighting the jet-fuel trail. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/35-diehard2-fuel/cut_clips.py. Footage: McClane in the snowstorm flicks his Zippo, drops it in the
// leaked fuel, the flame races along the trail, the 747 accelerating blows up.

const C = (name: string) => `ep35/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep35/assets/${name}`;

export const ep35: Episode = {
  id: 'ep35',
  title: ['Physics Nerd reacts to', 'Die Hard 2'],
  voiceover: 'ep35/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['kerosene', 'vapor', 'hundred'], red: ['gasoline', 'out', 'wet']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('06-boom'), start: 3.5, label: 'The 747 blows up'}},
    {
      kind: 'vo', from: 0, to: 4.27,
      clip: {file: C('03-zippo'), start: 0, label: 'McClane flicks his Zippo'},
      overlays: [
        {type: 'pop', text: 'PEAK 90s', x: 50, y: 22, at: 0, dur: 1.6, color: '#FFD60A'},
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'plane', dur: 1.5, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 4.27, to: 7.0,
      clip: {file: C('01-trail'), start: 0, label: 'The fuel trail catches'},
      overlays: [{type: 'pop', text: 'JET FUEL ≠ GASOLINE', x: 50, y: 22, at: 'gasoline', dur: 1.4, color: '#FF3B30', size: 80}],
    },
    {
      kind: 'vo', from: 7.0, to: 10.15,
      clip: {file: C('03-zippo'), start: 6.0, label: 'Snowy runway at night'},
      overlays: [
        {type: 'pop', text: 'BASICALLY KEROSENE', x: 50, y: 22, at: 'kerosene', dur: 1.3, color: '#FFD60A', size: 80},
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'purpose', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 10.15, to: 13.7,
      clip: {file: C('04-snow'), start: 0, label: 'Fuel on the snow'},
      overlays: [{type: 'pop', text: 'COLD FUEL', x: 50, y: 22, at: 'cold', dur: 1.3, color: '#64D2FF'}],
    },
    {
      kind: 'vo', from: 13.7, to: 17.59,
      clip: {file: C('03-zippo'), start: 9.0, label: 'The plane rolling in the storm'},
      overlays: [
        {type: 'pop', text: 'NO VAPOR = NO FIRE', x: 50, y: 22, at: 'vapor', dur: 1.2, color: '#FF3B30', size: 80},
        {type: 'meme', file: A('match-in-water.jpg'), emoji: '', corner: 'inset', at: 'goes', dur: 1.0, sfx: 'pop'},
      ],
    },
    {
      kind: 'vo', from: 17.59, to: 19.8,
      clip: {file: C('02-race'), start: 0, label: 'The flame racing'},
      overlays: [{type: 'meme', file: A('snail.jpg'), emoji: '', corner: 'inset', at: 'crawls', dur: 1.2, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 19.8, to: 23.07,
      clip: {file: C('05-plane'), start: 0, label: 'The 747 accelerating'},
      overlays: [
        {type: 'pop', text: 'FIRE: A FEW FT/S', x: 50, y: 18, at: 'feet', dur: 2.6, color: '#FF3B30', size: 72},
        {type: 'pop', text: 'PLANE: 100+ MPH', x: 50, y: 32, at: 'hundred', dur: 1.2, color: '#30D158', size: 72},
      ],
    },
    {
      kind: 'vo', from: 23.07, to: 25.5,
      clip: {file: C('07-mcclane'), start: 0, label: 'McClane in the firelight'},
      overlays: [
        {type: 'stamp', text: 'REAL ENDING', good: true, at: 'Real', dur: 1.0},
        {type: 'meme', file: A('plane-island.jpg'), emoji: '', corner: 'inset', at: 'fly', dur: 1.1, sfx: 'pop'},
      ],
    },
    {
      kind: 'vo', from: 25.5, to: 28.36,
      clip: {file: C('03-zippo'), start: 1.0, label: 'McClane and his lighter'},
      overlays: [{type: 'meme', file: M('okay_guy.webm'), emoji: '', corner: 'br', scale: 0.7, at: 'wet', dur: 1.4, volume: -40}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('01-trail'), start: 3.5, label: 'The plane goes up anyway (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_woman.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
