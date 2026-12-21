// Feed posts (non-reel): Instagram 1080x1350 (4:5, single or carousel) + YouTube community image posts.
// Same look as cover style B (promo/covers/cover.js). Templates here; post data in posts-data.js (each post = list of slides: one = single image, more = carousel).
// Render: NODE_PATH=$(npm root -g) node tools/posts.mjs [id,...]  → promo/posts/out/<id>[-N].png
import { ctx, TAU } from '../../src/core/lib.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
import { logo } from '../../src/kit/brand.js';
import { who, txt, brand, halftone, shade } from '../covers/cover.js';

export const W = 1080, H = 1350;
// Text that changes with the post's language (post.lang = 'hi' for the Hindi channel).
const STR = { en: { handle: '@ramayan.retold', swipe: 'SWIPE  ›', comment: 'COMMENT YOUR ANSWER' }, hi: { handle: '@ramayan.retold.hindi', swipe: 'स्वाइप करें  ›', comment: 'कमेंट में जवाब दें' } };
let L = STR.en;
const INK = '#140E1A', CREAM = '#FFF4DC', RED = '#D62839', YEL = '#FFD23F', GOLD = '#FFD36A';

function place(fn, o = {}, dy = -330) { ctx.save(); ctx.translate(0, dy); PL[fn](0, o); ctx.restore(); }
function para(str, x, y, size, col = CREAM, o = {}) {   // wrapped body text, returns y after the last line
  const mw = o.maxW || 900, lh = size * (o.lh || 1.3); ctx.save(); ctx.font = `${o.w || 700} ${size}px Inter`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
  const lines = []; let cur = '';
  for (const w of str.split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > mw && cur) { lines.push(cur); cur = w; } else cur = t; }
  lines.push(cur); lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh)); ctx.restore(); return y + lines.length * lh;
}
function handle(y = H - 60, col = CREAM) { ctx.save(); ctx.font = '900 30px Inter'; ctx.letterSpacing = '2px'; ctx.fillStyle = col; ctx.globalAlpha = 0.85; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(L.handle, W / 2, y); ctx.restore(); ctx.letterSpacing = '0px'; }
function dots(n, i, y = H - 110) { for (let k = 0; k < n; k++) { ctx.beginPath(); ctx.arc(W / 2 + (k - (n - 1) / 2) * 34, y, k === i ? 10 : 7, 0, TAU); ctx.fillStyle = k === i ? GOLD : 'rgba(255,244,220,0.45)'; ctx.fill(); } }
function swipe(y = H - 160) { txt(L.swipe, W - 170, y, 40, GOLD, { stroke: 0.1 }); }
function panel(x, y, w, h, col = 'rgba(14,10,30,0.72)', edge = GOLD) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = edge; ctx.stroke(); ctx.restore(); }

// Each template takes one data object (see posts-data.js). Shared fields:
//   bg: { place, o, dy } scene from src/kit/places.js, or grad: [top, bottom]; dim: overlay alpha; accent: glow / highlight colour
//   cast: [{ c, o, x, y, s, extra }] people (y = head centre); title: [[text, size, colour?]...] big lines; body: small paragraph
const A = (d) => d.accent || GOLD;
function scene(d, dy0) {
  if (d.bg?.place) { place(d.bg.place, d.bg.o || {}, d.bg.dy ?? dy0); ctx.fillStyle = `rgba(14,10,30,${d.dim ?? 0.4})`; ctx.fillRect(0, 0, W, H); }
  else { shade(0, H, ...(d.grad || ['#3A1408', '#0E0610'])); halftone('#000000', 0.22, 0, H); }
}
function cast(d) { (d.cast || []).forEach((p) => who({ c: p.c, o: p.o || {} }, p.x, p.y, p.s, p.extra || {})); }
function title(d, y0, gap) { let y = y0; d.title.forEach(([t, sz, col]) => { const hi = col === 'hi'; txt(t, 540, y, sz, hi ? A(d) : (col || CREAM), { stroke: 0.12, glow: hi ? A(d) : null }); y += gap || sz * 1.05; }); return y; }

// FACT · scene + cast, "SECRET OF THE RAMAYAN" pill, 2-line hook, short explanation.
function fact(d) {
  scene(d, -240); FX.glow(540, 520, 520, A(d), 0.5); cast(d);
  shade(700, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.97)'); brand(540, 90, 0.85);
  FX.pill(d.pill || 'SECRET OF THE RAMAYAN', 540, 800, 40, RED, '#FFFFFF');
  const y = title(d, 905, 115); para(d.body, 540, y + 5, 34, CREAM, { maxW: 900 }); handle(H - 40);
}
// CHARACTER · portrait, name plate, three label rows.
function character(d) {
  shade(0, H, ...(d.grad || ['#3A1408', '#0E0610'])); halftone('#000000', 0.25, 0, 700);
  FX.glow(540, 420, 460, A(d), 0.55); cast(d);
  shade(520, 760, 'rgba(14,6,16,0)', 'rgba(14,6,16,1)'); ctx.fillStyle = '#0E0610'; ctx.fillRect(0, 760, W, H - 760);
  brand(540, 80, 0.8); FX.pill(d.pill || 'MEET THE CHARACTER', 540, 640, 38, RED, '#FFFFFF');
  txt(d.name, 540, 745, 120, A(d), { stroke: 0.12, glow: A(d) });
  d.rows.forEach(([k, v], i) => { const y = 850 + i * 140; panel(70, y, 940, 118); txt(k, 190, y + 59, 40, A(d), { stroke: 0, shadow: false, maxW: 200 }); para(v, 640, y + 59, 32, CREAM, { maxW: 640, lh: 1.2 }); });
  handle(H - 40);
}
// VERSE · scene, giant quote mark, two-line line that hits, short story.
function verse(d) {
  scene(d, -300); FX.glow(540, 520, 500, A(d), 0.45); cast(d); FX.sparkles(540, 380, 260, 0.4, 16, A(d), 0.9);
  shade(640, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.96)'); brand(540, 80, 0.8);
  txt('“', 110, 800, 220, A(d), { stroke: 0, shadow: false });
  const y = title(d, 900, 115); para(d.body, 540, y + 5, 34, CREAM, { maxW: 900 }); handle(H - 40);
}
// QUIZ · yellow question block, a face, four answer tiles. Pairs with a YouTube community poll.
function quiz(d) {
  shade(0, H, ...(d.grad || ['#8E2230', '#1A0608'])); halftone('#000000', 0.22, 500, H); FX.glow(540, 760, 460, A(d), 0.35);
  ctx.save(); ctx.fillStyle = YEL; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 450); ctx.lineTo(0, 510); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(0, 510); ctx.lineTo(W, 450); ctx.stroke(); ctx.restore();
  brand(540, 70, 0.75);
  txt(d.q[0], 540, 200, 104, INK, { stroke: 0, shadow: false }); txt(d.q[1], 540, 320, 92, RED, { stroke: 0, shadow: false });
  cast(d); shade(800, H, 'rgba(26,6,8,0.2)', 'rgba(26,6,8,0.95)');
  d.opts.forEach((v, i) => { const l = 'ABCD'[i], x = 80 + (i % 2) * 470, y = 880 + Math.floor(i / 2) * 170; panel(x, y, 450, 140, 'rgba(20,14,26,0.85)', CREAM);
    ctx.beginPath(); ctx.arc(x + 75, y + 70, 46, 0, TAU); ctx.fillStyle = RED; ctx.fill(); txt(l, x + 75, y + 72, 56, '#FFFFFF', { stroke: 0, shadow: false });
    txt(v, x + 280, y + 72, 72, CREAM, { stroke: 0, shadow: false, maxW: 300 }); });
  txt(L.comment, 540, H - 70, 46, GOLD, { stroke: 0.1 });
}
// CAROUSEL (3 slides): hook → the secret as a list → what it led to + watch the reel.
function hook(d) {
  scene(d, -330); FX.glow(560, 560, 560, A(d), 0.5); cast(d);
  shade(700, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.96)'); brand(540, 80, 0.8);
  title(d, 930, 120); swipe(H - 190); dots(3, 0);
}
function list(d) {
  shade(0, H, ...(d.grad || ['#0E3B44', '#081418'])); halftone('#000000', 0.2, 0, H); FX.glow(540, 420, 420, A(d), 0.4);
  brand(540, 80, 0.8); FX.pill(d.pill || 'THE SECRET', 540, 200, 40, RED, '#FFFFFF');
  const y = title(d, 330, 130); para(d.body, 540, y, 38, CREAM, { maxW: 900 });
  d.rows.forEach((r, i) => { const yy = 730 + i * 110; panel(160, yy, 760, 92); txt('✓', 240, yy + 50, 56, A(d), { stroke: 0, shadow: false }); txt(r.toUpperCase(), 580, yy + 50, 48, CREAM, { stroke: 0, shadow: false, maxW: 560 }); });
  swipe(H - 110); dots(3, 1, H - 50);
}
function cta(d) {
  scene(d, -330); FX.glow(540, 540, 520, A(d), 0.45); cast(d);
  shade(700, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.97)'); brand(540, 80, 0.8);
  const y = title(d, 900, 110); FX.pill(d.pill || 'WATCH THE REEL ON OUR PAGE', 540, y + 20, 38, RED, '#FFFFFF');
  dots(3, 2); handle(H - 40);
}

export const TEMPLATES = { fact, character, verse, quiz, hook, list, cta };
import { POSTS as EN } from './posts-data.js';
import { POSTS_HI } from './posts-data-hi.js';
export const POSTS = { ...EN, ...POSTS_HI };
export function draw(id, i) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); L = STR[POSTS[id].lang || 'en']; const s = POSTS[id].slides[i]; TEMPLATES[s.t](s); }
