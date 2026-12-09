// Auto-poster. Run by .github/workflows/autopost.yml every 15 min.
//   node tools/autopost/run.mjs                 -> process due items from schedule/autopost.json
//   node tools/autopost/run.mjs test-yt <file>  -> one PRIVATE test upload to YouTube (no schedule)
//   node tools/autopost/run.mjs test-ig <file>  -> publish a test Reel to Instagram (it goes public!)
// Videos are committed in the repo under videos/ (the GitHub API blocks release uploads for agents).
import fs from 'node:fs';
import { load, save, parsePost } from './lib.mjs';
import { ytUpload, ytThumb } from './youtube.mjs';
import { igPublish } from './instagram.mjs';
const [cmd, arg] = process.argv.slice(2);
if (cmd === 'test-yt') { console.log('YT id', await ytUpload({ file: arg, title: 'Auto-upload test (private)', description: 'test', privacy: 'private' })); process.exit(0); }
if (cmd === 'test-ig') { console.log('IG id', await igPublish({ file: arg, caption: 'Test post from the auto-uploader #ramayan' })); process.exit(0); }
const s = load(), now = Date.now(); let failed = 0, ytUploads = 0;
// Graceful limits: after a quota / upload-limit error, make NO YouTube calls until s.ytBlockedUntil.
// quota -> next midnight Pacific (+10 min); channel upload limit -> 6 h. Max 6 uploads per run.
let ytStop = !!s.ytBlockedUntil && now < Date.parse(s.ytBlockedUntil);
if (ytStop) console.log('YouTube paused until', s.ytBlockedUntil);
else delete s.ytBlockedUntil;
function nextPacificMidnight() {
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', hour12: false });
  const start = Math.ceil(now / 3600e3) * 3600e3;
  for (let h = 0; h <= 26; h++) { const t = start + h * 3600e3; if (/^(24|0?0)$/.test(fmt.format(new Date(t)))) return new Date(t + 10 * 60e3); }
  return new Date(now + 8 * 3600e3);
}
s.episodes.sort((a, b) => Date.parse(a.slot) - Date.parse(b.slot));
// Covers for videos not in the queue (EP1 was uploaded by hand): s.extraThumbs = { "EP01": "<yt id>" } -> set once, then marked done.
// If YouTube refuses covers (403, channel not yet allowed custom thumbnails), all cover tries pause 24 h (s.thumbRetryAt).
let thumbOk = !s.thumbRetryAt || now >= Date.parse(s.thumbRetryAt);
const thumbFail = (x) => { if (/ 403 /.test(x.message)) { thumbOk = false; s.thumbRetryAt = new Date(now + 24 * 3600e3).toISOString(); } };
for (const [ep, id] of Object.entries(s.extraThumbs || {})) {
  const f = `thumbs/${ep}.jpg`; if (ytStop || !thumbOk || !fs.existsSync(f) || (s.extraThumbsDone || {})[ep]) continue;
  try { await ytThumb(id, f); console.log(ep, 'YT thumbnail set'); (s.extraThumbsDone ||= {})[ep] = true; } catch (x) { console.error(ep, 'YT thumb', x.message); thumbFail(x); }
}
for (const e of s.episodes) {
  const slot = Date.parse(e.slot); const file = `videos/${e.video}`;
  if (!fs.existsSync(file)) continue;            // video not attached to the release yet
  const post = parsePost(`episodes/${e.id}/post.md`);
  // YouTube: upload in slot order (private + publishAt = slot); stop for the day when the API quota runs out
  if (!e.yt && !ytStop && ytUploads < 6 && slot > now + 20 * 60e3) {
    try { e.yt = await ytUpload({ file, title: post.ytTitle, description: post.ytDescription, publishAt: new Date(slot).toISOString() }); console.log(e.id, 'YT scheduled', e.yt); ytUploads++; } catch (x) { console.error(e.id, 'YT', x.message); if (/quota|uploadLimitExceeded/i.test(x.message)) { ytStop = true; s.ytBlockedUntil = (/uploadLimit/i.test(x.message) ? new Date(now + 6 * 3600e3) : nextPacificMidnight()).toISOString(); console.log('YouTube paused until', s.ytBlockedUntil); } else failed++; }
  }
  // YouTube cover: thumbs/EPNN.jpg (2026-12-09, cover style B). 403 = retried daily (see thumbRetryAt); other errors recorded, not retried.
  const thumb = `thumbs/${e.video.slice(0, 4)}.jpg`;
  if (e.yt && !e.thumb && !e.thumbErr && !ytStop && thumbOk && fs.existsSync(thumb)) {
    try { e.thumb = await ytThumb(e.yt, thumb); console.log(e.id, 'YT thumbnail set'); } catch (x) { console.error(e.id, 'YT thumb', x.message); if (/ 403 /.test(x.message)) thumbFail(x); else e.thumbErr = x.message.slice(0, 200); }
  }
  // Instagram: publish when the slot arrives (up to 6 h late, otherwise leave for a human)
  if (!e.ig && now >= slot && now - slot < 6 * 3600e3) {
    try { e.ig = await igPublish({ file, caption: post.igCaption }); console.log(e.id, 'IG published', e.ig); } catch (x) { console.error(e.id, 'IG', x.message); failed++; }
  }
  save(s);
}
process.exit(failed ? 1 : 0);
