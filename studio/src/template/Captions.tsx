import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {BODY_FONT, COLORS} from './fonts';
import {Word} from './types';

type Chunk = {words: Word[]; s: number; e: number};

/** Groups words into 1–3 word chunks, breaking on punctuation and pauses. */
export const chunkWords = (words: Word[]): Chunk[] => {
  const chunks: Chunk[] = [];
  let cur: Word[] = [];
  const flush = () => {
    if (cur.length) chunks.push({words: cur, s: cur[0].s, e: cur[cur.length - 1].e});
    cur = [];
  };
  words.forEach((w, i) => {
    cur.push(w);
    const next = words[i + 1];
    const punct = /[.,?!…]$/.test(w.w);
    const pause = next ? next.s - w.e > 0.3 : true;
    if (cur.length >= 3 || punct || pause) flush();
  });
  flush();
  // each chunk stays up until the next one starts
  chunks.forEach((c, i) => {
    c.e = chunks[i + 1] ? chunks[i + 1].s : c.e + 0.3;
  });
  return chunks;
};

const normWord = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/**
 * Editor-style captions: white ExtraBold caps with a thin outline and hard shadow. No per-word karaoke colour and
 * no rubbery bounce: each phrase snaps in over 2 frames. Only punch words light up: numbers (yellow), plus the
 * episode's `emphasis` words, at most 2 per phrase.
 */
export const Captions: React.FC<{words: Word[]; bottom: number; emphasis?: {yellow?: string[]; red?: string[]}}> = ({words, bottom, emphasis}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const chunks = React.useMemo(() => chunkWords(words), [words]);
  const chunk = chunks.find((c) => t >= c.s && t < c.e);
  if (!chunk) return null;

  const since = (t - chunk.s) * fps;
  const snap = Math.min(1, since / 2);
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
          fontWeight: 800,
          fontSize: 68,
          lineHeight: 1.08,
          letterSpacing: 0.5,
          textAlign: 'center',
          textTransform: 'uppercase',
          maxWidth: 900,
          opacity: 0.4 + 0.6 * snap,
          transform: `scale(${0.96 + 0.04 * snap})`,
          WebkitTextStroke: '6px rgba(0,0,0,0.95)',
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
