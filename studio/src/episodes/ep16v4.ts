import {Episode} from '../template/types';
import words from './ep16v4.words.json';

// EP16 Furious 7, the skyscraper jump (10 February): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep16_v4.mp4.
export const ep16v4: Episode = {
  id: 'ep16v4',
  title: ['Physics Nerd reacts to', 'Furious 7'],
  voiceover: 'ep16/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["forty", "hundred", "million", "sixty", "thousand", "three", "two"], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 2.7, clip: {file: 'ep16/clips/01-exit.mp4', start: 0, label: "3 s: the car leaves tower one (01-exit)"}},
    {kind: 'vo', from: 0, to: 1.94, clip: {file: 'ep16/clips/02-rev.mp4', start: 0, label: "The door was right there."}},
    {kind: 'vo', from: 1.94, to: 9.47, clip: {file: 'ep16/clips/02-rev.mp4', start: 2, rate: 0.930, zoom: 0.06, label: "That car costs over three million dollars, and he had maybe sixty feet of living room to speed up in. That gets you to about forty."}, overlays: [
      {type: 'pop', text: "$3,400,000", x: 50, y: 20, at: 1.3, dur: 1.6, color: '#FFD60A'},
      {type: 'pop', text: "60 FT", x: 50, y: 20, at: 3.82, dur: 1.6, color: '#FFD60A'},
      {type: 'pop', text: "~40 MPH", x: 50, y: 20, at: 6.58, dur: 0.91, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep16/clips/03-slowmo.mp4', start: 0, label: "2.5 s: between the towers (03-slowmo)"}},
    {kind: 'vo', from: 9.47, to: 10.68, clip: {file: 'ep16/clips/04-towers.mp4', start: 0, label: "At forty, he"}, overlays: [
      {type: 'pop', text: "40 MPH", x: 50, y: 20, at: 0.45, dur: 0.72, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 10.68, to: 13.29, clip: {file: 'ep16/clips/03-slowmo.mp4', start: 2.5, zoom: 0.06, label: "drops around a hundred feet before he reaches the next building."}, overlays: [
      {type: 'arrow', x1: 50, y1: 18, x2: 50, y2: 74, at: 0.0, dur: 1.7, label: "-100 FT"},
    ]},
    {kind: 'vo', from: 13.29, to: 15.39, clip: {file: 'ep16/clips/03-slowmo.mp4', start: 5, rate: 0.952, label: "So he does make it across."}},
    {kind: 'vo', from: 15.39, to: 16.84, clip: {file: 'ep16/clips/05-land.mp4', start: 0, rate: 0.966, label: "To a much lower meeting."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep16/clips/06-crash.mp4', start: 0, label: "2 s: he smashes into tower two (06-crash)"}},
    {kind: 'vo', from: 16.84, to: 19.8, clip: {file: 'ep16/clips/07-gallery.mp4', start: 2, zoom: 0.06, label: "And there are no brakes, so now he has to do it again."}, overlays: [
      {type: 'pop', text: "NO BRAKES", x: 50, y: 20, at: 0.88, dur: 1.6, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep16/clips/07-gallery.mp4', start: 7, label: "2 s: through the statues (07-gallery)"}},
    {kind: 'vo', from: 19.8, to: 22.32, clip: {file: 'ep16/clips/07-gallery.mp4', start: 10.8, rate: 0.516, zoom: 0.06, label: "Not the statues! Those waited two"}},
    {kind: 'vo', from: 22.32, to: 24.25, clip: {file: 'ep16/clips/07-gallery.mp4', start: 7, rate: 0.518, label: "thousand years for a quiet room."}},
    {kind: 'vo', from: 24.25, to: 26.32, clip: {file: 'ep16/clips/08-dom.mp4', start: 0, rate: 0.870, label: "He jumps out, and the car falls out of"}},
    {kind: 'vo', from: 26.32, to: 29.12, clip: {file: 'ep16/clips/09-fall.mp4', start: 0, rate: 0.857, zoom: 0.06, label: "the building. Try explaining that to the insurance guy."}},
  ],
};
