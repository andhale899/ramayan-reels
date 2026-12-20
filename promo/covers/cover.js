// Episode covers (thumbnails) for IG reel cover + YT Shorts, 1080x1920. Four styles, same data (promo/covers/episodes.js).
// Instagram's profile grid shows the middle 3:4 (y 240..1680), so all text and faces stay inside that band.
import { ctx, TAU } from '../../src/core/lib.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
import { logo } from '../../src/kit/brand.js';

const W = 1080, H = 1920, INK = '#140E1A', CREAM = '#FFF4DC', RED = '#D62839', YEL = '#FFD23F';
const HEAD = 432;   // local y of a person's head centre above the feet (kid 0.2)

export function who(h, x, headY, s, extra = {}) {   // draw cast member h with its head centre at (x, headY)
  const o = { ...h.o, ...extra }; if (typeof o.armR === 'string') o.armR = K.ARM[o.armR];
  K.hero(K[h.c], { t: 0, armR: K.ARM.down, ...o, x, y: headY + HEAD * s, s });
}
export function txt(str, x, y, size, fill, o = {}) {   // heavy outlined comic text, shrinks to fit maxW
  ctx.save(); ctx.font = `900 ${size}px Inter`; ctx.letterSpacing = (o.ls || 0) + 'px';
  const mw = o.maxW || 980, w = ctx.measureText(str).width; if (w > mw) { size *= mw / w; ctx.font = `900 ${size}px Inter`; }
  ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  if (o.shadow !== false) { ctx.fillStyle = INK; ctx.fillText(str, size * 0.06, size * 0.08); }
  if (o.stroke !== 0) { ctx.lineWidth = size * (o.stroke || 0.2); ctx.strokeStyle = o.strokeCol || INK; ctx.strokeText(str, 0, 0); }
  if (o.glow) { ctx.shadowColor = o.glow; ctx.shadowBlur = size * 0.4; }
  ctx.fillStyle = fill; ctx.fillText(str, 0, 0); ctx.restore(); ctx.letterSpacing = '0px';
}
export function brand(x, y, s = 1, dark = true) {   // logo + RAMAYAN RETOLD pill
  ctx.save(); ctx.font = `900 ${34 * s}px Inter`; ctx.letterSpacing = `${2 * s}px`;
  const w = ctx.measureText('RAMAYAN RETOLD').width + 110 * s;
  ctx.fillStyle = dark ? 'rgba(20,14,26,0.72)' : 'rgba(255,244,220,0.9)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 36 * s, w, 72 * s, 36 * s); ctx.fill();
  logo(x - w / 2 + 38 * s, y, 0.6 * s); ctx.fillStyle = dark ? CREAM : INK; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('RAMAYAN RETOLD', x - w / 2 + 80 * s, y + 2 * s);
  ctx.restore(); ctx.letterSpacing = '0px';
}
function epBadge(x, y, n, r = 92, bg = RED) {   // round "EP 4" sticker
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.12);
  ctx.beginPath(); ctx.arc(8, 10, r, 0, TAU); ctx.fillStyle = INK; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = bg; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = CREAM; ctx.stroke();
  ctx.fillStyle = CREAM; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `900 ${r * 0.36}px Inter`; ctx.fillText('EP', 0, -r * 0.36); ctx.font = `900 ${r * 0.85}px Inter`; ctx.fillText(String(n), 0, r * 0.22);
  ctx.restore();
}
export function rays(cx, cy, n, c1, c2, rot = 0) {   // comic sunburst
  ctx.save(); ctx.fillStyle = c1; ctx.fillRect(0, 0, W, H); ctx.fillStyle = c2;
  for (let i = 0; i < n; i++) { const a = rot + i / n * TAU, b = a + TAU / n / 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 3000, cy + Math.sin(a) * 3000); ctx.lineTo(cx + Math.cos(b) * 3000, cy + Math.sin(b) * 3000); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
export function halftone(col, a, y0 = 0, y1 = H) {   // comic dot screen
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
  for (let y = y0; y < y1; y += 26) for (let x = (y / 26) % 2 ? 13 : 0; x < W; x += 26) { const r = 3 + 5 * ((y - y0) / (y1 - y0)); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
  ctx.restore();
}
export function shade(y0, y1, c0, c1) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, y0, W, y1 - y0); }

// A · COMIC BURST: red/saffron sunburst, giant face close-up, tilted yellow title, EP sticker.
function comic(e) {
  rays(540, 1180, 28, '#E8742C', RED, 0.05);
  halftone('#7A1020', 0.35, 1000, H);
  FX.glow(540, 1180, 520, e.accent, 0.55);
  who(e.hero, 540, 1120, 2.7);
  shade(1500, H, 'rgba(20,14,26,0)', 'rgba(20,14,26,0.85)');
  e.words.forEach((w, i) => txt(w, 540, 420 + i * 150, 150, i === e.hi ? YEL : CREAM, { rot: -0.06, stroke: 0.24 }));
  epBadge(150, 1530, e.n);
  brand(620, 1560, 0.95);
}

// B · CINEMATIC: the episode's place at dusk, teacher + hero, glowing gold title in the lower third.
function cinematic(e) {
  ctx.save(); ctx.translate(0, -60); PL[e.place](0, { mood: e.mood, hut: false, ...(e.po || {}) }); ctx.restore();
  ctx.fillStyle = 'rgba(14,10,30,0.45)'; ctx.fillRect(0, 0, W, H);
  FX.glow(560, 760, 620, e.accent, 0.5);
  if (e.side) who(e.side, 300, 640, 1.35, { look: 0.6 });
  who(e.hero, 720, 820, 1.75, { flip: true, look: 0.3 });
  FX.sparkles(500, 470, 260, 0.3, 18, e.accent, 0.9);
  shade(1050, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.95)');
  FX.pill(e.pill || (e.n >= 25 ? 'SECRETS OF THE RAMAYAN' : 'EPISODE ' + e.n), 540, 1270, 46, RED, '#FFFFFF');  // EP25+: standalone, no number (PR 58)
  e.words.forEach((w, i) => txt(w, 540, 1420 + i * 135, 140, i === e.hi ? e.accent : CREAM, { stroke: 0.12, glow: i === e.hi ? e.accent : null }));
  brand(540, 340, 0.9);
}

// C · QUESTION BAR: flat yellow headline block on top, dramatic face below, red arrow linking them.
function question(e) {
  shade(0, H, e.bg[0], e.bg[1]);
  halftone('#000000', 0.22, 760, H);
  FX.glow(540, 1230, 560, e.accent, 0.45);
  who(e.hero, 560, 1200, 2.5);
  ctx.save(); ctx.fillStyle = YEL; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 690); ctx.lineTo(0, 770); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 14; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(0, 770); ctx.lineTo(W, 690); ctx.stroke(); ctx.restore();
  e.words.forEach((w, i) => txt(w + (i === e.words.length - 1 ? '?' : ''), 540, 400 + i * 150, 150, i === e.hi ? RED : INK, { stroke: 0, shadow: false }));
  ctx.save(); ctx.strokeStyle = RED; ctx.fillStyle = RED; ctx.lineWidth = 26; ctx.lineCap = 'round';   // arrow from title to face
  ctx.beginPath(); ctx.moveTo(900, 640); ctx.quadraticCurveTo(990, 860, 820, 1000); ctx.stroke();
  ctx.translate(820, 1000); ctx.rotate(2.4); ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(-30, -40); ctx.lineTo(-30, 40); ctx.closePath(); ctx.fill(); ctx.restore();
  epBadge(160, 1560, e.n, 84);
  brand(640, 1590, 0.9);
}

// D · BIG NUMBER: dark poster, giant gold outlined episode number behind the hero, clean title below.
function number(e) {
  shade(0, H, '#1A1030', '#08060E');
  ctx.save(); ctx.font = '900 1150px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineWidth = 16; ctx.strokeStyle = e.accent; ctx.globalAlpha = 0.9; ctx.strokeText(String(e.n), 330, 760); ctx.globalAlpha = 0.12; ctx.fillStyle = e.accent; ctx.fillText(String(e.n), 330, 760); ctx.restore();
  FX.glow(540, 760, 480, e.accent, 0.35);
  who(e.hero, 660, 720, 1.9);
  shade(1100, H, 'rgba(8,6,14,0)', 'rgba(8,6,14,1)');
  e.words.forEach((w, i) => txt(w, 540, 1350 + i * 140, 140, i === e.hi ? e.accent : '#FFFFFF', { stroke: 0, shadow: false, ls: 2 }));
  const ly = 1350 + e.words.length * 140 - 40; ctx.fillStyle = e.accent; ctx.fillRect(390, ly, 300, 12);
  ctx.save(); ctx.strokeStyle = e.accent; ctx.lineWidth = 6; ctx.strokeRect(40, 260, W - 80, 1400); ctx.restore();
  brand(540, 330, 0.85);
}

export const STYLES = { A: comic, B: cinematic, C: question, D: number };
export const STYLE_NAMES = { A: 'Comic burst', B: 'Cinematic', C: 'Question bar', D: 'Big number' };
export function draw(e, style) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  STYLES[style](e);
}
