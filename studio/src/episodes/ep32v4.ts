import {Episode} from '../template/types';
import words from './ep32v4.words.json';

// EP32 Mission: Impossible, the Burj climb (4 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep32_v4.mp4.
export const ep32v4: Episode = {
  id: 'ep32v4',
  title: ['Physics Nerd reacts to', 'Ghost Protocol'],
  voiceover: 'ep32/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: [], red: ["half"]},
  beats: [
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep32/clips/film1_v4.mp4', start: 0, label: "06-swing 0-2: 3 s: he steps out onto the ledge (04-desert)"}},
    {kind: 'vo', from: 0, to: 3.23, clip: {file: 'ep32/clips/04-desert.mp4', start: 10.6, zoom: 0.06, label: "Nope. No thank you. Back inside."}},
    {kind: 'vo', from: 3.23, to: 5.27, clip: {file: 'ep32/clips/01-slap.mp4', start: 0, label: "The gloves are the believable part."}},
    {kind: 'vo', from: 5.27, to: 9.06, clip: {file: 'ep32/clips/02-hang.mp4', start: 0, zoom: 0.06, label: "Stanford made climbing pads like that, and a guy really went up a glass wall."}, overlays: [
      {type: 'pop', text: "STANFORD, 2014", x: 50, y: 20, at: 0.0, dur: 0.80, color: '#FFD60A'},
      {type: 'meme', file: 'ep32/assets/gecko-foot.jpg', emoji: '', corner: 'inset', at: 0.84, dur: 1.40},
    ]},
    {kind: 'vo', from: 9.06, to: 11.86, clip: {file: 'ep32/clips/04-desert.mp4', start: 0, zoom: 0.06, label: "Clean glass, though. This building is in a desert."}, overlays: [
      {type: 'meme', file: 'ep32/assets/dusty-car.jpg', emoji: '', corner: 'inset', at: 1.35, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep32/clips/film2_v4.mp4', start: 0, label: "01-slap 5-7: 2 s: he throws a glove away (01-slap)"}},
    {kind: 'vo', from: 11.86, to: 14.45, clip: {file: 'ep32/clips/01-slap.mp4', start: 7, zoom: 0.06, label: "One glove died, so he threw it away."}, overlays: [
      {type: 'meme', file: 'memes/guy_hands_on_head.webm', emoji: '', corner: 'br', scale: 0.8, start: 0.4, volume: -80, at: 1.48, dur: 1.40},
    ]},
    {kind: 'vo', from: 14.45, to: 16.41, clip: {file: 'ep32/clips/03-climb.mp4', start: 20, label: "Great. That was only HALF the plan."}, overlays: [
      {type: 'pop', text: "1 GLOVE LEFT", x: 50, y: 20, at: 0.96, dur: 1.53, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 16.41, to: 20.02, clip: {file: 'ep32/clips/03-climb.mp4', start: 22, zoom: 0.06, label: "Now it's one glove and one sweaty hand. On a window."}, overlays: [
      {type: 'meme', file: 'ep32/assets/lost-glove.jpg', emoji: '', corner: 'inset', at: 0.57, dur: 1.40},
      {type: 'arrow', x1: 75, y1: 35, x2: 54, y2: 56, at: 2.02, dur: 1.59},
    ]},
    {kind: 'vo', from: 20.02, to: 22.6, clip: {file: 'ep32/clips/05-glove.mp4', start: 2, zoom: 0.06, label: "And those pads grip when you pull straight down. He's"}},
    {kind: 'vo', from: 22.6, to: 24.12, clip: {file: 'ep32/clips/05-glove.mp4', start: 10.5, label: "swinging around like laundry."}, overlays: [
      {type: 'meme', file: 'ep32/assets/clothesline.jpg', emoji: '', corner: 'inset', at: 0.07, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep32/clips/film3_v4.mp4', start: 0, label: "05-glove 7-9: 2 s: his legs kicking (05-glove)"}},
    {kind: 'vo', from: 24.12, to: 27.72, clip: {file: 'ep32/clips/06-swing.mp4', start: 6, rate: 0.611, zoom: 0.06, label: "Now he's jumping for the window. And he hits the frame."}},
    {kind: 'vo', from: 27.72, to: 28.8, clip: {file: 'ep32/clips/06-swing.mp4', start: 4.4, label: "Of course he does."}},
    {kind: 'vo', from: 28.8, to: 30.57, clip: {file: 'ep32/clips/02-hang.mp4', start: 1, label: "And the best part? Tom Cruise"}},
    {kind: 'vo', from: 30.57, to: 32.5, clip: {file: 'ep32/clips/03-climb.mp4', start: 13, label: "really hung off that building. For a"}, overlays: [
      {type: 'pop', text: "REALLY HIM (ON A CABLE)", x: 50, y: 20, at: 0.34, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 32.5, to: 34.56, clip: {file: 'ep32/clips/06-swing.mp4', start: 11, label: "movie. I need to sit down."}, overlays: [
      {type: 'meme', file: 'ep30/assets/office-chair.jpg', emoji: '', corner: 'inset', at: 0.61, dur: 1.40},
    ]},
  ],
};
