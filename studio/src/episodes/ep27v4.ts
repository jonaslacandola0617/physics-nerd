import {Episode} from '../template/types';
import words from './ep27v4.words.json';

// EP27 Avengers: Age of Ultron, the flying city (1 February): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep27_v4.mp4.
export const ep27v4: Episode = {
  id: 'ep27v4',
  title: ['Physics Nerd reacts to', 'Age of Ultron'],
  voiceover: 'ep27/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: [], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 1.5, clip: {file: 'ep27/clips/film1_v4.mp4', start: 0, label: "04-under 0.6-2.1: 3 s: the city tears out of the ground (01-lift)"}},
    {kind: 'vo', from: 0, to: 2.98, clip: {file: 'ep27/clips/01-lift.mp4', start: 2, zoom: 0.06, label: "He's picking up a city. From the middle."}},
    {kind: 'vo', from: 2.98, to: 4.64, clip: {file: 'ep27/clips/04-under.mp4', start: 8, label: "Has he ever held a pizza?"}, overlays: [
      {type: 'meme', file: 'ep27/assets/pizza.jpg', emoji: '', corner: 'inset', at: 0.9, dur: 1.40},
    ]},
    {kind: 'vo', from: 4.64, to: 8.61, clip: {file: 'ep27/clips/04-under.mp4', start: 9, zoom: 0.06, label: "Rock is great when you squeeze it. It's terrible when you bend it. Lift"}, overlays: [
      {type: 'arrow', x1: 78, y1: 46, x2: 92, y2: 72, at: 3.08, dur: 0.89},
    ]},
    {kind: 'vo', from: 8.61, to: 10.93, clip: {file: 'ep27/clips/01-lift.mp4', start: 0, zoom: 0.06, label: "the center, and the edges just break off."}, overlays: [
      {type: 'meme', file: 'ep27/assets/cracked-rock.jpg', emoji: '', corner: 'inset', at: 0.87, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep27/clips/film2_v4.mp4', start: 0, label: "04-under 5-7.5: 2.5 s: debris falling from the slab (03-wide)"}},
    {kind: 'vo', from: 10.93, to: 13.87, clip: {file: 'ep27/clips/03-wide.mp4', start: 0, zoom: 0.06, label: "See? There goes a street. Somebody parked there."}, overlays: [
      {type: 'meme', file: 'memes/laughing_dog.webm', emoji: '', corner: 'bl', scale: 0.5, start: 0.0, volume: -80, at: 1.49, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep27/clips/film3_v4.mp4', start: 0, label: "01-lift 0-2: 2 s: the underside (04-under)"}},
    {kind: 'vo', from: 13.87, to: 16.56, clip: {file: 'ep27/clips/02-float.mp4', start: 0, zoom: 0.06, label: "And the whole city stays perfectly level."}, overlays: [
      {type: 'pop', text: "PERFECTLY LEVEL", x: 50, y: 20, at: 1.99, dur: 0.77, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 16.56, to: 18.69, clip: {file: 'ep27/clips/01-lift.mp4', start: 2, label: "My table wobbles with a napkin under it."}, overlays: [
      {type: 'meme', file: 'ep27/assets/wobbly-table-napkin.jpg', emoji: '', corner: 'inset', at: 0.11, dur: 1.40},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep27/clips/film4_v4.mp4', start: 0, label: "05-blast 4-6: 2 s: the core breaks up (05-blast)"}},
    {kind: 'vo', from: 18.69, to: 21.98, clip: {file: 'ep27/clips/05-blast.mp4', start: 0, zoom: 0.06, label: "Then the good guys fix it. By blowing it up. In the"}},
    {kind: 'vo', from: 21.98, to: 23.49, clip: {file: 'ep27/clips/05-blast.mp4', start: 6, label: "sky. Above the ground."}, overlays: [
      {type: 'pop', text: "ABOVE THE GROUND", x: 50, y: 20, at: 0.59, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 23.49, to: 26.56, clip: {file: 'ep27/clips/06-ultron.mp4', start: 1, zoom: 0.06, label: "So now it's raining downtown. Take an umbrella."}, overlays: [
      {type: 'meme', file: 'ep27/assets/umbrella-in-rain.jpg', emoji: '', corner: 'inset', at: 1.62, dur: 1.40},
    ]},
  ],
};
