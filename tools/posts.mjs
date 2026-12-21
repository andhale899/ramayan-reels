// Render feed posts (IG 4:5 + YT community images) from promo/posts/posts.js with Playwright.
//   NODE_PATH=$(npm root -g) node tools/posts.mjs            → every post
//   NODE_PATH=$(npm root -g) node tools/posts.mjs p4-quiz     → listed ids (comma separated)
// Output: promo/posts/out/<id>.png, carousels <id>-1.png, -2.png ... (+ <id>-sheet.jpg preview of all samples)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'promo', 'posts', 'out'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.otf': 'font/otf', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const browser = await chromium.launch(); const page = await browser.newPage();
page.on('pageerror', (e) => console.error('PAGE', e.message)); page.on('console', (m) => m.type() === 'error' && console.error('CONSOLE', m.text()));
await page.goto(`http://127.0.0.1:${srv.address().port}/promo/posts/post.html`);
await page.waitForFunction(() => window.POST?.ready, null, { timeout: 20000 });
const all = await page.evaluate(() => window.POST.posts), ids = process.argv[2] ? process.argv[2].split(',') : Object.keys(all);
for (const id of ids) for (let i = 0; i < all[id]; i++) {
  const u = await page.evaluate(([a, b]) => window.POST.render(a, b), [id, i]), f = all[id] > 1 ? `${id}-${i + 1}.png` : `${id}.png`;
  fs.writeFileSync(path.join(OUT, f), Buffer.from(u.split(',')[1], 'base64')); console.log('wrote', f);
}
await browser.close(); srv.close();
