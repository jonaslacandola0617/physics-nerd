import {Episode} from '../template/types';
import words from './ep26.words.json';

// EP26 — Speed (1994): the bus jumps the freeway gap. Script: Drive "S4 - EP26-35 [REVISED - HUD & 0s Hook v2]".
// Voice: v2 Fenrir take (episodes/_studio_takes/ep26.wav), volume-only, leading silence trimmed (tools/prep_v2_vo.py).
// v3 edit (Scene Mechanics rhythm, see PROJECT_STATUS "reference analysis"): 2.6 s of the bus flying with its own
// sound, then narration over MOVING footage cut every ~2–4 s (slow motion where a clip is short), one freeze for the
// drop arrow, movie-audio breaks with reaction memes, literal photo cutaways on the spoken word.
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
    {kind: 'play', dur: 2.6, clip: {file: C('01-jump'), start: 2.6, label: 'The bus flies across the gap'}},
    {kind: 'vo', from: 0, to: 4.4, clip: {file: C('02-air'), start: 0, rate: 0.55, label: 'The bus in the air, nose up'}},
    // the crew's answer to "where did the ramp come from?"
    {
      kind: 'play', dur: 2.3, clip: {file: C('03-road'), start: 0, label: 'The bus on the freeway (movie audio)'},
      overlays: [{type: 'meme', file: 'memes/mourinho_no_comment.webm', emoji: '', corner: 'bl', scale: 0.62, at: 0, dur: 2.3, volume: -2}],
    },
    {kind: 'vo', from: 4.4, to: 7.0, clip: {file: C('05-gap'), start: 0, label: 'Overhead: the road up to the gap'}},
    {
      kind: 'vo', from: 7.0, to: 11.3,
      clip: {file: C('03-road'), start: 2.3, label: 'Flat freeway'},
      overlays: [{type: 'pop', text: 'INCLINE: 0°', x: 50, y: 24, at: 'completely', dur: 1.8, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 11.3, to: 15.9,
      clip: {file: C('02-air'), start: 0, rate: 0.5, label: 'Nose up off the ledge'},
      overlays: [{type: 'meme', file: 'ep26/assets/fighter-jet.jpg', emoji: '', corner: 'inset', at: 'fighter', dur: 1.3, sfx: 'whoosh'}],
    },
    {
      kind: 'vo', from: 15.9, to: 21.2,
      clip: {file: C('03-road'), start: 5.7, label: 'The bus reaches the gap'},
      overlays: [{type: 'pop', text: 'FRONT WHEELS LEAVE FIRST', x: 50, y: 24, at: 'front', dur: 2.2}],
    },
    {
      kind: 'vo', from: 21.2, to: 25.1,
      clip: {file: C('01-jump'), start: 2.6, rate: 0.5, label: 'Over the gap, half speed'},
      overlays: [
        {type: 'pop', text: '15 TONS', x: 50, y: 24, at: '15', dur: 1.2, color: '#FFD60A'},
        {type: 'pop', text: 'NOSE DOWN', x: 50, y: 24, at: 'nose', dur: 1.3, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 25.1, to: 29.6,
      clip: {file: C('05-gap'), start: 2.6, label: 'Overhead: the gap'},
      overlays: [
        {type: 'pop', text: '70 MPH', x: 50, y: 24, at: '70', dur: 1.3, color: '#FFD60A'},
        {type: 'pop', text: '0.5 SEC IN THE AIR', x: 50, y: 24, at: 'half', dur: 1.6},
      ],
    },
    {
      kind: 'pause', from: 29.6, to: 33.4,
      clip: {file: C('04-edge'), start: 0.5, label: 'Freeze: the bus over the gap', zoom: 0.05},
      overlays: [{type: 'arrow', x1: 40, y1: 35, x2: 40, y2: 68, at: 'gravity', dur: 2.4, label: '~4 FT DROP', color: '#FF3B30'}],
    },
    {kind: 'vo', from: 33.4, to: 36.4, clip: {file: C('05-gap'), start: 7.1, label: 'Overhead: the far ledge'}},
    {
      kind: 'vo', from: 36.4, to: 39.7,
      clip: {file: C('02-air'), start: 0.8, rate: 0.5, label: 'Nose toward the ledge'},
      overlays: [
        {type: 'meme', file: 'ep26/assets/crash-barrier.jpg', emoji: '', corner: 'inset', at: 'concrete', dur: 1.2},
        {type: 'sfx', name: 'metal_pipe', at: 'ledge', volume: 0.3},
      ],
    },
    {kind: 'play', dur: 1.8, clip: {file: C('06-land'), start: 1.0, label: 'The bus lands (movie audio)'}},
    {
      kind: 'vo', from: 39.7, to: 42.6,
      clip: {file: C('06-land'), start: 2.8, rate: 0.75, label: 'Rolling on'},
      overlays: [{type: 'pop', text: 'HIDDEN RAMP', x: 50, y: 24, at: 'hidden', dur: 1.5, color: '#34C759'}],
    },
    {
      kind: 'vo', from: 42.6, to: 45.6,
      clip: {file: C('05-gap'), start: 0, label: 'Overhead: the gap again'},
      overlays: [{type: 'pop', text: 'GAP ADDED IN POST', x: 50, y: 24, at: 'added', dur: 1.8, color: '#34C759'}],
    },
    {
      kind: 'vo', from: 45.6, to: 48.1,
      clip: {file: C('01-jump'), start: 3.0, rate: 0.5, label: 'The jump, half speed'},
      overlays: [
        {type: 'meme', file: 'memes/laughing_duo.webm', emoji: '', corner: 'bl', scale: 0.62, at: 'magic', dur: 1.9, volume: -16},
        {type: 'sfx', name: 'boom', at: 'gravity'},
      ],
    },
  ],
};
