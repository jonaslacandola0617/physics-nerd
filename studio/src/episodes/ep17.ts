import {Episode} from '../template/types';
import words from './ep17.words.json';

// EP17 — Iron Man 2 (2010): the Mark V suitcase suit in Monaco. Script: episodes/vo_dar/S3_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2:
// voice splits only in pauses, a meme every 3–5 s under the narration, punchline meme at the end.
// Clips: episodes/17-ironman2-suitcase/cut_clips.py. Footage: Pepper throws the case out of the Rolls onto the
// track, Whiplash attacks, Tony steps on the case and the Mark V wraps around him.

const C = (name: string) => `ep17/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep17/assets/${name}`;

export const ep17: Episode = {
  id: 'ep17',
  title: ['Physics Nerd reacts to', 'Iron Man 2'],
  voiceover: 'ep17/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['gym', 'titanium', 'hand', 'soda', 'ego'], red: ['briefcase', 'strongest']},
  beats: [
    // the money shot with its own sound: the case wraps around Tony
    {kind: 'play', dur: 2.5, clip: {file: C('03-plates'), start: 0.3, label: 'Plates snap onto Tony'}},
    {
      kind: 'vo', from: 0, to: 2.3,
      clip: {file: C('01-toss'), start: 0.5, rate: 0.6, label: 'Pepper throws the case, slow-mo'},
      overlays: [{type: 'pop', text: '~200 LB', x: 50, y: 22, at: '200', dur: 1.6, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 2.3, to: 4.18,
      clip: {file: C('02-case'), start: 11.0, label: 'The case lands on the track'},
      overlays: [{type: 'meme', file: A('carry-on.jpg'), emoji: '', corner: 'inset', at: 'gym', dur: 1.1, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 4.18, to: 9.6,
      clip: {file: C('03-plates'), start: 2.8, label: 'Arc reactor, arm plates'},
      overlays: [
        {type: 'pop', text: '150–200 LB', x: 50, y: 22, at: '150', dur: 1.8, color: '#FFD60A'},
        {type: 'meme', file: M('rock_eyebrow.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'titanium', dur: 2.0, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 9.6, to: 12.3,
      clip: {file: C('02-case'), start: 7.4, label: 'The Rolls skids, sparks'},
      overlays: [{type: 'pop', text: '50 LB = EXTRA FEE', x: 50, y: 22, at: '50', dur: 1.6, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 12.3, to: 15.52,
      clip: {file: C('01-toss'), start: 0.6, rate: 0.5, label: 'Pepper throws it one-handed, slow-mo'},
      overlays: [
        {type: 'meme', file: M('hart_what.webm'), emoji: '', corner: 'br', scale: 0.95, at: 'carrying', dur: 2.6, volume: -40},
        {type: 'pop', text: 'ONE HAND', x: 50, y: 22, at: 'hand', dur: 1.0, color: '#FF3B30'},
      ],
    },
    {
      kind: 'vo', from: 15.52, to: 18.4,
      clip: {file: C('02-case'), start: 11.5, label: 'The case unfolds under his feet'},
      overlays: [{type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.75, at: 'where', dur: 2.4, volume: -40}],
    },
    {
      kind: 'vo', from: 18.4, to: 22.02,
      clip: {file: C('03-plates'), start: 6.4, label: 'Leg plates fold on'},
      overlays: [{type: 'meme', file: A('crushed-can.jpg'), emoji: '', corner: 'inset', at: 'soda', dur: 1.2, sfx: 'vine_boom'}],
    },
    {
      kind: 'pause', from: 22.02, to: 27.06,
      clip: {file: C('03-plates'), start: 2.5, label: 'Freeze: the open chest plates', zoom: 0.05},
      overlays: [
        {type: 'pop', text: 'NO MOTORS', x: 50, y: 20, at: 'motors', dur: 4.0, color: '#FF3B30', size: 90},
        {type: 'pop', text: 'NO WIRING', x: 50, y: 36, at: 'wiring', dur: 3.2, color: '#FF3B30', size: 90},
        {type: 'pop', text: 'NO PADDING', x: 50, y: 52, at: 'padding', dur: 2.4, color: '#FF3B30', size: 90},
        {type: 'stamp', text: 'JUST EGO', good: false, at: 'ego', dur: 1.4},
      ],
    },
    {kind: 'play', dur: 1.5, clip: {file: C('04-done'), start: 1.9, label: 'Suited up (movie audio)'}},
    {
      kind: 'vo', from: 27.06, to: 30.77,
      clip: {file: C('02-case'), start: 0, label: 'Whiplash slicing the car'},
      overlays: [{type: 'meme', file: M('speed_laugh_chair.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'folds', dur: 2.0, volume: -40}],
    },
    {
      kind: 'vo', from: 30.77, to: 33.76,
      clip: {file: C('01-toss'), start: 0.5, rate: 0.4, label: 'Pepper again, slow-mo'},
      overlays: [
        {type: 'pop', text: 'STRONGEST AVENGER', x: 50, y: 22, at: 'strongest', dur: 1.8, color: '#FFD60A'},
        {type: 'meme', file: M('owen_wow.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'strongest', dur: 1.8, volume: -40},
      ],
    },
    {kind: 'vo', from: 33.76, to: 35.29, clip: {file: C('04-done'), start: 0, label: "Tony's face, helmet closes"}},
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('04-done'), start: 2.2, label: 'Iron Man walks off'},
      overlays: [{type: 'meme', file: M('mourinho_no_comment.webm'), emoji: '', corner: 'br', scale: 0.8, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
