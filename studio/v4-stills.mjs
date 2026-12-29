import {bundle} from '@remotion/bundler';
import {selectComposition, renderStill, openBrowser} from '@remotion/renderer';
import fs from 'node:fs'; import path from 'node:path';
const [,, out, scale, ...ids] = process.argv;
const exe = '/opt/pw-browsers/chromium';
const serveUrl = await bundle({entryPoint: path.resolve('src/index.ts')});
const browser = await openBrowser('chrome', {browserExecutable: exe});
const jobs = [];
for (const spec of ids) {
  const [id, fr] = spec.split(':');
  const c = await selectComposition({serveUrl, id, browserExecutable: exe, puppeteerInstance: browser, timeoutInMilliseconds: 90000});
  const b = c.props.ep.beats, F = new Set(); let t = 0;
  const secs = (x) => x.kind === 'vo' ? x.to - x.from : x.dur;
  if (fr) fr.split(',').forEach((x) => F.add(Number(x)));
  else for (const x of b) { const n = Math.round(secs(x) * 30); (x.overlays ?? []).filter((o) => o.type !== 'sfx').forEach((o) => F.add(t + Math.round((o.at + Math.min(.75, o.dur * .7)) * 30))); if (!(x.overlays ?? []).some((o) => o.type !== 'sfx')) F.add(t + Math.floor(n / 2)); t += n; }
  for (const f of [...F].sort((a, z) => a - z)) jobs.push({c, id, f: Math.min(f, c.durationInFrames - 1)});
}
let i = 0;
await Promise.all([0, 1, 2].map(async () => { while (i < jobs.length) { const j = jobs[i++]; await renderStill({composition: j.c, serveUrl, frame: j.f, output: `${out}/${j.id}_${String(j.f).padStart(5, '0')}.jpeg`, imageFormat: 'jpeg', scale: Number(scale), inputProps: j.c.props, browserExecutable: exe, puppeteerInstance: browser, timeoutInMilliseconds: 90000}); } }));
await browser.close({silent: true}); console.log('stills', jobs.length); process.exit(0);
