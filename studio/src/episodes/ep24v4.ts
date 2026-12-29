import {Episode} from '../template/types';
import words from './ep24v4.words.json';

// EP24 Star Wars, the asteroid field (25 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep24_v4.mp4.
export const ep24v4: Episode = {
  id: 'ep24v4',
  title: ['Physics Nerd reacts to', 'The Empire Strikes Back'],
  voiceover: 'ep24/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["hundred", "thousand", "two"], red: ["nasa"]},
  beats: [
    // film moment
    {kind: 'play', dur: 2.8, clip: {file: 'ep24/clips/film1_v4.mp4', start: 0, label: "01-field 0.6-3.4: 3 s: the ship dives between rocks (01-field)"}},
    {kind: 'vo', from: 0, to: 2.41, clip: {file: 'ep24/clips/01-field.mp4', start: 0, rate: 0.830, zoom: 0.06, label: "Wow. Busy in here."}},
    {kind: 'vo', from: 2.41, to: 8.88, clip: {file: 'ep24/clips/03-ties.mp4', start: 0, rate: 0.773, zoom: 0.06, label: "In our asteroid belt, the big ones are around six hundred thousand miles apart. That's more than two trips to the Moon."}, overlays: [
      {type: 'meme', file: 'ep24/assets/real-asteroid.jpg', emoji: '', corner: 'inset', at: 1.42, dur: 1.40},
      {type: 'pop', text: "~600,000 MILES APART", x: 50, y: 20, at: 2.87, dur: 1.60, color: '#FFD60A'},
      {type: 'meme', file: 'ep24/assets/the-moon.jpg', emoji: '', corner: 'inset', at: 5.77, dur: 1.40},
    ]},
    {kind: 'vo', from: 8.88, to: 14.86, clip: {file: 'ep24/clips/04-surface.mp4', start: 3, zoom: 0.06, label: "You could fly through it asleep. NASA has sent over a dozen probes through, and nobody yelled once."}, overlays: [
      {type: 'meme', file: 'ep24/assets/space-probe.jpg', emoji: '', corner: 'inset', at: 3.4, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep24/clips/film2_v4.mp4', start: 0, label: "03-ties 8.3-10.8: 2.5 s: a fighter hits a rock (03-ties)"}},
    {kind: 'vo', from: 14.86, to: 19.69, clip: {file: 'ep24/clips/03-ties.mp4', start: 11, rate: 0.828, zoom: 0.06, label: "That guy found one. In real life, hitting a rock out there takes talent."}, overlays: [
      {type: 'stamp', text: "FOUND ONE", good: false, at: 0.66, dur: 1.60},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep24/clips/film3_v4.mp4', start: 0, label: "05-odds 2.2-4.2: 2 s: \"Never tell me the odds.\" (05-odds)"}},
    {kind: 'vo', from: 19.69, to: 21.85, clip: {file: 'ep24/clips/05-odds.mp4', start: 0, label: "No, tell him. The robot did the"}, overlays: [
      {type: 'meme', file: 'ep24/assets/calculator.jpg', emoji: '', corner: 'inset', at: 2.1, dur: 1.40},
    ]},
    {kind: 'vo', from: 21.85, to: 24.73, clip: {file: 'ep24/clips/04-surface.mp4', start: 0, zoom: 0.06, label: "math. Nobody ever listens to the one who did the math."}},
    {kind: 'vo', from: 24.73, to: 27.04, clip: {file: 'ep24/clips/04-surface.mp4', start: 9.5, rate: 0.909, zoom: 0.06, label: "And yes, I'm taking that personally."}, overlays: [
      {type: 'meme', file: 'memes/facepalm_walkaway.webm', emoji: '', corner: 'br', scale: 0.5, start: 0.0, volume: -80, at: 0.86, dur: 1.40},
    ]},
  ],
};
