import {Episode} from '../template/types';
import words from './ep26v4.words.json';

// EP26 Speed, the bus jump (29 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep26_v4.mp4.
export const ep26v4: Episode = {
  id: 'ep26v4',
  title: ['Physics Nerd reacts to', 'Speed'],
  voiceover: 'ep26/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["fifty", "four"], red: ["down"]},
  beats: [
    // film moment
    {kind: 'play', dur: 2.3, clip: {file: 'ep26/clips/film1_v4.mp4', start: 0, label: "01-jump 3.2-5.5: 3 s: the bus leaves the ledge (01-jump)"}},
    {kind: 'vo', from: 0, to: 2.06, clip: {file: 'ep26/clips/02-air.mp4', start: 0, rate: 0.728, label: "Hold on. Where's the ramp?"}, overlays: [
      {type: 'meme', file: 'memes/nick_young.webm', emoji: '', corner: 'bl', scale: 0.6, start: 0.0, volume: -80, at: 1.43, dur: 1.40},
    ]},
    {kind: 'vo', from: 2.06, to: 3.52, clip: {file: 'ep26/clips/03-road.mp4', start: 2, label: "The road is flat. Look"}, overlays: [
      {type: 'pop', text: "FLAT", x: 50, y: 20, at: 0.82, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 3.52, to: 5.15, clip: {file: 'ep26/clips/03-road.mp4', start: 7, label: "at it. Flat. And"}},
    {kind: 'vo', from: 5.15, to: 7.46, clip: {file: 'ep26/clips/05-gap.mp4', start: 4, zoom: 0.06, label: "the bus goes up like it heard good news."}, overlays: [
      {type: 'meme', file: 'ep26/assets/newspaper.jpg', emoji: '', corner: 'inset', at: 0.86, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep26/clips/film2_v4.mp4', start: 0, label: "02-air 0-2: 2 s: nose up in the air (02-air)"}},
    {kind: 'vo', from: 7.46, to: 9.15, clip: {file: 'ep26/clips/04-edge.mp4', start: 0, rate: 0.592, label: "The front wheels leave first."}, overlays: [
      {type: 'pop', text: "NOTHING UNDER THE FRONT", x: 50, y: 20, at: 0.28, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 9.15, to: 10.74, clip: {file: 'ep26/clips/01-jump.mp4', start: 3, label: "The back ones are still on the road."}},
    {kind: 'vo', from: 10.74, to: 12.51, clip: {file: 'ep26/clips/02-air.mp4', start: 0, label: "So the nose should go DOWN."}},
    {kind: 'vo', from: 12.51, to: 14.38, clip: {file: 'ep26/clips/03-road.mp4', start: 4, label: "At seventy, that fifty foot gap"}, overlays: [
      {type: 'pop', text: "70 MPH", x: 50, y: 20, at: 0.35, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 14.38, to: 18.33, clip: {file: 'ep26/clips/05-gap.mp4', start: 6, zoom: 0.06, label: "takes half a second. That's a four foot drop. Into concrete."}, overlays: [
      {type: 'pop', text: "50 FT = 0.5 S", x: 50, y: 20, at: 0.13, dur: 1.60, color: '#FFD60A'},
      {type: 'meme', file: 'ep26/assets/crash-barrier.jpg', emoji: '', corner: 'inset', at: 2.5, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep26/clips/film3_v4.mp4', start: 0, label: "06-land 2.3-4.3: 2 s: the bus lands (06-land)"}},
    {kind: 'vo', from: 18.33, to: 20.58, clip: {file: 'ep26/clips/06-land.mp4', start: 3.5, rate: 0.711, zoom: 0.06, label: "And they made it. Good for them."}},
    {kind: 'vo', from: 20.58, to: 22.87, clip: {file: 'ep26/clips/05-gap.mp4', start: 0, zoom: 0.06, label: "The real stunt had a ramp. They hid"}, overlays: [
      {type: 'meme', file: 'ep26/assets/skateboard-ramp.jpg', emoji: '', corner: 'inset', at: 1.09, dur: 0.97},
    ]},
    {kind: 'vo', from: 22.87, to: 25.02, clip: {file: 'ep26/clips/05-gap.mp4', start: 7, label: "it. Then they painted the hole in later."}, overlays: [
      {type: 'meme', file: 'ep26/assets/paintbrush.jpg', emoji: '', corner: 'inset', at: 0.75, dur: 0.95},
    ]},
    {kind: 'vo', from: 25.02, to: 27.09, clip: {file: 'ep26/clips/01-jump.mp4', start: 3, label: "So I was right, and it only cost"}, overlays: [
      {type: 'stamp', text: "TOLD YOU", good: true, at: 0.8, dur: 1.09},
      {type: 'meme', file: 'ep26/assets/popcorn.jpg', emoji: '', corner: 'inset', at: 1.93, dur: 1.40},
    ]},
    {kind: 'vo', from: 27.09, to: 28.4, clip: {file: 'ep26/clips/02-air.mp4', start: 1, label: "me the whole movie."}},
  ],
};
