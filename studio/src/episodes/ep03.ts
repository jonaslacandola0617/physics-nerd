import {Episode} from '../template/types';
import words from './ep03.words.json';

// EP03 — Captain America: Civil War (2016): holding the helicopter. Script: episodes/vo_dar/S1_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/03-civilwar-helicopter/cut_clips.py. Footage: Cap grabs the skid from the pad, then holds it with his other hand clamped on the helipad railing.

const C = (name: string) => `ep03/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep03/assets/${name}`;

export const ep03: Episode = {
  id: 'ep03',
  title: ['Physics Nerd reacts to', 'Civil War'],
  voiceover: 'ep03/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['thousand', 'railing'], red: ['helicopter']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('01-grab'), start: 0, label: 'Cap grabs the skid'}},
    {
      kind: 'vo', from: 0, to: 3.44,
      clip: {file: C('03-hold'), start: 7.0, label: 'The bicep curl'},
      overlays: [{type: 'meme', file: A('bicep-curl.jpg'), emoji: '', corner: 'inset', at: 'bicep', dur: 1.2, sfx: 'pop'}],
    },
    {
      kind: 'vo', from: 3.44, to: 9.2,
      clip: {file: C('02-heli'), start: 0, label: 'Helicopter lifts, Cap pulls it down'},
      overlays: [
        {type: 'pop', text: 'ROTORS DO THE LIFTING', x: 50, y: 22, at: 'rotors', dur: 1.6, color: '#30D158', size: 80},
        {type: 'meme', file: M('roll_safe_think.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'extra', dur: 1.8, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 9.2, to: 11.58,
      clip: {file: C('03-hold'), start: 0.5, label: 'Stretched between skid and pad'},
      overlays: [{type: 'pop', text: '1,000+ LB', x: 50, y: 22, at: 'thousand', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 11.58, to: 14.0,
      clip: {file: C('03-hold'), start: 3.5, label: 'Holding on'},
      overlays: [{type: 'pop', text: 'STEVE: ~240 LB', x: 50, y: 22, at: '240', dur: 1.2, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 14.0, to: 19.59,
      clip: {file: C('02-heli'), start: 6.0, label: 'Helicopter pulling up'},
      overlays: [
        {type: 'meme', file: M('laughing_dog.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'comes', dur: 1.6, volume: -40},
        {type: 'meme', file: A('keychain.jpg'), emoji: '', corner: 'inset', at: 'keychain', dur: 1.2, sfx: 'vine_boom'},
      ],
    },
    {
      kind: 'vo', from: 19.59, to: 21.4,
      clip: {file: C('04-railing'), start: 0, label: 'Gripping the railing'},
      overlays: [{type: 'meme', file: M('cena_are_you_sure.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'grabs', dur: 1.0, volume: -40}],
    },
    {
      kind: 'pause', from: 21.4, to: 27.84,
      clip: {file: C('04-railing'), start: 3.0, label: 'Freeze: hand on the railing'},
      overlays: [
        {type: 'arrow', x1: 55, y1: 14, x2: 86, y2: 64, at: 'railing', dur: 1.3, label: 'THE RAILING', color: '#FFD60A'},
        {type: 'pop', text: 'RATED: 200 LB', x: 50, y: 22, at: '200', dur: 1.6, color: '#FFD60A'},
        {type: 'stamp', text: 'NOT A HELICOPTER', good: false, at: 'not', dur: 1.0},
      ],
    },
    {
      kind: 'vo', from: 27.84, to: 31.22,
      clip: {file: C('02-heli'), start: 10.0, label: 'Helicopter dragged down'},
      overlays: [{type: 'pop', text: 'MVP: THE WELDER', x: 50, y: 22, at: 'welded', dur: 1.2, color: '#30D158'}],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('05-pull'), start: 0.5, label: 'Helicopter dragged down (movie audio)'},
      overlays: [{type: 'meme', file: M('laughing_woman.webm'), emoji: '', corner: 'bl', scale: 0.85, at: 0, dur: 2.0, volume: -6}],
    },
  ],
};
