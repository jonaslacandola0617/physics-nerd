// Works through the videos without waiting for each upload: while one video is
// still uploading in its tab, the next one is filled in in another tab. Each is
// scheduled as soon as its upload is done, oldest first.
const MAX_FAILS = 2;

export async function runQueue(items, { prepare, onResult, onError, ahead = 3 }) {
  const waiting = [];
  let fails = 0;
  let stopped = false;
  const settle = async (item, fn) => {
    try {
      const r = await fn();
      if (typeof r === 'function') { waiting.push({ item, finish: r }); return; }
      await onResult(item, r);
      fails = ['scheduled', 'skipped'].includes(r.status) ? 0 : fails + 1;
    } catch (err) {
      fails += 1;
      onError(item, err);
      if (/signed in|upload limit/i.test(err.message)) stopped = true;
    }
    if (fails >= MAX_FAILS) stopped = true;
  };
  const finishOldest = async () => { const w = waiting.shift(); await settle(w.item, w.finish); };
  for (const item of items) {
    while (waiting.length >= ahead) await finishOldest();
    if (stopped) break;
    await settle(item, () => prepare(item));
  }
  // Videos that are already filled in correctly are still finished, even after a stop.
  while (waiting.length) await finishOldest();
  return { stopped };
}
