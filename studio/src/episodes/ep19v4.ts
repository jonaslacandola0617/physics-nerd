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
    {kind: 'play', dur: 3, clip: {file: 'ep19/clips/03-ship.mp4', start: 1.5, label: "3 s: Gipsy walks in dragging the ship (03-ship)"}},
    {kind: 'vo', from: 0, to: 3.05, clip: {file: 'ep19/clips/03-ship.mp4', start: 3.5, rate: 0.820, zoom: 0.06, label: "He brought a boat. To a fist fight."}},
    {kind: 'vo', from: 3.05, to: 5.2, clip: {file: 'ep19/clips/03-ship.mp4', start: 9, label: "Coolest shot in the movie."}},
    {kind: 'vo', from: 5.2, to: 6.77, clip: {file: 'ep19/clips/03-ship.mp4', start: 6, label: "I hate that I have to do this."}},
    {kind: 'vo', from: 6.77, to: 11.28, clip: {file: 'ep19/clips/03-ship.mp4', start: 4, zoom: 0.06, label: "A ship is a big hollow box. It's built for water to hold up the whole bottom at"}},
    {kind: 'vo', from: 11.28, to: 13.51, clip: {file: 'ep19/clips/03-ship.mp4', start: 0, zoom: 0.06, label: "once. Not for one hand on the end."}},
    // film moment
    {kind: 'play', dur: 2.4, clip: {file: 'ep19/clips/01-swing.mp4', start: 0, label: "2.5 s: the swing (01-swing)"}},
    {kind: 'vo', from: 13.51, to: 15.6, clip: {file: 'ep19/clips/02-held.mp4', start: 0, rate: 0.957, label: "Real ships have cracked in half just tied up at"}},
    {kind: 'vo', from: 15.6, to: 17.78, clip: {file: 'ep19/clips/03-ship.mp4', start: 6, rate: 0.917, label: "the dock. Nobody was even swinging them."}},
    {kind: 'vo', from: 17.78, to: 20.04, clip: {file: 'ep19/clips/01-swing.mp4', start: 0, zoom: 0.06, label: "So he winds up, he swings, and"}},
    {kind: 'vo', from: 20.04, to: 21.67, clip: {file: 'ep19/clips/03-ship.mp4', start: 9.5, rate: 0.920, label: "he's holding... the front."}, overlays: [
      {type: 'arrow', x1: 58, y1: 14, x2: 33, y2: 28, at: 0.68, dur: 0.9},
    ]},
    // film moment
    {kind: 'play', dur: 2, clip: {file: 'ep19/clips/03-ship.mp4', start: 11.3, label: "2 s: the hit (03-ship, last part)"}},
    {kind: 'vo', from: 21.67, to: 24.27, clip: {file: 'ep19/clips/03-ship.mp4', start: 12, rate: 0.962, zoom: 0.06, label: "It's a baseball bat made of a soda can."}, overlays: [
      {type: 'meme', file: 'ep17/assets/crushed-can.jpg', emoji: '', corner: 'inset', at: 1.65, dur: 0.91},
    ]},
    {kind: 'vo', from: 24.27, to: 26.24, clip: {file: 'ep19/clips/03-ship.mp4', start: 9.5, rate: 0.761, label: "And somewhere, there's a captain"}},
    {kind: 'vo', from: 26.24, to: 27.28, clip: {file: 'ep19/clips/03-ship.mp4', start: 3, rate: 0.962, label: "filling out a form."}},
  ],
};
