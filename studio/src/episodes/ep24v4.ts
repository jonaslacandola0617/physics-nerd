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
    {kind: 'play', dur: 3, clip: {file: 'ep24/clips/01-field.mp4', start: 0, label: "3 s: the ship dives between rocks (01-field)"}},
    {kind: 'vo', from: 0, to: 2.43, clip: {file: 'ep24/clips/01-field.mp4', start: 0, rate: 0.823, zoom: 0.06, label: "Wow. Busy in here."}},
    {kind: 'vo', from: 2.43, to: 8.88, clip: {file: 'ep24/clips/03-ties.mp4', start: 0, rate: 0.775, zoom: 0.06, label: "In our asteroid belt, the big ones are around six hundred thousand miles apart. That's more than two trips to the Moon."}, overlays: [
      {type: 'pop', text: "~600,000 MILES APART", x: 50, y: 20, at: 2.45, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 8.88, to: 14.88, clip: {file: 'ep24/clips/04-surface.mp4', start: 3, zoom: 0.06, label: "You could fly through it asleep. NASA has sent over a dozen probes through, and nobody yelled once."}, overlays: [
      {type: 'meme', file: 'ep24/assets/blindfold.jpg', emoji: '', corner: 'inset', at: 0.92, dur: 1.5},
      {type: 'pop', text: "12+ PROBES, 0 HITS", x: 50, y: 20, at: 3.24, dur: 1.6, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep24/clips/03-ties.mp4', start: 8.3, label: "2.5 s: a fighter hits a rock (03-ties)"}},
    {kind: 'vo', from: 14.88, to: 19.69, clip: {file: 'ep24/clips/03-ties.mp4', start: 11, rate: 0.832, zoom: 0.06, label: "That guy found one. In real life, hitting a rock out there takes talent."}, overlays: [
      {type: 'stamp', text: "FOUND ONE", good: false, at: 0.8, dur: 1.5},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep24/clips/05-odds.mp4', start: 2.2, label: "2 s: \"Never tell me the odds.\" (05-odds)"}},
    {kind: 'vo', from: 19.69, to: 21.8, clip: {file: 'ep24/clips/05-odds.mp4', start: 0, label: "No, tell him. The robot did"}},
    {kind: 'vo', from: 21.8, to: 24.73, clip: {file: 'ep24/clips/04-surface.mp4', start: 0, zoom: 0.06, label: "the math. Nobody ever listens to the one who did the math."}, overlays: [
      {type: 'pop', text: "3,720 TO 1", x: 50, y: 20, at: 0.12, dur: 1.6, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 24.73, to: 27.04, clip: {file: 'ep24/clips/04-surface.mp4', start: 9.5, rate: 0.909, zoom: 0.06, label: "And yes, I'm taking that personally."}},
  ],
};
