// Auto-poster. Run by .github/workflows/autopost.yml every 15 min.
//   node tools/autopost/run.mjs                 -> process due items from schedule/autopost.json
//   node tools/autopost/run.mjs test-yt <file>  -> one PRIVATE test upload to YouTube (no schedule)
//   node tools/autopost/run.mjs test-ig <file>  -> publish a test Reel to Instagram (it goes public!)
// Videos are committed in the repo under videos/ (the GitHub API blocks release uploads for agents).
import fs from 'node:fs';
import { load, save, parsePost } from './lib.mjs';
import { ytUpload } from './youtube.mjs';
import { igPublish } from './instagram.mjs';
const [cmd, arg] = process.argv.slice(2);
if (cmd === 'test-yt') { console.log('YT id', await ytUpload({ file: arg, title: 'Auto-upload test (private)', description: 'test', privacy: 'private' })); process.exit(0); }
if (cmd === 'test-ig') { console.log('IG id', await igPublish({ file: arg, caption: 'Test post from the auto-uploader #ramayan' })); process.exit(0); }
const s = load(), now = Date.now(); let failed = 0, ytStop = false;
s.episodes.sort((a, b) => Date.parse(a.slot) - Date.parse(b.slot));
for (const e of s.episodes) {
  const slot = Date.parse(e.slot); const file = `videos/${e.video}`;
  if (!fs.existsSync(file)) continue;            // video not attached to the release yet
  const post = parsePost(`episodes/${e.id}/post.md`);
  // YouTube: upload in slot order (private + publishAt = slot); stop for the day when the API quota runs out
  if (!e.yt && !ytStop && slot > now + 20 * 60e3) {
    try { e.yt = await ytUpload({ file, title: post.ytTitle, description: post.ytDescription, publishAt: new Date(slot).toISOString() }); console.log(e.id, 'YT scheduled', e.yt); } catch (x) { console.error(e.id, 'YT', x.message); if (/quota|uploadLimitExceeded/i.test(x.message)) ytStop = true; else failed++; }
  }
  // Instagram: publish when the slot arrives (up to 6 h late, otherwise leave for a human)
  if (!e.ig && now >= slot && now - slot < 6 * 3600e3) {
    try { e.ig = await igPublish({ file, caption: post.igCaption }); console.log(e.id, 'IG published', e.ig); } catch (x) { console.error(e.id, 'IG', x.message); failed++; }
  }
  save(s);
}
process.exit(failed ? 1 : 0);
