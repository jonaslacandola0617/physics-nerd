import {Episode} from '../template/types';
import words from './ep16.words.json';

// EP16 — Furious 7 (2015): the Etihad Towers jumps. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only (tools/prep_v2_vo.py); words snapped to the speech (tools/snap_words.py), caption
// tokens Lykan/brakes/won fixed in the words file. Every voice split sits in a pause of the take (tools/check_timeline.py).
// v4 meme test (studio/public/memes/README.md "How Scene Mechanics places memes"): a meme every 3–5 s under the
// narration, streamer reactions muted on the bottom edge, literal cutaways on the word, full-window meme clips with
// their own audio only in narration gaps, punchline meme at the end.
// Clips: episodes/16-furious7-skyscraper/cut_clips.py. Footage checked: the car jumps tower 1 -> 2 -> 3 with Dom in it.

const C = (name: string) => `ep16/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;

export const ep16: Episode = {
  id: 'ep16',
  title: ['Physics Nerd reacts to', 'Furious 7'],
  voiceover: 'ep16/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['door', 'runway', 'gravity', 'twice'], red: ['bathroom', 'won']},
  beats: [
    // 0:00 the money shot with its own sound
    {kind: 'play', dur: 2.6, clip: {file: C('01-exit'), start: 0, label: 'Glass bursts, the car flies out of tower 1'}},
    // hook: price tag, then a shocked guy on "door"
    {
      kind: 'vo', from: 0, to: 4.15,
      clip: {file: C('03-slowmo'), start: 0, label: 'Slow-mo between the towers'},
      overlays: [
        {type: 'pop', text: '$3,400,000', x: 50, y: 22, at: 'million', dur: 1.4, color: '#30D158'},
        {type: 'meme', file: M('guy_hands_on_head.webm'), emoji: '', corner: 'br', scale: 0.8, at: 'door', dur: 1.6, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 4.15, to: 8.34,
      clip: {file: C('02-rev'), start: 1.0, label: 'Back inside: the penthouse'},
      overlays: [
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'penthouse', dur: 2.0, volume: -40},
        {type: 'pop', text: '60 FT', x: 50, y: 22, at: '60', dur: 1.4, color: '#FFD60A'},
      ],
    },
    // the math, with Speed losing it underneath
    {
      kind: 'vo', from: 8.34, to: 14.9,
      clip: {file: C('02-rev'), start: 5.2, rate: 0.8, label: 'The Lykan in the living room'},
      overlays: [
        {type: 'pop', text: '0–100 MPH = 400 FT', x: 50, y: 22, at: '400', dur: 1.8, color: '#FF3B30'},
        {type: 'meme', file: M('speed_shocked.webm'), emoji: '', corner: 'bl', scale: 0.8, at: 'so', dur: 3.7, volume: -40},
        {type: 'pop', text: '~40 MPH', x: 50, y: 22, at: '40#2', dur: 1.4, color: '#FFD60A'},
      ],
    },
    {
      kind: 'pause', from: 14.9, to: 18.44,
      clip: {file: C('02-rev'), start: 10.0, label: 'Freeze: the Lykan in the living room', zoom: 0.05},
      overlays: [{type: 'stamp', text: 'NOT A RUNWAY', good: false, at: 'runway', dur: 1.6}],
    },
    {
      kind: 'vo', from: 18.44, to: 22.68,
      clip: {file: C('01-exit'), start: 0.6, rate: 0.5, label: 'Out of the window, half speed'},
      overlays: [{type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'gravity', dur: 2.2, volume: -40}],
    },
    {
      kind: 'pause', from: 22.68, to: 29.63,
      clip: {file: C('04-towers'), start: 0.5, label: 'Freeze: the gap between towers', zoom: 0.05},
      overlays: [
        {type: 'pop', text: '100 MPH', x: 50, y: 20, at: 'hundred', dur: 1.3, color: '#FFD60A'},
        {type: 'arrow', x1: 52, y1: 30, x2: 80, y2: 44, at: 'gap', dur: 3.2, label: '~1 SECOND', color: '#FFFFFF'},
        {type: 'arrow', x1: 80, y1: 44, x2: 80, y2: 64, at: 'drop', dur: 1.3, label: '−16 FT', color: '#FF3B30'},
      ],
    },
    // landing: Speed laughing on the [laughs], toilet on "bathroom"
    {
      kind: 'vo', from: 29.63, to: 32.1,
      clip: {file: C('05-land'), start: 0, rate: 0.55, label: 'Landing in tower 2'},
      overlays: [{type: 'meme', file: M('speed_laughing.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 0, dur: 2.5, volume: -40}],
    },
    {
      kind: 'vo', from: 32.1, to: 34.08,
      clip: {file: C('06-crash'), start: 0, rate: 0.73, label: 'Smashing into tower 2'},
      overlays: [{type: 'meme', file: 'ep16/assets/toilet.jpg', emoji: '', corner: 'inset', at: 'bathroom', dur: 1.1, sfx: 'vine_boom'}],
    },
    {kind: 'play', dur: 0.8, clip: {file: C('06-crash'), start: 1.47, label: 'Into tower 2 (movie audio)'}},
    {
      kind: 'vo', from: 34.08, to: 37.83,
      clip: {file: C('07-gallery'), start: 0, label: 'Plowing through the tower 3 gallery'},
      overlays: [
        {type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.95, at: 'again', dur: 2.2, volume: -40},
        {type: 'pop', text: 'TWICE.', x: 50, y: 22, at: 'twice', dur: 1.0, color: '#FFFFFF'},
        {type: 'pop', text: 'NO BRAKES.', x: 50, y: 22, at: 'brakes', dur: 0.9, color: '#FF3B30'},
      ],
    },
    // gap: a full-window meme with its own audio
    {
      kind: 'play', dur: 1.8, clip: {file: C('07-gallery'), start: 3.9, label: 'Still plowing (under the meme)'},
      overlays: [{type: 'meme', file: M('scott_no_god_please_no.mp4'), emoji: '', corner: 'full', at: 0, dur: 1.8, start: 0.3, volume: -6}],
    },
    {
      kind: 'vo', from: 37.83, to: 39.92,
      clip: {file: C('08-dom'), start: 0, rate: 0.8, label: 'Dom on the broken glass'},
      overlays: [{type: 'meme', file: M('family_vin.mp4'), emoji: '', corner: 'inset', at: 'family', dur: 1.3, volume: -40}],
    },
    // punchline: the car tips out of tower 3 to the coffin dance
    {
      kind: 'play', dur: 2.4, clip: {file: C('09-fall'), start: 0, label: 'The car tips out of tower 3'},
      overlays: [{type: 'meme', file: M('coffin_dance.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0.2, dur: 2.2, volume: -8}],
    },
  ],
};
