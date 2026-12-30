import {Episode} from '../template/types';
import words from './ep34v4.words.json';

// EP34 X-Men, Quicksilver's kitchen (13 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep34_v4.mp4.
export const ep34v4: Episode = {
  id: 'ep34v4',
  title: ['Physics Nerd reacts to', 'X-Men: Days of Future Past'],
  voiceover: 'ep34/vo_v4.wav',
  words,
  emphasis: {yellow: ["thousands"], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep34/clips/film1_v4.mp4', start: 0, label: "01-stroll 6-9: 3 s: Quicksilver tastes the flying food (01-stroll)"}, overlays: [{type: 'sfx', name: 'whoosh', at: 0, volume: 1}, {type: 'sfx', name: 'boom', at: 0.45, volume: 0.9}, {type: 'sfx', name: 'whoosh', at: 1.4, volume: 0.9}, {type: 'sfx', name: 'pop', at: 1.9, volume: 0.9}, {type: 'sfx', name: 'whoosh', at: 2.4, volume: 1}]},
    {kind: 'vo', from: 0, to: 2.69, clip: {file: 'ep34/clips/02-poke_v4.mp4', start: 0, zoom: 0.06, label: "People are shooting and he's trying the soup."}, overlays: [
      {type: 'arrow', x1: 42, y1: 26, x2: 18, y2: 56, at: 0.5, dur: 1.37},
      {type: 'meme', file: 'ep34/assets/soup.jpg', emoji: '', corner: 'inset', at: 1.91, dur: 1.40},
    ]},
    {kind: 'vo', from: 2.69, to: 5.03, clip: {file: 'ep34/clips/03-walls.mp4', start: 9, zoom: 0.06, label: "For bullets to hang there like that, he has to move"}},
    {kind: 'vo', from: 5.03, to: 7.95, clip: {file: 'ep34/clips/03-walls.mp4', start: 14, zoom: 0.06, label: "at thousands of miles an hour. In a kitchen."}, overlays: [
      {type: 'pop', text: "THOUSANDS OF MPH", x: 50, y: 20, at: 0.31, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 7.95, to: 12.38, clip: {file: 'ep34/clips/04-guards.mp4', start: 7, rate: 0.903, zoom: 0.06, label: "That's several sonic booms. Indoors. Next to the good plates."}, overlays: [
      {type: 'pop', text: "SONIC BOOM", x: 50, y: 20, at: 0.76, dur: 1.60, color: '#FFD60A'},
      {type: 'meme', file: 'ep34/assets/stack-of-plates.jpg', emoji: '', corner: 'inset', at: 3.13, dur: 1.25},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep34/clips/film2_v4.mp4', start: 0, label: "02-poke 5-7: 2 s: he moves a guard's arm (02-poke)"}, overlays: [{type: 'sfx', name: 'whoosh', at: 0.1, volume: 0.9}, {type: 'sfx', name: 'pop', at: 0.9, volume: 0.9}, {type: 'sfx', name: 'whoosh', at: 1.15, volume: 0.5}, {type: 'sfx', name: 'whoosh', at: 1.6, volume: 0.5}]},
    {kind: 'vo', from: 12.38, to: 16.87, clip: {file: 'ep34/clips/04-guards.mp4', start: 2, rate: 0.891, zoom: 0.06, label: "No, don't touch the guard. At that speed, a poke is a car accident."}, overlays: [
      {type: 'meme', file: 'ep34/assets/dented-car-door.jpg', emoji: '', corner: 'inset', at: 3.72, dur: 1.40},
    ]},
    {kind: 'vo', from: 16.87, to: 20.15, clip: {file: 'ep34/clips/04-guards.mp4', start: 12, zoom: 0.06, label: "He just rearranged a man's whole skeleton for a joke."}, overlays: [
      {type: 'meme', file: 'memes/okay_guy.webm', emoji: '', corner: 'br', scale: 0.5, start: 0.0, volume: -80, at: 1.98, dur: 1.25},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep34/clips/film3_v4.mp4', start: 0, label: "05-snap 2.5-4.5: 2 s: the guards go flying (05-snap)"}, overlays: [{type: 'sfx', name: 'boom', at: 0.1, volume: 1}, {type: 'sfx', name: 'whoosh', at: 0.6, volume: 0.9}, {type: 'sfx', name: 'metal_pipe', at: 1.2, volume: 0.5}]},
    {kind: 'vo', from: 20.15, to: 26.19, clip: {file: 'ep34/clips/01-stroll_v4.mp4', start: 1, rate: 0.828, zoom: 0.06, label: "And wait. He's got headphones on. The whole room is frozen, but the song is playing at normal speed?"}, overlays: [
      {type: 'arrow', x1: 78, y1: 30, x2: 55, y2: 48, at: 1.51, dur: 1.60},
    ]},
    {kind: 'vo', from: 26.19, to: 29.39, clip: {file: 'ep34/clips/01-stroll_v4.mp4', start: 5, zoom: 0.06, label: "The tape isn't fast. HE'S fast. I believed"}, overlays: [
      {type: 'meme', file: 'ep34/assets/cassette-tape.jpg', emoji: '', corner: 'inset', at: 0.26, dur: 1.40},
      {type: 'stamp', text: "TAPE 1x · HIM 1000x", good: false, at: 1.71, dur: 1.60},
    ]},
    {kind: 'vo', from: 29.39, to: 31.76, clip: {file: 'ep34/clips/04-guards.mp4', start: 8, zoom: 0.06, label: "everything else, and the tape is what broke me."}},
  ],
};
