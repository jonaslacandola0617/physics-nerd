import {Episode} from '../template/types';
import words from './ep18v4.words.json';

// EP18 Inception, the van (15 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep18_v4.mp4.
export const ep18v4: Episode = {
  id: 'ep18v4',
  title: ['Physics Nerd reacts to', 'Inception'],
  voiceover: 'ep18/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: ["forty", "two"], red: ["asleep"]},
  beats: [
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep18/clips/film1_v4.mp4', start: 0, label: "01-hang 0-2.5: 3 s: the van falls past the bridge (01-hang)"}},
    {kind: 'vo', from: 0, to: 1.42, clip: {file: 'ep18/clips/04-fall.mp4', start: 0, label: "So the plan to wake up"}, overlays: [
      {type: 'meme', file: 'ep18/assets/nap.jpg', emoji: '', corner: 'inset', at: 0.83, dur: 1.08},
    ]},
    {kind: 'vo', from: 1.42, to: 3.8, clip: {file: 'ep18/clips/04-fall.mp4', start: 4, rate: 0.840, zoom: 0.06, label: "is... a car accident."}, overlays: [
      {type: 'meme', file: 'ep26/assets/crash-barrier.jpg', emoji: '', corner: 'inset', at: 1.47, dur: 0.95},
    ]},
    {kind: 'vo', from: 3.8, to: 10.33, clip: {file: 'ep18/clips/02-zerog.mp4', start: 0, rate: 0.919, zoom: 0.06, label: "I'll give Nolan this one. When the van falls, everyone inside is weightless. So the floating hotel makes sense."}, overlays: [
      {type: 'pop', text: "FREE FALL = WEIGHTLESS", x: 50, y: 20, at: 3.84, dur: 1.60, color: '#FFD60A'},
    ]},
    // film moment
    {kind: 'play', dur: 2.5, clip: {file: 'ep18/clips/film2_v4.mp4', start: 0, label: "02-zerog 4-6.5: 2.5 s: the crew floating (02-zerog)"}},
    {kind: 'vo', from: 10.33, to: 13.96, clip: {file: 'ep18/clips/02-zerog.mp4', start: 6.8, rate: 0.882, zoom: 0.06, label: "Look at them. Peaceful. Tied up like groceries."}},
    {kind: 'vo', from: 13.96, to: 15.73, clip: {file: 'ep18/clips/01-hang.mp4', start: 0, label: "That real drop takes about two"}, overlays: [
      {type: 'pop', text: "REAL FALL: ~2 S", x: 50, y: 20, at: 1.48, dur: 1.60, color: '#FFD60A'},
    ]},
    {kind: 'vo', from: 15.73, to: 18.6, clip: {file: 'ep18/clips/04-fall.mp4', start: 0, zoom: 0.06, label: "seconds. Nolan makes it last half the movie."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep18/clips/film3_v4.mp4', start: 0, label: "03-impact 0.5-2.5: 2 s: the splash (03-impact)"}},
    {kind: 'vo', from: 18.6, to: 22.4, clip: {file: 'ep18/clips/03-impact.mp4', start: 2.5, rate: 0.842, zoom: 0.06, label: "And that's water at forty miles an hour. At that speed, water doesn't"}, overlays: [
      {type: 'pop', text: "40 MPH", x: 50, y: 20, at: 1.2, dur: 1.60, color: '#FFD60A'},
      {type: 'meme', file: 'ep18/assets/belly-flop.jpg', emoji: '', corner: 'inset', at: 3.74, dur: 1.40},
    ]},
    {kind: 'vo', from: 22.4, to: 24.21, clip: {file: 'ep18/clips/04-fall.mp4', start: 6, rate: 0.829, label: "move over. It hits back."}},
    {kind: 'vo', from: 24.21, to: 26.52, clip: {file: 'ep18/clips/02-zerog.mp4', start: 8, zoom: 0.06, label: "Nobody braced. They're ASLEEP."}, overlays: [
      {type: 'pop', text: "NOBODY BRACED", x: 50, y: 20, at: 0.54, dur: 0.98, color: '#FFD60A'},
      {type: 'meme', file: 'memes/kid_shocked.webm', emoji: '', corner: 'br', scale: 0.7, start: 0.3, volume: -80, at: 1.56, dur: 1.40},
    ]},
    {kind: 'vo', from: 26.52, to: 31.28, clip: {file: 'ep18/clips/05-wake.mp4', start: 0, rate: 0.987, zoom: 0.06, label: "Then they wake up underwater, totally calm. I wake up worse than that on Mondays."}, overlays: [
      {type: 'meme', file: 'ep18/assets/alarm-clock.jpg', emoji: '', corner: 'inset', at: 3.31, dur: 1.40},
    ]},
  ],
};
