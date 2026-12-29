import {Episode} from '../template/types';
import words from './ep20v4.words.json';

// EP20 Interstellar, the giant wave (20 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep20_v4.mp4.
export const ep20v4: Episode = {
  id: 'ep20v4',
  title: ['Physics Nerd reacts to', 'Interstellar'],
  voiceover: 'ep20/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["four", "seven", "thirty", "thousand", "two"], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 3.5, clip: {file: 'ep20/clips/film1_v4.mp4', start: 0, label: "01-waves 0-3.5: 3 s: \"Those aren't mountains.\" (01-waves)"}},
    {kind: 'vo', from: 0, to: 2.28, clip: {file: 'ep20/clips/01-waves.mp4', start: 3.5, rate: 0.789, zoom: 0.06, label: "Then why are we still standing here?"}},
    {kind: 'vo', from: 2.28, to: 5.89, clip: {file: 'ep20/clips/03-rolling.mp4', start: 13, rate: 0.942, zoom: 0.06, label: "An hour on this planet is seven years at home. So they"}, overlays: [
      {type: 'pop', text: "1 HOUR = 7 YEARS", x: 50, y: 20, at: 0.26, dur: 1.16, color: '#FFD60A'},
      {type: 'meme', file: 'ep20/assets/wall-calendar.jpg', emoji: '', corner: 'inset', at: 1.46, dur: 1.11},
      {type: 'meme', file: 'ep20/assets/muddy-boots-walking.jpg', emoji: '', corner: 'inset', at: 3.55, dur: 0.95},
    ]},
    {kind: 'vo', from: 5.89, to: 8.08, clip: {file: 'ep20/clips/01-waves.mp4', start: 1, rate: 0.913, label: "walked. Nice and slow."}},
    {kind: 'vo', from: 8.08, to: 12.94, clip: {file: 'ep20/clips/03-rolling.mp4', start: 0, zoom: 0.06, label: "The wave is fair, though. A black hole that big really could pull an ocean into a bulge."}},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep20/clips/film2_v4.mp4', start: 0, label: "02-wall 0-2.5: 2.5 s: the wave rises (02-wall)"}},
    {kind: 'vo', from: 12.94, to: 17.56, clip: {file: 'ep20/clips/02-wall.mp4', start: 2.5, zoom: 0.06, label: "That's about four thousand feet of water. Under it, the pressure is over two thousand pounds"}, overlays: [
      {type: 'pop', text: "4,000 FT", x: 50, y: 20, at: 0.64, dur: 1.60, color: '#FFD60A'},
      {type: 'pop', text: "2,000+ PSI", x: 50, y: 20, at: 3.76, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 17.56, to: 21.09, clip: {file: 'ep20/clips/03-rolling.mp4', start: 1, zoom: 0.06, label: "on every square inch. Your car tire has thirty five."}, overlays: [
      {type: 'meme', file: 'ep20/assets/car-tire-gauge.jpg', emoji: '', corner: 'inset', at: 1.91, dur: 1.40},
    ]},
    {kind: 'vo', from: 21.09, to: 23.45, clip: {file: 'ep20/clips/04-lift.mp4', start: 2, zoom: 0.06, label: "So the only plan is, don't be under it."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep20/clips/film3_v4.mp4', start: 0, label: "05-over 0-2: 2 s: the ship tumbles off the back (05-over)"}},
    {kind: 'vo', from: 23.45, to: 25.45, clip: {file: 'ep20/clips/04-lift.mp4', start: 11, label: "Okay. They're alive."}},
    {kind: 'vo', from: 25.45, to: 27.12, clip: {file: 'ep20/clips/05-over.mp4', start: 2, rate: 0.958, label: "And now they have to wait for the engine"}},
    {kind: 'vo', from: 27.12, to: 28.2, clip: {file: 'ep20/clips/06-drain_v4.mp4', start: 0, label: "to dry. At"}, overlays: [
      {type: 'meme', file: 'memes/loading_lag.webm', emoji: '', corner: 'tr', scale: 0.45, start: 0.4, volume: -80, at: 0.16, dur: 1.40},
    ]},
    {kind: 'vo', from: 28.2, to: 31.36, clip: {file: 'ep20/clips/04-lift.mp4', start: 14, rate: 0.949, zoom: 0.06, label: "seven years an hour. I've had shorter bus rides."}, overlays: [
      {type: 'pop', text: "7 YEARS AN HOUR", x: 50, y: 20, at: 0.53, dur: 1.14, color: '#FFD60A'},
      {type: 'meme', file: 'ep20/assets/people-waiting-bus-stop.jpg', emoji: '', corner: 'inset', at: 1.71, dur: 1.40},
    ]},
  ],
};
