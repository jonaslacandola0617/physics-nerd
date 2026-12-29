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
    {kind: 'play', dur: 3, clip: {file: 'ep33/clips/01-panel.mp4', start: 0, label: "3 s: Rose on the panel, Jack in the water (01-panel)"}},
    {kind: 'vo', from: 0, to: 4.45, clip: {file: 'ep33/clips/02-room.mp4', start: 4, rate: 0.899, zoom: 0.06, label: "I've been arguing about this door for almost thirty years. I'm ready."}, overlays: [
      {type: 'pop', text: "~30 YEARS", x: 50, y: 20, at: 2.32, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 4.45, to: 6.72, clip: {file: 'ep33/clips/02-room.mp4', start: 8, zoom: 0.06, label: "Yes, there's room. I've seen the"}, overlays: [
      {type: 'pop', text: "ROOM: YES", x: 50, y: 20, at: 0.99, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 6.72, to: 8.89, clip: {file: 'ep33/clips/01-panel.mp4', start: 1, label: "drawings. Room was never the problem."}},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep33/clips/03-waterline.mp4', start: 0, label: "2.5 s: Rose on the panel, Jack holding on (03-waterline)"}},
    {kind: 'vo', from: 8.89, to: 14.88, clip: {file: 'ep33/clips/02-room.mp4', start: 6, rate: 0.835, zoom: 0.06, label: "Look at the edge. With one person, it's barely above the water. Add Jack, and it sinks under both of them."}, overlays: [
      {type: 'arrow', x1: 78, y1: 48, x2: 56, y2: 74, at: 0.63, dur: 1.7},
    ]},
    {kind: 'vo', from: 14.88, to: 20.1, clip: {file: 'ep33/clips/05-sink.mp4', start: 1, zoom: 0.06, label: "And that water is twenty eight degrees. So then nobody gets to be old and throw a necklace in the sea."}, overlays: [
      {type: 'meme', file: 'ep33/assets/frozen-face.jpg', emoji: '', corner: 'inset', at: 0.4, dur: 0.96},
      {type: 'pop', text: "28°F", x: 50, y: 20, at: 1.4, dur: 1.6, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep33/clips/04-hands.mp4', start: 1, label: "2 s: their hands (04-hands)"}},
    {kind: 'vo', from: 20.1, to: 24.46, clip: {file: 'ep33/clips/02-room.mp4', start: 14, rate: 0.894, zoom: 0.06, label: "BUT. MythBusters tied her life jacket underneath, and it held them both up."}, overlays: [
      {type: 'stamp', text: "IT WORKED", good: true, at: 3.34, dur: 0.98},
    ]},
    {kind: 'vo', from: 24.46, to: 27.52, clip: {file: 'ep33/clips/03-waterline.mp4', start: 3, rate: 0.980, zoom: 0.06, label: "So he had a way. It was on her the whole time."}},
    {kind: 'vo', from: 27.52, to: 31.12, clip: {file: 'ep33/clips/05-sink.mp4', start: 8, zoom: 0.06, label: "He drew her for an hour, and he never noticed the jacket."}},
  ],
};
