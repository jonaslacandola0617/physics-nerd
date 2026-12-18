import {Episode} from '../template/types';
import words from './ep06.words.json';

// EP06 — Iron Man (2008): shot down by the tank. Script: episodes/vo_dar/S2_lines.md.
// Voice: Dar (ElevenLabs), volume-only; words snapped (tools/snap_words.py). Built like the approved EP16 v2.
// Clips: episodes/06-ironman-tank/cut_clips.py. Footage: hit mid-air by the tank, crash landing in the dirt, stands up, fires the wrist missile, walks away.

const C = (name: string) => `ep06/clips/${name}.mp4`;
const M = (name: string) => `memes/${name}`;
const A = (name: string) => `ep06/assets/${name}`;

export const ep06: Episode = {
  id: 'ep06',
  title: ['Physics Nerd reacts to', 'Iron Man'],
  voiceover: 'ep06/vo.wav',
  words,
  voBedDb: -18,
  emphasis: {yellow: ['100', 'crumples'], red: ['landing', 'skull']},
  beats: [
    {kind: 'play', dur: 2.5, clip: {file: C('05-walkaway'), start: 0, label: 'Walking away as the tank explodes'}},
    {
      kind: 'vo', from: 0, to: 4.16,
      clip: {file: C('01-fly-tank'), start: 2.6, label: 'Hit mid-air, the tank firing'},
      overlays: [
        {type: 'pop', text: 'SHOT BY A TANK', x: 50, y: 22, at: 'tank', dur: 1.2, color: '#FF3B30'},
        {type: 'meme', file: M('kid_shocked.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'stands', dur: 1.4, volume: -40},
      ],
    },
    {
      kind: 'vo', from: 4.16, to: 7.78,
      clip: {file: C('02-impact'), start: 0, label: 'Dust clears, Tony in the rubble'},
      overlays: [{type: 'pop', text: 'THE LANDING', x: 50, y: 22, at: 'landing', dur: 0.7, color: '#FF3B30'}],
    },
    {
      kind: 'vo', from: 7.78, to: 10.5,
      clip: {file: C('01-fly-tank'), start: 0, label: 'Flying low, hit'},
      overlays: [{type: 'pop', text: '100 MPH', x: 50, y: 22, at: '100', dur: 1.4, color: '#FFD60A'}],
    },
    {
      kind: 'vo', from: 10.5, to: 13.47,
      clip: {file: C('02-impact'), start: 2.5, label: 'Tony in the rubble'},
      overlays: [
        {type: 'pop', text: 'STOPPED IN 3 FT', x: 50, y: 22, at: 'feet', dur: 1.2, color: '#FF3B30'},
        {type: 'pop', text: '100+ G', x: 50, y: 22, at: '100', dur: 1.0, color: '#FF3B30', size: 110},
      ],
    },
    {
      kind: 'vo', from: 13.47, to: 17.73,
      clip: {file: C('07-landing'), start: 0, label: 'Iron Man landing'},
      overlays: [
        {type: 'meme', file: M('flight_woah.webm'), emoji: '', corner: 'br', scale: 0.62, at: 'Race', dur: 1.8, volume: -40},
        {type: 'pop', text: 'CRUMPLE ZONE', x: 50, y: 22, at: 'crumples', dur: 1.2, color: '#30D158'},
      ],
    },
    {
      kind: 'vo', from: 17.73, to: 20.3,
      clip: {file: C('04-stand-missile'), start: 0, label: 'Standing up'},
      overlays: [{type: 'pop', text: 'TITANIUM DOES NOT CRUMPLE', x: 50, y: 22, at: 'crumple', dur: 1.3, color: '#FF3B30', size: 72}],
    },
    {
      kind: 'vo', from: 20.3, to: 22.5,
      clip: {file: C('03-helmet'), start: 0.5, label: 'Helmet in the dirt'},
      overlays: [{type: 'meme', file: A('egg-can.jpg'), emoji: '', corner: 'inset', at: 'egg', dur: 1.4, sfx: 'vine_boom'}],
    },
    {
      kind: 'vo', from: 22.5, to: 26.33,
      clip: {file: C('04-stand-missile'), start: 3.0, label: 'Fires the wrist missile'},
      overlays: [
        {type: 'stamp', text: 'SUIT: FINE', good: true, at: 'Sure', dur: 1.0},
        {type: 'meme', file: M('okay_guy.webm'), emoji: '', corner: 'bl', scale: 0.62, at: 'I', dur: 1.0, volume: -40},
      ],
    },
    {
      kind: 'pause', from: 26.33, to: 30.58,
      clip: {file: C('03-helmet'), start: 2.9, label: 'Freeze: rigid helmet'},
      overlays: [
        {type: 'arrow', x1: 28, y1: 14, x2: 70, y2: 40, at: 'brain', dur: 2.0, label: 'BRAIN IN HERE', color: '#FF3B30'},
        {type: 'pop', text: 'BRAIN VS SKULL: 100 MPH', x: 50, y: 70, at: 'skull', dur: 1.8, color: '#FF3B30', size: 72},
      ],
    },
    {
      kind: 'vo', from: 30.58, to: 33.86,
      clip: {file: C('06-flyoff'), start: 1.0, label: 'Lifts off'},
      overlays: [
        {type: 'stamp', text: 'SAVED HIM: NO', good: false, at: 'save', dur: 1.0},
        {type: 'pop', text: 'MESS: TIDY', x: 50, y: 22, at: 'tidy', dur: 0.9, color: '#FFD60A'},
      ],
    },
    // punchline
    {
      kind: 'play', dur: 2.0, clip: {file: C('01-fly-tank'), start: 5.0, label: 'The tank firing (movie audio)'},
      overlays: [{type: 'meme', file: M('coffin_dance.webm'), emoji: '', corner: 'br', scale: 0.85, at: 0, dur: 2.0, volume: -8}],
    },
  ],
};
