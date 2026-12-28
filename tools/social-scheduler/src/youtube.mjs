// Schedules one Short on YouTube through YouTube Studio's own upload window.
// Any step that fails becomes "please do it by hand". The last button is only
// clicked while it says "Schedule" (never "Publish" or "Save").
import fs from 'node:fs';
import path from 'node:path';
import { DEBUG_DIR, ask, localTime, norm, stepper } from './util.mjs';

const flat = (x) => String(x).replace(/\s+/g, '').toLowerCase();

async function fill(page, box, text) {
  await box.waitFor({ state: 'visible', timeout: 90_000 });
  const shows = async () => flat(await box.innerText()) === flat(text);
  const clear = async () => {
    await box.click({ timeout: 10_000 });
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.press('Delete');
  };
  // YouTube puts the file name in the title a moment after the upload starts, so check it and retry.
  for (let i = 0; i < 3; i++) {
    await clear();
    await page.keyboard.insertText(text);
    await page.waitForTimeout(1500);
    if (await shows()) return;
  }
  throw new Error(`the box shows "${norm(await box.innerText()).slice(0, 80)}"`);
}

async function saveShot(page, ep, what) {
  try {
    fs.mkdirSync(DEBUG_DIR, { recursive: true });
    const shot = path.join(DEBUG_DIR, `youtube-ep${ep}-${what}.png`);
    await page.screenshot({ path: shot });
    console.log(`     screenshot: ${shot}`);
  } catch { /* optional */ }
}

/** Uploads and fills in one video. Returns a function that waits for the upload and schedules it. */
export async function prepareYoutube(context, ep, file, opts) {
  const page = await context.newPage();
  const guard = async (fn) => {
    try { return await fn(); } catch (err) {
      console.log(`     page: ${page.url().split('?')[0]}`);
      await saveShot(page, ep.ep, 'failed');
      throw err;
    }
  };
  const finish = await guard(() => fillIn(page, ep, file, opts));
  return () => guard(finish);
}

export async function scheduleYoutube(context, ep, file, opts) {
  return (await prepareYoutube(context, ep, file, opts))();
}

async function fillIn(page, ep, file, { auto }) {
  const y = ep.youtube;
  const t = localTime(y.publishAt);
  await page.bringToFront();
  const { step, manual } = stepper('YouTube', page, ep.ep);

  await page.goto('https://www.youtube.com/upload', { waitUntil: 'domcontentloaded', timeout: 90_000 });
  await page.waitForTimeout(3000);
  if (/accounts\.google\.com/.test(page.url())) throw new Error('Not signed in to YouTube. Run 1-LOGIN.bat first.');
  const input = page.locator('ytcp-uploads-dialog input[type="file"], ytcp-uploads-file-picker input[type="file"], input[type="file"]').first();
  await input.waitFor({ state: 'attached', timeout: 60_000 });
  await input.setInputFiles(file);
  console.log('   ✓ uploading the video');

  const dialog = page.locator('ytcp-uploads-dialog').first();
  const title = dialog.locator('#title-textarea #textbox').first();
  const limit = page.getByText(/daily upload limit/i).filter({ visible: true }).first();
  await title.or(limit).first().waitFor({ state: 'visible', timeout: 120_000 }).catch(() => {});
  if (await limit.count()) throw new Error('YouTube says the daily upload limit is reached. Run this again tomorrow; it carries on from here.');
  await page.waitForTimeout(3000);

  await step('write the title', () => fill(page, title, y.title));
  await step('write the description', async () => {
    await fill(page, dialog.locator('#description-textarea #textbox').first(), y.description);
    // Close the hashtag suggestion list without closing the upload window (Escape could).
    await title.click({ timeout: 5_000 }).catch(() => {});
  });

  await step('choose "No, it\'s not made for kids"', async () => {
    const r = dialog.locator('[name="VIDEO_MADE_FOR_KIDS_NOT_MFK"]').first();
    await r.scrollIntoViewIfNeeded({ timeout: 10_000 });
    await r.click({ timeout: 10_000 });
    if ((await r.getAttribute('aria-checked')) === 'false') throw new Error('it did not get selected');
  });

  const visibility = dialog.locator('#schedule-radio-button, #second-container-expand-button, [name="SCHEDULE"]').filter({ visible: true }).first();
  await step('go to the Visibility step', async () => {
    for (let i = 0; i < 6 && !(await visibility.count()); i++) {
      await dialog.locator('#next-button').first().click({ timeout: 15_000 });
      await page.waitForTimeout(2000);
    }
    await visibility.waitFor({ state: 'visible', timeout: 15_000 });
  });

  const done = dialog.locator('#done-button').first();
  const says = async () => norm(await done.innerText({ timeout: 5_000 }).catch(() => ''));

  await step('choose "Schedule"', async () => {
    for (let i = 0; i < 3 && !/^schedule$/i.test(await says()); i++) {
      await visibility.click({ timeout: 10_000 });
      await page.waitForTimeout(1500);
    }
    if (!/^schedule$/i.test(await says())) throw new Error(`the last button says "${await says()}"`);
  });

  const dateBtn = dialog.locator('#datepicker-trigger').first();
  await step(`set the date to ${t.usDate}`, async () => {
    await dateBtn.click({ timeout: 10_000 });
    const box = page.locator('ytcp-date-picker input').filter({ visible: true }).first();
    await box.waitFor({ state: 'visible', timeout: 10_000 });
    await box.click();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.type(t.usDate, { delay: 30 });
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);
    const shown = norm(await dateBtn.innerText());
    if (!flat(shown).includes(flat(t.usDate))) throw new Error(`the date shows "${shown}"`);
  });

  await step(`set the time to ${t.time12} (your PC's time zone)`, async () => {
    const box = dialog.locator('#time-of-day-container input, ytcp-datetime-picker input').filter({ visible: true }).first();
    await box.click({ timeout: 10_000 });
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.type(t.time12, { delay: 30 });
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1000);
    const v = flat(await box.inputValue());
    if (![flat(t.time12), t.hm24].includes(v)) throw new Error(`the time shows "${v}"`);
  });

  if (auto && manual.length) return async () => ({ status: 'needs-you', why: manual.join('; ') });
  console.log(`   Episode ${ep.ep} is filled in; its upload continues in the background.`);

  return async () => {
  await page.bringToFront();
  console.log(`\n   Finishing Episode ${ep.ep} on YouTube`);
  await step('wait for the upload to finish', async () => {
    const progress = dialog.locator('ytcp-video-upload-progress').first();
    const finished = /upload complete|processing|check(s|ing)|no issues|issues? found/i;
    let quiet = 0;
    for (let i = 0; i < 1800; i++) {
      const label = norm(await progress.innerText({ timeout: 2_000 }).catch(() => ''));
      const s = label || norm(await dialog.innerText({ timeout: 5_000 }).catch(() => 'uploading?'));
      const busy = /uploading|\d+% uploaded|waiting to upload/i.test(s);
      if (!busy && finished.test(label)) return;
      quiet = busy ? 0 : quiet + 1;
      if (quiet >= 20) return; // no sign of an upload for 20 s: it is done
      if (i % 20 === 0 && label) console.log(`   … ${label.slice(0, 80)}`);
      await page.waitForTimeout(1000);
    }
    throw new Error('it is still uploading');
  });

  console.log(`\n   YouTube is filled in for Episode ${ep.ep}: ${t.label} (your PC's time).`);
  if (manual.length) console.log(`   Do these by hand first: ${manual.join('; ')}.`);
  for (;;) {
    if (auto && manual.length) return { status: 'needs-you', why: manual.join('; ') };
    let answer = '';
    if (!auto) {
      answer = (await ask('   Check the YouTube tab. Press Enter to click Schedule, type "d" if you clicked it yourself, or "s" to skip: ')).toLowerCase();
      if (answer === 's') return { status: 'skipped' };
    }
    if (answer === 'd') return { status: 'scheduled', for: y.publishAt };
    const label = await says();
    if (/^schedule$/i.test(label)) {
      await done.click({ timeout: 15_000 }).catch(() => {});
      // Only believe it once the upload window has moved on.
      const success = page.getByText(/^\s*(video|short) scheduled\s*$|will be (published|public) on/i).filter({ visible: true }).first();
      const anyway = page.getByRole('button', { name: /^schedule anyway$/i }).filter({ visible: true }).first();
      let gone = false;
      // "We're still checking your content" → Got it. YouTube then schedules it.
      const checking = page.getByText(/still checking your content/i).filter({ visible: true }).first();
      const gotIt = page.getByRole('button', { name: /^got it$/i }).filter({ visible: true }).last();
      let gotItAt = -1;
      for (let i = 0; i < 90 && !gone; i++) {
        if (await checking.count()) {
          await gotIt.click({ timeout: 5_000 }).catch(() => {});
          await page.waitForTimeout(1500);
          if (gotItAt < 0 && !(await checking.count())) { console.log('   ✓ clicked "Got it" (YouTube is still checking the video)'); gotItAt = i; }
          continue;
        }
        // Back on the form 10 s after "Got it": Schedule needs one more click.
        if (gotItAt >= 0 && i === gotItAt + 10 && /^schedule$/i.test(await says())) await done.click({ timeout: 5_000 }).catch(() => {});
        gone = (await success.count()) > 0 || !(await done.isVisible().catch(() => false));
        if (!gone && (await anyway.count())) await anyway.click({ timeout: 5_000 }).catch(() => {});
        if (!gone) await page.waitForTimeout(1000);
      }
      if (gone) break;
      if (auto) {
        await saveShot(page, ep.ep, 'check');
        return { status: 'check', for: y.publishAt, why: 'YouTube did not confirm it (tab left open)' };
      }
      console.log('   YouTube did not confirm it. Look at the tab for a message.');
    } else {
      console.log(`   The last button says "${label || '?'}", not "Schedule", so I won't click it (it could publish right now).`);
    }
    if (!manual.length) manual.push('finish it in the tab');
  }
  await page.waitForTimeout(3000);
  await page.close().catch(() => {});
  return { status: 'scheduled', for: y.publishAt };
  };
}
