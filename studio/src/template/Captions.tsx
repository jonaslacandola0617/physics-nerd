import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BODY_FONT, COLORS} from './fonts';
import {Word} from './types';

type Chunk = {words: Word[]; s: number; e: number};

/**
 * One word at a time (what Scene Mechanics and most reaction editors do): each word stays up until the next one
 * starts, or 0.35 s after it ends when the narrator pauses.
 */
export const chunkWords = (words: Word[]): Chunk[] =>
  words.map((w, i) => {
    const next = words[i + 1];
    const e = next && next.s - w.e < 0.5 ? next.s : w.e + 0.35;
    return {words: [w], s: w.s, e};
  });

const normWord = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Editor-style captions: one white Black-weight word at a time with a thick outline and hard shadow. No karaoke
 * colour and no rubbery bounce: each word snaps in. Only punch words light up: numbers (yellow), plus the
 * episode's `emphasis` words.
 */
export const Captions: React.FC<{words: Word[]; bottom: number; emphasis?: {yellow?: string[]; red?: string[]}}> = ({words, bottom, emphasis}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const chunks = React.useMemo(() => chunkWords(words), [words]);
  const chunk = chunks.find((c) => t >= c.s && t < c.e);
  if (!chunk) return null;

  const since = (t - chunk.s) * fps;
  const snap = Math.min(1, since / 1.5);
  const yellow = new Set((emphasis?.yellow ?? []).map(normWord));
  const red = new Set((emphasis?.red ?? []).map(normWord));
  let budget = 2;
  const colorOf = (w: string) => {
    const n = normWord(w);
    let c: string | undefined;
    if (red.has(n)) c = COLORS.danger;
    else if (yellow.has(n) || /\d/.test(w)) c = COLORS.accent;
    if (c && budget > 0) {
      budget--;
      return c;
    }
    return COLORS.white;
  };

  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: bottom}}>
      <div
        style={{
          fontFamily: BODY_FONT,
          fontWeight: 900,
          fontSize: 84,
          lineHeight: 1.08,
          letterSpacing: 0.5,
          textAlign: 'center',
          textTransform: 'uppercase',
          maxWidth: 900,
          transform: `scale(${1.08 - 0.08 * snap})`,
          WebkitTextStroke: '9px rgba(0,0,0,0.95)',
          paintOrder: 'stroke fill',
          textShadow: '0 4px 0 rgba(0,0,0,0.6), 0 2px 10px rgba(0,0,0,0.55)',
        }}
      >
        {chunk.words.map((w, i) => (
          <span key={i} style={{color: colorOf(w.w)}}>
            {w.w.replace(/[,.]$/, '')}
            {i < chunk.words.length - 1 ? ' ' : ''}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
