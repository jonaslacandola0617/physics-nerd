import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Captions} from './Captions';
import {ClipView} from './Clip';
import {COLORS, LAYOUT, TITLE_FONT} from './fonts';
import {OverlayView} from './Overlays';
import {At, Beat, Episode, Overlay, SfxName, Word} from './types';

export const FPS = 30;

/** PAUSE beats: the click lands first, then the voice starts; a short tail before the movie resumes. */
export const PAUSE_LEAD = 0.25;
export const PAUSE_TAIL = 0.2;

const isVoBeat = (b: Beat): b is Extract<Beat, {kind: 'vo' | 'pause'}> => b.kind === 'vo' || b.kind === 'pause';
const lead = (b: Beat) => (b.kind === 'pause' ? PAUSE_LEAD : 0);

export const beatSeconds = (b: Beat) => {
  if (b.kind === 'pause') return b.to - b.from + PAUSE_LEAD + PAUSE_TAIL;
  if (b.kind === 'vo') return b.to - b.from;
  return b.dur;
};
export const episodeFrames = (ep: Episode) => ep.beats.reduce((n, b) => n + Math.round(beatSeconds(b) * FPS), 0);

/** Whisper splits things like "2" "-5" and "80" "%"; glue them back and apply display fixes. */
const cleanWords = (words: Word[], fixes: Record<string, string> = {}): Word[] => {
  const out: Word[] = [];
  for (const w of words) {
    if (/^[-%]|^\.\d/.test(w.w) && out.length) {
      const prev = out[out.length - 1];
      out[out.length - 1] = {...prev, w: prev.w + w.w, e: w.e};
    } else out.push({...w});
  }
  return out.map((w) => ({...w, w: fixes[w.w] ?? w.w}));
};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, '');

/** Words of this beat, re-timed so 0 = beat start. */
const beatWords = (b: Beat, words: Word[]): Word[] => {
  if (!isVoBeat(b)) return [];
  const l = lead(b);
  return words.filter((w) => w.s >= b.from - 0.05 && w.s < b.to).map((w) => ({...w, s: w.s - b.from + l, e: w.e - b.from + l}));
};

/**
 * `at` can be seconds or a word in the beat's voiceover ("complaint" -> when that word starts).
 * Use "word#2" for the 2nd occurrence when a word repeats inside the beat.
 */
const resolveAt = (at: At, local: Word[]): number => {
  if (typeof at === 'number') return at;
  const [word, nth] = at.split('#');
  const hits = local.filter((w) => norm(w.w).startsWith(norm(word)));
  const hit = hits[Math.max(0, (Number(nth) || 1) - 1)];
  return hit ? hit.s : 0;
};

const AUTO_SFX: Partial<Record<Overlay['type'], SfxName>> = {
  pop: 'pop',
  versus: 'pop',
  stamp: 'pop',
  meme: 'pop',
  arrow: 'whoosh',
  radius: 'whoosh',
  spin: 'whoosh',
};
/** Kept low so the voice stays on top; meme SFX (anything not listed) default to 0.35. */
const SFX_VOLUME: Record<string, number> = {click: 0.8, resume: 0.7, pop: 0.3, whoosh: 0.25, boom: 0.6, ding: 0.3};
const sfxFile = (name: string) => `sfx/${/\.(wav|mp3)$/.test(name) ? name : `${name}.wav`}`;

const TitleBar: React.FC<{lines: [string, string]}> = ({lines}) => (
  <div
    style={{
      position: 'absolute',
      top: LAYOUT.titleTop,
      left: 0,
      right: 0,
      textAlign: 'center',
      fontFamily: TITLE_FONT,
      fontSize: 84,
      lineHeight: 1.08,
      color: COLORS.white,
      textTransform: 'uppercase',
      letterSpacing: 1,
      WebkitTextStroke: '6px rgba(0,0,0,0.92)',
      paintOrder: 'stroke fill',
      textShadow: '0 4px 0 rgba(0,0,0,0.55), 0 2px 10px rgba(0,0,0,0.6)',
    }}
  >
    <div>{lines[0]}</div>
    <div style={{color: COLORS.accent}}>{lines[1]}</div>
  </div>
);

/**
 * On a PAUSE beat the frozen frame eases darker (brightness 0.82) with a soft edge vignette, so the white/yellow
 * type and vectors read without needing boxes behind them.
 */
const FreezeTint: React.FC<{active: boolean; children: React.ReactNode}> = ({active, children}) => {
  const frame = useCurrentFrame();
  const k = active ? interpolate(frame, [0, 5], [0, 1], {extrapolateRight: 'clamp'}) : 0;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{filter: k ? `brightness(${1 - 0.18 * k}) saturate(${1 - 0.15 * k})` : undefined}}>{children}</AbsoluteFill>
      {k > 0 && <AbsoluteFill style={{opacity: k, background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />}
    </AbsoluteFill>
  );
};

/**
 * One unified finishing pass over the whole frame: a light vignette and ~3% film grain (re-seeded every 2 frames),
 * so the graphics and the footage sit in the same image instead of looking pasted on.
 */
const FilmFinish: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 2) % 97;
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse 75% 60% at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)'}} />
      <AbsoluteFill style={{opacity: 0.035, mixBlendMode: 'overlay'}}>
        <svg width="100%" height="100%">
          <filter id={`grain${seed}`}>
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={seed} stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter={`url(#grain${seed})`} />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const BeatView: React.FC<{beat: Beat; prev?: Beat; ep: Episode; words: Word[]; frames: number}> = ({beat, prev, ep, words, frames}) => {
  const local = beatWords(beat, words);
  const overlays = (beat.overlays ?? []).map((o) => ({...o, at: resolveAt(o.at, local)}) as Overlay & {at: number});
  const playsMovieAudio = beat.kind === 'movie' || beat.kind === 'play';
  const frozen = beat.kind === 'pause';
  const resumed = (beat.kind === 'play' || beat.kind === 'vo') && prev?.kind === 'pause';

  const sfx: {name: SfxName; at: number; volume?: number}[] = [];
  if (frozen) sfx.push({name: 'click', at: 0});
  if (resumed) sfx.push({name: 'resume', at: 0});
  for (const o of overlays) {
    if (o.type === 'sfx') sfx.push({name: o.name, at: o.at, volume: o.volume});
    else if (o.type === 'meme' && o.sfx) sfx.push({name: o.sfx, at: o.at});
    else if (AUTO_SFX[o.type]) sfx.push({name: AUTO_SFX[o.type]!, at: o.at});
  }

  const bed = Math.pow(10, (ep.bedDb ?? 0) / 20);
  // movie audio: full on PLAY beats, ducked under narration on VO beats when the episode sets voBedDb (v2: -18 dB)
  const underVo = beat.kind === 'vo' && ep.voBedDb !== undefined;
  const movieVol = underVo ? bed * Math.pow(10, ep.voBedDb! / 20) : bed;
  return (
    <AbsoluteFill>
      {/* blurred full-frame background */}
      <ClipView clip={beat.clip} muted blurred frozen={frozen} durationInFrames={frames} />
      {/* sharp clip box */}
      <div style={{position: 'absolute', top: LAYOUT.boxTop, left: 0, width: 1080, height: LAYOUT.boxHeight, overflow: 'hidden'}}>
        <FreezeTint active={frozen}>
          <ClipView clip={beat.clip} muted={!(playsMovieAudio || underVo)} frozen={frozen} durationInFrames={frames} volume={movieVol} />
        </FreezeTint>
        {overlays.map((o, i) => (
          <OverlayView key={i} o={o} />
        ))}
        <Captions words={local} bottom={70} emphasis={ep.emphasis} />
      </div>
      {isVoBeat(beat) && (
        <Sequence from={Math.round(lead(beat) * FPS)} layout="none">
          <Audio src={staticFile(ep.voiceover)} startFrom={Math.round(beat.from * FPS)} endAt={Math.round(beat.to * FPS)} />
        </Sequence>
      )}
      {sfx.map((s, i) => (
        <Sequence key={`sfx${i}`} from={Math.max(0, Math.round(s.at * FPS))} layout="none">
          <Audio src={staticFile(sfxFile(s.name))} volume={(s.volume ?? SFX_VOLUME[s.name] ?? 0.35) * bed} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const Short: React.FC<{ep: Episode}> = ({ep}) => {
  const words = React.useMemo(() => cleanWords(ep.words, ep.captionFixes), [ep]);
  let cursor = 0;
  return (
    <AbsoluteFill style={{background: COLORS.ink}}>
      {ep.beats.map((b, i) => {
        const frames = Math.round(beatSeconds(b) * FPS);
        const from = cursor;
        cursor += frames;
        return (
          <Sequence key={i} from={from} durationInFrames={frames} name={`${i + 1}. ${b.kind} — ${b.clip.label}`}>
            <BeatView beat={b} prev={ep.beats[i - 1]} ep={ep} words={words} frames={frames} />
          </Sequence>
        );
      })}
      <TitleBar lines={ep.title} />
      <FilmFinish />
    </AbsoluteFill>
  );
};
