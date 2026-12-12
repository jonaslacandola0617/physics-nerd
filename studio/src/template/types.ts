// Episode data model. Every episode is one data file that fills these in.

export type Word = {w: string; s: number; e: number};

/** A movie clip cut into public/<ep>/clips. `file` missing = placeholder (shows `label`). */
export type ClipRef = {
  file?: string; // path inside public/, e.g. "ep01/clips/spin-wide.mp4"
  start?: number; // seconds into that clip file (for PAUSE beats: the frame to freeze on)
  label: string; // what this shot should show (used on the placeholder)
  zoom?: number; // slow push-in amount over the beat, e.g. 0.08
  rate?: number; // playback speed, e.g. 0.5 = half-speed slow motion (stretches a short clip under narration)
};

/** Built-in synthesized SFX, or any other file name (without .wav/.mp3) that exists in public/sfx/. */
export type SfxName = 'click' | 'resume' | 'pop' | 'whoosh' | 'boom' | 'ding' | (string & {});

/**
 * Where a meme sits in the clip box.
 * 'inset': a big centred card (~80% of the box width) that covers the movie, for photo/clip cutaways on a word.
 * 'full': fills the whole box (a reaction cutaway that replaces the shot for ~1 s).
 * 'bl' / 'br' with a keyed .webm: a reaction person standing on the bottom edge of the box.
 * 'tl' / 'tr': small corner sticker. 'center': legacy tilted print.
 */
export type Corner = 'tl' | 'tr' | 'bl' | 'br' | 'center' | 'inset' | 'full';

/**
 * Positions are 0–100, in % of the clip box.
 * `at` is seconds from the beat start, OR a word from that beat's voiceover (e.g. 'complaint'),
 * which resolves to the moment that word starts. `dur` is in seconds.
 */
export type At = number | string;
export type Overlay =
  | {type: 'pop'; text: string; x: number; y: number; at: At; dur?: number; color?: string; size?: number}
  | {type: 'arrow'; x1: number; y1: number; x2: number; y2: number; at: At; dur?: number; label?: string; color?: string}
  | {type: 'radius'; cx: number; cy: number; r: number; at: At; dur?: number; label: string}
  | {type: 'spin'; cx: number; cy: number; r: number; at: At; dur?: number; label?: string}
  | {type: 'stamp'; text: string; good: boolean; at: At; dur?: number}
  | {type: 'versus'; left: string; leftSub: string; right: string; rightSub: string; leftImg?: string; rightImg?: string; at: At; dur?: number}
  /**
   * Meme cut-in. `file` = a transparent PNG/WebP sticker, a pre-keyed green-screen .webm (tools/key_greenscreen.py),
   * or a legacy photo. Corner memes are scale 0.35–0.45 of the box width. `start` = seconds into a video file.
   * `volume` = dB for the meme's own audio (default -18, i.e. ducked under the voice). `sfx` = sound on pop-in.
   */
  | {type: 'meme'; file?: string; emoji: string; at: At; dur?: number; corner?: Corner; scale?: number; start?: number; volume?: number; sfx?: SfxName}
  | {type: 'sfx'; name: SfxName; at: At; volume?: number};

export type Beat =
  /** v2: movie plays with its own audio, no narration. */
  | {kind: 'play'; dur: number; clip: ClipRef; overlays?: Overlay[]}
  /** v2: click, frame freezes on clip.start, voiceover slice [from, to] plays over it. */
  | {kind: 'pause'; from: number; to: number; clip: ClipRef; overlays?: Overlay[]}
  /** v1 (legacy): narration over moving footage. */
  | {kind: 'vo'; from: number; to: number; clip: ClipRef; overlays?: Overlay[]}
  /** v1 (legacy): same as 'play'. */
  | {kind: 'movie'; dur: number; clip: ClipRef; overlays?: Overlay[]};

export type Episode = {
  id: string;
  title: [string, string]; // two-line title bar
  voiceover: string; // path inside public/
  words: Word[];
  captionFixes?: Record<string, string>; // whisper token -> display text
  /** dB applied to the movie audio and sound effects (not the voice). Negative = quieter. Used to keep the
   *  voice-to-bed balance when a voiceover take is quieter than the usual ~-16.5 LUFS. */
  bedDb?: number;
  /** dB of the movie's own audio under 'vo' beats (narration over moving footage). Unset = muted (v1 behaviour). v2 uses -18. */
  voBedDb?: number;
  /** Caption punch words (lower case, no punctuation). Numbers are always highlighted yellow; max 2 highlights per phrase. */
  emphasis?: {yellow?: string[]; red?: string[]};
  beats: Beat[];
};
