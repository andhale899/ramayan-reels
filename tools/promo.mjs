// Render a promo (teaser posts + short clip) from promo/<id>/teaser.js with Playwright (pre-installed in cloud sandboxes).
//   node tools/promo.mjs ep01-teaser stills            → promo/<id>/out/ig.png, yt.png
//   node tools/promo.mjs ep01-teaser frames 0,2,4      → promo/<id>/out/reel-<t>.jpg (review)
//   node tools/promo.mjs ep01-teaser video             → promo/<id>/out/reel.mp4 (with data/mix.wav if present: python3 tools/mix.py promo/<id>)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [id = 'ep01-teaser', mode = 'stills', arg] = process.argv.slice(2);
const OUT = path.join(ROOT, 'promo', id, 'out'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.otf': 'font/otf', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const browser = await chromium.launch(); const page = await browser.newPage();
page.on('pageerror', (e) => console.error('PAGE', e.message));
await page.goto(`http://127.0.0.1:${srv.address().port}/promo/teaser.html?p=${id}`);
await page.waitForFunction(() => window.PROMO?.ready, null, { timeout: 20000 });
const shot = async (fmt, t) => Buffer.from((await page.evaluate(([f, t]) => window.PROMO.render(f, t), [fmt, t])).split(',')[1], 'base64');
if (mode === 'stills') for (const f of ['ig', 'yt']) { fs.writeFileSync(path.join(OUT, f + '.png'), await shot(f, 0)); console.log('wrote', f); }
if (mode === 'frames') for (const t of (arg || '0,2,4,6.5').split(',')) fs.writeFileSync(path.join(OUT, `reel-${t}.jpg`), await shot('reel', +t));
if (mode === 'video') {
  const dur = await page.evaluate(() => window.PROMO.meta.dur), fps = 30, mix = path.join(ROOT, 'promo', id, 'data', 'mix.wav');
  const a = ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-', ...(fs.existsSync(mix) ? ['-i', mix, '-c:a', 'aac', '-b:a', '192k', '-shortest'] : []), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', path.join(OUT, 'reel.mp4')];
  const ff = spawn('ffmpeg', a, { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < dur * fps; i++) { if (!ff.stdin.write(await shot('reel', i / fps))) await new Promise((r) => ff.stdin.once('drain', r)); }
  ff.stdin.end(); await new Promise((r) => ff.on('close', r)); console.log('wrote reel.mp4');
}
await browser.close(); srv.close();
