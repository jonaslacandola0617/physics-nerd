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
    {kind: 'play', dur: 3, clip: {file: 'ep32/clips/04-desert.mp4', start: 8.5, label: "3 s: he steps out onto the ledge (04-desert)"}},
    {kind: 'vo', from: 0, to: 3.23, clip: {file: 'ep32/clips/04-desert.mp4', start: 11.5, zoom: 0.06, label: "Nope. No thank you. Back inside."}},
    {kind: 'vo', from: 3.23, to: 5.28, clip: {file: 'ep32/clips/01-slap.mp4', start: 0, label: "The gloves are the believable part."}},
    {kind: 'vo', from: 5.28, to: 9.06, clip: {file: 'ep32/clips/02-hang.mp4', start: 0, zoom: 0.06, label: "Stanford made climbing pads like that, and a guy really went up a glass wall."}, overlays: [
      {type: 'pop', text: "STANFORD, 2014", x: 50, y: 20, at: 0.0, dur: 0.88, color: '#FFD60A'},
      {type: 'meme', file: 'ep32/assets/gecko-foot.jpg', emoji: '', corner: 'inset', at: 0.92, dur: 1.5},
    ]},
    {kind: 'vo', from: 9.06, to: 11.86, clip: {file: 'ep32/clips/04-desert.mp4', start: 0, zoom: 0.06, label: "Clean glass, though. This building is in a desert."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep32/clips/01-slap.mp4', start: 5, label: "2 s: he throws a glove away (01-slap)"}},
    {kind: 'vo', from: 11.86, to: 14.64, clip: {file: 'ep32/clips/01-slap.mp4', start: 7, rate: 0.971, zoom: 0.06, label: "One glove died, so he threw it away."}},
    {kind: 'vo', from: 14.64, to: 16.42, clip: {file: 'ep32/clips/03-climb.mp4', start: 20, label: "Great. That was only HALF the plan."}, overlays: [
      {type: 'pop', text: "1 GLOVE LEFT", x: 50, y: 20, at: 0.83, dur: 0.91, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 16.42, to: 20.02, clip: {file: 'ep32/clips/03-climb.mp4', start: 22, zoom: 0.06, label: "Now it's one glove and one sweaty hand. On a window."}, overlays: [
      {type: 'arrow', x1: 75, y1: 35, x2: 54, y2: 56, at: 1.5, dur: 1.7},
    ]},
    {kind: 'vo', from: 20.02, to: 22.68, clip: {file: 'ep32/clips/05-glove.mp4', start: 2, zoom: 0.06, label: "And those pads grip when you pull straight down. He's"}, overlays: [
      {type: 'arrow', x1: 90, y1: 22, x2: 90, y2: 56, at: 1.98, dur: 0.9},
    ]},
    {kind: 'vo', from: 22.68, to: 24.12, clip: {file: 'ep32/clips/05-glove.mp4', start: 10.5, label: "swinging around like laundry."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep32/clips/05-glove.mp4', start: 7, label: "2 s: his legs kicking (05-glove)"}},
    {kind: 'vo', from: 24.12, to: 28.8, clip: {file: 'ep32/clips/06-swing.mp4', start: 6, rate: 0.513, zoom: 0.06, label: "Now he's jumping for the window. And he hits the frame. Of course he does."}},
    {kind: 'vo', from: 28.8, to: 30.72, clip: {file: 'ep32/clips/02-hang.mp4', start: 1, label: "And the best part? Tom Cruise"}},
    {kind: 'vo', from: 30.72, to: 32.56, clip: {file: 'ep32/clips/06-swing.mp4', start: 1.2, label: "really hung off that building. For a"}, overlays: [
      {type: 'pop', text: "REALLY HIM (ON A CABLE)", x: 50, y: 20, at: 0.32, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 32.56, to: 34.56, clip: {file: 'ep32/clips/06-swing.mp4', start: 11, label: "movie. I need to sit down."}},
  ],
};
