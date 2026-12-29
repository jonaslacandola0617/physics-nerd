import {Episode} from '../template/types';
import words from './ep31v4.words.json';

// EP31 Armageddon, the nuke (12 February): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep31_v4.mp4.
export const ep31v4: Episode = {
  id: 'ep31v4',
  title: ['Physics Nerd reacts to', 'Armageddon'],
  voiceover: 'ep31/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["billion", "eight", "eighteen", "hundred", "two"], red: ["feet"]},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep31/clips/03-drill.mp4', start: 0, label: "3 s: the drilling rig (03-drill)"}},
    {kind: 'vo', from: 0, to: 2.32, clip: {file: 'ep31/clips/05-rock.mp4', start: 0, rate: 0.862, zoom: 0.06, label: "A rock the size of Texas, and"}},
    {kind: 'vo', from: 2.32, to: 4.67, clip: {file: 'ep31/clips/03-drill.mp4', start: 15, rate: 0.851, zoom: 0.06, label: "they noticed it eighteen days before."}, overlays: [
      {type: 'pop', text: "18 DAYS", x: 50, y: 20, at: 0.8, dur: 1.51, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 4.67, to: 6.08, clip: {file: 'ep31/clips/03-drill.mp4', start: 4, label: "It's about eight hundred miles"}, overlays: [
      {type: 'pop', text: "800 MILES WIDE", x: 50, y: 20, at: 1.09, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 6.08, to: 9, clip: {file: 'ep31/clips/03-drill.mp4', start: 10, zoom: 0.06, label: "wide. The plan is to drill eight hundred FEET."}, overlays: [
      {type: 'pop', text: "800 FEET DEEP", x: 50, y: 20, at: 1.97, dur: 0.91, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 9, to: 13.07, clip: {file: 'ep31/clips/03-drill.mp4', start: 1, rate: 0.737, zoom: 0.06, label: "That's not a hole. That's a scratch. I've done worse moving a couch."}},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep31/clips/04-nuke.mp4', start: 5, label: "2.5 s: the bomb goes off (04-nuke)"}},
    {kind: 'vo', from: 13.07, to: 16.84, clip: {file: 'ep31/clips/04-nuke.mp4', start: 7.5, rate: 0.928, zoom: 0.06, label: "Students in England did the math. To split that thing, you need about a"}},
    {kind: 'vo', from: 16.84, to: 19.37, clip: {file: 'ep31/clips/01-split.mp4', start: 4, rate: 0.791, zoom: 0.06, label: "billion times the biggest bomb ever built."}, overlays: [
      {type: 'pop', text: "x 1,000,000,000", x: 50, y: 20, at: 0.0, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 19.37, to: 20.58, clip: {file: 'ep31/clips/04-nuke.mp4', start: 2, label: "They used one."}, overlays: [
      {type: 'pop', text: "USED: 1", x: 50, y: 20, at: 0.26, dur: 0.91, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep31/clips/01-split.mp4', start: 7, label: "2 s: the halves rush past (01-split)"}},
    {kind: 'vo', from: 20.58, to: 24.35, clip: {file: 'ep31/clips/01-split.mp4', start: 8, rate: 0.796, zoom: 0.06, label: "And it works! The whole thing snaps in two. Like a cookie."}},
    {kind: 'vo', from: 24.35, to: 27.87, clip: {file: 'ep31/clips/06-cheer.mp4', start: 0, zoom: 0.06, label: "Now there are two of them, each half of Texas, and everybody's"}, overlays: [
      {type: 'pop', text: "2 OF THEM", x: 50, y: 20, at: 0.77, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 27.87, to: 29.92, clip: {file: 'ep31/clips/01-split.mp4', start: 6, rate: 0.976, label: "hugging. Can somebody check the second one?"}},
  ],
};
