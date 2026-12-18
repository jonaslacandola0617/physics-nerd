import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {BODY_FONT} from './fonts';
import {ClipRef} from './types';

/** The still a PAUSE beat shows: public/<ep>/freeze/<clip>@<start>.jpg, written by tools/check_timeline.py. */
export const freezeStill = (clip: ClipRef) => {
  const file = clip.file!;
  const name = file.split('/').pop()!.replace(/\.[^.]+$/, '');
  const epDir = file.split('/').slice(0, -2).join('/');
  return `${epDir}/freeze/${name}@${Number((clip.start ?? 0).toFixed(3))}.jpg`;
};

/** Movie audio fades in and out over this many frames at each cut, so a cut never clicks or chops a sound. */
const AUDIO_FADE = 4;

/**
 * Plays a movie clip (or a labelled placeholder until the footage exists).
 * `frozen`: show the still of the frame at clip.start (a PAUSE beat); the slow zoom still moves. A real image, not a
 * paused video: pausing an OffthreadVideo made Chrome paint a tiled frame now and then.
 */
export const ClipView: React.FC<{clip: ClipRef; muted: boolean; durationInFrames: number; blurred?: boolean; frozen?: boolean; volume?: number}> = ({
  clip,
  muted,
  volume,
  durationInFrames,
  blurred,
  frozen,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const zoom = 1 + interpolate(frame, [0, durationInFrames], [0, clip.zoom ?? 0.04], {extrapolateRight: 'clamp'});
  const style: React.CSSProperties = {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transform: `scale(${blurred ? 1.25 : zoom})`,
    filter: blurred ? 'blur(40px) brightness(0.55) saturate(1.2)' : undefined,
  };

  if (!clip.file) {
    return (
      <AbsoluteFill
        style={{
          background: blurred
            ? 'linear-gradient(180deg,#0b1a2b,#05080d)'
            : 'radial-gradient(circle at 50% 40%,#1d3557 0%,#0b1320 70%)',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {!blurred && (
          <div
            style={{
              fontFamily: BODY_FONT,
              fontWeight: 800,
              color: 'rgba(255,255,255,0.35)',
              fontSize: 40,
              textAlign: 'center',
              padding: 80,
              border: '4px dashed rgba(255,255,255,0.2)',
              borderRadius: 24,
              transform: `scale(${zoom})`,
            }}
          >
            {frozen ? 'FREEZE FRAME NEEDED' : 'CLIP NEEDED'}
            <br />
            <span style={{fontSize: 32}}>{clip.label}</span>
          </div>
        )}
      </AbsoluteFill>
    );
  }

  if (frozen) {
    return (
      <AbsoluteFill style={{overflow: 'hidden'}}>
        <Img src={staticFile(freezeStill(clip))} style={style} />
      </AbsoluteFill>
    );
  }
  const v = volume ?? 1;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <OffthreadVideo
        src={staticFile(clip.file)}
        startFrom={Math.round((clip.start ?? 0) * fps)}
        muted={muted || blurred}
        volume={(f) => v * interpolate(f, [0, AUDIO_FADE, durationInFrames - AUDIO_FADE, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
        playbackRate={clip.rate ?? 1}
        style={style}
      />
    </AbsoluteFill>
  );
};
