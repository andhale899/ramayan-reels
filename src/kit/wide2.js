// More sets and props for HORIZONTAL videos: the road to Mithila (forests, river, Himalaya, ashram, Janaka's hall, wedding, storm).
// Same rules as wide.js (1920x1080 stage, floor line G = 905, o.p = camera travel). Props below "ported" come from the vertical episodes.
import { ctx, TAU, clamp, lerp, rnd, eo, eio, eob, seg } from '../core/lib.js';
import * as K from './characters.js';
import * as FX from './fx.js';
import * as S from './wide.js';
const { ARM } = K, BLU = '#3BC4FF', VIO = '#8A4DFF';
const X0 = -420, X1 = 2340, Y0 = -320, Y1 = 1400, G = S.G;
const grad = (y0, y1, ...st) => { const g = ctx.createLinearGradient(0, y0, 0, y1); st.forEach((c, i) => g.addColorStop(i / (st.length - 1), c)); return g; };
const band = (y0, y1, c) => { ctx.fillStyle = c; ctx.fillRect(X0, y0, X1 - X0, y1 - y0); };
const poly = (pts, c) => { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = c; ctx.fill(); };
const circ = (x, y, r, c) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fillStyle = c; ctx.fill(); };
const at = (dx, fn) => { ctx.save(); ctx.translate(dx, 0); fn(); ctx.restore(); };
const mod = (a, n) => ((a % n) + n) % n;
export const fill = (c) => band(Y0, Y1, c);
/** drain the colour out of everything drawn so far (k 1 = grey) */
export function drain(k, col = '#6E6A66', a = 0.3) { if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = k; band(Y0, Y1, '#808080'); ctx.restore(); ctx.save(); ctx.globalAlpha = a * k; band(Y0, Y1, col); ctx.restore(); }
export function tint(col, a) { ctx.save(); ctx.globalCompositeOperation = 'color'; ctx.globalAlpha = a; band(Y0, Y1, col); ctx.restore(); }

// ---------- sets ----------
function trunk(x, base, s, col) { ctx.save(); ctx.translate(x, base); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineCap = 'round'; for (const [a, b, c, d, w] of [[0, 0, 6, -330, 44], [4, -230, -110, -420, 20], [6, -300, 100, -470, 22], [-60, -340, -70, -460, 10], [70, -420, 150, -450, 10], [6, -330, -10, -520, 16]]) { ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); } ctx.restore(); }
/** forest by day. o.dead 0..1 = Tataka's silent forest, o.dusk, o.hut = x of a hermitage hut */
export function vana(t, o = {}) {
  const p = o.p || 0, d = o.dead || 0;
  band(Y0, 900, d ? grad(-100, 880, '#0E1A22', '#24383A', '#5A6A4A') : o.dusk ? grad(-100, 860, '#5A3A7A', '#E8745A', '#FFD08A') : grad(-100, 860, '#6CBCEA', '#CBEAF2', '#FFF3D0'));
  FX.glow(1350, 330, 520, d ? '#A8B070' : '#FFF6D0', d ? 0.25 : 0.7); if (!d) S.rays(1350, 250, t, 0.08);
  at(-p * 0.15, () => poly([[X0, 800], [-100, 560], [240, 690], [600, 500], [940, 680], [1300, 530], [1680, 690], [2060, 540], [X1, 640], [X1, 900], [X0, 900]], d ? '#1E2E32' : o.dusk ? '#7A5A86' : '#9CC8C0'));
  at(-p * 0.35, () => { for (let i = 0; i < 13; i++) { const x = -330 + i * 225 + rnd(i) * 70, s = 0.8 + rnd(i + 4) * 0.4; d ? trunk(x, 850, s, '#17242A') : S.treeW(x, 850, s, o.dusk ? ['#4A5A4A', '#3E4E44'] : ['#5FB07A', '#4FA36A', '#74C088'], '#6A4428'); } });
  band(812, Y1, d ? grad(812, 1120, '#3A4438', '#12180F') : o.dusk ? grad(812, 1120, '#7A7A4A', '#3E4030') : grad(812, 1120, '#8EC46A', '#4E8A42')); poly([[X0, 905], [X1, 880], [X1, 985], [X0, 1010]], d ? '#4A4636' : '#D2B27C');
  if (o.hut != null) at(o.hut - p * 0.6, () => hut(t));
  at(-p * 0.9, () => { for (const x of [-60, 1980]) d ? trunk(x, 980, 2.1, '#0A1216') : S.treeW(x, 970, 1.9, o.dusk ? ['#2E3A34', '#26302C'] : ['#2F7A4E', '#286A44'], '#4A2E1C'); for (let i = 0; i < 26; i++) { const x = rnd(i + 11) * 2700 - 300, y = 1010 + rnd(i) * 80, w = Math.sin(t * 2 + i) * 6; poly([[x - 16, y], [x - 6 + w, y - 40], [x, y], [x + 8 + w, y - 48], [x + 16, y]], d ? '#0E1610' : '#3E7A38'); if (!d && i % 3 === 0) circ(x + w, y - 44, 8, ['#F2BE2E', '#E8537A', '#FFFFFF'][i % 9 / 3 | 0]); } });
  if (d) S.fog(t, 860, 0.16 * d, '#B8C8B0');
}
function hut(t) { poly([[-170, 890], [170, 890], [150, 660], [-150, 660]], '#B98A54'); for (let k = -3; k <= 3; k++) { ctx.strokeStyle = 'rgba(80,45,20,0.45)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(k * 44, 664); ctx.lineTo(k * 48, 888); ctx.stroke(); } ctx.fillStyle = '#3E2416'; ctx.beginPath(); ctx.roundRect(-46, 730, 92, 160, [46, 46, 0, 0]); ctx.fill(); poly([[-230, 672], [230, 672], [90, 520], [0, 490], [-90, 520]], '#D9A94E'); poly([[-230, 672], [230, 672], [215, 650], [-215, 650]], '#A87A2E'); }
/** a broad river between green hills. o.dawn, o.dusk, o.night (stars, milky way) ; the near bank is at y 930+ */
export function river(t, o = {}) {
  const p = o.p || 0, n = o.night;
  band(Y0, 720, n ? grad(-100, 700, '#0A0E30', '#26346A', '#5A6AA0') : o.dusk ? grad(-100, 700, '#4A3A7A', '#E0705A', '#FFD08A') : o.dawn ? grad(-100, 700, '#4A78B8', '#F2A890', '#FFE6B0') : grad(-100, 700, '#5FB0E4', '#CDEBF6', '#FFF6DC'));
  if (n) for (let i = 0; i < 110; i++) circ(rnd(i) * 2300 - 190, rnd(i + 3) * 560, 1.4 + rnd(i + 6) * 2.6 * (0.7 + 0.3 * Math.sin(t * 3 + i)), '#FFF8E8'); else { FX.glow(1300, 560, 480, '#FFF1B0', 0.8); circ(1300, 560, 80, '#FFF8DC'); }
  at(-p * 0.12, () => poly([[X0, 660], [0, 420], [330, 590], [700, 380], [1080, 600], [1500, 430], [1900, 600], [X1, 470], [X1, 740], [X0, 740]], n ? '#1E2A5A' : o.dusk || o.dawn ? '#8A6A96' : '#8FB8C8'));
  at(-p * 0.3, () => { for (let i = 0; i < 18; i++) S.treeW(-360 + i * 160 + rnd(i) * 50, 742, 0.34 + rnd(i + 1) * 0.14, n ? ['#16264A', '#1A2E50'] : o.dusk ? ['#5A5A4A', '#4A4E44'] : ['#4FA36A', '#3E8E5A'], '#4A3420'); });
  band(735, Y1, n ? grad(735, 1100, '#3A5A9A', '#14204A') : o.dusk || o.dawn ? grad(735, 1100, '#F2B08A', '#4A6A9A') : grad(735, 1100, '#A8DCEC', '#2F86B8'));
  ctx.save(); ctx.globalAlpha = 0.5; for (let i = 0; i < 46; i++) { const y = 750 + rnd(i) * 200, x = mod(rnd(i + 4) * 2700 + t * (50 + (y - 740) * 0.5) - p * 0.7, 2700) - 380; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(x, y, 50 + (y - 740) * 0.7, 3 + (y - 740) * 0.02); } ctx.restore();
  if (o.bank !== false) at(-p, () => { ctx.beginPath(); ctx.moveTo(X0 - 200, 930); for (let x = X0 - 200; x <= X1 + 900; x += 60) ctx.lineTo(x, 918 + Math.sin(x * 0.01) * 12); ctx.lineTo(X1 + 900, Y1); ctx.lineTo(X0 - 200, Y1); ctx.closePath(); ctx.fillStyle = n ? '#141C30' : o.dusk || o.dawn ? '#7A6048' : '#7EB25E'; ctx.fill(); for (let i = 0; i < 24; i++) { const x = rnd(i + 21) * 3000 - 300, w = Math.sin(t * 1.8 + i) * 10; ctx.strokeStyle = n ? '#0A1020' : '#3E6A38'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(x, 960); ctx.quadraticCurveTo(x, 880, x + w, 830 + rnd(i) * 50); ctx.stroke(); } });
}
/** night sky for vigils and weapons. o.red 0..1 = the sixth night */
export function night(t, o = {}) {
  const r = o.red || 0, p = o.p || 0; band(Y0, Y1, grad(-100, 950, '#0E0830', '#2E1E72', '#6A3A9A')); if (r) { ctx.save(); ctx.globalAlpha = r; band(Y0, Y1, grad(-100, 950, '#22040E', '#8E1620', '#F2622A')); ctx.restore(); }
  for (let i = 0; i < 130; i++) circ(rnd(i) * 2400 - 240, rnd(i + 3) * 780, 1.4 + rnd(i + 6) * 3 * (0.6 + 0.4 * Math.sin(t * 3 + i)), `rgba(255,248,232,${1 - r * 0.8})`);
  at(-p * 0.2, () => poly([[X0, 860], [-60, 700], [260, 800], [600, 660], [980, 800], [1380, 680], [1760, 800], [2100, 690], [X1, 760], [X1, Y1], [X0, Y1]], r > 0.5 ? '#3A0C18' : '#1A1248')); band(875, Y1, r > 0.5 ? '#22080E' : '#100A2C');
}
export function stormTop(t, a = 0.9, col = ['#1C0C14', '#2E1220']) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 17; i++) circ(-300 + i * 160 + Math.sin(t * 0.8 + i) * 34, 20 + (i % 3) * 46 + Math.sin(t * 1.3 + i * 2) * 14, 190, col[i % 2]); ctx.restore(); }
/** Himalaya under a blue sky */
export function himal(t, o = {}) {
  const p = o.p || 0; band(Y0, Y1, o.dark ? grad(-150, 950, '#20284A', '#5A78A8', '#B8D4E8') : grad(-150, 950, '#3F8AD0', '#A8D8F4', '#F4FBFF'));
  at(-p * 0.1, () => { for (const [x, h, w, c] of [[60, 620, 560, '#9DB2CE'], [1880, 680, 600, '#9DB2CE'], [560, 480, 480, '#8EA6C6'], [1390, 520, 520, '#8EA6C6']]) peak(x, 960, h, w, '#FFFFFF', c); });
  ctx.save(); ctx.globalAlpha = 0.8; for (let i = 0; i < 9; i++) { const x = mod(rnd(i) * 2900 + t * 22 - p * 0.4, 2900) - 480, y = 700 + rnd(i + 5) * 130; for (const [dx, dy, r] of [[0, 0, 70], [90, -30, 90], [190, 0, 70]]) circ(x + dx, y + dy, r, '#FFFFFF'); } ctx.restore(); band(890, Y1, grad(890, 1100, '#EAF4FA', '#A8C4DA'));
}
/** ploughed field at sunrise */
export function field(t, o = {}) {
  const p = o.p || 0; band(Y0, 760, grad(-100, 760, '#7AA8D8', '#F8C89A', '#FFE6B4')); FX.glow(1340, 640, 460, '#FFF1B0', 0.9); circ(1340, 640, 92, '#FFF6D0');
  at(-p * 0.2, () => { for (let i = 0; i < 12; i++) S.treeW(-300 + i * 240 + rnd(i) * 80, 765, 0.38 + rnd(i + 2) * 0.12, ['#6A8E4A', '#5E7A3E'], '#4A3A24'); });
  band(755, Y1, '#6A4A2E'); for (let i = 0; i < 11; i++) { const y = 762 + i * i * 4 + i * 8; ctx.fillStyle = i % 2 ? '#573C25' : '#80593A'; ctx.fillRect(X0, y, X1 - X0, 9 + i * 4); ctx.fillStyle = '#3E2A1A'; ctx.fillRect(X0, y + 9 + i * 4, X1 - X0, 3 + i * 0.6); }
}
/** Janaka's hall in Mithila: the palace hall in cool marble and green */
export function sabha(t, o = {}) { S.court(t, { doors: false, throne: false, ...o, dim: 0 }); tint('#5AA88A', 0.38); S.dim(o.dim || 0); }
/** wedding canopy, holy fire at x 960 */
export function mandap(t, o = {}) {
  const p = o.p || 0; band(Y0, Y1, grad(0, 1000, '#5A1230', '#B02A3E', '#F2B86A')); FX.glow(960, 640, 900, '#FFD98A', 0.55);
  at(-p * 0.3, () => { for (let k = 0; k < 9; k++) { const x = -260 + k * 300; ctx.beginPath(); ctx.moveTo(x, -20); ctx.quadraticCurveTo(x + 150, 260 + Math.sin(t + k) * 8, x + 300, -20); ctx.closePath(); ctx.fillStyle = k % 2 ? '#D9561C' : '#C8283C'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#F2B632'; ctx.stroke(); } });
  for (const x of [250, 1670]) { ctx.fillStyle = '#C98E1B'; ctx.fillRect(x - 28, 130, 56, 790); for (let k = 0; k < 16; k++) circ(x + Math.sin(k * 0.9 + t) * 26, 150 + k * 50, 19, k % 2 ? '#F7A21B' : '#F2BE2E'); }
  poly([[180, 150], [1740, 150], [1560, 30], [960, -60], [360, 30]], '#8E1E30'); for (let k = 0; k < 20; k++) poly([[180 + k * 78, 148], [258 + k * 78, 148], [219 + k * 78, 214 + Math.sin(t * 2 + k) * 6]], k % 2 ? '#F2B632' : '#E8742C');
  band(890, Y1, grad(890, 1120, '#B8603A', '#5A2420')); ctx.save(); ctx.translate(960, 965); ctx.scale(1, 0.18); for (const [r, c] of [[760, '#F4E3C3'], [690, '#C8283C'], [620, '#F2B632'], [540, '#8E2230']]) circ(0, 0, r, c); ctx.restore();
}
/** the road home in a black storm */
export function storm(t, o = {}) {
  const p = o.p || 0; band(Y0, 900, grad(-100, 880, '#0E0C18', '#3A3048', '#B0642E')); stormTop(t, 0.95, ['#16121E', '#241E30']);
  at(-p * 0.3, () => { for (let i = 0; i < 9; i++) { const x = -300 + i * 330 + rnd(i) * 80, b = 0.12 + 0.1 * Math.sin(t * 5 + i); ctx.save(); ctx.translate(x, 860); ctx.rotate(b); S.treeW(0, 0, 0.8 + rnd(i) * 0.4, ['#1E2622', '#18201C'], '#120E10'); ctx.restore(); } });
  band(845, Y1, grad(845, 1120, '#5A4030', '#1E1512')); for (let i = 0; i < 9; i++) FX.smoke(mod(rnd(i) * 2800 + t * (420 + i * 40), 2800) - 440, 860 + (i % 3) * 60, 230, 1, '#8A6A4A', 0.22);
}
export function ashFall(t, a = 1, n = 60) { ctx.save(); for (let i = 0; i < n; i++) { ctx.globalAlpha = a * (0.35 + 0.4 * rnd(i + 7)); circ(mod(rnd(i + 5) * 2300 + Math.sin(t * 0.8 + i) * 40 + t * 30, 2300) - 180, mod(rnd(i + 90) * 1300 + t * (50 + (i % 5) * 18), 1300) - 100, 3 + rnd(i + 11) * 6, i % 3 ? '#C9C4BE' : '#8F8A86'); } ctx.restore(); }
/** soft wisps of light: waiting souls. u 0..1 lifts them to the sky */
export function souls(t, u = 0, n = 26, y = 880) { for (let i = 0; i < n; i++) { const x = 60 + rnd(i) * 1800 + Math.sin(t * 1.3 + i) * 40, yy = y - rnd(i + 3) * 160 - u * (700 + rnd(i + 5) * 600) + Math.sin(t * 2 + i) * 14; FX.glow(x, yy, 60 + 40 * u, '#BFE6FF', 0.6); circ(x, yy, 9, '#FFFFFF'); ctx.save(); ctx.globalAlpha = 0.45; poly([[x - 8, yy], [x + 8, yy], [x + Math.sin(t * 3 + i) * 14, yy + 60]], '#DDF2FF'); ctx.restore(); } }
export function palmLeaf(x, y, s, k, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#E8CC8A'; ctx.beginPath(); ctx.roundRect(-420, -60, 840, 120, 26); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#8A6A34'; ctx.stroke(); circ(-250, 0, 9, '#8A6A34'); circ(250, 0, 9, '#8A6A34'); ctx.lineWidth = 6; ctx.strokeStyle = '#4A2A14'; for (let i = 0; i < 26 * k; i++) { const r = i / 13 | 0, xx = -210 + (i % 13) * 33, yy = -24 + r * 42; ctx.beginPath(); ctx.moveTo(xx - 13, yy); ctx.lineTo(xx + 14, yy); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + (rnd(i) - 0.5) * 26, yy + 12, xx, yy + 24); ctx.stroke(); } ctx.restore(); }

// ---------- ported from the vertical episodes ----------
export const KAPILA = { ...K.GAUTAMA, stole: '#E8A12E', stoleDark: '#B87A1C' };
export const BEAUTY = { ...K.URMILA, saree: '#2F8A8A', sareeDark: '#1E6A6A', blouse: '#F2B632' };
/** from ep06-divine-weapons */
export function face(x, y, r, k = 1, mood = 'smile') {   // a glowing little face: white eyes, dark pupils, calm mouth
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp(k);
  for (const sx of [-1, 1]) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(sx * r * 0.42, 0, r * 0.26, r * (mood === 'closed' ? 0.07 : 0.2), 0, 0, TAU); ctx.fill(); if (mood !== 'closed') { ctx.fillStyle = '#1A0F3A'; ctx.beginPath(); ctx.arc(sx * r * 0.42, 0, r * 0.1, 0, TAU); ctx.fill(); } }
  ctx.strokeStyle = '#1A0F3A'; ctx.lineWidth = Math.max(3, r * 0.07); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, r * 0.35, r * 0.28, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.restore();
}
/** from ep06-divine-weapons */
export function hands(x, y, s, fold) {   // two small hands: apart at the sides -> pressed together (namaste)
  for (const sx of [-1, 1]) { const hx = x + sx * lerp(95, 12, fold) * s, hy = y + lerp(40, -10, fold) * s; ctx.strokeStyle = '#F2C79A'; ctx.lineWidth = 12 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + sx * 55 * s, y + 70 * s); ctx.lineTo(hx, hy); ctx.stroke(); ctx.fillStyle = '#F2C79A'; ctx.beginPath(); ctx.ellipse(hx, hy, 15 * s, 22 * s, sx * lerp(0.3, 0, fold), 0, TAU); ctx.fill(); }
}
/** from ep06-divine-weapons */
export function astra(x, y, s, t, kind, o = {}) {
  const k = o.k ?? 1, fold = o.fold ?? 0, col = o.tint || (kind === 'vajra' ? BLU : kind === 'brahma' ? '#FFE08A' : kind === 'chakra' ? '#FFB84D' : VIO);
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + (o.ph || 0)) * 10 * s); ctx.scale(s * (0.6 + 0.4 * eob(k)), s * (0.6 + 0.4 * eob(k))); ctx.rotate((o.rot || 0) + 0.25 * (o.bow || 0));
  FX.glow(0, 0, 230, col, 0.55 * k); FX.glow(0, 0, 120, '#FFFFFF', 0.3 * k);
  ctx.globalAlpha = clamp(k * 1.4);
  const fillG = (c1, c2) => { const g = ctx.createLinearGradient(0, -120, 0, 120); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; };
  if (kind === 'chakra') {
    ctx.save(); ctx.rotate(t * 1.2); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.fillStyle = '#FFD580'; ctx.beginPath(); ctx.moveTo(-12, -92); ctx.lineTo(12, -92); ctx.lineTo(0, -142); ctx.fill(); } ctx.restore();
    ctx.fillStyle = '#D98B1E'; ctx.beginPath(); ctx.arc(0, 0, 96, 0, TAU); ctx.fill(); ctx.fillStyle = fillG('#FFF1B8', '#FFB84D'); ctx.beginPath(); ctx.arc(0, 0, 80, 0, TAU); ctx.fill();
  } else if (kind === 'vajra') {
    ctx.fillStyle = fillG('#E8F8FF', col); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 18, -60); ctx.quadraticCurveTo(sx * 90, -120, sx * 40, -190); ctx.quadraticCurveTo(sx * 20, -120, sx * 6, -100); ctx.fill(); ctx.beginPath(); ctx.moveTo(sx * 18, 60); ctx.quadraticCurveTo(sx * 90, 120, sx * 40, 190); ctx.quadraticCurveTo(sx * 20, 120, sx * 6, 100); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(26, -70); ctx.lineTo(26, 70); ctx.lineTo(0, 200); ctx.lineTo(-26, 70); ctx.lineTo(-26, -70); ctx.fill();
    ctx.fillStyle = fillG('#FFFFFF', '#8FD8FF'); ctx.beginPath(); ctx.arc(0, 0, 74, 0, TAU); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 8; ctx.stroke();
  } else if (kind === 'brahma') {
    ctx.fillStyle = fillG('#FFF8D8', '#FFC94D'); ctx.beginPath(); ctx.moveTo(0, -240); ctx.lineTo(70, -40); ctx.lineTo(40, 170); ctx.lineTo(-40, 170); ctx.lineTo(-70, -40); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; for (const a of [-0.5, 0, 0.5]) { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(18, -240); ctx.lineTo(-18, -240); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill();
  } else if (kind === 'trident') {
    ctx.strokeStyle = VIO; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(0, -150); ctx.moveTo(-60, -100); ctx.quadraticCurveTo(-60, -170, -50, -200); ctx.moveTo(60, -100); ctx.quadraticCurveTo(60, -170, 50, -200); ctx.moveTo(0, -150); ctx.lineTo(0, -230); ctx.stroke();
    ctx.strokeStyle = '#E8D4FF'; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = fillG('#EAD9FF', VIO); ctx.beginPath(); ctx.arc(0, 0, 66, 0, TAU); ctx.fill();
  } else {   // mace
    ctx.strokeStyle = '#B98316'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(0, -80); ctx.stroke();
    ctx.fillStyle = fillG('#FFE08A', '#D98B1E'); ctx.beginPath(); ctx.arc(0, -50, 82, 0, TAU); ctx.fill();
  }
  face(0, kind === 'mace' ? -50 : 0, kind === 'vajra' ? 52 : 58, k, o.mood || 'smile');
  hands(0, 20, 1, fold);
  ctx.restore();
}
/** from ep08-ganga-falls */
export function waterfall(x, y0, y1, w, t, k = 1) {
  const yy = lerp(y0, y1, k); if (yy <= y0) return;
  const g = ctx.createLinearGradient(0, y0, 0, yy); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#BFE6FA');
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w / 2, y0); ctx.lineTo(x + w / 2, y0); ctx.lineTo(x + w * 0.55, yy); ctx.lineTo(x - w * 0.55, yy); ctx.fill();
  ctx.strokeStyle = 'rgba(70,150,215,0.55)'; ctx.lineWidth = 7;
  for (let i = 0; i < 9; i++) { const sx = x + (i - 4) * w / 9.5; for (let j = 0; j < 6; j++) { const yb = y0 + ((t * 900 + j * 320 + i * 97) % 1900); if (yb > yy - 90) continue; ctx.beginPath(); ctx.moveTo(sx, yb); ctx.lineTo(sx, Math.min(yb + 130, yy)); ctx.stroke(); } }
  ctx.restore();
}
/** from ep08-ganga-falls */
export function splash(x, y, r, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 16; i++) { const an = -Math.PI * (0.05 + 0.9 * (i / 15)), rr = r * (0.5 + 0.5 * rnd(i)), px = x + Math.cos(an) * rr * (0.7 + 0.3 * Math.sin(t * 8 + i)), py = y + Math.sin(an) * rr * 0.8; ctx.fillStyle = i % 2 ? '#FFFFFF' : '#CFEFFF'; ctx.beginPath(); ctx.arc(px, py, 22 + 24 * rnd(i + 4), 0, TAU); ctx.fill(); }
  ctx.restore();
}
/** from ep08-ganga-falls */
export function peak(cx, base, h, w, snow = '#FFFFFF', col = '#7C94B4') {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - w, base); ctx.lineTo(cx - w * 0.12, base - h); ctx.lineTo(cx + w * 0.12, base - h); ctx.lineTo(cx + w, base); ctx.fill();
  ctx.fillStyle = snow; ctx.beginPath(); ctx.moveTo(cx - w * 0.3, base - h * 0.7); ctx.lineTo(cx - w * 0.12, base - h); ctx.lineTo(cx + w * 0.12, base - h); ctx.lineTo(cx + w * 0.3, base - h * 0.7); ctx.lineTo(cx + w * 0.1, base - h * 0.76); ctx.lineTo(cx, base - h * 0.68); ctx.lineTo(cx - w * 0.1, base - h * 0.78); ctx.fill();
}
/** from ep08-ganga-falls */
export function jataStreams(x, y, s, t, k) {
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const sd = i < 3 ? -1 : 1, j = i < 3 ? i : i - 3, len = 420 + 130 * j; ctx.lineWidth = 30 - j * 5; ctx.globalAlpha = 0.9;
    ctx.beginPath(); ctx.moveTo(x + sd * 50, y);
    const e = len * k; for (let u = 0; u <= 1.001; u += 0.1) ctx.lineTo(x + sd * (70 + u * (170 + j * 90) * s) + Math.sin(t * 4 + u * 5 + i) * 10, y + 20 + u * e * s);
    ctx.stroke();
  }
  ctx.restore();
}
/** from ep08-ganga-falls */
export function horse(x, y, s, t, gal = 1, flip = false) {   // y = ground line
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const ph = t * 12 * gal, W = '#FBF6EA';
  ctx.strokeStyle = '#D8CFBE'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  for (const [lx, p] of [[-120, 0], [-90, 1.6], [110, 0.8], [140, 2.4]]) { ctx.beginPath(); ctx.moveTo(lx, -150); ctx.lineTo(lx + Math.sin(ph + p) * 70, -80 + Math.abs(Math.cos(ph + p)) * -20); ctx.lineTo(lx + Math.sin(ph + p) * 100, -4); ctx.stroke(); }
  ctx.fillStyle = W; ctx.beginPath(); ctx.ellipse(0, -200, 170, 76, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(110, -230); ctx.lineTo(190, -350); ctx.lineTo(250, -330); ctx.lineTo(180, -200); ctx.fill();
  ctx.beginPath(); ctx.ellipse(250, -330, 50, 30, 0.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F2B632'; ctx.beginPath(); ctx.moveTo(150, -270); ctx.lineTo(250, -330); ctx.lineTo(252, -310); ctx.lineTo(160, -250); ctx.fill();
  ctx.strokeStyle = '#E8D9B0'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-160, -220); ctx.quadraticCurveTo(-240, -190 + Math.sin(ph) * 20, -260, -120); ctx.stroke();
  ctx.fillStyle = '#E8A12E'; ctx.beginPath(); ctx.arc(252, -338, 7, 0, TAU); ctx.fill();
  ctx.restore();
}
/** from ep08-ganga-falls */
export function ashMound(x, y, s, a = 1, glowA = 0) {
  ctx.save(); ctx.globalAlpha = a; if (glowA > 0) FX.glow(x, y - 40 * s, 150 * s, '#CFEFFF', glowA);
  ctx.fillStyle = '#9A9AA6'; ctx.beginPath(); ctx.moveTo(x - 130 * s, y); ctx.quadraticCurveTo(x - 60 * s, y - 120 * s, x, y - 100 * s); ctx.quadraticCurveTo(x + 70 * s, y - 130 * s, x + 130 * s, y); ctx.fill();
  ctx.fillStyle = '#B8B8C4'; ctx.beginPath(); ctx.moveTo(x - 70 * s, y - 20 * s); ctx.quadraticCurveTo(x, y - 110 * s, x + 60 * s, y - 20 * s); ctx.fill(); ctx.restore();
}
/** from ep10-shiva-bow */
export function plough(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = '#6A4424'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(-60, -170); ctx.lineTo(-60, -330); ctx.stroke();
  ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-60, -240); ctx.lineTo(-480, -330); ctx.stroke();
  ctx.fillStyle = '#7C828A'; ctx.beginPath(); ctx.moveTo(24, 6); ctx.lineTo(-34, -52); ctx.lineTo(-6, -64); ctx.closePath(); ctx.fill();
  ctx.restore();
}
/** from ep10-shiva-bow */
export function bowChest(x, y, s = 1, lid = 0, t = 0, roll = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const W2 = 760, H2 = 230, wy = -70;
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.ellipse(0, 0, W2 / 2 + 40, 26, 0, 0, TAU); ctx.fill();
  const wheelR = 64;
  for (let i = 0; i < 4; i++) {
    const wx = -W2 / 2 + 90 + i * ((W2 - 180) / 3);
    ctx.save(); ctx.translate(wx, wy); ctx.rotate(roll);
    ctx.fillStyle = '#2A2C30'; ctx.beginPath(); ctx.arc(0, 0, wheelR, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A5E66'; ctx.beginPath(); ctx.arc(0, 0, wheelR - 14, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2A2C30'; ctx.lineWidth = 9; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(-wheelR + 14, 0); ctx.lineTo(wheelR - 14, 0); ctx.stroke(); }
    ctx.fillStyle = '#B0B4BC'; ctx.beginPath(); ctx.arc(0, 0, 13, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.fillStyle = '#3A3D44'; ctx.fillRect(-W2 / 2 - 10, wy - 20, W2 + 20, 34);   // axle bed
  // body
  const bx = -W2 / 2, by = wy - 20 - H2;
  ctx.fillStyle = '#6E737C'; ctx.fillRect(bx, by, W2, H2); ctx.fillStyle = '#585D66'; ctx.fillRect(bx, by + H2 - 50, W2, 50);
  ctx.fillStyle = '#42464E'; for (const f of [0.1, 0.5, 0.9]) ctx.fillRect(bx + W2 * f - 22, by, 44, H2);
  for (let i = 0; i < 18; i++) { ctx.fillStyle = '#A9AEB6'; ctx.beginPath(); ctx.arc(bx + 22 + i * 42, by + 20, 7, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(bx + 22 + i * 42, by + H2 - 20, 7, 0, TAU); ctx.fill(); }
  // lid hinged at the back (top edge), lifts by rotating up
  ctx.save(); ctx.translate(bx + W2, by); ctx.rotate(-lid * 1.1); ctx.translate(-W2, 0);
  ctx.fillStyle = '#7E838C'; ctx.fillRect(-6, -52, W2 + 12, 52); ctx.fillStyle = '#42464E'; ctx.fillRect(-6, -52, W2 + 12, 10);
  ctx.fillStyle = '#A9AEB6'; ctx.beginPath(); ctx.arc(W2 / 2, -26, 14, 0, TAU); ctx.fill();
  ctx.restore();
  if (lid > 0.05) { ctx.globalAlpha = lid * 0.9; FX.glow(0, by - 10, 330, '#FFE08A', 0.7); ctx.globalAlpha = 1; }
  ctx.restore();
}
/** from ep11-bow-breaks */
export function giantBow(x, y, s = 1, rot = 0, { pull = 0, u = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
  const d = 60 + pull * 70, pt = (t) => [(1 - t) * (1 - t) * -330 + t * t * 330, 2 * (1 - t) * t * 2 * d];
  for (const sd of [-1, 1]) {
    ctx.save();
    if (u > 0) { ctx.translate(sd * u * 170, u * 120 + u * u * 80); ctx.translate(0, d); ctx.rotate(sd * u * 0.7); ctx.translate(0, -d); }
    for (const [w, col] of [[30, '#3A3E48'], [10, '#C9A12A']]) {
      ctx.beginPath(); for (let i = 0; i <= 12; i++) { const [px, py] = pt(sd < 0 ? i / 24 : 0.5 + i / 24); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
    }
    const [tx, ty] = pt(sd < 0 ? 0 : 1); ctx.beginPath(); ctx.arc(tx, ty, 20, 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill();
    const [mx, my] = pt(0.5); ctx.beginPath(); ctx.arc(mx, my, 16, 0, TAU); ctx.fillStyle = '#E8742C'; ctx.globalAlpha = u > 0 ? 1 : 0; ctx.fill(); ctx.globalAlpha = 1;
    ctx.restore();
  }
  if (u < 0.05) { ctx.beginPath(); ctx.moveTo(-330, 0); ctx.quadraticCurveTo(0, -pull * 170, 330, 0); ctx.lineWidth = 6; ctx.strokeStyle = '#F4EDE0'; ctx.stroke(); }
  else { ctx.globalAlpha = clamp(1 - u * 1.4); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 330, 0); ctx.bezierCurveTo(sd * 250, -90 * u * 3, sd * 160, 70, sd * 90, 20 - u * 80); ctx.lineWidth = 6; ctx.strokeStyle = '#F4EDE0'; ctx.stroke(); } ctx.globalAlpha = 1; }
  ctx.restore();
}
/** from ep11-bow-breaks */
export function ring(x, y, u, col = '#FFFFFF', r = 1100, w = 40) {
  if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = col; ctx.lineWidth = w * (1 - u) + 6; ctx.beginPath(); ctx.arc(x, y, eo(u) * r, 0, TAU); ctx.stroke(); ctx.restore();
}
/** from ep11-bow-breaks */
export function faller(cfg, fx, fy, s, u, dir, o = {}) {
  ctx.save(); ctx.translate(fx, fy); ctx.rotate(dir * 1.45 * eob(clamp(u)) * 1);
  K.hero(cfg, { x: 0, y: -K.FEET * s, s, t: o.t || 0, armR: ARM.up, armL: [-2.4, -0.2], eyes: u > 0.6 ? 'closed' : 'wide', mouth: 'o', noQuiver: true, look: 0 });
  ctx.restore();
}
/** from ep12-parashurama */
export function axe(x, y, rot = 0, s = 1, glint = 0) {   // grip at x, y; blade up
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = '#6A4220'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 180); ctx.lineTo(0, -300); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -300); ctx.quadraticCurveTo(190, -330, 160, -150); ctx.quadraticCurveTo(110, -230, 8, -190); ctx.closePath(); ctx.fillStyle = '#C9D0D8'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#3A3F48'; ctx.stroke();
  if (glint > 0) { ctx.globalAlpha = glint; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(150, -270); ctx.lineTo(166, -230); ctx.lineTo(206, -214); ctx.lineTo(166, -198); ctx.lineTo(150, -160); ctx.lineTo(134, -198); ctx.lineTo(96, -214); ctx.lineTo(134, -230); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
/** from ep04-two-mantras */
export function ribbons(x0, y0, x1, y1, u, t, n = 5, col = GOLD) {
  if (u <= 0) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const ph = i / n, amp = 120 + rnd(i) * 90, off = (i - (n - 1) / 2) * 46;
    for (let k = 0; k < 46; k++) {
      const p = k / 46, head = u * 1.15 - p * 0.25; if (head < 0 || head > 1) continue;
      const q = clamp(head), x = lerp(x0, x1, q) + Math.sin(q * 7 + t * 2 + ph * TAU) * amp * (1 - q * 0.7) + off * (1 - q),
        y = lerp(y0, y1, q) + Math.cos(q * 5 + t * 2 + ph * 4) * amp * 0.5 * (1 - q);
      const a = (1 - p) * (q < 0.9 ? 1 : (1 - q) * 10);
      ctx.globalAlpha = clamp(a); ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.lineWidth = 6;
      const g = Math.floor(rnd(i * 50 + k) * 4);   // a tiny devanagari-ish glyph: headline bar + stem / hook
      ctx.beginPath(); ctx.moveTo(x - 14, y - 10); ctx.lineTo(x + 14, y - 10);
      if (g === 0) { ctx.moveTo(x, y - 10); ctx.lineTo(x, y + 14); }
      if (g === 1) { ctx.moveTo(x - 8, y - 10); ctx.lineTo(x - 8, y + 12); ctx.moveTo(x + 8, y - 10); ctx.lineTo(x + 8, y + 12); }
      if (g === 2) { ctx.moveTo(x, y - 10); ctx.quadraticCurveTo(x - 14, y + 4, x, y + 14); }
      if (g === 3) { ctx.moveTo(x - 10, y + 12); ctx.lineTo(x, y - 10); ctx.lineTo(x + 10, y + 12); }
      ctx.stroke();
    }
  }
  ctx.restore();
}
/** from ep04-two-mantras */
export function bird(x, y, s, mute = 0) { // tiny still bird, beak shut, with a faint "..." when mute > 0
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#E8B84A'; ctx.beginPath(); ctx.ellipse(0, 0, 70, 52, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(-58, -34, 34, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C98E1B'; ctx.beginPath(); ctx.moveTo(-88, -36); ctx.lineTo(-116, -28); ctx.lineTo(-88, -24); ctx.fill(); ctx.beginPath(); ctx.moveTo(60, -10); ctx.lineTo(130, 20); ctx.lineTo(56, 24); ctx.fill();
  ctx.fillStyle = '#1E1416'; ctx.beginPath(); ctx.arc(-66, -40, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-10, 48); ctx.lineTo(-10, 80); ctx.moveTo(14, 48); ctx.lineTo(14, 80); ctx.stroke();
  ctx.restore();
  if (mute > 0) { ctx.save(); ctx.globalAlpha = mute; ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x - 160 - i * 40 * s, y - 80 * s - i * 26, 11, 0, TAU); ctx.fill(); } ctx.restore(); }
}
/** from ep05-tataka */
export function rock(x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, rr = r * (0.82 + 0.3 * rnd(i * 7 + Math.round(r))); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.closePath(); ctx.fillStyle = '#6A5A48'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#2A2018'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-r * 0.25, -r * 0.25, r * 0.35, 0, TAU); ctx.fillStyle = '#8A7860'; ctx.fill(); ctx.restore();
}
/** from ep07-maricha-spared */
export function shield(x, y, r, k, t) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp(k * 1.2);
  const g = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r); g.addColorStop(0, 'rgba(255,224,138,0)'); g.addColorStop(0.8, 'rgba(255,224,138,0.22)'); g.addColorStop(1, 'rgba(255,244,208,0.75)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * k, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = '#FFF4D0'; ctx.beginPath(); ctx.arc(0, 0, r * k, Math.PI, 0); ctx.stroke();
  for (let i = 0; i < 8; i++) { const a = Math.PI + (i + 0.5) / 8 * Math.PI; ctx.globalAlpha = 0.4 * (0.5 + 0.5 * Math.sin(t * 6 + i)); ctx.strokeStyle = '#FFD43B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * k * 0.7, Math.sin(a) * r * k * 0.7); ctx.lineTo(Math.cos(a) * r * k, Math.sin(a) * r * k); ctx.stroke(); }
  ctx.restore();
}
export const KINGS = [
  { ...K.DASHARATHA, lower: '#2B5A8A', lowerDark: '#1E4064', stole: '#C9862A', stoleDark: '#9A6418', hairCol: '#1E1416', beard: '#2A2020', mustache: '#2A2020', brow: '#1E1416' },
  { ...K.DASHARATHA, skin: '#B88660', shade: '#9A6E4C', lower: '#6A2A7A', lowerDark: '#4C1E58', stole: '#E8A12E', stoleDark: '#B87A1C', hairCol: '#1E1416', beard: '#1E1416', mustache: '#1E1416', brow: '#1E1416' },
  { ...K.DASHARATHA, skin: '#E0B088', shade: '#C0926C', lower: '#2F7A6A', lowerDark: '#1F5A4C', stole: '#C8202E', stoleDark: '#961620', hairCol: '#4A3A2A', beard: '#4A3A2A', mustache: '#4A3A2A', brow: '#4A3A2A' },
  { ...K.DASHARATHA, skin: '#C4946C', shade: '#A67A56', lower: '#B8323E', lowerDark: '#8A2430', stole: '#F2B632', stoleDark: '#C9961A', hairCol: '#2A2020', beard: '#2A2020', mustache: '#2A2020', brow: '#2A2020' },
];
