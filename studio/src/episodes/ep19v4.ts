import {Episode} from '../template/types';
import words from './ep19v4.words.json';

// EP19 Pacific Rim, the ship (18 January): V4. Script episodes/SCRIPTS_V4.md, shot plan episodes/V4_EDIT_PLAN.md.
// Voice: Aaron (ElevenLabs), volume only, episodes/vo_aaron/. Word times come from ElevenLabs. Renders to renders/ep19_v4.mp4.
export const ep19v4: Episode = {
  id: 'ep19v4',
  title: ['Physics Nerd reacts to', 'Pacific Rim'],
  voiceover: 'ep19/vo_v4.wav',
  words,
  voBedDb: -20,
  emphasis: {yellow: [], red: []},
  beats: [
    // film moment
    {kind: 'play', dur: 2.4, clip: {file: 'ep19/clips/film1_v4.mp4', start: 0, label: "03-ship 3.4-5.8: 3 s: Gipsy walks in dragging the ship (03-ship)"}},
    {kind: 'vo', from: 0, to: 3.05, clip: {file: 'ep19/clips/03-ship.mp4', start: 3.5, rate: 0.820, zoom: 0.06, label: "He brought a boat. To a fist fight."}, overlays: [
      {type: 'meme', file: 'ep19/assets/boxing-gloves.jpg', emoji: '', corner: 'inset', at: 2.0, dur: 1.40},
    ]},
    {kind: 'vo', from: 3.05, to: 5.08, clip: {file: 'ep19/clips/03-ship.mp4', start: 9, label: "Coolest shot in the movie."}},
    {kind: 'vo', from: 5.08, to: 6.77, clip: {file: 'ep19/clips/03-ship.mp4', start: 6, label: "I hate that I have to do this."}},
    {kind: 'vo', from: 6.77, to: 11.16, clip: {file: 'ep19/clips/03-ship.mp4', start: 4, zoom: 0.06, label: "A ship is a big hollow box. It's built for water to hold up the whole bottom at"}, overlays: [
      {type: 'meme', file: 'ep19/assets/empty-cardboard-box.jpg', emoji: '', corner: 'inset', at: 1.44, dur: 1.40},
    ]},
    {kind: 'vo', from: 11.16, to: 13.51, clip: {file: 'ep19/clips/03-ship.mp4', start: 0, zoom: 0.06, label: "once. Not for one hand on the end."}},
    // film moment
    {kind: 'play', dur: 2.4, clip: {file: 'ep19/clips/film2_v4.mp4', start: 0, label: "01-swing 0-2.4: 2.5 s: the swing (01-swing)"}},
    {kind: 'vo', from: 13.51, to: 15.51, clip: {file: 'ep19/clips/02-held.mp4', start: 0, label: "Real ships have cracked in half just tied up at"}},
    {kind: 'vo', from: 15.51, to: 17.75, clip: {file: 'ep19/clips/03-ship.mp4', start: 6, rate: 0.893, zoom: 0.06, label: "the dock. Nobody was even swinging them."}, overlays: [
      {type: 'meme', file: 'memes/laughing_woman.webm', emoji: '', corner: 'br', scale: 0.55, start: 0.0, volume: -80, at: 1.4, dur: 1.40},
    ]},
    {kind: 'vo', from: 17.75, to: 20.03, clip: {file: 'ep19/clips/01-swing.mp4', start: 0, zoom: 0.06, label: "So he winds up, he swings, and"}},
    {kind: 'vo', from: 20.03, to: 21.67, clip: {file: 'ep19/clips/03-ship.mp4', start: 9.5, rate: 0.915, label: "he's holding... the front."}},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep19/clips/film3_v4.mp4', start: 0, label: "03-ship 11.3-13.3: 2 s: the hit (03-ship, last part)"}},
    {kind: 'vo', from: 21.67, to: 24.27, clip: {file: 'ep19/clips/03-ship.mp4', start: 12, rate: 0.962, zoom: 0.06, label: "It's a baseball bat made of a soda can."}, overlays: [
      {type: 'meme', file: 'ep17/assets/crushed-can.jpg', emoji: '', corner: 'inset', at: 1.65, dur: 1.40},
    ]},
    {kind: 'vo', from: 24.27, to: 26.07, clip: {file: 'ep19/clips/03-ship.mp4', start: 9.5, rate: 0.833, label: "And somewhere, there's a captain"}, overlays: [
      {type: 'meme', file: 'ep19/assets/man-filling-out-form.jpg', emoji: '', corner: 'inset', at: 1.71, dur: 1.25},
    ]},
    {kind: 'vo', from: 26.07, to: 27.28, clip: {file: 'ep19/clips/03-ship.mp4', start: 3, rate: 0.826, label: "filling out a form."}},
  ],
};
