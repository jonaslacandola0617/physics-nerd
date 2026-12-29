import {Episode} from '../template/types';
import words from './ep25v4.words.json';

// EP25 Fast & Furious 6, the runway (27 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep25_v4.mp4.
export const ep25v4: Episode = {
  id: 'ep25v4',
  title: ['Physics Nerd reacts to', 'Fast & Furious 6'],
  voiceover: 'ep25/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["hundred", "thirteen", "three", "twenty", "two"], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 2.4, clip: {file: 'ep25/clips/film1_v4.mp4', start: 0, label: "01-runway 2.2-4.6: 3 s: cars racing under the plane (01-runway)"}},
    {kind: 'vo', from: 0, to: 1.62, clip: {file: 'ep25/clips/04-lights.mp4', start: 0, rate: 0.988, label: "How long is this runway?"}},
    {kind: 'vo', from: 1.62, to: 3.34, clip: {file: 'ep25/clips/01-runway.mp4', start: 0, label: "The plane's doing over a hundred,"}},
    {kind: 'vo', from: 3.34, to: 5.69, clip: {file: 'ep25/clips/03-endless.mp4', start: 5, zoom: 0.06, label: "and this fight goes on for thirteen minutes."}, overlays: [
      {type: 'pop', text: "100+ MPH x 13 MIN", x: 50, y: 20, at: 1.12, dur: 1.48, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 5.69, to: 9.65, clip: {file: 'ep25/clips/03-endless.mp4', start: 0, zoom: 0.06, label: "That's more than twenty miles of runway. The longest real ones are about three."}, overlays: [
      {type: 'meme', file: 'ep25/assets/marathon.jpg', emoji: '', corner: 'inset', at: 0.29, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep25/clips/film2_v4.mp4', start: 0, label: "03-endless 9-11.5: 2.5 s: still on the runway (03-endless)"}},
    {kind: 'vo', from: 9.65, to: 14.3, clip: {file: 'ep25/clips/03-endless.mp4', start: 12, rate: 0.925, zoom: 0.06, label: "Still going. They've passed two gas stations. Somebody needs the bathroom."}, overlays: [
      {type: 'meme', file: 'ep25/assets/gas-station.jpg', emoji: '', corner: 'inset', at: 2.11, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep25/clips/film3_v4.mp4', start: 0, label: "05-harpoon 1-3: 2 s: harpoons into the plane (05-harpoon)"}},
    {kind: 'vo', from: 14.3, to: 18.89, clip: {file: 'ep25/clips/05-harpoon_v4.mp4', start: 4, zoom: 0.06, label: "Now they've tied a few cars to it. That's a bunch of small dogs walking a horse."}, overlays: [
      {type: 'meme', file: 'ep25/assets/small-dogs.jpg', emoji: '', corner: 'inset', at: 3.06, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep25/clips/film4_v4.mp4', start: 0, label: "07-out 0-2: 2 s: a car bursts out of the wreck (07-out)"}},
    {kind: 'vo', from: 18.89, to: 21.6, clip: {file: 'ep25/clips/07-out.mp4', start: 2, rate: 0.738, zoom: 0.06, label: "And he drives out through the nose. Sure."}, overlays: [
      {type: 'meme', file: 'memes/family_vin.mp4', emoji: '', corner: 'inset', scale: 0.82, start: 1.0, volume: -80, at: 1.4, dur: 1.40},
    ]},
    {kind: 'vo', from: 21.6, to: 25.12, clip: {file: 'ep25/clips/07-out.mp4', start: 3, rate: 0.909, zoom: 0.06, label: "Twenty miles, and somebody at that airport still lost my bag."}, overlays: [
      {type: 'pop', text: "20+ MILES", x: 50, y: 20, at: 0.14, dur: 1.60, color: '#FFD60A'},
      {type: 'meme', file: 'ep25/assets/lost-luggage-carousel.jpg', emoji: '', corner: 'inset', at: 2.22, dur: 1.25},
    ]},
  ],
};
