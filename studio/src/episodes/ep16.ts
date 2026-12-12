import {Episode} from '../template/types';
import words from './ep16.words.json';

// EP16 — Furious 7 (2015): the Etihad Towers jumps. Script: Drive "S3 - EP16-25 [REVISED - HUD & 0s Hook v2]".
// Voice: v2 Fenrir take (episodes/_studio_takes/ep16.wav), volume-only, leading silence trimmed (tools/prep_v2_vo.py).
// v3 edit (Scene Mechanics rhythm, see PROJECT_STATUS "reference analysis"): the movie opens with its own sound,
// narration runs over MOVING footage with a cut every ~2–3 s, freezes only where an arrow needs a still frame
// (≤6 s), the movie gets its own audio between lines, and memes are literal cutaways on the spoken word.
// Clips: episodes/16-furious7-skyscraper/cut_clips.py. Footage checked: the car jumps tower 1 -> 2 -> 3 with Dom in it.

const C = (name: string) => `ep16/clips/${name}.mp4`;

export const ep16: Episode = {
  id: 'ep16',
  title: ['Physics Nerd reacts to', 'Furious 7'],
  voiceover: 'ep16/vo.wav',
  words,
  captionFixes: {Claws: 'clause', 'breaks.': 'brakes.'},
  voBedDb: -18,
  emphasis: {yellow: ['clause', 'slow', 'laminated', 'twice'], red: ['bathroom', 'scared']},
  beats: [
    // 1. the money shot with its own sound
    {kind: 'play', dur: 2.8, clip: {file: C('01-exit'), start: 0, label: 'Glass bursts, the car flies out of tower 1'}},
    // 2. hook over the slow-mo flight; the contract photo lands on "clause"
    {
      kind: 'vo', from: 0, to: 4.9,
      clip: {file: C('03-slowmo'), start: 0, label: 'Slow-mo between the towers'},
      overlays: [{type: 'meme', file: 'ep16/assets/contract.jpg', emoji: '', corner: 'inset', at: 'clause', dur: 1.4}],
    },
    // 3. breath: Dom revs, engine audio
    {kind: 'play', dur: 1.1, clip: {file: C('02-rev'), start: 0, label: 'Dom revs (movie audio)'}},
    {
      kind: 'vo', from: 4.9, to: 10.9,
      clip: {file: C('02-rev'), start: 1.1, label: 'Back inside: the penthouse'},
      overlays: [{type: 'pop', text: '60 FT', x: 50, y: 24, at: '60', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 10.9, to: 13.3,
      clip: {file: C('02-rev'), start: 7.1, label: 'The Lykan in the living room'},
      overlays: [{type: 'pop', text: '$3.4M', x: 50, y: 24, at: 'million', dur: 1.3}],
    },
    {
      kind: 'pause', from: 13.3, to: 16.6,
      clip: {file: C('02-rev'), start: 10.0, label: 'Freeze: the Lykan in the living room', zoom: 0.05},
      overlays: [{type: 'pop', text: '0–100 MPH NEEDS ~400 FT', x: 50, y: 24, at: 'runway', dur: 2.2, color: '#FF3B30'}],
    },
    // 4. "gravity doesn't pause": back in the air, half speed
    {kind: 'vo', from: 16.6, to: 20.8, clip: {file: C('01-exit'), start: 0.6, rate: 0.5, label: 'Out of the window, half speed'}},
    {
      kind: 'vo', from: 20.8, to: 23.7,
      clip: {file: C('03-slowmo'), start: 4.9, rate: 0.75, label: 'Mid-air'},
      overlays: [{type: 'pop', text: '100 MPH', x: 50, y: 24, at: '100', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'pause', from: 23.7, to: 29.9,
      clip: {file: C('04-towers'), start: 0.5, label: 'Freeze: the gap between towers', zoom: 0.05},
      overlays: [
        {type: 'arrow', x1: 52, y1: 30, x2: 80, y2: 44, at: 'crossing', dur: 3.0, label: '150 FT GAP', color: '#FFFFFF'},
        {type: 'arrow', x1: 80, y1: 44, x2: 80, y2: 64, at: 'drops', dur: 2.2, label: '−16 FT', color: '#FF3B30'},
      ],
    },
    // 5. landing too neat
    {kind: 'vo', from: 29.9, to: 32.5, clip: {file: C('05-land'), start: 0, rate: 0.5, label: 'Landing in tower 2'}},
    {
      kind: 'vo', from: 32.5, to: 35.2,
      clip: {file: C('06-crash'), start: 0, rate: 0.8, label: 'Smashing into tower 2'},
      overlays: [{type: 'pop', text: '1½ FLOORS LOWER', x: 50, y: 24, at: 'half', dur: 1.5, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 35.2, to: 37.1,
      clip: {file: C('09-fall'), start: 0, label: 'Glass everywhere'},
      overlays: [{type: 'meme', file: 'ep16/assets/toilet.jpg', emoji: '', corner: 'inset', at: 'bathroom', dur: 1.2, sfx: 'vine_boom'}],
    },
    // 6. breath: the crash with its own sound, and someone in the bathroom finds it funny
    {
      kind: 'play', dur: 2.0, clip: {file: C('06-crash'), start: 0.2, label: 'Into tower 2 (movie audio)'},
      overlays: [{type: 'meme', file: 'memes/laughing_woman.webm', emoji: '', corner: 'bl', scale: 0.46, at: 0, dur: 2.0, start: 0.2, volume: -10}],
    },
    // 7. glass
    {kind: 'vo', from: 37.1, to: 40.4, clip: {file: C('07-gallery'), start: 0, label: 'Plowing through the tower 3 gallery'}},
    {
      kind: 'vo', from: 40.4, to: 43.9,
      clip: {file: C('07-gallery'), start: 6.0, label: 'Still plowing'},
      overlays: [{type: 'pop', text: 'LAMINATED SAFETY GLASS', x: 50, y: 24, at: 'laminated', dur: 2.0, color: '#FFD60A'}],
    },
    // 8. payoff
    {
      kind: 'vo', from: 43.9, to: 47.3,
      clip: {file: C('08-dom'), start: 0, rate: 0.5, label: 'Dom on the broken glass'},
      overlays: [{type: 'pop', text: 'TWICE. NO BRAKES.', x: 50, y: 24, at: 'twice', dur: 2.0, color: '#FFFFFF'}],
    },
    {
      kind: 'vo', from: 47.3, to: 49.3,
      clip: {file: C('09-fall'), start: 0.4, label: 'The car tips out of tower 3'},
      overlays: [
        {type: 'meme', file: 'memes/facepalm_walkaway.webm', emoji: '', corner: 'br', scale: 0.4, at: 'gravity', dur: 1.3, volume: -40},
        {type: 'sfx', name: 'boom', at: 'scared'},
      ],
    },
  ],
};
