# Physics Nerd YouTube + Facebook tool (Windows)

A free tool that schedules the Physics Nerd shorts on **YouTube** (through YouTube Studio) and on your **Facebook Page** (through Meta Business Suite). It opens your real Google Chrome, where you sign in yourself (it never sees your password). Then it uploads each video, pastes the text and sets the date. YouTube and Facebook publish each one by themselves on its day, so your PC only has to be on while the tool is scheduling.

## What you need (one time)

1. **Google Chrome**.
2. **Node.js**, the free "LTS" version from https://nodejs.org.
3. **This folder**, unzipped somewhere like `Documents\physics-nerd-youtube-facebook`.

**Used an earlier copy of this tool for EP14, EP05 or EP16-35?** Copy `state.json` (and the `videos` folder, to save the download) from the old folder into this one. `state.json` is the tool's memory of what's already scheduled.

## First time

1. Double-click **`0-SETUP.bat`**. It installs the tool and downloads the 22 videos (about 750 MB). If the download is interrupted, run it again: it carries on where it stopped.
2. Double-click **`1-LOGIN.bat`**. Chrome opens with two tabs. Sign in to **Facebook** (the account that manages the Physics Nerd Page) and to **YouTube Studio** (the Physics Nerd channel). Set both to **English (US)**, because the tool reads the English button names. Then close Chrome.

## The schedule

8:00 am Philippine time every Monday, Wednesday and Friday.

- **Facebook:** EP14 on Wednesday 30 December 2026, EP05 on Friday 1 January 2027, then EP16 to EP35 from Monday 4 January to Wednesday 17 February 2027.
- **YouTube:** EP16 to EP35 on the same days as Facebook. EP01-15 are already up, so they're left out.

You can edit any title, description or caption in `schedule.json` with Notepad, then run `npm run check` in this folder. To move the dates of everything not yet scheduled:

```
npm run plan -- --start 2027-01-04
npm run plan -- --start 2027-01-04 --time 18:00 --on tue,thu,sat
```

## Schedule everything

- **`3-YOUTUBE-SCHEDULE-ALL.bat`** schedules all 20 YouTube Shorts in one sitting. If YouTube says you've reached the daily upload limit, run it again the next day.
- **`2-FACEBOOK-SCHEDULE-ALL.bat`** schedules about four weeks, which is as far as Business Suite allows. Run it again in late January for the rest.

Run one at a time, and leave the Chrome window alone while it works (don't minimise it or let the PC sleep). It's **hands-free**: it fills in each video and clicks **Schedule** by itself. It starts the next upload while the last one finishes, so up to four tabs can be open. Anything already scheduled is skipped next time.

It never clicks a button that would publish right away, and it won't schedule a video if a step went wrong. That tab stays open, a screenshot is saved in `debug`, and the video is listed under **NEEDS YOU** at the end. Two problems in a row stop the run.

- **"needs-you" on YouTube:** the unfinished upload stays as a draft. Finish it yourself in the tab, or delete the draft before running the tool again. If you finish it yourself, tell the tool with `npm run done -- --youtube 16` (the episode number) so it isn't uploaded twice. Use `--facebook` for Facebook.
- **"check":** Schedule was clicked but the site didn't confirm it. Look on the site. The tool won't try that one again.
- **Copyright:** when the run ends, look at the Restrictions column in YouTube Studio → Content.

To approve every video yourself instead, run `npm run youtube` or `npm run facebook` in this folder.

**`STATUS.bat`** shows what's scheduled.

## Be aware

- **This is untested on the real sites.** It passed a dry run on fake copies of YouTube Studio and Business Suite, but those pages change often. Watch the first video or two before you walk away.
- **Platform rules:** YouTube and Meta restrict automated use of their sites. The tool uses your own signed-in Chrome at a human pace, but they could still ask you to sign in again or restrict the account. The fully allowed way is to post by hand.
- **AI label:** the narration is an AI voice. If Facebook shows an "AI label" switch, the tool turns it on. On YouTube it leaves the "Altered content" question unanswered, so you decide.
- **Pinned comments** can't be added to a scheduled video. Add them by hand after it's live (the text is in `posts_ep16-35.html`).
- **Instagram** is off. If the old autopilot was ever turned on, run `5-INSTAGRAM-AUTOPILOT-OFF.bat` once.
