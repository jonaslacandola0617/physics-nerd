import {Episode} from '../template/types';
import words from './ep18.words.json';

// EP18 — Inception (2010): the van falling off the bridge. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/18-inception-van/cut_clips.py (the slow-motion fall intercut with the weightless dreamers,
// the splash, and the crew waking underwater).

const C = (name: string) => `ep18/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep18/assets/${name}`;

export const ep18: Episode = {
  id: 'ep18',
  title: ['Physics Nerd reacts to', 'Inception'],
  voiceover: 'ep18/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['weightlessness', 'asleep', 'belly'], red: ['crash', 'ambulance']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-hang'), start: 0, label: 'The van drops past the bridge'}},
    {
      kind: 'vo', from: 0, to: 3.83,
      clip: {file: C('02-zerog'), start: 0, label: 'The dreamers asleep in the van'},
      overlays: [{type: 'meme', file: M('okay_guy.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'Nolan', dur: 2.0, volume: -40}],
    },
    {
      kind: 'vo', from: 3.83, to: 7.3,
      clip: {file: C('01-hang'), start: 0, rate: 0.7, label: 'The van falls, slow-mo'},
      overlays: [{type: 'pop', text: 'FREE FALL', x: 50, y: 22, at: 'falls', dur: 1.8, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 7.3, to: 11.91,
      clip: {file: C('02-zerog'), start: 4.0, label: 'Ariadne floats'},
      overlays: [
        {type: 'pop', text: '0 G', x: 50, y: 22, at: 'weightlessness', dur: 1.4, color: '#FFD60A'},
        {type: 'meme', file: M('flight_woah.webm'), emoji: '', corner: 'br', scale: 0.7, at: 'hotel', dur: 1.8, volume: -40},
        {type: 'stamp', text: '10/10', good: true, at: '10', dur: 1.2},
      ],
    },
    {
      kind: 'vo', from: 11.91, to: 14.94,
      clip: {file: C('04-fall'), start: 0, label: 'Inside the van, then the splash'},
      overlays: [{type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'hits', dur: 1.4, volume: -40}],
    },
    {kind: 'play', dur: 2.2, clip: {file: C('03-impact'), start: 0.6, label: 'Splash (movie audio)'}},
    {
      kind: 'vo', from: 14.94, to: 19.0,
      clip: {file: C('03-impact'), start: 1.2, label: 'The van hits the river'},
      overlays: [
        {type: 'pop', text: '55 FT DROP', x: 50, y: 22, at: '55', dur: 1.6, color: '#FFD60A'},
        {type: 'pop', text: '40 MPH', x: 50, y: 22, at: '40', dur: 1.4, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 19.0, to: 23.36,
      clip: {file: C('04-fall'), start: 3.0, label: 'Water bursts through the windows'},
      overlays: [
        {type: 'pop', text: 'WATER = CONCRETE', x: 50, y: 22, at: 'water', dur: 1.8, color: '#FF3B30'},
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'crash', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 23.36, to: 28.0,
      clip: {file: C('05-wake'), start: 0, label: 'Underwater, still asleep'},
      overlays: [
        {type: 'meme', file: A('nap.jpg'), emoji: '', corner: 'inset', at: 'asleep', dur: 1.0},
        {type: 'pop', text: 'NO BRACING', x: 50, y: 22, at: 'bracing', dur: 1.0, color: '#FF3B30'},
        {type: 'pop', text: 'NO AIRBAGS', x: 50, y: 22, at: 'airbags', dur: 1.2, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 28.0, to: 32.11,
      clip: {file: C('04-fall'), start: 3.5, rate: 0.95, label: 'The splash again'},
      overlays: [
        {type: 'meme', file: A('belly-flop.jpg'), emoji: '', corner: 'inset', at: 'belly', dur: 1.3, sfx: 'vine_boom'},
        {type: 'pop', text: '3-TON METAL BOX', x: 50, y: 22, at: 'three', dur: 1.5, color: '#FFD60A'},
      ],
    },
    {
      kind: 'vo', from: 32.11, to: 33.91,
      clip: {file: C('05-wake'), start: 1.6, label: 'Arthur reaches over'},
      overlays: [{type: 'meme', file: M('cena_are_you_sure.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'kick', dur: 1.8, volume: -40}],
    },
    {
      kind: 'vo', from: 33.91, to: 35.81,
      clip: {file: C('03-impact'), start: 3.5, label: 'Spray over the river'},
      overlays: [{type: 'meme', file: A('ambulance.jpg'), emoji: '', corner: 'inset', at: 'ambulance', dur: 0.9, sfx: 'pop'}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-wake'), start: 2.6, label: 'Cobb still asleep'},
      overlays: [{type: 'meme', file: M('speed_cover_mouth.mp4'), emoji: '', corner: 'full', at: 0, dur: 2.0, start: 0.5, volume: -8}],
    },
  ],
};
