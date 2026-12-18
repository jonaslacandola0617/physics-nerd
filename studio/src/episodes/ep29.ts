import {Episode} from '../template/types';
import words from './ep29.words.json';

// EP29 — F9 (2021): the Pontiac Fiero in orbit. Script: episodes/vo_dar/S4_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/29-f9-space/cut_clips.py. Footage note: the ground launch isn't in the trim; the car is shown in orbit.

const C = (name: string) => `ep29/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep29/assets/${name}`;

export const ep29: Episode = {
  id: 'ep29',
  title: ['Physics Nerd reacts to', 'F9'],
  voiceover: 'ep29/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['sideways', 'fuel', 'windshield'], red: ['duct', 'inspection']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('06-smash'), start: 0.5, label: 'Straight through the satellite'}},
    {
      kind: 'vo', from: 0, to: 2.7,
      clip: {file: C('03-space'), start: 0, label: 'Past the station'},
      overlays: [{type: 'pop', text: 'BILLIONS', x: 50, y: 22, at: 'billions', dur: 1.2, color: '#30D158'}],
    },
    {
      kind: 'vo', from: 2.7, to: 4.82,
      clip: {file: C('02-float'), start: 0, label: 'The taped-up Fiero'},
      overlays: [{type: 'meme', file: A('duct-tape-car.jpg'), emoji: '', corner: 'inset', at: 'duct', dur: 1.1, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 4.82, to: 8.4,
      clip: {file: C('03-space'), start: 5.0, label: 'The Fiero in orbit'},
      overlays: [
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'orbit', dur: 1.6, volume: -40},
        {type: 'pop', text: 'SIDEWAYS', x: 50, y: 22, at: 'sideways', dur: 1.4, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 8.4, to: 11.62,
      clip: {file: C('01-boost'), start: 0, label: 'Rocket firing'},
      overlays: [
        {type: 'pop', text: '17,000 MPH', x: 50, y: 22, at: '17,000', dur: 1.8, color: '#FF3B30'},
        {type: 'meme', file: M('flight_woah.webm'), emoji: '', corner: 'br', scale: 0.7, at: 'miles', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 11.62, to: 15.2,
      clip: {file: C('03-space'), start: 8.5, label: 'The roof rocket burns'},
      overlays: [{type: 'pop', text: 'REAL ROCKETS: ~90% FUEL', x: 50, y: 22, at: '90', dur: 1.8, color: '#FFD60A', size: 85}],
    },
    {
      kind: 'vo', from: 15.2, to: 18.48,
      clip: {file: C('01-boost'), start: 1.5, rate: 0.76, label: 'The little rocket'},
      overlays: [
        {type: 'meme', file: M('speed_laughing.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'maybe', dur: 1.4, volume: -40},
        {type: 'meme', file: A('cloud.jpg'), emoji: '', corner: 'inset', at: 'cloud', dur: 1.0, sfx: 'pop'},
      ],
    },
    {
      kind: 'vo', from: 18.48, to: 22.6,
      clip: {file: C('05-helmet'), start: 0, rate: 0.97, label: 'Roman in a diving helmet'},
      overlays: [{type: 'meme', file: M('okay_guy.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'fine', dur: 1.4, volume: -40}],
    },
    {
      kind: 'vo', from: 22.6, to: 27.58,
      clip: {file: C('03-space'), start: 12.0, rate: 0.76, label: 'The cockpit'},
      overlays: [
        {type: 'pop', text: '15 PSI', x: 50, y: 22, at: '15', dur: 1.4, color: '#FFD60A'},
        {type: 'pop', text: 'WHOLE WINDSHIELD = TONS', x: 50, y: 22, at: 'windshield', dur: 2.0, color: '#FF3B30', size: 85},
      ],
    },
    {
      kind: 'pause', from: 27.58, to: 30.92,
      clip: {file: C('02-float'), start: 1.5, label: 'Freeze: the taped-up car body', zoom: 0.05},
      overlays: [
        {type: 'stamp', text: 'SEAMS POP', good: false, at: 'pop', dur: 0.8},
        {type: 'meme', file: A('shaken-soda.jpg'), emoji: '', corner: 'inset', at: 'shaken', dur: 1.2, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 30.92, to: 36.57,
      clip: {file: C('03-space'), start: 0, label: 'Past the station again'},
      overlays: [{type: 'meme', file: M('laughing_woman.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'inspection', dur: 1.6, volume: -40}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('06-smash'), start: 2.5, label: 'Debris (under the meme)'},
      overlays: [{type: 'meme', file: M('speed_cover_mouth.mp4'), emoji: '', corner: 'full', at: 0, dur: 2.0, start: 0.5, volume: -8}],
    },
  ],
};
