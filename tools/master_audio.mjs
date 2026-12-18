// Master a rendered episode's audio to YouTube loudness (-14 LUFS integrated, -1 dBTP true peak).
// Node port of tools/master_audio.py, for the Windows render kit (needs only Node and ffmpeg on PATH).
//
//   node tools/master_audio.mjs output/ep01.mp4 [output/ep02.mp4 ...]
//
// YouTube turns loud uploads down to about -14 LUFS but never turns quiet ones up, so a render at
// -16.5 LUFS plays ~2.5 dB softer than other Shorts. Two-pass loudnorm (linear), then a limiter whose
// ceiling is lowered until the encoded AAC true peak is under -1 dBTP. The video stream is copied untouched.
import {spawnSync} from 'node:child_process';
import {renameSync} from 'node:fs';

const FF = process.env.FFMPEG || 'ffmpeg';
const TARGET = 'I=-14:TP=-1:LRA=11';

const ff = (args) => {
  const r = spawnSync(FF, ['-hide_banner', ...args], {encoding: 'utf8', maxBuffer: 1 << 28});
  if (r.error) throw new Error(`ffmpeg not found (${r.error.message}). Install it: winget install Gyan.FFmpeg`);
  return r;
};

const loudness = (path) => {
  const err = ff(['-i', path, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr;
  const s = err.slice(err.lastIndexOf('Summary:'));
  return [parseFloat(/I:\s+(-?[\d.]+)/.exec(s)[1]), parseFloat(/Peak:\s+(-?[\d.]+)/.exec(s)[1])];
};

const master = (path) => {
  const before = loudness(path);
  const err = ff(['-i', path, '-af', `loudnorm=${TARGET}:print_format=json`, '-f', 'null', '-']).stderr;
  const m = JSON.parse(err.slice(err.lastIndexOf('{'), err.lastIndexOf('}') + 1));
  const tmp = `${path}.mastering.mp4`;
  let ceiling = 0.84;
  for (let i = 0; i < 6; i++) {
    const af =
      `loudnorm=${TARGET}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:` +
      `measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true,aresample=48000,alimiter=limit=${ceiling.toFixed(3)}:level=false`;
    const r = ff(['-loglevel', 'error', '-y', '-i', path, '-map', '0:v', '-map', '0:a', '-c:v', 'copy', '-af', af,
      '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', tmp]);
    if (r.status !== 0) throw new Error(`mastering failed for ${path}: ${r.stderr}`);
    const tp = loudness(tmp)[1];
    if (tp <= -1.0) break;
    ceiling = Math.max(0.3, ceiling * Math.pow(10, (-1.2 - tp) / 20));
  }
  renameSync(tmp, path);
  const after = loudness(path);
  console.log(`${path}: ${before[0].toFixed(1)} LUFS -> ${after[0].toFixed(1)} LUFS (true peak ${after[1].toFixed(1)} dBTP)`);
};

let failed = 0;
for (const p of process.argv.slice(2)) {
  try {
    master(p);
  } catch (e) {
    console.error(String(e.message || e));
    failed++;
  }
}
process.exit(failed ? 1 : 0);
