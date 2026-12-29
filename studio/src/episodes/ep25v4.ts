import {Episode} from '../template/types';
import words from './ep25v4.words.json';

// EP25 Fast & Furious 6, the runway (27 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep25_v4.mp4.
export const ep25v4: Episode = {
  id: 'ep25v4',
  title: ['Physics Nerd reacts to', 'Fast & Furious 6'],
  voiceover: 'ep25/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["hundred", "thirteen", "three", "twenty", "two"], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep25/clips/01-runway.mp4', start: 1, label: "3 s: cars racing under the plane (01-runway)"}},
    {kind: 'vo', from: 0, to: 1.64, clip: {file: 'ep25/clips/04-lights.mp4', start: 0, rate: 0.976, label: "How long is this runway?"}},
    {kind: 'vo', from: 1.64, to: 3.44, clip: {file: 'ep25/clips/01-runway.mp4', start: 0, label: "The plane's doing over a hundred,"}},
    {kind: 'vo', from: 3.44, to: 5.69, clip: {file: 'ep25/clips/03-endless.mp4', start: 5, zoom: 0.06, label: "and this fight goes on for thirteen minutes."}, overlays: [
      {type: 'pop', text: "100+ MPH x 13 MIN", x: 50, y: 20, at: 1.12, dur: 1.09, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 5.69, to: 9.69, clip: {file: 'ep25/clips/03-endless.mp4', start: 0, zoom: 0.06, label: "That's more than twenty miles of runway. The longest real ones are about three."}, overlays: [
      {type: 'meme', file: 'ep25/assets/marathon.jpg', emoji: '', corner: 'inset', at: 0.35, dur: 0.96},
      {type: 'pop', text: "20+ MILES", x: 50, y: 20, at: 1.35, dur: 1.6, color: '#FFD60A'},
      {type: 'pop', text: "LONGEST REAL: ~3", x: 50, y: 20, at: 3.05, dur: 0.91, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep25/clips/03-endless.mp4', start: 9, label: "2.5 s: still on the runway (03-endless)"}},
    {kind: 'vo', from: 9.69, to: 14.3, clip: {file: 'ep25/clips/03-endless.mp4', start: 12, rate: 0.933, zoom: 0.06, label: "Still going. They've passed two gas stations. Somebody needs the bathroom."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep25/clips/05-harpoon_v4.mp4', start: 1, label: "2 s: harpoons into the plane (05-harpoon)"}},
    {kind: 'vo', from: 14.3, to: 18.89, clip: {file: 'ep25/clips/05-harpoon_v4.mp4', start: 4, zoom: 0.06, label: "Now they've tied a few cars to it. That's a bunch of small dogs walking a horse."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep25/clips/07-out.mp4', start: 0, label: "2 s: a car bursts out of the wreck (07-out)"}},
    {kind: 'vo', from: 18.89, to: 21.61, clip: {file: 'ep25/clips/07-out.mp4', start: 2, rate: 0.735, zoom: 0.06, label: "And he drives out through the nose. Sure."}, overlays: [
      {type: 'arrow', x1: 52, y1: 54, x2: 33, y2: 38, at: 1.47, dur: 1.21},
    ]},
    {kind: 'vo', from: 21.61, to: 25.12, clip: {file: 'ep25/clips/07-out.mp4', start: 3, rate: 0.912, zoom: 0.06, label: "Twenty miles, and somebody at that airport still lost my bag."}, overlays: [
      {type: 'pop', text: "20+ MILES", x: 50, y: 20, at: 0.23, dur: 1.6, color: '#FFD60A'},
    ]},
  ],
};
