// Render episode covers (thumbnails) from promo/covers/ (cover.js styles + episodes.js data) with Playwright.
//   node tools/covers.mjs options ep04          → promo/covers/out/ep04-{A,B,C,D}.png + ep04-options.jpg (side by side, IG grid crop marked)
//   node tools/covers.mjs build B [ep05,ep06]   → promo/covers/out/<ep>.png (+ <ep>-grid.jpg 3:4 crop) for every / listed episode
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [mode = 'options', a1, a2, lang] = process.argv.slice(2);   // lang 'hi' = Hindi covers (promo/covers/episodes-hi.js)
const OUT = path.join(ROOT, 'promo', 'covers', 'out'); fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.otf': 'font/otf', '.ttf': 'font/ttf', '.json': 'application/json' };
const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const browser = await chromium.launch(); const page = await browser.newPage();
page.on('pageerror', (e) => console.error('PAGE', e.message));
await page.goto(`http://127.0.0.1:${srv.address().port}/promo/covers/cover.html`);
await page.waitForFunction(() => window.COVER?.ready, null, { timeout: 20000 });
const png = async (ep, st) => (await page.evaluate(([e, s, l]) => window.COVER.render(e, s, l), [ep, st, lang]));
const save = (f, url) => { fs.writeFileSync(path.join(OUT, f), Buffer.from(url.split(',')[1], 'base64')); console.log('wrote', f); };
// compose images in the page: urls side by side at scale k, optional dashed 3:4 grid-crop lines and labels
const sheet = (urls, labels, crop) => page.evaluate(async ([urls, labels, crop]) => {
  const k = 0.45, w = 1080 * k, h = 1920 * k, pad = 30, top = labels ? 90 : 0, c = document.createElement('canvas');
  c.width = urls.length * (w + pad) + pad; c.height = h + top + pad * 2; const g = c.getContext('2d'); g.fillStyle = '#222'; g.fillRect(0, 0, c.width, c.height);
  for (let i = 0; i < urls.length; i++) {
    const im = new Image(); im.src = urls[i]; await im.decode(); const x = pad + i * (w + pad); g.drawImage(im, x, top + pad, w, h);
    if (crop) { g.setLineDash([14, 10]); g.strokeStyle = '#FFFFFF'; g.lineWidth = 3; g.strokeRect(x, top + pad + 240 * k, w, 1440 * k); g.setLineDash([]); }
    if (labels) { g.fillStyle = '#FFF'; g.font = '900 44px Inter'; g.textAlign = 'center'; g.fillText(labels[i], x + w / 2, 70); }
  }
  return c.toDataURL('image/jpeg', 0.9);
}, [urls, labels, crop]);
const grid = (url) => page.evaluate(async (url) => { const im = new Image(); im.src = url; await im.decode(); const c = document.createElement('canvas'); c.width = 1080; c.height = 1440; c.getContext('2d').drawImage(im, 0, -240); return c.toDataURL('image/jpeg', 0.92); }, url);
if (mode === 'options') {
  const ep = a1 || 'ep04', st = ['A', 'B', 'C', 'D'], urls = [];
  for (const s of st) { const u = await png(ep, s); urls.push(u); save(`${ep}-${s}.png`, u); }
  save(`${ep}-options.jpg`, await sheet(urls, st.map((s, i) => `${s}`), true));
}
if (mode === 'build') {
  const all = await page.evaluate(() => window.COVER.episodes), eps = a2 && a2 !== 'all' ? a2.split(',') : all;
  for (const ep of eps) { const st = a1 || 'B', sf = (st === 'A' ? '' : '-' + st) + (lang ? '-' + lang : ''), u = await png(ep, st); save(`${ep}${sf}.png`, u); save(`${ep}${sf}-grid.jpg`, await grid(u)); }
}
await browser.close(); srv.close();
