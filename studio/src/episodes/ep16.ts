import {Episode} from '../template/types';
import words from './ep16.words.json';

// EP16 — Furious 7 (2015): the Etihad Towers jumps. Script: Drive "S3 - EP16-25 [REVISED - HUD & 0s Hook v2]".
// Voice: v2 Fenrir take (episodes/_studio_takes/ep16.wav), volume-only, leading silence trimmed (tools/prep_v2_vo.py).
// Opening: 2.0 s of the money shot with its own sound (glass bursts, the car flies out in flames), then a pause click
// and the hook on that frame. The rest narrates over moving footage (movie ducked to -18 dB), freezes for the math,
// one movie-audio break, and ends on the last syllable so the loop is instant.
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
    {kind: 'play', dur: 2.0, clip: {file: C('01-exit'), start: 0, label: 'Glass bursts, the car flies out of tower 1'}},
    {kind: 'pause', from: 0, to: 5.09, clip: {file: C('01-exit'), start: 2.0, label: 'Freeze: the car mid-air', zoom: 0.06}},
    {
      kind: 'vo', from: 5.09, to: 10.91,
      clip: {file: C('02-rev'), start: 0, label: 'Back inside: Dom revs in the penthouse'},
      overlays: [{type: 'pop', text: 'RUNWAY: ~60 FT', x: 50, y: 22, at: '60', dur: 2.4, color: '#FFD60A'}],
    },
    {
      kind: 'pause', from: 10.91, to: 16.5,
      clip: {file: C('02-rev'), start: 10.0, label: 'Freeze: the Lykan in the living room', zoom: 0.06},
      overlays: [
        {type: 'pop', text: '$3.4M LYKAN HYPERSPORT', x: 50, y: 20, at: 'million', dur: 2.2},
        {type: 'pop', text: '0–100 MPH NEEDS ~400 FT', x: 50, y: 20, at: 'runway', dur: 2.4, color: '#FF3B30'},
      ],
    },
    {kind: 'vo', from: 16.5, to: 20.81, clip: {file: C('03-slowmo'), start: 0, label: 'Slow-mo between the towers'}},
    {
      kind: 'pause', from: 20.81, to: 29.95,
      clip: {file: C('04-towers'), start: 0.5, label: 'Freeze: the gap between towers', zoom: 0.06},
      overlays: [
        {type: 'arrow', x1: 52, y1: 30, x2: 80, y2: 44, at: 'crossing', dur: 3.2, label: '150 FT GAP', color: '#FFFFFF'},
        {type: 'pop', text: '100 MPH = 147 FT/S', x: 50, y: 82, at: '100', dur: 2.0, color: '#FFD60A'},
        {type: 'arrow', x1: 80, y1: 44, x2: 80, y2: 64, at: 'drops', dur: 2.6, label: '−16 FT IN 1 SEC', color: '#FF3B30'},
      ],
    },
    {
      kind: 'pause', from: 29.95, to: 36.75,
      clip: {file: C('06-crash'), start: 0.55, label: 'Freeze: smashing into tower 2', zoom: 0.06},
      overlays: [
        {type: 'pop', text: '≈ 1½ FLOORS LOWER', x: 50, y: 22, at: 'half', dur: 1.8, color: '#FF3B30'},
        {type: 'meme', file: 'memes/nick_young.webm', emoji: '', corner: 'br', scale: 0.38, at: 'bathroom', dur: 1.6, sfx: 'vine_boom'},
      ],
    },
    {kind: 'play', dur: 1.8, clip: {file: C('06-crash'), start: 0, label: 'Into tower 2 (movie audio)'}},
    {
      kind: 'vo', from: 36.75, to: 43.83,
      clip: {file: C('07-gallery'), start: 0, label: 'Plowing through the tower 3 gallery'},
      overlays: [{type: 'pop', text: 'LAMINATED SAFETY GLASS', x: 50, y: 22, at: 'laminated', dur: 2.4, color: '#FFD60A'}],
    },
    {
      kind: 'pause', from: 43.83, to: 49.23,
      clip: {file: C('08-dom'), start: 0.5, label: 'Freeze: Dom on the broken glass', zoom: 0.06},
      overlays: [
        {type: 'pop', text: 'TWICE. NO BRAKES.', x: 50, y: 22, at: 'twice', dur: 2.2, color: '#FFFFFF'},
        {type: 'stamp', text: 'GRAVITY: SCARED', good: false, at: 'point', dur: 1.9},
        {type: 'sfx', name: 'boom', at: 'scared'},
        {type: 'meme', file: 'memes/laughing_dog.webm', emoji: '', corner: 'tr', scale: 0.3, at: 'scared', dur: 0.9},
      ],
    },
  ],
};
