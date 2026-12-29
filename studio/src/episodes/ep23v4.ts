import {Episode} from '../template/types';
import words from './ep23v4.words.json';

// EP23 Spider-Man, the ferry (22 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep23_v4.mp4.
export const ep23v4: Episode = {
  id: 'ep23v4',
  title: ['Physics Nerd reacts to', 'Spider-Man: Homecoming'],
  voiceover: 'ep23/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["thousands"], red: ["water"]},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep23/clips/film1_v4.mp4', start: 0, label: "01-hold 0-3: 3 s: Peter holds both halves (01-hold)"}},
    {kind: 'vo', from: 0, to: 2.58, clip: {file: 'ep23/clips/01-hold.mp4', start: 3, zoom: 0.06, label: "Kid. Let go of the boat."}},
    {kind: 'vo', from: 2.58, to: 5.59, clip: {file: 'ep23/clips/02-wide.mp4', start: 0, zoom: 0.06, label: "That ferry weighs thousands of tons, and he's holding it shut"}, overlays: [
      {type: 'pop', text: "THOUSANDS OF TONS", x: 50, y: 20, at: 0.81, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 5.59, to: 7.55, clip: {file: 'ep23/clips/01-hold.mp4', start: 0, label: "like a jacket with a broken zipper."}, overlays: [
      {type: 'meme', file: 'ep23/assets/broken-jacket-zipper.jpg', emoji: '', corner: 'inset', at: 0.51, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep23/clips/film2_v4.mp4', start: 0, label: "03-webs 0-2.5: 2.5 s: webs straining (03-webs)"}},
    {kind: 'vo', from: 7.55, to: 9.97, clip: {file: 'ep23/clips/03-webs.mp4', start: 2, rate: 0.826, zoom: 0.06, label: "Say the webs are strong enough. What are they stuck"}},
    {kind: 'vo', from: 9.97, to: 12.85, clip: {file: 'ep23/clips/02-wide.mp4', start: 13, rate: 0.729, zoom: 0.06, label: "to? Railings. Benches. Paint."}, overlays: [
      {type: 'meme', file: 'ep23/assets/velcro.jpg', emoji: '', corner: 'inset', at: 2.26, dur: 1.40},
    ]},
    {kind: 'vo', from: 12.85, to: 16.03, clip: {file: 'ep23/clips/03-webs.mp4', start: 4, zoom: 0.06, label: "You didn't save the ferry. You're about to own a bench."}, overlays: [
      {type: 'meme', file: 'ep23/assets/lone-park-bench.jpg', emoji: '', corner: 'inset', at: 2.88, dur: 1.40},
    ]},
    {kind: 'vo', from: 16.03, to: 18.32, clip: {file: 'ep23/clips/02-wide.mp4', start: 1, rate: 0.873, zoom: 0.06, label: "And the boat is open down the middle. Webs"}},
    {kind: 'vo', from: 18.32, to: 21.72, clip: {file: 'ep23/clips/02-wide.mp4', start: 4, rate: 0.882, zoom: 0.06, label: "don't stop WATER. That's the one thing a boat has to do."}, overlays: [
      {type: 'arrow', x1: 50, y1: 16, x2: 50, y2: 48, at: 0.59, dur: 1.29},
      {type: 'meme', file: 'memes/mourinho_no_comment.webm', emoji: '', corner: 'br', scale: 0.95, start: 1.8, volume: -80, at: 1.92, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep23/clips/film3_v4.mp4', start: 0, label: "04-ironman 2-4: 2 s: Iron Man flies in (04-ironman)"}},
    {kind: 'vo', from: 21.72, to: 23.33, clip: {file: 'ep23/clips/04-ironman.mp4', start: 2.5, rate: 0.932, label: "Good. An adult."}},
    {kind: 'vo', from: 23.33, to: 25.7, clip: {file: 'ep23/clips/04-ironman.mp4', start: 2, rate: 0.844, zoom: 0.06, label: "Tony pushes it closed and welds it."}},
    {kind: 'vo', from: 25.7, to: 27.49, clip: {file: 'ep23/clips/02-wide.mp4', start: 0, rate: 0.559, label: "Then he yells at a teenager."}},
    {kind: 'vo', from: 27.49, to: 30.24, clip: {file: 'ep23/clips/05-tony.mp4', start: 0, zoom: 0.06, label: "I know that man. That's my dad with a leaky sink."}, overlays: [
      {type: 'meme', file: 'ep23/assets/leaky-sink.jpg', emoji: '', corner: 'inset', at: 1.45, dur: 1.25},
    ]},
  ],
};
