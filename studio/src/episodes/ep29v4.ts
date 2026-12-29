import {Episode} from '../template/types';
import words from './ep29v4.words.json';

// EP29 F9, the car in space (8 February): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep29_v4.mp4.
export const ep29v4: Episode = {
  id: 'ep29v4',
  title: ['Physics Nerd reacts to', 'F9'],
  voiceover: 'ep29/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["thousand"], red: ["diving"]},
  beats: [
    // film moment
    {kind: 'play', dur: 2.1, clip: {file: 'ep29/clips/film1_v4.mp4', start: 0, label: "01-boost 0.9-3: 3 s: the car fires its rocket over Earth (01-boost)"}},
    {kind: 'vo', from: 0, to: 5.24, clip: {file: 'ep29/clips/03-space.mp4', start: 8, rate: 0.515, zoom: 0.06, label: "Okay. I'm just going to say what I see. It's a Pontiac. In space."}, overlays: [
      {type: 'pop', text: "PONTIAC", x: 50, y: 20, at: 3.32, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 5.24, to: 11.94, clip: {file: 'ep29/clips/03-space.mp4', start: 0, rate: 0.597, zoom: 0.06, label: "To stay up there you need to go seventeen thousand miles an hour. Sideways. My car shakes at seventy."}, overlays: [
      {type: 'meme', file: 'ep29/assets/earth-from-orbit.jpg', emoji: '', corner: 'inset', at: 0.63, dur: 1.40},
      {type: 'pop', text: "17,000 MPH, SIDEWAYS", x: 50, y: 20, at: 2.08, dur: 1.60, color: '#FFD60A'},
      {type: 'arrow', x1: 28, y1: 18, x2: 76, y2: 18, at: 3.91, dur: 1.30},
      {type: 'meme', file: 'ep29/assets/old-car-dashboard.jpg', emoji: '', corner: 'inset', at: 5.25, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep29/clips/film2_v4.mp4', start: 0, label: "02-float 0-2.5: 2.5 s: the taped car floating (02-float)"}},
    {kind: 'vo', from: 11.94, to: 13.26, clip: {file: 'ep29/clips/02-float.mp4', start: 0.5, label: "Is that duct tape?"}, overlays: [
      {type: 'meme', file: 'ep29/assets/duct-tape.jpg', emoji: '', corner: 'inset', at: 0.69, dur: 1.40},
    ]},
    {kind: 'vo', from: 13.26, to: 16.12, clip: {file: 'ep29/clips/03-space.mp4', start: 5, zoom: 0.06, label: "The air inside pushes out on that windshield with over ten"}},
    {kind: 'vo', from: 16.12, to: 18.81, clip: {file: 'ep29/clips/03-space.mp4', start: 12, rate: 0.743, zoom: 0.06, label: "tons. Tape can't hold my gift wrapping."}, overlays: [
      {type: 'pop', text: "10+ TONS OUTWARD", x: 50, y: 20, at: 0.0, dur: 1.20, color: '#FFD60A'},
      {type: 'meme', file: 'ep29/assets/gift.jpg', emoji: '', corner: 'inset', at: 1.24, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep29/clips/film3_v4.mp4', start: 0, label: "05-helmet 0-2: 2 s: Roman in his helmet (05-helmet)"}},
    {kind: 'vo', from: 18.81, to: 22.59, clip: {file: 'ep29/clips/05-helmet.mp4', start: 1, rate: 0.794, zoom: 0.06, label: "And those are DIVING suits. Those keep the pressure out."}, overlays: [
      {type: 'meme', file: 'ep29/assets/old-diving-suit.jpg', emoji: '', corner: 'inset', at: 0.99, dur: 1.40},
    ]},
    {kind: 'vo', from: 22.59, to: 24.53, clip: {file: 'ep29/clips/03-space.mp4', start: 14, rate: 0.928, label: "Up here you need it to stay in."}},
    {kind: 'vo', from: 24.53, to: 25.39, clip: {file: 'ep29/clips/03-space.mp4', start: 4, label: "So they've got the"}},
    {kind: 'vo', from: 25.39, to: 27.11, clip: {file: 'ep29/clips/05-helmet.mp4', start: 2, label: "right idea, inside out."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep29/clips/film4_v4.mp4', start: 0, label: "06-smash 0.5-2.5: 2 s: they hit the satellite (06-smash)"}},
    {kind: 'vo', from: 27.11, to: 28.7, clip: {file: 'ep29/clips/03-space.mp4', start: 12, label: "Then the magnets don't"}, overlays: [
      {type: 'pop', text: "MAGNETS: NO", x: 50, y: 20, at: 0.69, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 28.7, to: 31.84, clip: {file: 'ep29/clips/06-smash.mp4', start: 1.5, zoom: 0.06, label: "work. So the backup plan is... hit it with the car."}, overlays: [
      {type: 'meme', file: 'memes/laughing_duo.webm', emoji: '', corner: 'br', scale: 0.9, start: 0.8, volume: -80, at: 1.69, dur: 1.40},
    ]},
  ],
};
