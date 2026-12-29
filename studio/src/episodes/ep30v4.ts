import {Episode} from '../template/types';
import words from './ep30v4.words.json';

// EP30 The Dark Knight, catching Rachel (6 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep30_v4.mp4.
export const ep30v4: Episode = {
  id: 'ep30v4',
  title: ['Physics Nerd reacts to', 'The Dark Knight'],
  voiceover: 'ep30/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["fifty", "forty", "two"], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 2.2, clip: {file: 'ep30/clips/film1_v4.mp4', start: 0, label: "01-catch 2-4.2: 3 s: Rachel goes out the window, Batman dives (01-catch)"}},
    {kind: 'vo', from: 0, to: 3.52, clip: {file: 'ep30/clips/03-cape.mp4', start: 1.5, rate: 0.994, zoom: 0.06, label: "He jumped too. Great. Now there's two of them."}, overlays: [
      {type: 'pop', text: "2 PEOPLE FALLING", x: 50, y: 20, at: 2.7, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 3.52, to: 8.82, clip: {file: 'ep30/clips/03-cape.mp4', start: 6, rate: 0.887, zoom: 0.06, label: "Okay, the cape opens. That helps. Let's be nice and say they're down to forty miles an hour."}, overlays: [
      {type: 'pop', text: "~40 MPH", x: 50, y: 20, at: 4.14, dur: 1.11, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep30/clips/film2_v4.mp4', start: 0, label: "01-catch 4.3-6.3: 2 s: they hit the taxi (04-impact)"}},
    {kind: 'vo', from: 8.82, to: 10.44, clip: {file: 'ep30/clips/04-impact.mp4', start: 0, rate: 0.617, label: "Into a taxi."}},
    {kind: 'vo', from: 10.44, to: 12.71, clip: {file: 'ep30/clips/02-roof.mp4', start: 0, zoom: 0.06, label: "He saved her from the street with a CAR."}, overlays: [
      {type: 'meme', file: 'memes/hart_what.webm', emoji: '', corner: 'br', scale: 0.95, start: 1.5, volume: -80, at: 1.49, dur: 1.40},
    ]},
    {kind: 'vo', from: 12.71, to: 15.66, clip: {file: 'ep30/clips/03-cape.mp4', start: 8, rate: 0.915, zoom: 0.06, label: "Forty to zero in about a foot of roof is over fifty"}, overlays: [
      {type: 'pop', text: "40 to 0 IN 1 FOOT", x: 50, y: 20, at: 0.67, dur: 1.60, color: '#FFD60A'},
      {type: 'pop', text: "50+ G", x: 50, y: 20, at: 2.55, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 15.66, to: 18.86, clip: {file: 'ep30/clips/02-roof.mp4', start: 1, rate: 0.938, zoom: 0.06, label: "G's. He basically hugged her through a car crash."}, overlays: [
      {type: 'meme', file: 'ep30/assets/flattened-metal.jpg', emoji: '', corner: 'inset', at: 2.44, dur: 1.34},
    ]},
    {kind: 'vo', from: 18.86, to: 21.42, clip: {file: 'ep30/clips/05-driver.mp4', start: 0, rate: 0.781, zoom: 0.06, label: "And look at the driver. He was drinking his coffee."}, overlays: [
      {type: 'meme', file: 'ep30/assets/coffee-cup.jpg', emoji: '', corner: 'inset', at: 1.56, dur: 0.95},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep30/clips/film3_v4.mp4', start: 0, label: "02-roof 3-5: 2 s: Rachel and Batman on the roof (02-roof)"}},
    {kind: 'vo', from: 21.42, to: 25.2, clip: {file: 'ep30/clips/02-roof.mp4', start: 5, zoom: 0.06, label: "She's fine. Hair's fine. My back hurts from my chair."}, overlays: [
      {type: 'arrow', x1: 28, y1: 45, x2: 46, y2: 14, at: 1.1, dur: 1.60},
      {type: 'meme', file: 'ep30/assets/office-chair.jpg', emoji: '', corner: 'inset', at: 3.1, dur: 1.40},
    ]},
    {kind: 'vo', from: 25.2, to: 28.12, clip: {file: 'ep30/clips/03-cape.mp4', start: 0, zoom: 0.06, label: "Hang on. The Joker's still upstairs. With all the"}, overlays: [
      {type: 'arrow', x1: 50, y1: 52, x2: 50, y2: 16, at: 1.66, dur: 1.16},
      {type: 'meme', file: 'ep30/assets/party-guests-with-champagne.jpg', emoji: '', corner: 'inset', at: 2.86, dur: 1.40},
    ]},
    {kind: 'vo', from: 28.12, to: 30.48, clip: {file: 'ep30/clips/01-catch.mp4', start: 0, zoom: 0.06, label: "guests. Batman? Buddy?"}},
  ],
};
