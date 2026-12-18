import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {measureText} from '@remotion/layout-utils';
import {BODY_FONT, COLORS, LAYOUT, TITLE_FONT} from './fonts';
import {At, Corner, Overlay} from './types';

// "Editor" look: floating type and thin vectors drawn straight on the footage. No cards, no glows, no springy bounce.

const DEFAULT_DUR = 2.5;

/** Size of the clip box the overlays are drawn in. */
const BOX_W = 1080;
const BOX_H = LAYOUT.boxHeight;

/** Thin dark outline + hard shadow: readable on bright footage without the heavy sticker look. */
export const editorial = (stroke = 5): React.CSSProperties => ({
  WebkitTextStroke: `${stroke}px rgba(0,0,0,0.92)`,
  paintOrder: 'stroke fill',
  textShadow: '0 4px 0 rgba(0,0,0,0.55), 0 2px 8px rgba(0,0,0,0.6)',
});

/** Vectors draw their own hard shadow (an offset dark copy) inside the SVG. No CSS filters: stacked filters on a
 * frozen frame made Chrome paint a broken tile of the page for one frame. */
const SHADOW = 'rgba(0,0,0,0.55)';
const Shadowed: React.FC<{children: (color: string | null) => React.ReactNode}> = ({children}) => (
  <>
    <g transform="translate(3 4)">{children(SHADOW)}</g>
    <g>{children(null)}</g>
  </>
);

/** Width of `text` set in the title font at `fontSize`, in px. */
const titleWidth = (text: string, fontSize: number, letterSpacing = 0) =>
  measureText({text, fontFamily: TITLE_FONT, fontSize, letterSpacing: `${letterSpacing}px`, validateFontIsLoaded: true}).width;

/** Largest font size (up to `max`) at which a one-line pop at horizontal position x% stays inside the box. */
const popAvail = (x: number) => (BOX_W * 2 * Math.min(x, 100 - x)) / 100 - 2 * 8;
const fitPopSize = (text: string, x: number, max: number) => Math.floor(Math.min(max, (max * popAvail(x) * 0.92) / titleWidth(text, max)));

/** Shared in/out: a 3-frame snap in (small scale + fade), 5-frame fade out. */
const useEnvelope = (atIn: At, dur: number) => {
  const at = typeof atIn === 'number' ? atIn : 0;
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const local = frame - at * fps;
  const total = dur * fps;
  const visible = local >= 0 && local < total;
  const inn = interpolate(local, [0, 3], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const out = interpolate(local, [total - 5, total], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  // vectors draw on over ~0.4 s with an ease-out
  const raw = interpolate(local, [0, 0.4 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const progress = 1 - Math.pow(1 - raw, 3);
  return {visible, inn, out, progress, local, fps};
};

const Pop: React.FC<Extract<Overlay, {type: 'pop'}>> = ({text, x, y, at, dur = DEFAULT_DUR, color, size}) => {
  const {visible, inn, out} = useEnvelope(at, dur);
  if (!visible) return null;
  const fontSize = fitPopSize(text, x, Math.min(size ?? 104, 104));
  return (
    <div
      style={{
        position: 'absolute',
        left: `${x}%`,
        top: `${y}%`,
        transform: `translate(-50%,-50%) scale(${0.94 + 0.06 * inn})`,
        opacity: Math.min(inn, out),
        fontFamily: TITLE_FONT,
        fontSize,
        letterSpacing: 1,
        color: color ?? COLORS.white,
        whiteSpace: 'nowrap',
        ...editorial(6),
      }}
    >
      {text}
    </div>
  );
};

/** % of the box -> px. */
const px = (x: number) => (x / 100) * BOX_W;
const py = (y: number) => (y / 100) * BOX_H;

/**
 * Label beside a vector, never on top of it. `side`: 'above' = centred above the point, 'left'/'right' = beside it.
 * The point is in % of the box; the label is clamped inside the frame.
 */
const VecLabel: React.FC<{x: number; y: number; text: string; color?: string; opacity: number; side?: 'above' | 'left' | 'right'}> = ({
  x,
  y,
  text,
  color,
  opacity,
  side = 'above',
}) => {
  const t = side === 'above' ? 'translate(-50%, -100%)' : side === 'left' ? 'translate(-100%, -50%)' : 'translate(0, -50%)';
  const gap = side === 'above' ? {marginTop: -34} : side === 'left' ? {marginLeft: -26} : {marginLeft: 26};
  return (
    <div
      style={{
        position: 'absolute',
        left: `${Math.min(Math.max(x, 4), 96)}%`,
        top: `${Math.min(Math.max(y, 8), 92)}%`,
        transform: t,
        ...gap,
        opacity,
        fontFamily: BODY_FONT,
        fontWeight: 900,
        fontSize: 48,
        letterSpacing: 0.5,
        color: color ?? COLORS.white,
        whiteSpace: 'nowrap',
        ...editorial(5),
      }}
    >
      {text}
    </div>
  );
};

/** Slightly bowed, drawn-on arrow, like a quick marker stroke over the footage. */
const Arrow: React.FC<Extract<Overlay, {type: 'arrow'}>> = ({x1, y1, x2, y2, at, dur = DEFAULT_DUR, label, color}) => {
  const {visible, progress, out} = useEnvelope(at, dur);
  if (!visible) return null;
  const c = color ?? COLORS.danger;
  const [ax, ay, bx, by] = [px(x1), py(y1), px(x2), py(y2)];
  const len = Math.hypot(bx - ax, by - ay);
  // control point: 8% of the length off the straight line, always bowing the same way for a given direction
  const qx = (ax + bx) / 2 - ((by - ay) / len) * len * 0.08;
  const qy = (ay + by) / 2 + ((bx - ax) / len) * len * 0.08;
  const d = `M ${ax} ${ay} Q ${qx} ${qy} ${bx} ${by}`;
  const ang = Math.atan2(by - qy, bx - qx); // tangent at the tip
  const h = 26;
  const head = `M ${bx - h * Math.cos(ang - 0.45)} ${by - h * Math.sin(ang - 0.45)} L ${bx} ${by} L ${bx - h * Math.cos(ang + 0.45)} ${by - h * Math.sin(ang + 0.45)}`;
  const headIn = interpolate(progress, [0.85, 1], [0, 1], {extrapolateLeft: 'clamp'});
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const steep = Math.abs(by - ay) > Math.abs(bx - ax) * 0.8;
  const side = steep ? (mx > 50 ? 'left' : 'right') : 'above';
  const ly = steep ? my : Math.min(y1, y2) + (Math.abs(y2 - y1) < 6 ? 0 : 2);
  return (
    <AbsoluteFill style={{opacity: out}}>
      <svg viewBox={`0 0 ${BOX_W} ${BOX_H}`} style={{width: '100%', height: '100%'}}>
        <Shadowed>
          {(sh) => (
            <>
              <path d={d} fill="none" stroke={sh ?? c} strokeWidth={7} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - progress} />
              <circle cx={ax} cy={ay} r={9} fill={sh ?? COLORS.white} stroke={sh ?? c} strokeWidth={4} />
              {headIn > 0 && <path d={head} fill="none" stroke={sh ?? c} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={headIn} />}
            </>
          )}
        </Shadowed>
      </svg>
      {label && <VecLabel x={mx} y={ly} side={side} text={label} opacity={interpolate(progress, [0.5, 1], [0, 1], {extrapolateLeft: 'clamp'})} />}
    </AbsoluteFill>
  );
};

const Radius: React.FC<Extract<Overlay, {type: 'radius'}>> = ({cx, cy, r, at, dur = DEFAULT_DUR, label}) => {
  const {visible, progress, out} = useEnvelope(at, dur);
  if (!visible) return null;
  const [x0, y0] = [px(cx), py(cy)];
  const x1 = x0 + px(r) * progress;
  return (
    <AbsoluteFill style={{opacity: out}}>
      <svg viewBox={`0 0 ${BOX_W} ${BOX_H}`} style={{width: '100%', height: '100%'}}>
        <Shadowed>
          {(sh) => (
            <>
              <line x1={x0} y1={y0} x2={x1} y2={y0} stroke={sh ?? COLORS.accent} strokeWidth={5} strokeDasharray="18 12" strokeLinecap="round" />
              <circle cx={x0} cy={y0} r={9} fill={sh ?? COLORS.accent} />
              {progress > 0.98 && <circle cx={x1} cy={y0} r={9} fill={sh ?? COLORS.accent} />}
            </>
          )}
        </Shadowed>
      </svg>
      <VecLabel x={cx + r / 2} y={cy} text={label} color={COLORS.accent} opacity={interpolate(progress, [0.4, 1], [0, 1], {extrapolateLeft: 'clamp'})} />
    </AbsoluteFill>
  );
};

const Spin: React.FC<Extract<Overlay, {type: 'spin'}>> = ({cx, cy, r, at, dur = DEFAULT_DUR, label}) => {
  const {visible, local, fps, out, inn} = useEnvelope(at, dur);
  if (!visible) return null;
  const rot = (local / fps) * 360 * 1.13; // actually spins at 68 RPM
  return (
    <AbsoluteFill style={{opacity: Math.min(inn, out)}}>
      <div
        style={{
          position: 'absolute',
          left: `${cx}%`,
          top: `${cy}%`,
          width: `${r * 2}%`,
          aspectRatio: '1',
          transform: `translate(-50%,-50%) rotate(${rot}deg)`,
        }}
      >
        <svg viewBox="0 0 100 100" style={{width: '100%', height: '100%', overflow: 'visible'}}>
          <path d="M50 4 A46 46 0 1 1 8 32" fill="none" stroke={SHADOW} strokeWidth={2.2} strokeLinecap="round" transform="translate(0.4 0.5)" />
          <path d="M50 4 A46 46 0 1 1 8 32" fill="none" stroke={COLORS.accent} strokeWidth={2.2} strokeLinecap="round" />
          <path d="M3 22 L8 32 L18 27" fill="none" stroke={COLORS.accent} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="4" r="2.4" fill={COLORS.white} />
        </svg>
      </div>
      {label && <VecLabel x={cx} y={cy + r + 9} text={label} opacity={1} />}
    </AbsoluteFill>
  );
};

/** Verdict: bold coloured type slammed onto the frame with a short shake. No box. */
const Stamp: React.FC<Extract<Overlay, {type: 'stamp'}>> = ({text, good, at, dur = DEFAULT_DUR}) => {
  const {visible, local, out} = useEnvelope(at, dur);
  if (!visible) return null;
  const c = good ? COLORS.good : COLORS.danger;
  const fontSize = Math.floor(Math.min(118, (118 * BOX_W * 0.86) / titleWidth(text, 118, 2)));
  const slam = interpolate(local, [0, 4], [1.35, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const shake = local < 6 ? Math.sin(local * 2.6) * (6 - local) * 2 : 0;
  return (
    <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: out}}>
      <div
        style={{
          transform: `translateX(${shake}px) rotate(-5deg) scale(${slam})`,
          opacity: interpolate(local, [0, 2], [0, 1], {extrapolateRight: 'clamp'}),
          fontFamily: TITLE_FONT,
          fontSize,
          color: c,
          letterSpacing: 2,
          whiteSpace: 'nowrap',
          ...editorial(7),
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const Versus: React.FC<Extract<Overlay, {type: 'versus'}>> = ({left, leftSub, right, rightSub, leftImg, rightImg, at, dur = DEFAULT_DUR}) => {
  const {visible, local, out} = useEnvelope(at, dur);
  if (!visible) return null;
  const inL = interpolate(local, [0, 3], [0, 1], {extrapolateRight: 'clamp'});
  const inR = interpolate(local, [8, 11], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const thumb = (img?: string) =>
    img ? <Img src={staticFile(img)} style={{width: 220, height: 220, objectFit: 'cover', borderRadius: 6, boxShadow: '4px 6px 0 rgba(0,0,0,0.5)', marginBottom: 18}} /> : null;
  const column = (BOX_W - 2 * 40 - titleWidth('VS', 80)) / 2;
  const bigSize = (big: string) => Math.floor(Math.min(170, (170 * column * 0.9) / titleWidth(big, 170)));
  const side = (big: string, sub: string, color: string, k: number, img?: string): React.ReactNode => (
    <div style={{flex: '1 1 0', minWidth: 0, textAlign: 'center', opacity: k, transform: `scale(${0.94 + 0.06 * k})`, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      {thumb(img)}
      <div style={{fontFamily: TITLE_FONT, fontSize: bigSize(big), color, lineHeight: 1, whiteSpace: 'nowrap', ...editorial(6)}}>{big}</div>
      <div style={{fontFamily: BODY_FONT, fontWeight: 800, fontSize: 38, color: COLORS.white, marginTop: 12, textTransform: 'uppercase', ...editorial(4)}}>{sub}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{background: `rgba(0,0,0,${0.5 * out})`, opacity: out, flexDirection: 'row', alignItems: 'center', padding: 40}}>
      {side(left, leftSub, COLORS.white, inL, leftImg)}
      <div style={{fontFamily: TITLE_FONT, fontSize: 80, color: COLORS.accent, opacity: inR, ...editorial(5)}}>VS</div>
      {side(right, rightSub, COLORS.danger, inR, rightImg)}
    </AbsoluteFill>
  );
};

/** Corner anchor, kept above the caption zone (captions sit in the bottom ~260 px of the box). */
const cornerStyle = (corner: 'tl' | 'tr' | 'bl' | 'br', w: number, standing: boolean): React.CSSProperties => {
  const side = corner.endsWith('l') ? {left: standing ? 0 : 28} : {right: standing ? 0 : 28};
  // a keyed person in a bottom corner stands on the bottom edge of the box (Scene Mechanics style)
  const v = corner.startsWith('t') ? {top: 36} : {bottom: standing ? 0 : 270};
  return {position: 'absolute', width: w, ...side, ...v};
};

const Meme: React.FC<Extract<Overlay, {type: 'meme'}>> = ({file, emoji, at, dur = 1.5, corner, scale, start = 0, volume = -18}) => {
  const {visible, local, out, fps} = useEnvelope(at, dur);
  if (!visible) return null;
  const inn = interpolate(local, [0, 2], [0, 1], {extrapolateRight: 'clamp'});
  const isVideo = !!file && /\.(mp4|mov|webm)$/i.test(file);
  const keyed = !!file && /\.webm$/i.test(file); // pre-keyed green screen with alpha
  const media = (fit: 'contain' | 'cover') =>
    !file ? (
      <div style={{fontSize: 260, lineHeight: 1, textAlign: 'center'}}>{emoji}</div>
    ) : isVideo ? (
      <OffthreadVideo
        src={staticFile(file)}
        transparent={keyed}
        startFrom={Math.round(start * fps)}
        volume={(f) => Math.pow(10, volume / 20) * interpolate(f, [0, 2, dur * fps - 6, dur * fps], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        style={{width: '100%', height: '100%', objectFit: fit, display: 'block'}}
      />
    ) : (
      <Img src={staticFile(file)} style={{width: '100%', height: '100%', objectFit: fit, display: 'block'}} />
    );

  // cutaways are hard cuts: on/off with no fade, like an editor dropping a clip on the timeline
  if (corner === 'full') {
    return <AbsoluteFill style={{background: '#000'}}>{media('cover')}</AbsoluteFill>;
  }
  if (corner === 'inset') {
    const w = BOX_W * (scale ?? 0.82);
    return (
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center'}}>
        <div style={{width: w, height: w * 0.78, overflow: 'hidden', transform: `scale(${1.04 - 0.04 * inn})`, boxShadow: '0 10px 30px rgba(0,0,0,0.55)'}}>
          {media(keyed ? 'contain' : 'cover')}
        </div>
      </AbsoluteFill>
    );
  }
  if (!corner || corner === 'center') {
    // legacy cutaway photo: a plain, slightly tilted print, no border glow
    return (
      <AbsoluteFill style={{justifyContent: 'center', alignItems: 'center', opacity: Math.min(inn, out)}}>
        <div style={{width: '68%', aspectRatio: '1', transform: `rotate(-2deg) scale(${0.95 + 0.05 * inn})`, overflow: 'hidden', borderRadius: 6, boxShadow: '8px 10px 0 rgba(0,0,0,0.45)'}}>
          {media('cover')}
        </div>
      </AbsoluteFill>
    );
  }
  const standing = keyed && corner.startsWith('b');
  const w = BOX_W * Math.min(Math.max(scale ?? 0.4, 0.25), 0.95);
  return (
    <div
      style={{
        ...cornerStyle(corner, w, standing),
        aspectRatio: keyed || !isVideo ? undefined : '16 / 9',
        opacity: standing ? 1 : Math.min(inn, out),
        transform: standing ? undefined : `scale(${0.9 + 0.1 * inn})`,
        transformOrigin: 'bottom',
        // floating cutouts are often cut off at the bottom of their source frame: fade that edge out
        ...(keyed && !standing ? {maskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to bottom, #000 78%, transparent 100%)'} : {}),
      }}
    >
      {media('contain')}
    </div>
  );
};

export const OverlayView: React.FC<{o: Overlay}> = ({o}) => {
  switch (o.type) {
    case 'pop':
      return <Pop {...o} />;
    case 'arrow':
      return <Arrow {...o} />;
    case 'radius':
      return <Radius {...o} />;
    case 'spin':
      return <Spin {...o} />;
    case 'stamp':
      return <Stamp {...o} />;
    case 'versus':
      return <Versus {...o} />;
    case 'meme':
      return <Meme {...o} />;
    case 'sfx':
      return null; // audio only, handled in Short.tsx
  }
};
