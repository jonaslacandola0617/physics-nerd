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
    {kind: 'play', dur: 2.1, clip: {file: 'ep16/clips/film1_v4.mp4', start: 0, label: "01-exit 0.6-2.7: 3 s: the car leaves tower one (01-exit)"}},
    {kind: 'vo', from: 0, to: 1.91, clip: {file: 'ep16/clips/02-rev.mp4', start: 0, label: "The door was right there."}, overlays: [
      {type: 'meme', file: 'ep16/assets/apartment-door.jpg', emoji: '', corner: 'inset', at: 0.17, dur: 1.5},
    ]},
    {kind: 'vo', from: 1.91, to: 9.47, clip: {file: 'ep16/clips/02-rev.mp4', start: 2, rate: 0.926, zoom: 0.06, label: "That car costs over three million dollars, and he had maybe sixty feet of living room to speed up in. That gets you to about forty."}, overlays: [
      {type: 'pop', text: "$3,400,000", x: 50, y: 20, at: 1.23, dur: 1.6, color: '#FFD60A'},
      {type: 'meme', file: 'ep16/assets/living-room.jpg', emoji: '', corner: 'inset', at: 4.34, dur: 1.5},
      {type: 'pop', text: "~40 MPH", x: 50, y: 20, at: 6.61, dur: 0.91, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep16/clips/film2_v4.mp4', start: 0, label: "03-slowmo 0-2.5: 2.5 s: between the towers (03-slowmo)"}},
    {kind: 'vo', from: 9.47, to: 10.78, clip: {file: 'ep16/clips/04-towers.mp4', start: 0, label: "At forty, he drops"}, overlays: [
      {type: 'pop', text: "40 MPH", x: 50, y: 20, at: 0.35, dur: 0.96, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 10.78, to: 13.29, clip: {file: 'ep16/clips/03-slowmo.mp4', start: 2.5, zoom: 0.06, label: "around a hundred feet before he reaches the next building."}, overlays: [
      {type: 'arrow', x1: 50, y1: 18, x2: 50, y2: 74, at: 0.04, dur: 0.9, label: "-100 FT"},
    ]},
    {kind: 'vo', from: 13.29, to: 15.43, clip: {file: 'ep16/clips/03-slowmo.mp4', start: 5, rate: 0.935, label: "So he does make it across. To"}},
    {kind: 'vo', from: 15.43, to: 16.84, clip: {file: 'ep16/clips/05-land.mp4', start: 0, rate: 0.993, label: "a much lower meeting."}, overlays: [
      {type: 'meme', file: 'ep16/assets/office-meeting-room.jpg', emoji: '', corner: 'inset', at: 0.46, dur: 0.91},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep16/clips/film3_v4.mp4', start: 0, label: "06-crash 0-2: 2 s: he smashes into tower two (06-crash)"}},
    {kind: 'vo', from: 16.84, to: 19.8, clip: {file: 'ep16/clips/07-gallery.mp4', start: 2, zoom: 0.06, label: "And there are no brakes, so now he has to do it again."}, overlays: [
      {type: 'pop', text: "NO BRAKES", x: 50, y: 20, at: 0.78, dur: 1.6, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep16/clips/film4_v4.mp4', start: 0, label: "07-gallery 7-9: 2 s: through the statues (07-gallery)"}},
    {kind: 'vo', from: 19.8, to: 22.22, clip: {file: 'ep16/clips/07-gallery.mp4', start: 10.8, rate: 0.537, zoom: 0.06, label: "Not the statues! Those waited two"}, overlays: [
      {type: 'meme', file: 'ep16/assets/terracotta-warriors.jpg', emoji: '', corner: 'inset', at: 0.43, dur: 1.5},
    ]},
    {kind: 'vo', from: 22.22, to: 24.25, clip: {file: 'ep16/clips/07-gallery.mp4', start: 7, rate: 0.493, label: "thousand years for a quiet room."}},
    {kind: 'vo', from: 24.25, to: 26.26, clip: {file: 'ep16/clips/08-dom.mp4', start: 0, rate: 0.896, label: "He jumps out, and the car falls out of"}},
    {kind: 'vo', from: 26.26, to: 29.12, clip: {file: 'ep16/clips/09-fall.mp4', start: 0, rate: 0.839, zoom: 0.06, label: "the building. Try explaining that to the insurance guy."}, overlays: [
      {type: 'meme', file: 'ep16/assets/contract.jpg', emoji: '', corner: 'inset', at: 1.91, dur: 0.91},
    ]},
  ],
};
