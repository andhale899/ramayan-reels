// Auto-poster. Run by .github/workflows/autopost.yml every 15 min.
//   node tools/autopost/run.mjs                 -> process due items from schedule/autopost.json
//   node tools/autopost/run.mjs test-yt <file>  -> one PRIVATE test upload to YouTube (no schedule)
//   node tools/autopost/run.mjs test-ig <file>  -> publish a test Reel to Instagram (it goes public!)
// Videos are committed in the repo under videos/ (the GitHub API blocks release uploads for agents).
import fs from 'node:fs';
import { execSync, execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import { load, save, parsePost, HI, SCHEDULE } from './lib.mjs';
import { ytUpload, ytThumb, YT_CHANNEL, ytTokenTag, YT_TOKEN_SECRET } from './youtube.mjs';
import { igPublish } from './instagram.mjs';
const [cmd, arg] = process.argv.slice(2);
if (cmd === 'test-yt') { console.log('YT', await ytUpload({ file: arg, title: 'Auto-upload test (private)', description: 'test', privacy: 'private' })); process.exit(0); }
if (cmd === 'test-ig') { console.log('IG id', await igPublish({ file: arg, caption: 'Test post from the auto-uploader #ramayan' })); process.exit(0); }
const s = load(), now = Date.now(); let failed = 0, ytUploads = 0;
// Graceful limits: after a quota / upload-limit error, make NO YouTube calls until s.ytBlockedUntil.
// quota -> next midnight Pacific (+10 min); channel upload limit -> 6 h. Max 6 uploads per run.
let ytStop = !!s.ytBlockedUntil && now < Date.parse(s.ytBlockedUntil);
if (ytStop) console.log('YouTube paused until', s.ytBlockedUntil);
else delete s.ytBlockedUntil;
// Wrong-channel guard: s.ytHold = true marks the CURRENT token as bad (saved as s.ytBadToken). No YouTube calls while
// the token is that bad one; replacing the YT_REFRESH_TOKEN_EN secret resumes uploads by itself. Every upload is also checked:
// if YouTube says it landed on another channel, the token is marked bad and the video id kept in e.ytWrong.
if (!process.env[YT_TOKEN_SECRET]) { ytStop = true; console.log(`YouTube off: secret ${YT_TOKEN_SECRET} is missing.`); }
else if (s.ytHold) { s.ytBadToken = ytTokenTag(); delete s.ytHold; }
if (!ytStop && s.ytBadToken && s.ytBadToken === ytTokenTag()) { ytStop = true; console.log(`YouTube held: ${YT_TOKEN_SECRET} is for the wrong channel. Replace it (docs/AUTOPOST.md).`); }
function nextPacificMidnight() {
  const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', hour12: false });
  const start = Math.ceil(now / 3600e3) * 3600e3;
  for (let h = 0; h <= 26; h++) { const t = start + h * 3600e3; if (/^(24|0?0)$/.test(fmt.format(new Date(t)))) return new Date(t + 10 * 60e3); }
  return new Date(now + 8 * 3600e3);
}
s.episodes.sort((a, b) => (b.first ? 1 : 0) - (a.first ? 1 : 0) || Date.parse(a.slot) - Date.parse(b.slot));   // first: true = upload before the rest
// NO-DOUBLE-UPLOAD GUARD (2026-12-20, after 10 English episodes were found uploaded twice):
// 1) Before each YouTube upload the run writes e.ytClaim and PUSHES the queue file. If that push fails, no upload.
// 2) After the upload the id is saved and pushed at once. A claim with no id left in the repo means a run died or
//    could not save after uploading: that episode is NEVER uploaded again by the robot. It logs "CHECK STUDIO" and
//    waits for a person/agent to look in Studio and then either fill e.yt with the real id or delete e.ytClaim.
// 3) A video file that already has a YouTube id on another queue entry is never uploaded again.
// Outside GitHub Actions (local runs) the push is skipped.
const CI = !!process.env.GITHUB_ACTIONS;
function pushState(msg) {
  save(s); if (!CI) return true;
  for (let i = 0; i < 5; i++) {
    try {
      execSync(`git add ${SCHEDULE} && (git diff --cached --quiet || git commit -q -m "${msg}") && git pull -q --rebase && git push -q`, { stdio: 'pipe' });
      return true;
    } catch (x) { console.error('push state failed', i + 1, String(x.stderr || x.message).slice(0, 200)); try { execSync('git rebase --abort', { stdio: 'pipe' }); } catch {} execSync(`sleep ${5 + i * 5}`); }
  }
  return false;
}
// Long videos are too big for main (100 MB per file). They sit as videos/parts/<name>.partNN on a side branch until they are uploaded:
// queue entry { "big": { "branch": "...", "sha256": "..." } }. Joined here just before the upload, never committed. (docs/AUTOPOST.md)
function fetchBig(e, file) {
  const git = (...a) => execFileSync('git', a, { maxBuffer: 200e6 });
  git('fetch', '-q', '--depth', '1', 'origin', `refs/heads/${e.big.branch}`);
  const tip = git('rev-parse', 'FETCH_HEAD').toString().trim(), base = `videos/parts/${e.video.split('/').pop()}.part`;
  const parts = git('ls-tree', '-r', '--name-only', tip, 'videos/parts/').toString().split('\n').filter((x) => x.startsWith(base)).sort();
  const buf = Buffer.concat(parts.map((x) => git('cat-file', 'blob', `${tip}:${x}`)));
  const sum = crypto.createHash('sha256').update(buf).digest('hex');
  if (sum !== e.big.sha256) throw new Error(`big file check failed: ${parts.length} parts, sha256 ${sum}`);
  fs.writeFileSync(file, buf); console.log(e.id, 'joined', parts.length, 'parts', buf.length, 'bytes');
}
const ytDone = new Set(s.episodes.filter((x) => x.yt).map((x) => x.video));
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
  if (e.big && !e.yt && !e.ytClaim && !ytStop && ytUploads < 6 && !fs.existsSync(file)) {
    try { fetchBig(e, file); } catch (x) { console.error(e.id, 'BIG FILE', x.message); failed++; continue; }
  }
  if (!fs.existsSync(file) && !(e.big && e.yt)) continue;            // video not attached to the release yet
  const post = parsePost(`episodes/${e.id}/post.md`);
  // YouTube: upload in slot order (private + publishAt = slot). A slot already missed (e.g. after a wrong-channel fix)
  // is uploaded PUBLIC right away, still in episode order, so the story never skips. Stop for the day on quota errors.
  if (!e.yt && e.ytClaim) { console.error(e.id, 'CHECK STUDIO: an upload was started', e.ytClaim, 'but no id was saved. Not uploading again (see guard note).'); (s.ytCheck ||= []).includes(e.id) || s.ytCheck.push(e.id); }
  else if (!e.yt && ytDone.has(e.video)) { console.error(e.id, 'SKIP: this video file already has a YouTube id in the queue'); }
  else if (!e.yt && !ytStop && ytUploads < 6) {
    const late = slot <= now + 20 * 60e3;
    e.ytClaim = new Date().toISOString();
    if (!pushState(`autopost: claim ${e.id}`)) { delete e.ytClaim; save(s); ytStop = true; failed++; console.error(e.id, 'could not save the claim, so no upload this run'); continue; }
    try {
      const v = await ytUpload({ file, title: post.ytTitle, description: post.ytDescription, ...(late ? { privacy: 'public' } : { publishAt: new Date(slot).toISOString() }) });
      ytUploads++;
      if (v.channelId !== YT_CHANNEL) { (e.ytWrong ||= []).push(v.id); s.ytBadToken = ytTokenTag(); ytStop = true; failed++; console.error(e.id, 'YT WRONG CHANNEL', v.channelId, v.id, '- holding YouTube until the token is replaced'); }
      else { e.yt = v.id; ytDone.add(e.video); if (late) e.ytLate = true; console.log(e.id, late ? 'YT published now (missed slot)' : 'YT scheduled', e.yt); }
      delete e.ytClaim; pushState(`autopost: ${e.id} uploaded`);
    } catch (x) { console.error(e.id, 'YT', x.message); if (/^YT init /.test(x.message) || /missing secret|oauth2/.test(x.message)) delete e.ytClaim;   // init failed = nothing was created on YouTube
      if (/quota|uploadLimitExceeded/i.test(x.message)) { ytStop = true; s.ytBlockedUntil = (/uploadLimit/i.test(x.message) ? new Date(now + 6 * 3600e3) : nextPacificMidnight()).toISOString(); console.log('YouTube paused until', s.ytBlockedUntil); } else failed++; }
  }
  // YouTube cover: thumbs/EPNN.jpg (2026-12-09, cover style B). 403 = retried daily (see thumbRetryAt); other errors recorded, not retried.
  const thumb = e.cover ? e.cover : HI ? `thumbs/hi/${e.video.slice(3, 10)}.jpg` : `thumbs/${e.video.slice(0, 4)}.jpg`;   // Hindi: thumbs/hi/HI-EPNN.jpg
  if (e.yt && !e.thumb && !e.thumbErr && !ytStop && thumbOk && fs.existsSync(thumb)) {
    try { e.thumb = await ytThumb(e.yt, thumb); console.log(e.id, 'YT thumbnail set'); } catch (x) { console.error(e.id, 'YT thumb', x.message); if (/ 403 /.test(x.message)) thumbFail(x); else e.thumbErr = x.message.slice(0, 200); }
  }
  // Instagram: publish when the slot arrives (up to 6 h late, otherwise leave for a human)
  if (!HI && !e.ig && now >= slot && now - slot < 6 * 3600e3) {
    try { e.ig = await igPublish({ file, caption: post.igCaption }); console.log(e.id, 'IG published', e.ig); } catch (x) { console.error(e.id, 'IG', x.message); failed++; }
  }
  save(s);
}
process.exit(failed ? 1 : 0);
