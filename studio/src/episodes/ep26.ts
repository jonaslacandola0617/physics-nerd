import {Episode} from '../template/types';
import words from './ep26.words.json';

// EP26 — Speed (1994): the bus jumps the freeway gap. Script: Drive "S4 - EP26-35 [REVISED - HUD & 0s Hook v2]".
// Voice: v2 Fenrir take (episodes/_studio_takes/ep26.wav), volume-only, leading silence trimmed (tools/prep_v2_vo.py).
// Opening: 2.0 s of the bus flying across the gap with its own sound, then a pause click and the hook on that frame
// (the clip's first 2.5 s is blurry bus interior, so it can't open at 0.00). Then narration over moving footage
// (movie ducked to -18 dB), freezes for the math, one movie-audio break, ends on the last syllable.
// Clips: episodes/26-speed-bus/cut_clips.py. Footage checked: flat freeway up to the gap, speedometer ~67 mph,
// the bus visibly leaves the ledge nose-UP, lands and keeps rolling.

const C = (name: string) => `ep26/clips/${name}.mp4`;

export const ep26: Episode = {
  id: 'ep26',
  title: ['Physics Nerd reacts to', 'Speed'],
  voiceover: 'ep26/vo.wav',
  words,
  captionFixes: {},
  voBedDb: -18,
  emphasis: {yellow: ['invisible', 'flat', 'hidden'], red: ['nose', 'ledge']},
  beats: [
    {kind: 'play', dur: 2.0, clip: {file: C('01-jump'), start: 2.6, label: 'The bus flies across the gap'}},
    {
      kind: 'pause', from: 0, to: 4.36,
      clip: {file: C('01-jump'), start: 4.6, label: 'Freeze: the bus mid-air, nose up', zoom: 0.06},
      overlays: [{type: 'pop', text: 'INVISIBLE RAMP?', x: 50, y: 22, at: 'invisible', dur: 2.0, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 4.36, to: 15.77,
      clip: {file: C('05-gap'), start: 0.6, label: 'The flat freeway and the gap'},
      overlays: [
        {type: 'pop', text: 'INCLINE: 0°', x: 50, y: 22, at: 'completely', dur: 2.4, color: '#FFD60A'},
        {type: 'meme', file: 'memes/nick_young.webm', emoji: '', corner: 'tr', scale: 0.38, at: 'fighter', dur: 1.6, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 15.77, to: 25.06,
      clip: {file: C('03-road'), start: 0, label: 'Flat out at 67 mph'},
      overlays: [
        {type: 'pop', text: 'FRONT WHEELS LEAVE FIRST', x: 50, y: 22, at: 'front', dur: 2.6},
        {type: 'pop', text: '15-TON BUS → NOSE DOWN', x: 50, y: 22, at: 'pitches', dur: 2.0, color: '#FF3B30'},
      ],
    },
    {
      kind: 'pause', from: 25.06, to: 33.4,
      clip: {file: C('04-edge'), start: 0.5, label: 'Freeze: front wheels over the edge', zoom: 0.06},
      overlays: [
        {type: 'pop', text: '0.5 SEC AIR TIME', x: 50, y: 20, at: 'half', dur: 2.4, color: '#FFD60A'},
        {type: 'arrow', x1: 40, y1: 35, x2: 40, y2: 68, at: 'gravity', dur: 2.6, label: '~4 FT DROP', color: '#FF3B30'},
      ],
    },
    {
      kind: 'pause', from: 33.4, to: 39.87,
      clip: {file: C('02-air'), start: 2.2, label: 'Freeze: nose at the far ledge', zoom: 0.06},
      overlays: [
        {type: 'pop', text: 'NOSE-FIRST INTO CONCRETE', x: 50, y: 22, at: 'slamming', dur: 2.6, color: '#FF3B30'},
        {type: 'sfx', name: 'metal_pipe', at: 'ledge', volume: 0.3},
      ],
    },
    {kind: 'play', dur: 1.8, clip: {file: C('06-land'), start: 1.0, label: 'Lands and keeps rolling (movie audio)'}},
    {
      kind: 'pause', from: 39.87, to: 48.09,
      clip: {file: C('06-land'), start: 2.5, label: 'Freeze: safe on the far side', zoom: 0.06},
      overlays: [
        {type: 'pop', text: 'REAL STUNT: HIDDEN RAMP', x: 50, y: 22, at: 'hidden', dur: 2.6, color: '#34C759'},
        {type: 'stamp', text: 'GAP ADDED IN POST', good: true, at: 'magic', dur: 1.9},
        {type: 'sfx', name: 'boom', at: 'magic'},
        {type: 'meme', file: 'memes/laughing_dog.webm', emoji: '', corner: 'tr', scale: 0.3, at: 'magic', dur: 1.5},
      ],
    },
  ],
};
