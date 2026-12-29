import {Episode} from '../template/types';
import words from './ep35v4.words.json';

// EP35 Die Hard 2, the lighter (17 February): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep35_v4.mp4.
export const ep35v4: Episode = {
  id: 'ep35v4',
  title: ['Physics Nerd reacts to', 'Die Hard 2'],
  voiceover: 'ep35/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["hundred"], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 3, clip: {file: 'ep35/clips/film1_v4.mp4', start: 0, label: "03-zippo 0.5-3.5: 3 s: McClane flicks the lighter (03-zippo)"}},
    {kind: 'vo', from: 0, to: 2.74, clip: {file: 'ep35/clips/03-zippo_v4.mp4', start: 3, zoom: 0.06, label: "He's going to blow up a plane with a lighter."}, overlays: [
      {type: 'pop', text: "PLANE vs LIGHTER", x: 50, y: 20, at: 1.91, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 2.74, to: 5.04, clip: {file: 'ep35/clips/05-plane.mp4', start: 1, zoom: 0.06, label: "In the snow. Go on, then."}},
    {kind: 'vo', from: 5.04, to: 7.74, clip: {file: 'ep35/clips/04-snow.mp4', start: 0, zoom: 0.06, label: "Jet fuel isn't gasoline. It's closer to lamp"}, overlays: [
      {type: 'meme', file: 'ep35/assets/oil-lamp.jpg', emoji: '', corner: 'inset', at: 2.43, dur: 1.40},
    ]},
    {kind: 'vo', from: 7.74, to: 10.95, clip: {file: 'ep35/clips/03-zippo_v4.mp4', start: 6, zoom: 0.06, label: "oil. Below about a hundred degrees, it doesn't want to light."}, overlays: [
      {type: 'pop', text: "LIGHTS ABOVE ~100°F", x: 50, y: 20, at: 1.16, dur: 1.43, color: '#FFD60A'},
      {type: 'meme', file: 'ep35/assets/match-in-water.jpg', emoji: '', corner: 'inset', at: 2.63, dur: 1.40},
    ]},
    {kind: 'vo', from: 10.95, to: 15.3, clip: {file: 'ep35/clips/04-snow.mp4', start: 0.5, rate: 0.713, zoom: 0.06, label: "That's snow. It's freezing. He'd have better luck burning the snowman."}, overlays: [
      {type: 'meme', file: 'ep35/assets/snowman.jpg', emoji: '', corner: 'inset', at: 2.9, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep35/clips/film2_v4.mp4', start: 0, label: "01-trail 1.7-4.2: 2.5 s: the flame races down the trail (02-race)"}},
    {kind: 'vo', from: 15.3, to: 16.67, clip: {file: 'ep35/clips/02-race.mp4', start: 1.4, rate: 0.584, label: "And look at it go!"}},
    {kind: 'vo', from: 16.67, to: 22.9, clip: {file: 'ep35/clips/05-plane.mp4', start: 0, rate: 0.690, zoom: 0.06, label: "It's chasing a plane. Fire on the ground moves a few feet a second. That plane's doing over a hundred miles an hour."}, overlays: [
      {type: 'meme', file: 'ep35/assets/snail.jpg', emoji: '', corner: 'inset', at: 2.16, dur: 1.40},
      {type: 'pop', text: "FIRE: A FEW FT/S", x: 50, y: 20, at: 3.61, dur: 1.60, color: '#FFD60A'},
      {type: 'pop', text: "PLANE: 100+ MPH", x: 50, y: 20, at: 5.26, dur: 0.92, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep35/clips/film3_v4.mp4', start: 0, label: "06-boom 5.5-7.5: 2 s: the explosion (06-boom)"}},
    {kind: 'vo', from: 22.9, to: 26.14, clip: {file: 'ep35/clips/07-mcclane.mp4', start: 0, rate: 0.772, zoom: 0.06, label: "Yes! I mean, no. Impossible."}, overlays: [
      {type: 'meme', file: 'memes/squidgame_cheer.mp4', emoji: '', corner: 'inset', scale: 0.82, start: 0.2, volume: -80, at: 0.15, dur: 1.40},
      {type: 'stamp', text: "IMPOSSIBLE", good: false, at: 2.32, dur: 1.60},
    ]},
    {kind: 'vo', from: 26.14, to: 27.4, clip: {file: 'ep35/clips/07-mcclane.mp4', start: 2.5, label: "In real life the bad guys"}},
    {kind: 'vo', from: 27.4, to: 29.91, clip: {file: 'ep35/clips/03-zippo_v4.mp4', start: 9, zoom: 0.06, label: "are gone, and he's a wet man yelling at a puddle."}, overlays: [
      {type: 'meme', file: 'ep35/assets/plane-island.jpg', emoji: '', corner: 'inset', at: 0.15, dur: 1.40},
    ]},
    {kind: 'vo', from: 29.91, to: 32, clip: {file: 'ep35/clips/06-boom.mp4', start: 6.5, rate: 0.861, label: "Still watching it every Christmas, though."}, overlays: [
      {type: 'meme', file: 'ep35/assets/christmas-tree.jpg', emoji: '', corner: 'inset', at: 0.64, dur: 1.40},
    ]},
  ],
};
