#!/usr/bin/env node
// Physics Nerd Facebook + Instagram Reels tool. Commands:
//   login                          open Chrome so you can sign in to Facebook (Business Suite) and Instagram (once)
//   plan --start YYYY-MM-DD [--time 06:00] [--on mon,wed,fri] [--order 1-15]
//   check                          check the schedule and the videos folder
//   facebook [--days 60] [--max-days 28] [--ep N] [--auto]
//                                  schedule the Facebook Reels in Business Suite (they post themselves later)
//   youtube [--days 60] [--ep N]  schedule the Shorts in YouTube Studio (they publish themselves later)
//   instagram [--auto] [--ep N] [--all-due]
//                                  post the Instagram Reel that is due today (Instagram's website can't schedule)
//   download [--all]               download the videos (the tool also does this by itself when one is missing)
//   status                         show what is scheduled / posted
import fs from 'node:fs';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import {
  VIDEOS_DIR, humanPause, loadSchedule, loadState, localTime, markState, phDate, saveSchedule, videoPath,
} from './util.mjs';
import { runQueue } from './queue.mjs';

const [, , cmd = 'help', ...rest] = process.argv;
const flags = {};
for (let i = 0; i < rest.length; i++) {
  if (rest[i].startsWith('--')) {
    const k = rest[i].slice(2);
    flags[k] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[++i] : true;
  }
}

const DAY = 86400e3;
const MAX_DAYS = Number(flags['max-days'] || 28);
const todayPH = () => phDate(new Date().toISOString());
const stamp = () => new Date().toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });

// ---------- check ----------
function problems(schedule) {
  const out = [];
  const warn = [];
  for (const e of schedule.episodes) {
    const tag = `Episode ${e.ep}`;
    if (e.youtube) {
      const y = e.youtube;
      if (!y.title || y.title.length > 100) out.push(`${tag}: the YouTube title must be 1 to 100 characters.`);
      if (!y.description || Buffer.byteLength(y.description) > 5000) out.push(`${tag}: the YouTube description is empty or too long.`);
      if (/[<>]/.test(`${y.title}${y.description}`)) out.push(`${tag}: YouTube does not allow < or > in the text.`);
      if (!y.publishAt || Number.isNaN(Date.parse(y.publishAt))) out.push(`${tag}: the YouTube date is not valid.`);
    }
    for (const p of ['facebook', 'instagram']) {
      const x = e[p];
      if (!x && p === 'instagram') continue; // Facebook-only episode
      if (!x.caption) out.push(`${tag}: no ${p} caption.`);
      else if (x.caption.length > 2200) out.push(`${tag}: ${p} caption over 2,200 characters (${x.caption.length}).`);
      if ((x.caption.match(/#/g) || []).length > 30) out.push(`${tag}: ${p} caption has more than 30 hashtags.`);
      if (!x.publishAt) warn.push(`${tag}: no ${p} date yet (run plan).`);
      else if (Number.isNaN(Date.parse(x.publishAt))) out.push(`${tag}: ${p} time "${x.publishAt}" is not a valid date/time.`);
    }
    if (!fs.existsSync(videoPath(e))) warn.push(`${tag}: video not downloaded yet (the tool downloads it when needed).`);
  }
  return { out, warn };
}

// ---------- plan ----------
function parseOrder(spec, all) {
  if (!spec) return all;
  return String(spec).split(',').flatMap((part) => {
    const [a, b] = part.split('-').map(Number);
    if (!b) return [a];
    const s = a <= b ? 1 : -1;
    return Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => a + i * s);
  });
}

/** One Reel per posting weekday (--on, Philippine dates) from --start, same day and time on Facebook and Instagram. Finished ones keep their dates. */
function plan() {
  const schedule = loadSchedule();
  const start = flags.start;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start || '')) throw new Error('Give a start date: --start 2026-11-25');
  const time = flags.time || schedule.defaults.time;
  if (!/^\d{2}:\d{2}$/.test(time)) throw new Error('Give the time as HH:MM (24-hour), e.g. --time 06:00');
  const names = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const on = String(flags.on || schedule.defaults.on || 'mon,tue,wed,thu,fri,sat,sun').toLowerCase().split(',').map((d) => d.trim().slice(0, 3));
  if (!on.length || on.some((d) => !names.includes(d))) throw new Error('Give the posting days like --on mon,wed,fri');
  const state = loadState();
  const byEp = new Map(schedule.episodes.map((e) => [e.ep, e]));
  const done = (e) => state[e.ep]?.facebook?.status === 'scheduled' || state[e.ep]?.youtube?.status === 'scheduled' || ['posted', 'check'].includes(state[e.ep]?.instagram?.status);
  const order = parseOrder(flags.order || schedule.defaults.order, schedule.episodes.map((e) => e.ep)).filter((n) => byEp.has(n));
  let day = new Date(`${start}T00:00:00Z`);
  const nextPostingDay = () => { while (!on.includes(names[day.getUTCDay()])) day = new Date(day.getTime() + DAY); };
  for (const n of order) {
    const e = byEp.get(n);
    if (done(e)) { console.log(`               Episode ${String(n).padStart(2)}  ${e.film}   (already done, kept)`); continue; }
    nextPostingDay();
    const ymd = day.toISOString().slice(0, 10);
    const at = `${ymd}T${time}:00${schedule.defaults.utcOffset}`;
    e.facebook.publishAt = at;
    if (e.instagram) e.instagram.publishAt = at;
    if (e.youtube) e.youtube.publishAt = at;
    console.log(`${ymd} ${names[day.getUTCDay()]}  ${time}  Episode ${String(n).padStart(2)}  ${e.film}`);
    day = new Date(day.getTime() + DAY);
  }
  schedule.defaults.time = time;
  schedule.defaults.on = on.join(',');
  if (flags.order) schedule.defaults.order = String(flags.order);
  saveSchedule(schedule);
  console.log(`\nSaved schedule.json (Philippine time). Run "npm run check" to double-check it.`);
  console.log('If the Instagram autopilot is on, run 4-INSTAGRAM-AUTOPILOT-ON.bat again so its daily time matches.');
}

// ---------- status ----------
function status() {
  const schedule = loadSchedule();
  const state = loadState();
  const rows = [...schedule.episodes].sort((a, b) => Date.parse(a.facebook.publishAt || 0) - Date.parse(b.facebook.publishAt || 0));
  console.log('Date (PH)   Ep  Video  Facebook    YouTube     Film');
  for (const e of rows) {
    const d = e.facebook.publishAt ? phDate(e.facebook.publishAt) : '—'.padEnd(10);
    const v = fs.existsSync(videoPath(e)) ? 'yes' : 'NO';
    console.log(`${d}  ${String(e.ep).padStart(2)}  ${v.padEnd(5)}  ${(state[e.ep]?.facebook?.status || '-').padEnd(10)}  ${(e.youtube ? state[e.ep]?.youtube?.status || '-' : 'already up').padEnd(10)}  ${e.film}`);
  }
  const moved = [];
  for (const e of rows) for (const p of ['facebook', 'youtube']) {
    const s = state[e.ep]?.[p];
    if (s?.for && e[p] && Date.parse(s.for) !== Date.parse(e[p].publishAt)) moved.push(`  Episode ${e.ep} on ${p}: scheduled for ${localTime(s.for).label}, the plan now says ${localTime(e[p].publishAt).label}`);
  }
  if (moved.length) console.log(`\nScheduled earlier at a different time (change these by hand on the site if you want):\n${moved.join('\n')}`);
}

// ---------- download ----------
/** Download the videos that are missing (or incomplete) into the videos folder. */
async function download(eps) {
  const schedule = loadSchedule();
  fs.mkdirSync(VIDEOS_DIR, { recursive: true });
  for (const e of eps) {
    const dest = videoPath(e);
    const url = schedule.videoSource + encodeURIComponent(e.file);
    const head = await fetch(url, { method: 'HEAD' });
    if (!head.ok) throw new Error(`can't reach the video for Episode ${e.ep} (${head.status}): ${url}`);
    const size = Number(head.headers.get('content-length'));
    if (fs.existsSync(dest) && (!size || fs.statSync(dest).size === size)) { console.log(`✓ have Episode ${e.ep}`); continue; }
    process.stdout.write(`↓ Episode ${e.ep} (${(size / 1e6).toFixed(0)} MB)… `);
    const r = await fetch(url);
    if (!r.ok) throw new Error(`download failed (${r.status}) for ${url}`);
    await pipeline(Readable.fromWeb(r.body), fs.createWriteStream(dest + '.part'));
    fs.renameSync(dest + '.part', dest);
    if (size && fs.statSync(dest).size !== size) throw new Error(`Episode ${e.ep}: download incomplete, run again`);
    console.log('done');
  }
}

// ---------- facebook ----------
async function scheduleAll(platform) {
  const name = platform === 'youtube' ? 'YouTube' : 'Facebook';
  const maxDays = platform === 'youtube' ? 365 : MAX_DAYS; // Business Suite only allows about 4 weeks
  const sched = loadSchedule();
  const { out } = problems(sched);
  if (out.length) { console.log(out.join('\n')); throw new Error('Fix the schedule first (npm run check).'); }
  const days = Number(flags.days || 60);
  const state = loadState();
  const now = Date.now();
  const todo = sched.episodes
    .filter((e) => e[platform])
    .filter((e) => !flags.ep || String(e.ep) === String(flags.ep))
    .filter((e) => e[platform].publishAt && Date.parse(e[platform].publishAt) > now && Date.parse(e[platform].publishAt) <= now + days * DAY)
    .filter((e) => !['scheduled', 'check'].includes(state[e.ep]?.[platform]?.status))
    .sort((a, b) => Date.parse(a[platform].publishAt) - Date.parse(b[platform].publishAt));
  if (!todo.length) { console.log(`Nothing left to schedule on ${name} in the next ${days} days.`); return; }
  console.log(`To schedule on ${name} (next ${days} days):`);
  for (const e of todo) console.log(`  ${phDate(e[platform].publishAt)}  Episode ${e.ep}  ${e.film}`);

  await download(todo.filter((e) => Date.parse(e[platform].publishAt) <= Date.now() + maxDays * DAY));
  const { openChrome } = await import('./chrome.mjs');
  const prepare = platform === 'youtube'
    ? (await import('./youtube.mjs')).prepareYoutube
    : (await import('./facebook.mjs')).prepareFacebook;
  const { context } = await openChrome();
  const ready = todo.filter((e) => {
    const at = Date.parse(e[platform].publishAt);
    if (at > Date.now() + maxDays * DAY) { console.log(`Episode ${e.ep}: more than ${maxDays} days ahead; run again closer to the date.`); return false; }
    if (at < Date.now() + 30 * 60e3) { console.log(`Episode ${e.ep}: too close to now, skipped.`); return false; }
    return true;
  });
  const problemsFound = [];
  let count = 0;
  const { stopped } = await runQueue(ready, {
    ahead: flags.auto ? Number(flags.tabs || 3) : 1,
    prepare: async (e) => {
      console.log(`\n▶ Episode ${e.ep} on ${name}: ${localTime(e[platform].publishAt).label}`);
      await humanPause(1000, 2500);
      const finish = await prepare(context, e, videoPath(e), { auto: Boolean(flags.auto) });
      return flags.auto ? finish : finish();
    },
    onResult: (e, r) => {
      if (['scheduled', 'check'].includes(r.status)) markState(e.ep, platform, r);
      if (r.status === 'scheduled') count += 1;
      if (r.why) problemsFound.push(`Episode ${e.ep}: ${r.why}`);
      console.log(`   → Episode ${e.ep}: ${r.status}`);
    },
    onError: (e, err) => {
      const why = err.message.split('\n')[0];
      problemsFound.push(`Episode ${e.ep}: ${why}`);
      console.log(`   ✗ ${name} failed for Episode ${e.ep}: ${why}`);
    },
  });
  if (stopped) console.log('\nStopped early so the same problem doesn\'t repeat for every episode.');
  console.log(`\n${count} scheduled on ${name}.`);
  if (problemsFound.length) console.log(`NEEDS YOU:\n  ${problemsFound.join('\n  ')}`);
  console.log(platform === 'youtube'
    ? '\nDone. Check YouTube Studio → Content → Shorts to see them.'
    : '\nDone. Check Meta Business Suite → Content → Scheduled to see them.');
}

// ---------- instagram ----------
async function instagram() {
  const sched = loadSchedule();
  const state = loadState();
  const today = todayPH();
  let todo;
  if (flags.ep) {
    todo = sched.episodes.filter((e) => e.instagram && String(e.ep) === String(flags.ep));
  } else {
    // Due = its date (Philippine time) is today or earlier, and it hasn't been posted.
    todo = sched.episodes
      .filter((e) => e.instagram?.publishAt && phDate(e.instagram.publishAt) <= today)
      .filter((e) => !['posted', 'check'].includes(state[e.ep]?.instagram?.status))
      .sort((a, b) => Date.parse(a.instagram.publishAt) - Date.parse(b.instagram.publishAt));
    // One Reel per run unless told otherwise, so a missed day doesn't dump several at once.
    if (!flags['all-due']) todo = todo.slice(0, 1);
  }
  console.log(`[${stamp()}] Instagram, ${today} (Philippine date)`);
  if (!todo.length) { console.log('Nothing due on Instagram today.'); return; }
  for (const e of todo) {
    if (['posted', 'check'].includes(state[e.ep]?.instagram?.status) && flags.ep) {
      console.log(`Episode ${e.ep} is already recorded as ${state[e.ep].instagram.status}. Not posting it twice.`);
      continue;
    }
  }
  await download(todo);
  const { openChrome } = await import('./chrome.mjs');
  const { postInstagram } = await import('./instagram.mjs');
  const { context } = await openChrome();
  for (const e of todo) {
    if (['posted', 'check'].includes(loadState()[e.ep]?.instagram?.status)) continue;
    console.log(`\n▶ Episode ${e.ep} on Instagram: ${e.film}`);
    try {
      const r = await postInstagram(context, e, videoPath(e), { auto: Boolean(flags.auto) });
      if (['posted', 'check'].includes(r.status)) markState(e.ep, 'instagram', r);
      console.log(`   → ${r.status}`);
    } catch (err) {
      console.log(`   ✗ Instagram failed: ${err.message.split('\n')[0]}`);
      break;
    }
    await humanPause(4000, 8000);
  }
}

// ---------- main ----------
try {
  if (cmd === 'login') {
    const { openChrome, PROFILE_DIR } = await import('./chrome.mjs');
    await openChrome(['https://business.facebook.com/latest/home', 'https://studio.youtube.com/']);
    console.log(`Chrome is open with the Physics Nerd profile (${PROFILE_DIR}).`);
    console.log('Tab 1: sign in to Facebook with the account that manages the Physics Nerd Page, and open the Page in Business Suite.');
    console.log('Tab 2: sign in to YouTube Studio and pick the Physics Nerd channel.');
    console.log('Set both to English (US) (the tool reads the English labels). Then close Chrome. You only need to do this once.');
  } else if (cmd === 'plan') plan();
  else if (cmd === 'download') {
    const s = loadSchedule();
    const st = loadState();
    await download(flags.all ? s.episodes : s.episodes.filter((e) => (e.instagram && !['posted', 'check'].includes(st[e.ep]?.instagram?.status)) || (e.youtube && st[e.ep]?.youtube?.status !== 'scheduled') || st[e.ep]?.facebook?.status !== 'scheduled'));
  }
  else if (cmd === 'check') {
    const { out, warn } = problems(loadSchedule());
    for (const w of warn) console.log('note: ' + w);
    for (const o of out) console.log('PROBLEM: ' + o);
    console.log(out.length ? `\n${out.length} problem(s) to fix.` : '\nSchedule OK.');
    if (out.length) process.exitCode = 1;
  } else if (cmd === 'facebook') await scheduleAll('facebook');
  else if (cmd === 'youtube') await scheduleAll('youtube');
  else if (cmd === 'instagram') await instagram();
  else if (cmd === 'done') {
    const e = (p) => loadSchedule().episodes.find((x) => x[p] && String(x.ep) === String(flags[p]));
    const p = ['youtube', 'facebook'].find((x) => flags[x]);
    if (!p || !e(p)) throw new Error('Say which one, e.g. npm run done -- --youtube 16');
    markState(e(p).ep, p, { status: 'scheduled', for: e(p)[p].publishAt, by: 'hand' });
    console.log(`Episode ${e(p).ep} is recorded as scheduled on ${p}.`);
  } else if (cmd === 'status') status();
  else {
    console.log(fs.readFileSync(new URL(import.meta.url), 'utf8').split('\n').slice(1, 12).join('\n'));
  }
} catch (err) {
  console.error('\nError: ' + err.message);
  process.exitCode = 1;
}
process.exit();
