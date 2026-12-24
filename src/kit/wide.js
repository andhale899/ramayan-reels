// Sets, props and atmosphere for HORIZONTAL videos (1920x1080 stage, script.json "format": "wide"). Pure functions of time t.
// Every set takes o.p = camera travel in px: far layers move less than near ones (parallax). Floor / ground line: G = 905.
// Subtitles sit at y ~1008, so keep faces and hands above ~930. A person stands on the floor with y = stand(s).
//   Sets:  court (o.door 0..1 opens the great doors, o.dim), tapovan (night forest), swarga (o.burn), ksheer (ocean of milk),
//          city (Ayodhya on the Sarayu), chamber (o.night, o.rain, o.light), yajna (o.glow), grounds (archery field)
//   Props: goldCradle, toyHorse, target, diya, tapFire, grassBlade, spearGuard, courtiers, seated(c, x, y, s, o)
//   Air:   embers, petals, motes, rays, rain, lightning, birds, fog, shade (vignette), dim, tear, crackFloor
//   Cards: chapterCard
import { ctx, TAU, clamp, lerp, rnd, eo, eio, eob, seg } from '../core/lib.js';
import * as K from './characters.js';
import * as FX from './fx.js';

export const G = 905, stand = (s, g = G) => g - K.FEET * s;
const X0 = -420, X1 = 2340, Y0 = -320, Y1 = 1400, INK = '#1E1416';
const grad = (y0, y1, ...st) => { const g = ctx.createLinearGradient(0, y0, 0, y1); st.forEach((c, i) => g.addColorStop(i / (st.length - 1), c)); return g; };
const band = (y0, y1, c) => { ctx.fillStyle = c; ctx.fillRect(X0, y0, X1 - X0, y1 - y0); };
const poly = (pts, c, ol = 0) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); if (ol) { ctx.lineWidth = ol; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); } };
const circ = (x, y, r, c, ol = 0) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = c; ctx.fill(); if (ol) { ctx.lineWidth = ol; ctx.strokeStyle = INK; ctx.stroke(); } };
const ell = (x, y, rx, ry, c, ol = 0) => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = c; ctx.fill(); if (ol) { ctx.lineWidth = ol; ctx.strokeStyle = INK; ctx.stroke(); } };
const ln = (x1, y1, x2, y2, w, c) => { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineCap = 'round'; ctx.stroke(); };
const at = (dx, fn) => { ctx.save(); ctx.translate(dx, 0); fn(); ctx.restore(); };
const mod = (a, n) => ((a % n) + n) % n;

// ---------- air ----------
export function embers(t, n = 50, col = '#FFB04A', o = {}) {
  ctx.save();
  for (let i = 0; i < n; i++) { const ph = mod(t * (0.12 + rnd(i) * 0.2) + rnd(i + 5), 1), x = (o.x ?? 960) + (rnd(i + 9) - 0.5) * (o.w ?? 2000) + Math.sin(t * 1.5 + i) * 40, y = (o.y ?? 1080) - ph * (o.h ?? 1050); ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.9; circ(x, y, 2 + rnd(i + 2) * 4, col); }
  ctx.restore();
}
export function petals(t, n = 40, cols = ['#F7A21B', '#F2BE2E', '#E8537A']) {
  for (let i = 0; i < n; i++) { const y = mod(t * (110 + rnd(i) * 90) + rnd(i + 4) * 1300, 1300) - 120, x = rnd(i + 8) * 2200 - 140 + Math.sin(t * 1.4 + i) * 60; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.scale(1, 0.5 + 0.4 * Math.sin(t * 3 + i)); ell(0, 0, 13, 8, cols[i % cols.length]); ctx.restore(); }
}
export function motes(t, n = 40, a = 0.6, col = '#FFF1C8') {
  ctx.save(); for (let i = 0; i < n; i++) { ctx.globalAlpha = a * (0.4 + 0.6 * Math.abs(Math.sin(t * 0.8 + i))); circ(mod(rnd(i) * 2100 + t * (8 + rnd(i + 3) * 16), 2100) - 90, rnd(i + 6) * 950 + Math.sin(t * 0.6 + i) * 24, 2 + rnd(i + 1) * 3, col); } ctx.restore();
}
export function rays(x, y, t, a = 0.25, col = '#FFF1B8', n = 12, len = 1900) {   // turning light rays behind something holy
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.07); ctx.globalAlpha = a; for (let i = 0; i < n; i++) { ctx.rotate(TAU / n); poly([[0, 0], [-len * 0.06, -len], [len * 0.06, -len]], col); } ctx.restore();
}
export function beam(x, w, a = 0.4, col = '#FFF1C8', skew = 260) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; const g = ctx.createLinearGradient(0, -100, 0, G + 40); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,241,200,0.05)'); poly([[x - w * 0.4 + skew, -160], [x + w * 0.4 + skew, -160], [x + w, G + 40], [x - w, G + 40]], g); ctx.restore(); }
export function rain(t, a = 0.4, n = 90) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < n; i++) { const y = mod(t * 1700 + rnd(i) * 1400, 1400) - 200, x = rnd(i + 5) * 2300 - 100 - y * 0.18; ln(x, y, x - 14, y + 70, 2.5, '#CFE0F4'); } ctx.restore(); }
export function lightning(x, seed, a, y1 = 700) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a);
  const pts = []; let px = x; for (let k = 0; k <= 9; k++) { pts.push([px, -120 + (y1 + 120) * k / 9]); px += (rnd(seed + k * 3) - 0.5) * 190; }
  for (const [w, c] of [[34, 'rgba(160,190,255,0.35)'], [14, '#DCE8FF'], [6, '#FFFFFF']]) { ctx.beginPath(); pts.forEach(([a_, b], i) => (i ? ctx.lineTo(a_, b) : ctx.moveTo(a_, b))); ctx.lineWidth = w; ctx.strokeStyle = c; ctx.lineJoin = 'bevel'; ctx.stroke(); }
  for (const k of [3, 5]) { const [bx, by] = pts[k]; ln(bx, by, bx + (rnd(seed + k) - 0.5) * 420, by + 190, 6, '#EAF1FF'); }
  ctx.restore();
}
export function birds(t, x, y, n = 7, col = '#2A2030', s = 1) { for (let i = 0; i < n; i++) { const f = Math.sin(t * 9 + i * 1.3) * 14, bx = x + t * 70 + (i % 2 ? -1 : 1) * Math.ceil(i / 2) * 46 * s, by = y + Math.ceil(i / 2) * 22 * s; ctx.beginPath(); ctx.moveTo(bx - 22 * s, by - f * s); ctx.quadraticCurveTo(bx - 8 * s, by - 8 * s, bx, by); ctx.quadraticCurveTo(bx + 8 * s, by - 8 * s, bx + 22 * s, by - f * s); ctx.lineWidth = 5 * s; ctx.strokeStyle = col; ctx.stroke(); } }
export function fog(t, y, a = 0.3, col = '#FFFFFF') { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 8; i++) { const x = mod(rnd(i) * 2800 + t * (20 + rnd(i + 2) * 26), 2800) - 400; ell(x, y + rnd(i + 5) * 70, 380, 60, col); } ctx.restore(); }
export function shade(a = 0.55, col = '10,5,12') { const g = ctx.createRadialGradient(960, 500, 520, 960, 520, 1250); g.addColorStop(0, `rgba(${col},0)`); g.addColorStop(1, `rgba(${col},${a})`); ctx.fillStyle = g; ctx.fillRect(X0, Y0, X1 - X0, Y1 - Y0); }
export function dim(a, col = '#0A0612') { if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); band(Y0, Y1, col); ctx.restore(); }
export function tear(x, y, u, s = 1) { if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha = Math.min(1, (1 - u) * 3); ctx.translate(x, y + u * u * 150 * s); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -16); ctx.quadraticCurveTo(12, 4, 0, 10); ctx.quadraticCurveTo(-12, 4, 0, -16); ctx.fillStyle = '#BFE6FF'; ctx.fill(); ctx.lineWidth = 2; ctx.strokeStyle = '#5C8FB8'; ctx.stroke(); ctx.restore(); }
/** the floor splits: a jagged glowing gap grows from the middle (u 0..1) */
export function crackFloor(u) {
  if (u <= 0) return; const top = [], bot = [], n = 22;
  for (let k = 0; k <= n; k++) { const v = k / n * 2 - 1, open = clamp(u * 1.5 - Math.abs(v)) * 1.2, x = 960 + v * 1150, j = (rnd(k + 3) - 0.5) * 46; top.push([x, 926 + j - 40 * open]); bot.push([x + 14, 930 + j + 46 * open]); }
  ctx.save(); ctx.shadowColor = '#FF5A1E'; ctx.shadowBlur = 40; poly([...top, ...bot.reverse()], '#160608', 6); ctx.restore(); ctx.beginPath(); top.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = 5; ctx.strokeStyle = '#FF7A2A'; ctx.stroke();
}
/** a wide wall of fire made of many narrow flames (FX.flames stretched wide looks like triangles) */
export function fireLine(x, y, w, h, t, a = 1) { const n = Math.round(w / 210); for (let i = 0; i < n; i++) FX.flames(x + ((i + 0.5) / n - 0.5) * w, y, 270, h * (0.75 + rnd(i + 2) * 0.4), t + i * 1.7, a); }

// ---------- small builders ----------
function cloud(x, y, s, c) { ell(x, y, 150 * s, 52 * s, c); ell(x + 80 * s, y - 34 * s, 95 * s, 60 * s, c); ell(x - 90 * s, y - 14 * s, 85 * s, 44 * s, c); ell(x - 10 * s, y - 50 * s, 80 * s, 55 * s, c); }
function clouds(t, y, c, a = 0.9, n = 7, p = 0, s = 1) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < n; i++) cloud(mod(rnd(i + n) * 2900 + t * (10 + rnd(i) * 18) - p, 2900) - 480, y + rnd(i + 5) * 130, s * (0.7 + rnd(i + 7) * 0.8), c); ctx.restore(); }
function tower(x, base, h, w, c, roof, t, flag) {
  poly([[x - w, base], [x + w, base], [x + w * 0.9, base - h], [x - w * 0.9, base - h]], c); poly([[x + w * 0.3, base], [x + w, base], [x + w * 0.9, base - h], [x + w * 0.27, base - h]], 'rgba(80,30,20,0.16)');
  poly([[x - w * 1.12, base - h], [x + w * 1.12, base - h], [x + w * 1.12, base - h - 16], [x - w * 1.12, base - h - 16]], '#C98E1B');
  ctx.beginPath(); ctx.moveTo(x - w, base - h - 16); ctx.bezierCurveTo(x - w * 1.25, base - h - w * 1.1, x - w * 0.3, base - h - w * 1.3, x, base - h - w * 1.9); ctx.bezierCurveTo(x + w * 0.3, base - h - w * 1.3, x + w * 1.25, base - h - w * 1.1, x + w, base - h - 16); ctx.closePath(); ctx.fillStyle = roof; ctx.fill();
  for (let k = 0; k < Math.floor(h / 90); k++) { ctx.fillStyle = 'rgba(60,20,30,0.55)'; ctx.beginPath(); ctx.roundRect(x - w * 0.24, base - h + 34 + k * 90, w * 0.48, 44, [w * 0.24, w * 0.24, 0, 0]); ctx.fill(); }
  if (flag) { const ty = base - h - w * 1.9; ln(x, ty, x, ty - 58, 4, '#7A4E1C'); poly([[x, ty - 58], [x + 52, ty - 46 + Math.sin(t * 5 + x) * 8], [x, ty - 28]], '#E8541C'); }
}
export function treeW(x, y, s, c, trunk) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); poly([[-24, 0], [24, 0], [13, -260], [-13, -260]], trunk); [[0, -330, 130], [-95, -270, 100], [98, -280, 104], [0, -420, 98]].forEach(([a, b, r], i) => circ(a, b, r, c[i % c.length])); ctx.restore(); }
export function diya(x, y, s = 1, t = 0) { FX.glow(x, y - 26 * s, 110 * s * (1 + Math.sin(t * 9 + x) * 0.08), '#FFB84D', 0.55); poly([[x - 32 * s, y - 14 * s], [x + 32 * s, y - 14 * s], [x + 18 * s, y + 6 * s], [x - 18 * s, y + 6 * s]], '#B8642F', 3); const f = 1 + Math.sin(t * 13 + x) * 0.14; ctx.beginPath(); ctx.moveTo(x - 8 * s, y - 14 * s); ctx.quadraticCurveTo(x - 10 * s, y - 34 * s, x + Math.sin(t * 7) * 3, y - 58 * s * f); ctx.quadraticCurveTo(x + 11 * s, y - 32 * s, x + 8 * s, y - 14 * s); ctx.fillStyle = '#FFD43B'; ctx.fill(); }
const lampPost = (x, y, h, t) => { ln(x, y, x, y - h, 12, '#B98316'); ell(x, y, 44, 12, '#B98316', 3); diya(x, y - h, 1.15, t); };
function lampHang(x, y0, y, t) { const a = Math.sin(t * 1.3 + x) * 0.03; ctx.save(); ctx.translate(x, y0); ctx.rotate(a); ln(0, 0, 0, y - y0, 4, '#8A5A1C'); FX.glow(0, y - y0 + 10, 130, '#FFC65A', 0.5); ell(0, y - y0 + 14, 34, 24, '#F2B632', 3); poly([[-9, y - y0 - 6], [9, y - y0 - 6], [0, y - y0 - 38]], '#FFE9A0'); ctx.restore(); }

// ---------- sets ----------
/** Dasharatha's hall. Throne dais on the right (x 1430), great doors on the left (x 330). */
export function court(t, o = {}) {
  const p = o.p || 0, door = o.door ?? 0;
  band(Y0, G - 60, grad(0, 850, '#6E2A22', '#B5673A', '#E3B06A'));
  at(-p * 0.25, () => {   // far wall: arches open to the evening sky and the city
    for (let k = 0; k < 7; k++) { const x = -160 + k * 390; ctx.save(); ctx.beginPath(); ctx.moveTo(x - 120, 800); ctx.lineTo(x - 120, 380); ctx.quadraticCurveTo(x - 110, 270, x, 215); ctx.quadraticCurveTo(x + 110, 270, x + 120, 380); ctx.lineTo(x + 120, 800); ctx.closePath(); ctx.lineWidth = 34; ctx.strokeStyle = '#C98E1B'; ctx.stroke(); ctx.lineWidth = 18; ctx.strokeStyle = '#8E2E22'; ctx.stroke(); ctx.clip(); ctx.fillStyle = grad(220, 800, '#7FB4DA', '#FBD9A0'); ctx.fillRect(x - 130, 200, 260, 620); tower(x - 50, 800, 150, 34, '#D9A878', '#C97A3A', t); tower(x + 55, 800, 220, 40, '#E6BC8A', '#D98E3A', t, k % 2); ctx.restore(); }
  });
  if (o.doors !== false) at(-p * 0.45, () => {   // the great doors swing open and let the light in
    const x = 330, w = 215, e = eio(clamp(door));
    ctx.fillStyle = '#7A3A1C'; ctx.fillRect(x - w - 46, 130, 2 * w + 92, 740); ctx.fillStyle = '#C98E1B'; ctx.fillRect(x - w - 46, 130, 2 * w + 92, 26); ctx.fillStyle = grad(150, 870, '#FFF6D8', '#FFD98A'); ctx.fillRect(x - w, 160, 2 * w, 705);
    if (o.inDoor) o.inDoor(x);
    for (const sd of [-1, 1]) { const ww = w * (1 - 0.86 * e), xx = x + sd * w; poly([[xx, 160], [xx - sd * ww, 160 + 46 * e], [xx - sd * ww, 865 - 30 * e], [xx, 865]], '#8E4A22', 6); for (let k = 0; k < 4; k++) for (let j = 0; j < 2; j++) circ(xx - sd * ww * (0.3 + j * 0.4), 260 + k * 165, 13 * (1 - 0.6 * e), '#F2B632', 2); }
  });
  band(G - 62, Y1, grad(G - 62, 1150, '#C98A54', '#7A3E2A'));   // polished floor with receding tiles
  ctx.save(); ctx.globalAlpha = 0.2; for (let k = -14; k <= 14; k++) ln(960 + k * 90 - p * 0.6, G - 60, 960 + k * 330 - p * 1.2, 1300, 4, '#FFE8C0'); for (const y of [870, 912, 980, 1085]) ln(X0, y, X1, y, 3, '#FFE8C0'); ctx.restore();
  poly([[X0, 896], [X1, 896], [X1, 985], [X0, 985]], '#A81E30'); band(896, 903, '#F2B632'); band(976, 985, '#F2B632');   // carpet
  if (door > 0 && o.doors !== false) { ctx.save(); ctx.globalAlpha = 0.5 * door; poly([[330 - p * 0.45 - 200, 865], [330 - p * 0.45 + 200, 865], [1150, 1200], [-100, 1200]], '#FFE9B0'); ctx.restore(); }
  at(-p * 0.6, () => {
    if (o.throne !== false) { const x = o.throneX ?? 1430; poly([[x - 330, G], [x + 330, G], [x + 285, G - 48], [x - 285, G - 48]], '#D9A24A', 5); poly([[x - 270, G - 48], [x + 270, G - 48], [x + 235, G - 92], [x - 235, G - 92]], '#F0C468', 5); poly([[x - 135, G - 92], [x + 135, G - 92], [x + 135, G - 330], [x - 135, G - 330]], '#9C1C2E', 5); poly([[x - 175, G - 330], [x + 175, G - 330], [x + 130, G - 590], [x, G - 700], [x - 130, G - 590]], '#F2B632', 6); poly([[x - 130, G - 330], [x + 130, G - 330], [x + 96, G - 560], [x, G - 650], [x - 96, G - 560]], '#B8283C'); circ(x, G - 560, 26, '#FFE08A', 4); for (const sd of [-1, 1]) { poly([[x + sd * 150, G - 92], [x + sd * 205, G - 92], [x + sd * 205, G - 260], [x + sd * 150, G - 260]], '#E0A12A', 5); circ(x + sd * 178, G - 284, 30, '#F2B632', 5); } }
    for (let k = 0; k < 6; k++) { const x = -260 + k * 480; ctx.fillStyle = grad(0, 1, '#8E3A26', '#8E3A26'); ctx.fillRect(x - 38, -40, 76, G); ctx.fillStyle = '#B4553A'; ctx.fillRect(x - 38, -40, 26, G); ctx.fillStyle = '#E8B84A'; for (const y of [70, 420, 800]) ctx.fillRect(x - 50, y, 100, 28); poly([[x - 80, 10], [x + 80, 10], [x + 50, 76], [x - 50, 76]], '#E8B84A'); }
    for (let k = 0; k < 5; k++) { const x = -20 + k * 480; ctx.beginPath(); ctx.moveTo(x - 200, 0); ctx.quadraticCurveTo(x, 210 + Math.sin(t * 1.2 + k) * 10, x + 200, 0); ctx.closePath(); ctx.fillStyle = k % 2 ? '#C8283C' : '#D9691C'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = '#F2B632'; ctx.stroke(); lampHang(x, 60, 250, t); }
  });
  dim(o.dim || 0, o.dimCol || '#12060E');
}
/** Deep forest at night where Ravan does his penance. */
export function tapovan(t, o = {}) {
  const p = o.p || 0, day = o.day ?? 0;
  band(Y0, 900, grad(-100, 860, '#0B0A2A', '#2A1E52', '#7A3450')); if (day > 0) { ctx.save(); ctx.globalAlpha = day; band(Y0, 900, grad(-100, 860, '#F2A25A', '#F9C98A', '#FBE6B0')); ctx.restore(); }
  for (let i = 0; i < 80; i++) circ(rnd(i) * 2300 - 190, rnd(i + 3) * 560, 1.5 + rnd(i + 6) * 2.6 * (0.6 + 0.4 * Math.sin(t * 3 + i)), `rgba(255,248,224,${1 - day})`);
  const a = o.orbit ?? 0.35; for (const [k, c, r] of [[0, '#F6F1DC', 70], [Math.PI, '#FFD36B', 84]]) { const an = Math.PI * 1.5 + a + k; if (Math.sin(an) < 0.2) { const x = 960 + Math.cos(an) * 760, y = 760 + Math.sin(an) * 620; FX.glow(x, y, r * 3.2, c, 0.35); circ(x, y, r, c); } }
  at(-p * 0.15, () => { poly([[X0, 780], [-60, 560], [220, 700], [520, 470], [830, 690], [1160, 520], [1460, 700], [1760, 500], [2060, 660], [X1, 560], [X1, 900], [X0, 900]], '#221A40'); });
  at(-p * 0.35, () => { for (let i = 0; i < 13; i++) treeW(-300 + i * 215 + rnd(i) * 70, 850, 0.95 + rnd(i + 4) * 0.35, ['#1B2340', '#172038'], '#120E22'); });
  band(815, Y1, grad(815, 1150, '#2A2A3E', '#14121F'));
  at(-p * 0.8, () => { for (const [x, s] of [[-40, 2.1], [1960, 2.25]]) { treeW(x, 960, s, ['#0E1224', '#0B0E1E'], '#0A0814'); } for (let i = 0; i < 9; i++) { const x = rnd(i + 30) * 2300 - 200; ell(x, 940 + rnd(i) * 60, 60 + rnd(i + 2) * 60, 26, '#191728'); } });
  fog(t, 800, 0.1, '#A9A0D8');
}
/** Indra's heaven. o.burn 0..1 turns it into a burning battlefield. */
export function swarga(t, o = {}) {
  const p = o.p || 0, b = o.burn || 0;
  band(Y0, Y1, grad(-150, 950, '#3C4AA8', '#A07AD0', '#FFCF8A')); if (b) { ctx.save(); ctx.globalAlpha = b; band(Y0, Y1, grad(-150, 950, '#22081C', '#7A1626', '#FF7A2A')); ctx.restore(); }
  rays(960, 640, t, 0.12, b > 0.5 ? '#FF9A4A' : '#FFF1B8');
  const g1 = b > 0.5 ? '#A8602A' : '#F2C04A', g2 = b > 0.5 ? '#8A3A1E' : '#E2A22A', rf = b > 0.5 ? '#C2481E' : '#FFE08A';
  at(-p * 0.25, () => { for (const [x, h, w] of [[120, 260, 54], [330, 360, 64], [560, 300, 58], [780, 460, 78], [1010, 560, 96], [1250, 440, 76], [1470, 320, 60], [1690, 390, 66], [1900, 250, 52]]) tower(x, 800, h, w, x % 3 ? g1 : g2, rf, t, true); });
  if (b) at(-p * 0.25, () => { for (const x of [330, 780, 1250, 1690]) FX.flames(x, 560, 190, 330 * b, t + x, 0.9); });
  clouds(t, 640, b > 0.5 ? '#C4644A' : '#FFE9C4', 0.95, 9, p * 0.5, 1.3); clouds(t * 1.4, 800, b > 0.5 ? '#8E3A3A' : '#FFFFFF', 1, 10, p * 0.9, 1.5); band(880, Y1, b > 0.5 ? grad(880, 1100, '#7A2E34', '#3A1220') : grad(880, 1100, '#FFFFFF', '#E6CFA0'));
}
/** The ocean of milk. */
export function ksheer(t, o = {}) {
  band(Y0, 620, grad(-150, 620, '#0C0A32', '#2C2A86', '#8C92E4'));
  for (let i = 0; i < 130; i++) circ(rnd(i) * 2400 - 240, rnd(i + 3) * 590, 1.4 + rnd(i + 6) * 3.2 * (0.7 + 0.3 * Math.sin(t * 3 + i)), '#FFF8E8');
  ctx.save(); ctx.globalAlpha = 0.22; for (let i = 0; i < 26; i++) ell(rnd(i + 50) * 2100 - 90, 140 + rnd(i + 51) * 220 + Math.sin(rnd(i + 50) * 5) * 90, 150, 24, i % 2 ? '#B9A6FF' : '#7FC4FF'); ctx.restore();
  FX.glow(o.gx ?? 960, 470, 760, '#FFF3C8', 0.4); rays(o.gx ?? 960, 480, t, 0.09);
  band(620, Y1, grad(620, 1100, '#EFF4FF', '#B9CCF2', '#7E9BDC'));
  for (let r = 0; r < 10; r++) { const y = 640 + r * r * 5 + r * 14; ctx.lineWidth = 3 + r * 0.8; ctx.strokeStyle = `rgba(255,255,255,${0.85 - r * 0.05})`; ctx.beginPath(); for (let x = X0; x <= X1; x += 60) { const yy = y + Math.sin(x * 0.012 + t * (1 + r * 0.12) + r * 2) * (4 + r * 1.6); x === X0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
}
/** Ayodhya on the Sarayu at sunrise (o.dusk for evening). */
export function city(t, o = {}) {
  const p = o.p || 0;
  band(Y0, 700, o.dusk ? grad(-100, 700, '#3A2A6A', '#C8586A', '#FFC07A') : grad(-100, 700, '#5FB0E4', '#BFE4F0', '#FFE6B4'));
  FX.glow(1380 - p * 0.05, 470, 420, '#FFF1B0', 0.8); circ(1380 - p * 0.05, 470, 74, '#FFF6D0'); clouds(t, 110, '#FFFFFF', 0.8, 7, p * 0.08);
  at(-p * 0.12, () => poly([[X0, 640], [0, 520], [380, 610], [760, 500], [1150, 600], [1620, 490], [2000, 590], [X1, 520], [X1, 720], [X0, 720]], o.dusk ? '#6A4A86' : '#8FB8C8'));
  at(-p * 0.3, () => { for (let i = 0; i < 17; i++) tower(-340 + i * 165, 715, 100 + rnd(i) * 150, 38 + rnd(i + 2) * 16, i % 2 ? '#E9C79A' : '#DDB080', i % 3 ? '#D98A3A' : '#E8B84A', t, i % 4 === 0); });
  at(-p * 0.55, () => { for (const [x, h, w] of [[60, 230, 66], [330, 330, 80], [640, 270, 70], [980, 470, 118], [1320, 290, 76], [1640, 350, 84], [1950, 240, 66]]) tower(x, 770, h, w, '#F6DDB2', '#F2B632', t, true); ctx.fillStyle = '#EBCB98'; ctx.fillRect(X0, 700, X1 - X0 + 400, 72); for (let k = 0; k < 40; k++) { ctx.fillStyle = '#F6DDB2'; ctx.fillRect(X0 + k * 80, 680, 44, 24); } for (let k = 0; k < 4; k++) { ctx.fillStyle = k % 2 ? '#D9B27E' : '#E8C896'; ctx.fillRect(X0, 772 + k * 14, X1 - X0 + 400, 14); } });
  band(828, Y1, grad(828, 1120, '#7FC0DC', '#2F6E9E')); FX.glow(1380 - p * 0.05, 900, 300, '#FFF1B0', 0.4);
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 34; i++) { const y = 845 + rnd(i) * 230, x = mod(rnd(i + 4) * 2700 + t * 46 - p * 0.9, 2700) - 380; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, 60 + (y - 840) * 0.5, 4 + (y - 840) * 0.012); } ctx.restore();
  for (const [bx, by, s, v] of [[520, 890, 0.8, 26], [1500, 960, 1.15, -34]]) at(bx + t * v - p * 0.9, () => { const y = by + Math.sin(t * 1.6 + bx) * 5; ctx.save(); ctx.translate(0, y); ctx.scale(s * Math.sign(v), s); poly([[-150, -20], [170, -34], [120, 26], [-110, 26]], '#7A4322', 5); ln(0, -20, 0, -210, 8, '#5A3018'); poly([[6, -205], [110, -120], [6, -46]], '#F4EDE0', 4); poly([[-6, -190], [-80, -110], [-6, -46]], '#E8742C', 4); ctx.restore(); });
  birds(t, 160 - p * 0.2, 230, 9, '#3A3048');
}
/** Queens' chamber. o.night, o.rain, o.light 0..1 = morning sun pouring in. */
export function chamber(t, o = {}) {
  const p = o.p || 0, n = o.night, L = o.light || 0;
  band(Y0, G - 40, n ? grad(0, 860, '#1E1638', '#3A2450', '#5A3054') : grad(0, 860, '#C98A78', '#E9B79A', '#F6D8B0'));
  at(-p * 0.25, () => { ctx.save(); ctx.globalAlpha = 0.14; for (let r = 0; r < 10; r++) for (let c = 0; c < 24; c++) { const x = -380 + c * 112 + (r % 2) * 56, y = 40 + r * 84; poly([[x, y - 24], [x + 16, y], [x, y + 24], [x - 16, y]], n ? '#F2B632' : '#A8402E'); } ctx.restore();
    for (const wx of [260, 960, 1660]) { ctx.save(); ctx.beginPath(); ctx.moveTo(wx - 170, 730); ctx.lineTo(wx - 170, 330); ctx.quadraticCurveTo(wx - 150, 190, wx, 120); ctx.quadraticCurveTo(wx + 150, 190, wx + 170, 330); ctx.lineTo(wx + 170, 730); ctx.closePath(); ctx.lineWidth = 34; ctx.strokeStyle = '#B98316'; ctx.stroke(); ctx.clip(); ctx.fillStyle = n ? grad(120, 730, '#0A0E30', '#26407A') : grad(120, 730, '#FFD98A', '#FFF4D0'); ctx.fillRect(wx - 200, 100, 400, 650); if (n) { circ(wx + 30, 300, 46, wx === 960 ? '#EEF2FF' : 'rgba(0,0,0,0)'); tower(wx - 80, 740, 120, 36, '#1A2250', '#24306A', t); tower(wx + 80, 740, 190, 44, '#1A2250', '#24306A', t); if (o.rain) { ctx.translate(wx - 960, 0); rain(t, 0.55, 90); } } else { FX.glow(wx, 420, 330, '#FFFFFF', 0.8); } ctx.restore(); for (const k of [-60, 60]) ln(wx + k, 170, wx + k, 730, 8, '#B98316'); ctx.fillStyle = '#C98E1B'; ctx.fillRect(wx - 205, 728, 410, 28); } });
  band(G - 45, Y1, n ? grad(G - 45, 1120, '#4A2A3E', '#1E1224') : grad(G - 45, 1120, '#B46A48', '#7A3A2C')); ell(960 - p * 0.6, 965, 760, 82, n ? '#5A1E38' : '#A8283A'); ell(960 - p * 0.6, 965, 690, 68, n ? '#7A3A3E' : '#F0CE8A'); ell(960 - p * 0.6, 965, 650, 60, n ? '#5A1E38' : '#A8283A');
  if (L > 0) for (const wx of [260, 960, 1660]) beam(wx - 60, 190, 0.42 * L, '#FFF3C4', 180);
  at(-p * 0.6, () => { for (const wx of [-60, 610, 1310, 1980]) { const sw = Math.sin(t * 1.5 + wx) * 26 + (o.wind || 0) * 60; ctx.beginPath(); ctx.moveTo(wx - 86, 0); ctx.lineTo(wx + 86, 0); ctx.bezierCurveTo(wx + 60, 300, wx + 30 + sw, 520, wx + 74 + sw * 1.6, 850); ctx.lineTo(wx - 60 + sw * 1.4, 860); ctx.bezierCurveTo(wx - 20 + sw, 520, wx - 60, 300, wx - 86, 0); ctx.fillStyle = n ? '#6A1E3A' : '#C8283C'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = n ? '#8E5A1C' : '#F2B632'; ctx.stroke(); } });
  if (o.lamps !== false) { lampPost(150 - p * 0.8, 930, 330, t); lampPost(1780 - p * 0.8, 930, 330, t); }
}
/** The great fire ritual: pavilion, garlands, chanting sages on both sides. Fire goes at x 960. */
export function yajna(t, o = {}) {
  const gl = o.glow ?? 0.6, p = o.p || 0;
  band(Y0, 870, grad(-100, 860, '#1E1238', '#5A2440', '#C8562E'));
  at(-p * 0.2, () => { for (let i = 0; i < 60; i++) circ(rnd(i) * 2300 - 190, rnd(i + 3) * 420, 2, '#FFE8C0'); for (const [x, h, w] of [[100, 240, 60], [420, 320, 70], [1500, 330, 72], [1820, 250, 60]]) tower(x, 840, h, w, '#5A2A3E', '#8E4A2A', t, true); });
  band(840, Y1, grad(840, 1120, '#B87A4A', '#5E2E22'));
  FX.glow(960, 700, 900, '#FF8A2A', 0.5 * gl * (1 + Math.sin(t * 11) * 0.05));
  at(-p * 0.5, () => { for (const x of [90, 560, 1360, 1830]) { ctx.fillStyle = '#7A4420'; ctx.fillRect(x - 26, 60, 52, 830); for (let k = 0; k < 7; k++) for (const sd of [-1, 1]) poly([[x, 130 + k * 108], [x + sd * 88, 196 + k * 108 + Math.sin(t * 2 + k) * 7], [x + sd * 26, 160 + k * 108]], k % 2 ? '#3E8E5A' : '#56A96C'); } poly([[-420, -320], [2340, -320], [2340, 70], [-420, 70]], '#D9561C'); for (let k = 0; k < 24; k++) poly([[-400 + k * 116, 68], [-284 + k * 116, 68], [-342 + k * 116, 168 + Math.sin(t * 2 + k) * 7]], k % 2 ? '#F2B632' : '#B8202E'); for (const [a, b] of [[90, 560], [560, 1360], [1360, 1830]]) { ctx.beginPath(); ctx.moveTo(a, 150); ctx.quadraticCurveTo((a + b) / 2, b - a > 600 ? 330 : 360, b, 150); ctx.lineWidth = 24; ctx.strokeStyle = '#F7A21B'; ctx.setLineDash([20, 7]); ctx.stroke(); ctx.setLineDash([]); } });
  ctx.save(); ctx.translate(960, 950); ctx.scale(1, 0.2); for (const [r, c] of [[620, '#F4E3C3'], [560, '#B8202E'], [500, '#F4E3C3'], [410, '#F2B632'], [350, '#8E2E22']]) circ(0, 0, r, c); for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); poly([[0, -420], [46, -540], [-46, -540]], '#3E8E5A'); } ctx.restore();
}
/** Archery ground behind the palace, morning. */
export function grounds(t, o = {}) {
  const p = o.p || 0;
  band(Y0, 760, o.dusk ? grad(-100, 760, '#5A3A7A', '#E8745A', '#FFD08A') : grad(-100, 760, '#6CBCEA', '#CBEAF2', '#FFF0CC')); if (o.dusk) { FX.glow(960, 640, 520, '#FFE8A0', 0.8); circ(960, 640, 110, '#FFF0C0'); } clouds(t, 90, o.dusk ? '#FFC8A0' : '#FFFFFF', 0.85, 7, p * 0.1);
  at(-p * 0.25, () => { for (const [x, h, w] of [[200, 200, 56], [470, 290, 70], [760, 380, 90], [1060, 260, 66], [1700, 220, 58]]) tower(x, 760, h, w, o.dusk ? '#C98A72' : '#F2D8AC', '#E8A83A', t, true); });
  at(-p * 0.45, () => { for (let i = 0; i < 12; i++) treeW(-320 + i * 240 + rnd(i) * 60, 800, 0.5 + rnd(i + 1) * 0.16, o.dusk ? ['#4A5A4A', '#3E4E44'] : ['#4FA36A', '#3E8E5A', '#66B87A'], '#6A4428'); });
  band(755, Y1, o.dusk ? grad(785, 1120, '#8A7A4A', '#4A4030') : grad(785, 1120, '#9CCB6E', '#5E9A4E')); poly([[X0, 900], [X1, 880], [X1, 985], [X0, 1000]], o.dusk ? '#A8784E' : '#DDBB84');
  at(-p, () => { for (let i = 0; i < 22; i++) { const x = rnd(i + 11) * 2700 - 300, y = 1000 + rnd(i) * 90, w = Math.sin(t * 2 + i) * 6; poly([[x - 16, y], [x - 6 + w, y - 38], [x, y], [x + 8 + w, y - 44], [x + 16, y]], o.dusk ? '#3E3A28' : '#4E8A42'); } });
}

// ---------- props ----------
/** golden cradle on a stand. rock = radians, kids: how many babies (0 = heart-breakingly empty) */
export function goldCradle(x, y, s = 1, rock = 0, kids = 0, t = 0, glow = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glow) FX.glow(0, -190, 520, '#FFE9A8', 0.6 * glow);
  for (const sd of [-1, 1]) { ln(sd * 300, 0, sd * 250, -430, 22, INK); ln(sd * 300, 0, sd * 250, -430, 14, '#C98E1B'); ln(sd * 200, 0, sd * 250, -430, 22, INK); ln(sd * 200, 0, sd * 250, -430, 14, '#A8741A'); circ(sd * 250, -440, 20, '#F2B632', 4); }
  ln(-250, -430, 250, -430, 20, INK); ln(-250, -430, 250, -430, 12, '#E0A12A');
  for (let k = -2; k <= 2; k++) { ln(k * 80, -424, k * 80, -392 + Math.sin(t * 2 + k) * 3, 3, '#F2B632'); circ(k * 80 + Math.sin(t * 2 + k) * 4, -384, 9, k % 2 ? '#E8537A' : '#4FB0D8', 2); }   // little hanging beads
  ctx.translate(0, -430); ctx.rotate(rock); for (const sd of [-1, 1]) ln(sd * 205, 0, sd * 205, 190, 6, '#F2B632'); ctx.translate(0, 430);
  poly([[-232, -262], [-196, -310], [-180, -240]], '#F2B632', 4); poly([[232, -262], [196, -310], [180, -240]], '#F2B632', 4);
  ell(0, -236, 212, 40, '#7A1E2E', 5); ell(0, -232, 190, 30, '#F6E6C8');
  if (!kids) { ell(-105, -244, 62, 20, '#FFFFFF', 3); }   // only the pillow
  const cols = [['#F2BE2E', '#7FA6DC'], ['#2F8A5A', '#DCA97E'], ['#E8742C', '#E6B48A'], ['#7A3A9A', '#E8BC92']];
  for (let i = 0; i < 4; i++) { const k = clamp(kids - i); if (k > 0) { ctx.save(); ctx.translate(-135 + i * 90, -190); const e = eob(k); ctx.scale(e, e); K.baby(0, 0, 0.6, cols[i][0], cols[i][1], t + i); ctx.restore(); } }
  ctx.beginPath(); ctx.moveTo(-226, -240); ctx.bezierCurveTo(-216, -90, -130, -70, 0, -70); ctx.bezierCurveTo(130, -70, 216, -90, 226, -240); ctx.quadraticCurveTo(0, -176, -226, -240); ctx.closePath(); ctx.fillStyle = grad(-240, -70, '#FFDC7A', '#C98E1B'); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke();
  for (let k = -3; k <= 3; k++) { circ(k * 52, -146 + Math.abs(k) * -8, 11, k % 2 ? '#B8202E' : '#2F8FC0', 3); } circ(0, -112, 17, '#FFE9A8', 4);
  ctx.restore();
}
export function toyHorse(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const w of [-36, 36]) circ(w, -10, 12, '#7A4322', 3); poly([[-54, -18], [54, -18], [54, -28], [-54, -28]], '#C8283C', 3); poly([[-40, -30], [-46, -78], [16, -80], [34, -124], [66, -112], [58, -92], [40, -88], [34, -30], [22, -30], [16, -56], [-24, -56], [-28, -30]], '#E8A83A', 4); poly([[20, -84], [30, -128], [40, -120], [30, -84]], '#7A1E2E', 2); circ(48, -108, 3, INK); ctx.restore(); }
export function target(x, y, s = 1, arrows = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ln(-60, 0, -14, -190, 14, '#6A4428'); ln(60, 0, 14, -190, 14, '#6A4428'); [[96, '#F4E3C3'], [74, '#C8283C'], [50, '#F4E3C3'], [26, '#F2B632']].forEach(([r, c], i) => ell(0, -230, r * 0.62, r, c, i ? 2 : 5)); for (let i = 0; i < arrows; i++) K.arrow(-4 - (i % 2) * 8, -230 + (i - 1) * 16, 0.02, 0.62); ctx.restore(); }
export function tapFire(x, y, s, t, k = 1) { FX.glow(x, y - 120 * s, 520 * s * k, '#FF8A2A', 0.6 * k); for (let i = 0; i < 9; i++) { const a = i / 8 * Math.PI; ell(x - Math.cos(a) * 150 * s, y + Math.sin(a) * 22 * s, 34 * s, 22 * s, '#4A4458', 3); } for (const r of [-0.3, 0.3]) { ctx.save(); ctx.translate(x, y - 14 * s); ctx.rotate(r); ln(-110 * s, 0, 110 * s, 0, 26 * s, '#3A2014'); ctx.restore(); } FX.flames(x, y - 6 * s, 260 * s, 420 * s * k, t, 1); FX.flames(x, y - 4 * s, 170 * s, 280 * s * k, t + 2, 0.9); }
export function grassBlade(x, y, s = 1, rot = 0, col = '#9BD05A') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-4, 90); ctx.quadraticCurveTo(-26, 0, 14, -110); ctx.quadraticCurveTo(6, 0, 8, 90); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2E4A1C'; ctx.stroke(); ctx.restore(); }
export function spearGuard(x, s, t, flip) { K.hero({ ...K.HUNTER, lower: '#8E2230', lowerDark: '#6A1822', stole: '#2F6E5A', armor: true, quiver: false, band: '#F2B632' }, { x, y: stand(s), s, t, flip, armR: [0.75, 1.1], mouth: 'flat', eyes: 'n', holdR: (hx, hy) => { ln(hx, hy - 420, hx, hy + 330, 13, '#7A4E2C'); poly([[hx - 20, hy - 410], [hx, hy - 500], [hx + 20, hy - 410]], '#D8DEE8', 4); } }); }
const LORDS = [K.INDRA, { ...K.KUBERA, skin: '#C08A62', shade: '#A06E4A', mustache: K.P.hair }, { ...K.DASHARATHA, lower: '#2B6A9A', lowerDark: '#1E4E74' }, K.BHAGIRATHA, { ...K.JANAKA, lower: '#C9862A', lowerDark: '#9A6418' }].map((c) => ({ ...c, hair: 'hcrown' }));
/** rows of ministers and nobles; o.react 0..1 = shock (they lean back, eyes wide) */
export function courtiers(xs, s, t, o = {}) { xs.forEach((x, i) => { const r = o.react || 0; K.hero(LORDS[(i + (o.seed || 0)) % 5], { x: x + (x < 960 ? -1 : 1) * r * 18, y: stand(s) + Math.sin(t * 1.6 + i) * 2, s, t: t + i, flip: x > 960, armR: r > 0.5 ? [0.7, 1.9] : [0.45, -2.4], armL: r > 0.5 ? [-0.6, -1.9] : [-0.45, 2.4], eyes: r > 0.3 ? 'wide' : blink(t + i * 1.7), mouth: r > 0.5 ? 'o' : 'flat', look: 0.5, brow: r > 0.3 ? 0.9 : 0 }); }); }
/** cross-legged figure: upper body from the cast + a folded lap. x, y = where the seat touches the ground */
export function seated(c, x, y, s, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x - 1400, y - 1500, 2800, 1500 - 62 * s); ctx.clip(); K.hero(c, { x, y: y - 78 * s, s, armR: [0.55, 1.0 - 1.5], armL: [-0.55, 0.5], ...o }); ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 10, -96); ctx.bezierCurveTo(sd * 120, -120, sd * 250, -70, sd * 216, -18); ctx.bezierCurveTo(sd * 170, 12, sd * 20, 6, -sd * 60, -8); ctx.closePath(); ctx.fillStyle = sd > 0 ? c.lower : c.lowerDark; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); } ell(-70, -10, 44, 17, c.shade, 5); ell(66, -8, 46, 18, c.skin, 5); ctx.restore();
}

// ---------- acting ----------
export const blink = (t, base = 'n') => (mod(t, 3.3) < 0.13 ? 'closed' : base);
/** mouth while speaking between a and b (seconds): opens and shuts, else the rest shape */
export const talk = (t, a, b, rest = 'flat', loud = false) => (t >= a && t <= b ? (Math.sin(t * 21) + Math.sin(t * 13.7) > 0.1 ? (loud ? 'shout' : 'o') : 'flat') : rest);

// ---------- cards ----------
export function mandala(x, y, r, t, col = '#E8B84A', a = 1) { ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.strokeStyle = col; for (const [k, n, sp] of [[1, 24, 0.06], [0.74, 16, -0.09], [0.48, 12, 0.13]]) { ctx.save(); ctx.rotate(t * sp); ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(0, 0, r * k, 0, TAU); ctx.stroke(); for (let i = 0; i < n; i++) { ctx.rotate(TAU / n); ctx.beginPath(); ctx.moveTo(0, -r * k); ctx.quadraticCurveTo(r * 0.09, -r * k * 1.1, 0, -r * k * 1.2); ctx.quadraticCurveTo(-r * 0.09, -r * k * 1.1, 0, -r * k); ctx.stroke(); } ctx.restore(); } ctx.restore(); }
export function chapterCard(lt, d, num, title, t) {
  band(Y0, Y1, grad(0, 1080, '#2A0A18', '#5A1226', '#2A0A18')); const k = eo(clamp(lt / 0.7));
  FX.glow(960, 500, 800, '#E8742C', 0.35); mandala(960, 500, 330 + 90 * k + lt * 14, t * 3, '#E8B84A', 0.5 * k); embers(t, 40, '#FFC65A');
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.globalAlpha = k; ctx.font = '900 46px Inter'; ctx.fillStyle = '#F2B632'; ctx.fillText(num, 960, 392 - (1 - k) * 20); ctx.restore();
  for (const sd of [-1, 1]) { ln(960 + sd * 130, 392, 960 + sd * (130 + 300 * k), 392, 4, '#E8B84A'); circ(960 + sd * (140 + 300 * k), 392, 8, '#F2B632'); }
  FX.glowText(title, 960, 520, 128, '#FFD76A', 0.86 + 0.14 * eob(clamp((lt - 0.12) / 0.5)) + lt * 0.012);
  diya(960, 700, 1.4 * k, t); shade(0.6);
}
