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
      {children}
      {/* plain dark layers, no CSS filter (filters on a frozen video frame glitched in Chrome) */}
      {k > 0 && <AbsoluteFill style={{background: `rgba(0,0,0,${0.18 * k})`}} />}
      {k > 0 && <AbsoluteFill style={{opacity: k, background: 'radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.45) 100%)'}} />}
    </AbsoluteFill>
  );
};

/**
 * One finishing layer over the whole frame: a light vignette so graphics and footage sit in the same image.
 * (In-browser film grain was removed: its SVG noise + blend mode caused one-frame compositing glitches.)
 */
const FilmFinish: React.FC = () => (
  <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(ellipse 75% 60% at center, rgba(0,0,0,0) 60%, rgba(0,0,0,0.28) 100%)'}} />
);

/** Each beat's place on the timeline, in frames. */
type Placed = {beat: Beat; prev?: Beat; from: number; frames: number};
const place = (ep: Episode): Placed[] => {
  let cursor = 0;
  return ep.beats.map((beat, i) => {
    const frames = Math.round(beatSeconds(beat) * FPS);
    const p = {beat, prev: ep.beats[i - 1], from: cursor, frames};
    cursor += frames;
    return p;
  });
};

/** The footage of one beat (blurred background + sharp clip box) and the movie audio under it. */
const BeatMedia: React.FC<{beat: Beat; ep: Episode; frames: number}> = ({beat, ep, frames}) => {
  const playsMovieAudio = beat.kind === 'movie' || beat.kind === 'play';
  const frozen = beat.kind === 'pause';
  const bed = Math.pow(10, (ep.bedDb ?? 0) / 20);
  // movie audio: full on PLAY beats, ducked under narration on VO beats when the episode sets voBedDb (v2: -18 dB)
  const underVo = beat.kind === 'vo' && ep.voBedDb !== undefined;
  const movieVol = underVo ? bed * Math.pow(10, ep.voBedDb! / 20) : bed;
  return (
    <AbsoluteFill>
      <ClipView clip={beat.clip} muted blurred frozen={frozen} durationInFrames={frames} />
      <div style={{position: 'absolute', top: LAYOUT.boxTop, left: 0, width: 1080, height: LAYOUT.boxHeight, overflow: 'hidden'}}>
        <FreezeTint active={frozen}>
          <ClipView clip={beat.clip} muted={!(playsMovieAudio || underVo)} frozen={frozen} durationInFrames={frames} volume={movieVol} />
        </FreezeTint>
      </div>
    </AbsoluteFill>
  );
};

/** Overlays and SFX of every beat, placed on the global timeline so a meme can run across a cut and is never
 * chopped at the end of its beat. Each overlay gets its own Sequence, so a meme clip plays from its own start. */
const OverlayLayer: React.FC<{placed: Placed[]; words: Word[]; ep: Episode}> = ({placed, words, ep}) => {
  const total = placed.reduce((n, p) => n + p.frames, 0);
  const bed = Math.pow(10, (ep.bedDb ?? 0) / 20);
  const items: React.ReactNode[] = [];
  const sfx: {name: SfxName; frame: number; volume?: number}[] = [];
  placed.forEach(({beat, prev, from}, bi) => {
    const local = beatWords(beat, words);
    if (beat.kind === 'pause') sfx.push({name: 'click', frame: from});
    if ((beat.kind === 'play' || beat.kind === 'vo') && prev?.kind === 'pause') sfx.push({name: 'resume', frame: from});
    (beat.overlays ?? []).forEach((o, oi) => {
      const at = from + Math.round(resolveAt(o.at, local) * FPS);
      if (o.type === 'sfx') return sfx.push({name: o.name, frame: at, volume: o.volume});
      if (o.type === 'meme' && o.sfx) sfx.push({name: o.sfx, frame: at});
      else if (AUTO_SFX[o.type]) sfx.push({name: AUTO_SFX[o.type]!, frame: at});
      const dur = Math.min(Math.round((o.dur ?? (o.type === 'meme' ? 1.5 : 2.5)) * FPS), total - at);
      items.push(
        <Sequence key={`${bi}-${oi}`} from={at} durationInFrames={dur} layout="none">
          <OverlayView o={{...o, at: 0, dur: dur / FPS} as Overlay} />
        </Sequence>,
      );
    });
  });
  return (
    <>
      <div style={{position: 'absolute', top: LAYOUT.boxTop, left: 0, width: 1080, height: LAYOUT.boxHeight, overflow: 'hidden'}}>{items}</div>
      {sfx.map((s, i) => (
        <Sequence key={`sfx${i}`} from={Math.max(0, s.frame)} layout="none">
          <Audio src={staticFile(sfxFile(s.name))} volume={(s.volume ?? SFX_VOLUME[s.name] ?? 0.35) * bed} />
        </Sequence>
      ))}
    </>
  );
};

/** Voice fades at every split, so a split never clicks. */
const VO_FADE = 2;

/**
 * The narration as one track: back-to-back VO beats (one beat's `to` = the next one's `from`) play as ONE
 * continuous audio piece, so a picture cut inside a sentence never touches the voice. The voice only splits where
 * a PLAY or PAUSE beat is inserted, and those splits should sit in a pause of the voiceover (tools/check_timeline.py).
 */
const VoiceLayer: React.FC<{placed: Placed[]; ep: Episode}> = ({placed, ep}) => {
  const runs: {from: number; to: number; frame: number}[] = [];
  let last: Placed | undefined;
  for (const p of placed) {
    const b = p.beat;
    if (!isVoBeat(b)) {
      last = undefined;
      continue;
    }
    const run = runs[runs.length - 1];
    const joins = last && last.beat.kind === 'vo' && b.kind === 'vo' && Math.abs((last.beat as {to: number}).to - b.from) < 0.001;
    if (joins && run) run.to = b.to;
    else runs.push({from: b.from, to: b.to, frame: p.from + Math.round(lead(b) * FPS)});
    last = p;
  }
  return (
    <>
      {runs.map((r, i) => {
        const len = Math.round((r.to - r.from) * FPS);
        return (
          <Sequence key={`vo${i}`} from={r.frame} durationInFrames={len} layout="none">
            <Audio
              src={staticFile(ep.voiceover)}
              startFrom={Math.round(r.from * FPS)}
              endAt={Math.round(r.to * FPS)}
              volume={(f) => interpolate(f, [0, VO_FADE, len - VO_FADE, len], [r.from < 0.05 ? 1 : 0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
            />
          </Sequence>
        );
      })}
    </>
  );
};

export const Short: React.FC<{ep: Episode}> = ({ep}) => {
  const words = React.useMemo(() => cleanWords(ep.words, ep.captionFixes), [ep]);
  const placed = place(ep);
  return (
    <AbsoluteFill style={{background: COLORS.ink}}>
      {placed.map(({beat, from, frames}, i) => (
        <Sequence key={i} from={from} durationInFrames={frames} name={`${i + 1}. ${beat.kind} — ${beat.clip.label}`}>
          <BeatMedia beat={beat} ep={ep} frames={frames} />
        </Sequence>
      ))}
      <OverlayLayer placed={placed} words={words} ep={ep} />
      {placed.map(({beat, from, frames}, i) =>
        isVoBeat(beat) ? (
          <Sequence key={`cap${i}`} from={from} durationInFrames={frames} layout="none">
            <div style={{position: 'absolute', top: LAYOUT.boxTop, left: 0, width: 1080, height: LAYOUT.boxHeight, overflow: 'hidden'}}>
              <Captions words={beatWords(beat, words)} bottom={70} emphasis={ep.emphasis} />
            </div>
          </Sequence>
        ) : null,
      )}
      <VoiceLayer placed={placed} ep={ep} />
      <TitleBar lines={ep.title} />
      <FilmFinish />
    </AbsoluteFill>
  );
};
