import {Episode} from '../template/types';
import words from './ep33v4.words.json';

// EP33 Titanic, the door (15 February): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep33_v4.mp4.
export const ep33v4: Episode = {
  id: 'ep33v4',
  title: ['Physics Nerd reacts to', 'Titanic'],
  voiceover: 'ep33/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["eight", "thirty", "twenty"], red: ["but"]},
  beats: [
    // film moment
    {kind: 'play', dur: 2.75, clip: {file: 'ep33/clips/film1_v4.mp4', start: 0, label: "02-room 4.45-7.2: 3 s: Rose on the panel, Jack in the water (01-panel)"}},
    {kind: 'vo', from: 0, to: 4.45, clip: {file: 'ep33/clips/01-panel.mp4', start: 0, rate: 0.989, zoom: 0.06, label: "I've been arguing about this door for almost thirty years. I'm ready."}, overlays: [
      {type: 'pop', text: "~30 YEARS", x: 50, y: 20, at: 2.22, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 4.45, to: 8.89, clip: {file: 'ep33/clips/02-room.mp4', start: 8, rate: 0.676, zoom: 0.06, label: "Yes, there's room. I've seen the drawings. Room was never the problem."}, overlays: [
      {type: 'pop', text: "ROOM: YES", x: 50, y: 20, at: 0.94, dur: 1.12, color: '#FFD60A'},
      {type: 'meme', file: 'ep33/assets/pencil-floor-plan.jpg', emoji: '', corner: 'inset', at: 2.1, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep33/clips/film2_v4.mp4', start: 0, label: "02-room 8.5-11: 2.5 s: Rose on the panel, Jack holding on (03-waterline)"}},
    {kind: 'vo', from: 8.89, to: 14.88, clip: {file: 'ep33/clips/02-room.mp4', start: 6, rate: 0.835, zoom: 0.06, label: "Look at the edge. With one person, it's barely above the water. Add Jack, and it sinks under both of them."}, overlays: [
      {type: 'arrow', x1: 78, y1: 48, x2: 56, y2: 74, at: 0.53, dur: 1.60},
      {type: 'pop', text: "+1 PERSON", x: 50, y: 20, at: 3.84, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 14.88, to: 20.1, clip: {file: 'ep33/clips/05-sink.mp4', start: 1, zoom: 0.06, label: "And that water is twenty eight degrees. So then nobody gets to be old and throw a necklace in the sea."}, overlays: [
      {type: 'meme', file: 'ep33/assets/frozen-face.jpg', emoji: '', corner: 'inset', at: 0.33, dur: 1.40},
      {type: 'pop', text: "28°F", x: 50, y: 20, at: 1.78, dur: 1.60, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep33/clips/film3_v4.mp4', start: 0, label: "04-hands 1-3: 2 s: their hands (04-hands)"}},
    {kind: 'vo', from: 20.1, to: 24.46, clip: {file: 'ep33/clips/02-room.mp4', start: 14, rate: 0.894, zoom: 0.06, label: "BUT. MythBusters tied her life jacket underneath, and it held them both up."}, overlays: [
      {type: 'meme', file: 'ep33/assets/life-jacket.jpg', emoji: '', corner: 'inset', at: 2.07, dur: 1.40},
      {type: 'stamp', text: "IT WORKED", good: true, at: 3.52, dur: 1.46},
    ]},
    {kind: 'vo', from: 24.46, to: 27.52, clip: {file: 'ep33/clips/03-waterline.mp4', start: 3, rate: 0.980, zoom: 0.06, label: "So he had a way. It was on her the whole time."}, overlays: [
      {type: 'meme', file: 'memes/scott_no_god_please_no.mp4', emoji: '', corner: 'inset', scale: 0.82, start: 0.0, volume: -80, at: 0.66, dur: 1.40},
    ]},
    {kind: 'vo', from: 27.52, to: 31.12, clip: {file: 'ep33/clips/05-sink.mp4', start: 8, zoom: 0.06, label: "He drew her for an hour, and he never noticed the jacket."}, overlays: [
      {type: 'meme', file: 'ep33/assets/hand-sketching.jpg', emoji: '', corner: 'inset', at: 0.28, dur: 1.40},
    ]},
  ],
};
