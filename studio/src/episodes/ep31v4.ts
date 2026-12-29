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
    {kind: 'play', dur: 3, clip: {file: 'ep31/clips/film1_v4.mp4', start: 0, label: "03-drill 0-3: 3 s: the drilling rig (03-drill)"}},
    {kind: 'vo', from: 0, to: 2.28, clip: {file: 'ep31/clips/05-rock.mp4', start: 0, rate: 0.877, zoom: 0.06, label: "A rock the size of Texas, and"}, overlays: [
      {type: 'meme', file: 'ep31/assets/map-of-texas.jpg', emoji: '', corner: 'inset', at: 1.44, dur: 1.40},
    ]},
    {kind: 'vo', from: 2.28, to: 4.67, clip: {file: 'ep31/clips/03-drill.mp4', start: 15, rate: 0.837, zoom: 0.06, label: "they noticed it eighteen days before."}, overlays: [
      {type: 'pop', text: "18 DAYS", x: 50, y: 20, at: 0.74, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 4.67, to: 6.77, clip: {file: 'ep31/clips/03-drill.mp4', start: 4, rate: 0.952, label: "It's about eight hundred miles wide."}, overlays: [
      {type: 'pop', text: "800 MILES WIDE", x: 50, y: 20, at: 0.95, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 6.77, to: 9, clip: {file: 'ep31/clips/03-drill.mp4', start: 10, zoom: 0.06, label: "The plan is to drill eight hundred FEET."}, overlays: [
      {type: 'pop', text: "800 FEET DEEP", x: 50, y: 20, at: 1.53, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 9, to: 13.07, clip: {file: 'ep31/clips/03-drill.mp4', start: 1, rate: 0.737, zoom: 0.06, label: "That's not a hole. That's a scratch. I've done worse moving a couch."}, overlays: [
      {type: 'meme', file: 'ep31/assets/scratched-wood-floor.jpg', emoji: '', corner: 'inset', at: 2.62, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep31/clips/film2_v4.mp4', start: 0, label: "04-nuke 5-7.5: 2.5 s: the bomb goes off (04-nuke)"}},
    {kind: 'vo', from: 13.07, to: 17.34, clip: {file: 'ep31/clips/04-nuke.mp4', start: 7.5, rate: 0.820, zoom: 0.06, label: "Students in England did the math. To split that thing, you need about a billion"}, overlays: [
      {type: 'pop', text: "x 1,000,000,000", x: 50, y: 20, at: 3.73, dur: 1.25, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 17.34, to: 19.37, clip: {file: 'ep31/clips/01-split.mp4', start: 4, rate: 0.985, label: "times the biggest bomb ever built."}, overlays: [
      {type: 'meme', file: 'ep31/assets/tsar-bomba-replica.jpg', emoji: '', corner: 'inset', at: 0.75, dur: 1.40},
    ]},
    {kind: 'vo', from: 19.37, to: 20.58, clip: {file: 'ep31/clips/04-nuke.mp4', start: 2, label: "They used one."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep31/clips/film3_v4.mp4', start: 0, label: "01-split 7-9: 2 s: the halves rush past (01-split)"}},
    {kind: 'vo', from: 20.58, to: 24.35, clip: {file: 'ep31/clips/01-split.mp4', start: 8, rate: 0.796, zoom: 0.06, label: "And it works! The whole thing snaps in two. Like a cookie."}, overlays: [
      {type: 'meme', file: 'ep31/assets/cookie-broken-in-half.jpg', emoji: '', corner: 'inset', at: 3.13, dur: 1.40},
    ]},
    {kind: 'vo', from: 24.35, to: 27.77, clip: {file: 'ep31/clips/06-cheer.mp4', start: 0, zoom: 0.06, label: "Now there are two of them, each half of Texas, and everybody's"}, overlays: [
      {type: 'pop', text: "2 OF THEM", x: 50, y: 20, at: 0.81, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 27.77, to: 29.92, clip: {file: 'ep31/clips/01-split.mp4', start: 6, rate: 0.930, label: "hugging. Can somebody check the second one?"}, overlays: [
      {type: 'meme', file: 'memes/speed_cover_mouth.mp4', emoji: '', corner: 'inset', scale: 0.82, start: 5.0, volume: -80, at: 0.7, dur: 1.40},
    ]},
  ],
};
