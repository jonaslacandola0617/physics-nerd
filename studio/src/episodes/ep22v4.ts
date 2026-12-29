import {Episode} from '../template/types';
import words from './ep22v4.words.json';

// EP22 The Matrix, the bullet dodge (11 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep22_v4.mp4.
export const ep22v4: Episode = {
  id: 'ep22v4',
  title: ['Physics Nerd reacts to', 'The Matrix'],
  voiceover: 'ep22/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["eighteen", "hundred", "two"], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep22/clips/film1_v4.mp4', start: 0, label: "03-shot 4-7: 3 s: the agent fires, Neo leans back (03-shot)"}},
    {kind: 'vo', from: 0, to: 1.62, clip: {file: 'ep22/clips/03-shot.mp4', start: 0, label: "I know it's a simulation."}, overlays: [
      {type: 'pop', text: "SIMULATION. YES.", x: 50, y: 20, at: 0.67, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 1.62, to: 2.79, clip: {file: 'ep22/clips/03-shot.mp4', start: 2, label: "Let me have this."}},
    {kind: 'vo', from: 2.79, to: 4.89, clip: {file: 'ep22/clips/03-shot.mp4', start: 2, label: "That bullet crosses the roof in about eighteen"}, overlays: [
      {type: 'meme', file: 'ep22/assets/stopwatch.jpg', emoji: '', corner: 'inset', at: 1.61, dur: 1.40},
    ]},
    {kind: 'vo', from: 4.89, to: 8.8, clip: {file: 'ep22/clips/01-dodge.mp4', start: 0, zoom: 0.06, label: "milliseconds. Your brain needs around two hundred to notice a loud noise."}, overlays: [
      {type: 'pop', text: "YOUR BRAIN: 200 MS", x: 50, y: 20, at: 2.01, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 8.8, to: 12.22, clip: {file: 'ep22/clips/01-dodge.mp4', start: 4, rate: 0.877, zoom: 0.06, label: "So right now, Neo should still be thinking, huh."}},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep22/clips/film2_v4.mp4', start: 0, label: "04-bullets 0.5-3: 2.5 s: bullets rippling past (04-bullets)"}},
    {kind: 'vo', from: 12.22, to: 17.76, clip: {file: 'ep22/clips/01-dodge.mp4', start: 5, rate: 0.812, zoom: 0.06, label: "And look at his feet. Everything he owns is behind his heels. What's holding him up? Confidence?"}, overlays: [
      {type: 'meme', file: 'ep22/assets/backbend.jpg', emoji: '', corner: 'inset', at: 0.58, dur: 1.40},
      {type: 'pop', text: "BALANCE POINT", x: 50, y: 20, at: 2.82, dur: 1.60, color: '#FFD60A'},
      {type: 'meme', file: 'memes/roll_safe_think.webm', emoji: '', corner: 'br', scale: 0.75, start: 5.1, volume: -80, at: 4.77, dur: 1.26},
    ]},
    {kind: 'vo', from: 17.76, to: 21.09, clip: {file: 'ep22/clips/04-bullets.mp4', start: 0.5, zoom: 0.06, label: "Try it at home. You'll be on the floor before your arms do the cool thing."}, overlays: [
      {type: 'meme', file: 'ep22/assets/plank.jpg', emoji: '', corner: 'inset', at: 1.47, dur: 0.95},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep22/clips/film3_v4.mp4', start: 0, label: "05-fall 0.5-2.5: 2 s: Neo drops onto the roof (05-fall)"}},
    {kind: 'vo', from: 21.09, to: 23.58, clip: {file: 'ep22/clips/05-fall.mp4', start: 3, zoom: 0.06, label: "There it is. Gravity remembered him."}},
    {kind: 'vo', from: 23.58, to: 26.3, clip: {file: 'ep22/clips/05-fall.mp4', start: 4.2, rate: 0.515, zoom: 0.06, label: "And after all that, he STILL got hit. Best"}, overlays: [
      {type: 'meme', file: 'ep22/assets/limbo.jpg', emoji: '', corner: 'inset', at: 2.66, dur: 1.40},
    ]},
    {kind: 'vo', from: 26.3, to: 28.8, clip: {file: 'ep22/clips/05-fall.mp4', start: 1.95, rate: 0.500, zoom: 0.06, label: "limbo of all time, and it didn't work."}},
  ],
};
