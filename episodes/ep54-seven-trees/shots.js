// EP 54: ONE ARROW, SEVEN TREES. One shot per line, placed on the narration's words.
// Look: deep green + gold light. Signature visual: a row of seven sal trees and one glowing arrow.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
// close-up placement: hips y so the crown top sits at `top` for scale s
const cu = (s, top = 400) => top + 620 * s;
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
// one shot per line i; key = a word in that line; draw(lt, d, t, w) with w = key word time inside the shot
function shot(i, key, o, draw) {
  const st = cut(i), w = Wd(key, i) - st;
  S.push({ id: 'S' + String(i + 1).padStart(2, '0'), at: st, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.14, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(st + (i ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(st + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E6B45', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
const SUGRIVA = { ...K.HANUMAN, skin: '#C98A4A', shade: '#A86E36', muzzle: '#E4B27A', lower: '#2F6E9A', lowerDark: '#1E4E74', stole: '#E8742C', stoleDark: '#BF5A1C' };
const VALI = { ...K.HANUMAN, skin: '#9C6A22', shade: '#7A4E14', muzzle: '#C99848', lower: '#4A2A5A', lowerDark: '#321A40', stole: '#C9222E', stoleDark: '#8E141E', hair: 'crown' };

// ---------- painting helpers ----------
function poly(pts, fill, ol = 0) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (ol) { ctx.lineWidth = ol; ctx.strokeStyle = '#22171A'; ctx.lineJoin = 'round'; ctx.stroke(); } }
function ell(x, y, rx, ry, fill, rot = 0, ol = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); if (ol) { ctx.lineWidth = ol; ctx.strokeStyle = '#22171A'; ctx.stroke(); } }
function line(x1, y1, x2, y2, w, col) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
function leaves(t, n = 14) { for (let i = 0; i < n; i++) { const y = ((rnd(i) * 1600 + t * (60 + rnd(i + 2) * 70)) % 1600) - 100, x = rnd(i + 4) * 1200 - 60 + Math.sin(t * 1.5 + i) * 50; ell(x, y, 16, 7, i % 3 ? '#E8C24A' : '#8FCB5E', t * 2 + i); } }
/** deep-green valley under gold light; ground line about y 1230 */
function grove(t, o = {}) {
  const dk = o.dark || 0, g = ctx.createLinearGradient(0, 0, 0, 1300);
  g.addColorStop(0, dk ? '#07261F' : '#0F4A38'); g.addColorStop(0.55, dk ? '#1E5038' : '#4E8A4A'); g.addColorStop(1, dk ? '#8A7A2E' : '#FFD96A');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
  FX.glow(o.sx ?? 800, 560, 620, '#FFE9A0', dk ? 0.3 : 0.7);
  ctx.save(); ctx.globalAlpha = 0.1; for (let i = 0; i < 5; i++) { const x = 80 + i * 240 + Math.sin(t * 0.7 + i) * 40; poly([[x, -200], [x + 90, -200], [x - 150, 1300], [x - 330, 1300]], '#FFF3B0'); } ctx.restore();
  poly([[-400, 1100], [-100, 880], [220, 1040], [520, 840], [860, 1060], [1120, 900], [1500, 1100], [1500, 1400], [-400, 1400]], dk ? '#123A2C' : '#2F7048');
  poly([[-400, 1190], [200, 1090], [640, 1180], [1100, 1100], [1500, 1180], [1500, 1400], [-400, 1400]], dk ? '#0E2C22' : '#225A38');
  ctx.fillStyle = dk ? '#0A2018' : '#173F27'; ctx.fillRect(-400, 1225, 1900, 1800);
  for (let i = 0; i < 22; i++) { const x = i * 68 - 200, y = 1232 + rnd(i) * 260, sw = Math.sin(t * 2 + i) * 8; poly([[x - 30, y], [x - 8 + sw, y - 56], [x, y], [x + 12 + sw, y - 64], [x + 32, y]], '#4E9A4A'); }
}
const front = (t) => { leaves(t); FX.vignette(0.45); };
/** a sal tree based at (x, y); cutU 0..1 = how far the top has slid after the arrow went through at arrow height ay */
function sal(x, y, s, t, i = 0, cutU = 0, ay = 900) {
  const h = 560 * s, w = 34 * s, sw = Math.sin(t * 1.4 + i) * 7;
  const trunk = (y0, y1) => { poly([[x - w * lerp(1.1, 0.7, (y - y0) / h), y0], [x + w * lerp(1.1, 0.7, (y - y0) / h), y0], [x + w * lerp(1.1, 0.7, (y - y1) / h), y1], [x - w * lerp(1.1, 0.7, (y - y1) / h), y1]], '#8A5A30', 5); line(x - w * 0.3, y0 - 20, x - w * 0.25, y1 + 30, 5, '#5E3A1C'); line(x + w * 0.35, y0 - 60, x + w * 0.3, y1 + 60, 4, '#B8824A'); };
  const crownTop = () => { const cy = y - h; for (const [dx, dy, r, c] of [[-62, 30, 66, '#1F6A3C'], [62, 20, 70, '#1F6A3C'], [0, -40, 86, '#2E8A4A'], [-34, -6, 56, '#46A85A'], [30, -62, 46, '#7CC45E']]) ell(x + dx * s + sw, cy + dy * s, r * s, r * s, c, 0, 4); };
  if (!cutU) { trunk(y, y - h); crownTop(); return; }
  trunk(y, ay + 14);
  ctx.save(); ctx.translate(x, ay); ctx.rotate((i % 2 ? 1 : -1) * 0.05 * eo(cutU)); ctx.translate(-x + 8 * eo(cutU), -ay - 14 * eo(cutU)); trunk(ay - 14, y - h); crownTop(); ctx.restore();
  FX.glow(x, ay, 90 * s, '#FFE060', 0.9); line(x - w, ay, x + w, ay, 12, '#FFF3B0');
}
const AY = 900, TX = (k) => 165 + k * 125;
const hits = () => [Wd('One', 11), Wd('Two', 11), Wd('Three', 11), Wd('Four', 12), Wd('Five', 12), Wd('Six', 12), Wd('Seven', 13)];
/** the counted run: at absolute time T0 the arrow has pierced every tree whose word has been spoken */
function row(T0, t) {
  const H = hits();
  for (let k = 0; k < 7; k++) sal(TX(k), 1225, k % 2 ? 0.94 : 1.0, t, k, T0 >= H[k] ? Math.max(0.01, clamp((T0 - H[k]) / 0.35)) : 0, AY);
  for (let k = 0; k < 7; k++) { const u = (T0 - H[k]) / 0.6; FX.shards(TX(k), AY, u, '#E8B25A', 14, 230); if (u > 0 && u < 0.5) FX.glow(TX(k), AY, 260, '#FFF3B0', 1 - u * 2); }
  // tip reaches tree k exactly on its word, drifting on between words
  const P = [[H[0] - 0.3, -40], ...H.map((h, k) => [h, TX(k)]), [H[6] + 0.45, 1500]];
  let x = P[0][1]; for (let i = 0; i < P.length - 1; i++) if (T0 >= P[i][0]) x = lerp(P[i][1], P[i + 1][1], clamp((T0 - P[i][0]) / (P[i + 1][0] - P[i][0])));
  if (T0 > P[P.length - 1][0]) x = 1500;
  line(-200, AY, x, AY, 10, 'rgba(255,230,120,0.55)'); FX.glow(x - 40, AY, 130, '#FFE060', 0.8); K.arrow(x + 40, AY, 0, 0.9, 1);
  return H.filter((h) => T0 >= h).length;
}
const bigNum = (T0, n) => { if (!n) return; const h = hits()[n - 1]; FX.glowText(String(n), 540, 390, 270, '#FFD040', lerp(1.35, 1, eo(clamp((T0 - h) / 0.2))), 0); };

/** dark buffalo demon, centre of body at (x, y), facing left */
function buffalo(x, y, s, rot = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const col = '#180D20', b = Math.sin(t * 7) * 8;
  for (const [lx, p] of [[-110, 0], [-40, 2], [90, 1], [160, 3]]) poly([[lx - 26, 40], [lx + 26, 40], [lx + 18 + Math.sin(t * 8 + p) * 14, 200], [lx - 18 + Math.sin(t * 8 + p) * 14, 200]], col);
  ell(30, 0, 210, 125, col); ell(-80, -50, 120, 110, col);
  line(220, -30, 290, 60 + b, 16, col);
  poly([[-150, -90], [-250, -40], [-290, 60], [-230, 110], [-160, 50], [-110, -10]], col);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(-190 + sd * 20, -70); ctx.quadraticCurveTo(-190 + sd * 190, -80, -190 + sd * 150, -200); ctx.quadraticCurveTo(-190 + sd * 130, -110, -190 + sd * 20, -30); ctx.closePath(); ctx.fillStyle = '#3A2A3E'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#D9B95A'; ctx.stroke(); }
  ell(-225, -5, 16, 9, '#FFB020'); ell(-170, -15, 14, 8, '#FFB020');
  ctx.restore();
}
function bone(x, y, len, rot, w = 26) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  for (const [col, g] of [['#22171A', 6], ['#EFE6CF', 0]]) { line(-len / 2, 0, len / 2, 0, w + g * 2, col); for (const e of [-1, 1]) for (const k of [-1, 1]) ell(e * len / 2, k * w * 0.45, w * 0.6 + g, w * 0.6 + g, col); }
  ctx.restore();
}
/** heap of huge old bones; fly 0..1 throws the whole heap up and away to the right */
function heap(cx, gy, s, fly = 0) {
  const P = [[-250, -30, 200, 0.1], [-70, -40, 260, -0.15], [160, -25, 230, 0.2], [-160, -110, 210, -0.5], [60, -120, 240, 0.45], [230, -100, 170, -0.8], [-60, -200, 220, 0.2], [110, -215, 190, -0.4], [10, -290, 180, 0.6], [-10, -350, 140, -0.1]];
  const rib = (dx, dy, k) => { ctx.save(); ctx.translate(dx, dy); ctx.rotate(k); ctx.lineCap = 'round'; for (const [c, lw] of [['#22171A', 38], ['#E4D8BC', 24]]) { ctx.beginPath(); ctx.arc(0, 0, 130 * s, Math.PI * 1.05, Math.PI * 1.75); ctx.lineWidth = lw * s; ctx.strokeStyle = c; ctx.stroke(); } ctx.restore(); };
  const at = (i, dx, dy) => [cx + dx * s + fly * (500 + rnd(i) * 1300), gy + dy * s - Math.sin(fly * 2.2) * (500 + rnd(i + 3) * 500)];
  for (let i = 0; i < 4; i++) { const [x, y] = at(i + 11, -150 + i * 100, -40 - (i % 2) * 40); rib(x, y, fly * 7 * (i % 2 ? 1 : -1)); }
  P.forEach(([dx, dy, len, rot], i) => { const [x, y] = at(i, dx, dy); bone(x, y, len * s, rot + fly * (4 + i), 30 * s); });
  // horned skull, weathered and clean
  const [x, y] = at(20, -190, -200); ctx.save(); ctx.translate(x, y); ctx.rotate(-fly * 5); ctx.scale(s, s);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 30, -50); ctx.quadraticCurveTo(sd * 200, -40, sd * 170, -170); ctx.quadraticCurveTo(sd * 130, -90, sd * 30, -15); ctx.closePath(); ctx.fillStyle = '#C9B98E'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#22171A'; ctx.stroke(); }
  poly([[-70, -60], [70, -60], [40, 70], [20, 120], [-20, 120], [-40, 70]], '#EFE6CF', 7); ell(-30, -5, 18, 22, '#3A2A22'); ell(30, -5, 18, 22, '#3A2A22');
  ctx.restore();
}
// two-bone arm solve: [shoulder, elbow] angles that put the hand on (tx, ty) from shoulder side sd
function reach(sd, tx, ty, bend = 1) {
  const dx = tx - sd * 92, dy = ty + 322, d = clamp(Math.hypot(dx, dy), 20, 305);
  const a2 = bend * Math.acos(clamp((d * d - 158 * 158 - 148 * 148) / (2 * 158 * 148), -1, 1));
  return [Math.atan2(dx, dy) - Math.atan2(148 * Math.sin(a2), 158 + 148 * Math.cos(a2)), a2];
}

export function buildShots() {
  shot(0, 'king', { punch: 0.1, zoom: 0.12, cam: [540, 820], hit: 'slam', note: 'HOOK: arrow through seven trees, then the doubting king' }, (lt, d, t, w) => {
    grove(t);
    for (let k = 0; k < 7; k++) { const u = clamp((lt - 0.15 - k * 0.14) / 0.3); sal(TX(k), 1225, k % 2 ? 0.94 : 1, t, k, u, AY); }
    for (let k = 0; k < 7; k++) FX.shards(TX(k), AY, (lt - 0.15 - k * 0.14) / 0.6, '#E8B25A', 12, 220);
    const x = lerp(120, 1500, seg(lt, 0, 1.2)); line(-200, AY, x, AY, 10, 'rgba(255,230,120,0.55)'); K.arrow(x, AY, 0, 1, 1);
    if (lt >= w) { const u = eob(seg(lt, w, w + 0.3)); hero(SUGRIVA, { x: 540, y: lerp(1900, cu(1.1, 600), u), s: 1.1, t, armR: ARM.chest, eyes: 'n', brow: 1, mouth: 'frown', look: Math.sin(t * 3) * 0.6 }); }
    FX.glowText('1 ARROW', 540, 320, 130, '#FFD040', eob(seg(lt + 0.25, 0, 0.35)), 0);
    FX.glowText('7 TREES', 540, 470, 130, '#9BE070', eob(seg(lt, 0.8, 1.15)), 0);
    front(t);
  });
  shot(1, 'lost', { zoom: 0.16, cam: [540, 800], hit: 'tock', note: 'Sugriva sad, alone; Vali shadow behind' }, (lt, d, t, w) => {
    grove(t, { dark: 1 });
    FX.silhouette(() => hero(VALI, { x: 830, y: 900, s: 1.15, t, armL: [-0.6, 2.0], armR: [0.6, -2.0] }), '#04140F', 0.6 * eo(seg(lt, w, w + 0.8)));
    hero(SUGRIVA, { x: 430, y: cu(1.15, 440), s: 1.15, t, eyes: 'sad', mouth: 'frown', headTilt: 0.1, look: -0.3 });
    nm(lt, w, 'SUGRIVA', 320, 320, '#2F6E9A', 58); front(t);
  });
  shot(2, 'brother', { zoom: 0.2, cam: [540, 780], note: 'Sugriva whispers in fear, Vali looming' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 200 });
    hero(VALI, { x: 780, y: 1000, s: 1.05, t, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.6, armL: ARM.hip.map((a) => -a), armR: ARM.hip });
    FX.flash('#06170F', 0.45);
    hero(SUGRIVA, { x: 320 + Math.sin(t * 22) * 3, y: cu(1.1, 620), s: 1.1, t, eyes: 'wide', mouth: 'o', brow: 0.6, armR: ARM.chest, look: 0.7 });
    nm(lt, w, 'VALI', 800, 290, '#8E141E', 70); front(t);
  });
  shot(3, 'buffalo', { zoom: 0.14, shake: () => 5, hit: 'thud', note: 'Vali grapples the buffalo demon (silhouette) by the horns' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 540 }); FX.glow(560, 850, 560, '#FFB040', 0.5);
    const push = Math.sin(t * 5) * 18, vx = 220, vy = 870, vs = 0.95, to = (wx, wy, sd) => reach(sd, (wx - vx) / vs, (wy - vy) / vs, sd);
    buffalo(715 + push, 960, 1.2, Math.sin(t * 5) * 0.03, t);
    hero(VALI, { x: vx + push, y: vy, s: vs, t, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.7, armR: to(370, 830, 1), armL: to(345, 770, -1) });
    for (let i = 0; i < 7; i++) { const u = (t * 1.6 + i / 7) % 1; ell(560 + (i - 3) * 90, 1245 - u * 90, 30 + u * 50, 20 + u * 34, `rgba(214,180,110,${0.55 * (1 - u)})`); }
    nm(lt, w, 'DUNDUBHI', 700, 330, '#3A1E4A', 60); front(t);
  });
  shot(4, 'threw', { zoom: 0.1, cam: [540, 800], shake: (lt) => 6, hit: 'whoosh', note: 'Vali lifts the body and flings it far' }, (lt, d, t, w) => {
    grove(t);
    const u = eo(seg(lt, w + 0.1, d)), lift = eo(seg(lt, 0, w));
    hero(VALI, { x: 320, y: feet(0.85, 1310), s: 0.85, t, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.6, armR: u > 0 ? [2.0, 0.2] : ARM.up, armL: u > 0 ? [1.4, 0.5] : [-ARM.up[0], -ARM.up[1]] });
    const bx = u > 0 ? lerp(360, 1060, u) : 360, by = u > 0 ? lerp(290, 320, u) - Math.sin(u * Math.PI) * 60 + u * u * 250 : lerp(700, 290, lift);
    buffalo(bx, by, lerp(0.65, 0.3, u), u * 3.5, t);
    if (u > 0) { FX.streaks(t, 1, 0.55 * (1 - u * 0.5), '#FFF3B0', 8); FX.shockLines(360, 420, 90 + u * 200, 1 - u, '#FFE08A'); }
    front(t);
  });
  shot(5, 'bones', { zoom: 0.18, cam: [540, 880], note: 'a hill of huge old bones' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 300 }); FX.glow(540, 1000, 500, '#FFE8A0', 0.35);
    heap(540, 1215, 1.35);
    FX.smoke(540, 1230, 520, 0.35 + 0.15 * Math.sin(t), '#9FC8A8', 0.18);
    hero(SUGRIVA, { x: 900, y: feet(0.68, 1300), s: 0.68, t, eyes: 'wide', mouth: 'o', look: -0.8, armR: ARM.down });
    FX.sparkles(520, 900, 380, t, 8, '#FFF3C0', 0.6); nm(lt, w, 'BIG AS A HILL', 540, 360, '#5A4A2A', 56); front(t);
  });
  shot(6, 'toe', { zoom: 0.12, cam: [500, 850], hit: 'tock', note: 'Ram smiles and nudges the bones with one toe' }, (lt, d, t, w) => {
    grove(t);
    const u = eio(seg(lt, w - 0.55, w + 0.05)), s = 1.0, hy = feet(s, 1240);
    heap(790, 1235 - 8 * Math.sin(seg(lt, w, w + 0.3) * Math.PI), 0.85);
    hero(K.RAM, { x: 350, y: hy, s, t, walk: u > 0 ? -0.5 * u : null, eyes: 'n', mouth: 'smile', look: 0.5, armR: ARM.down, armL: [-0.15, -0.15] });
    const k = seg(lt, w, w + 0.6); if (k > 0) { FX.glow(490, 1190, 200, '#FFF0A0', 1 - k * 0.6); FX.shockLines(490, 1180, 40 + k * 120, 1 - k, '#FFE08A'); }
    front(t);
  });
  shot(7, 'flew', { zoom: 0.08, cam: [540, 760], shake: (lt) => 10 * Math.max(0, 1 - lt), hit: 'whoosh', note: 'the bones fly across the sky' }, (lt, d, t, w) => {
    grove(t, { sx: 820 });
    const u = seg(lt, 0, d + 0.2);
    heap(230, 1150, 0.8, 0.12 + u * 0.75);
    FX.streaks(t, 1, 0.45, '#FFF3B0', 9);
    hero(SUGRIVA, { x: 320, y: cu(0.9, 800), s: 0.9, t, eyes: 'wide', mouth: 'shout', brow: 1, look: 0.7, armR: ARM.up });
    FX.sparkles(600, 500, 420, t, 14, '#FFE08A', 0.8); front(t);
  });
  shot(8, 'shook', { zoom: 0.16, cam: [540, 800], note: 'Sugriva shakes his head, grave' }, (lt, d, t, w) => {
    grove(t, { dark: 1 });
    const shake = Math.sin((lt - w) * 9) * clamp(1.8 - (lt - w)) * (lt > w ? 1 : 0);
    hero(SUGRIVA, { x: 540, y: cu(1.15, 420), s: 1.15, t, eyes: 'sad', mouth: 'flat', headTilt: shake * 0.1, look: shake, armR: ARM.chest });
    for (let i = 0; i < 3; i++) bone([170, 900, 160][i] + Math.sin(t * 1.3 + i) * 20, [520, 700, 980][i] + Math.sin(t * 2 + i) * 30, 110, t * 0.6 + i, 18);
    nm(lt, Wd('Dry', 8) - cut(8), 'DRY BONES ARE LIGHT', 540, 300, '#5A4A2A', 50); front(t);
  });
  shot(9, 'trees', { zoom: 0.14, cam: [540, 820], hit: 'pop', note: 'Sugriva points to the giant sal trees' }, (lt, d, t, w) => {
    grove(t);
    for (let k = 0; k < 4; k++) sal(540 + k * 150, 1225, 1.05 - k * 0.05, t, k);
    hero(SUGRIVA, { x: 230, y: feet(1.0, 1330), s: 1.0, t, eyes: 'n', brow: 0.8, mouth: 'o', look: 0.7, armR: ARM.point });
    nm(lt, w, 'SAL TREES', 640, 300, '#1E6B45', 56); front(t);
  });
  shot(10, 'string', { zoom: 0.2, cam: [540, 760], hit: 'tock', note: 'Ram lifts the bow and draws' }, (lt, d, t, w) => {
    grove(t, { sx: 540 });
    const up = eo(seg(lt, Wd('lifted', 10) - cut(10) - 0.2, Wd('lifted', 10) - cut(10) + 0.5)), pull = eio(seg(lt, w - 0.3, w + 0.7));
    const hx = lerp(200, 300, up), hyy = lerp(-90, -340, up), sx = hx - pull * 150;
    const x = 410, s = 1.1, y = cu(s, 400);
    FX.glow(x + hx * s, y + hyy * s, 330, '#FFE060', 0.25 + 0.5 * pull);
    hero(K.RAM, { x, y, s, t, eyes: 'n', brow: -0.4, mouth: 'flat', look: 0.8, back: () => K.quiver(-70, -320, -0.35), armR: reach(1, hx, hyy, 1), armL: reach(-1, sx, lerp(hyy, -335, pull), 1),
      holdR: (ax, ay) => { K.bow(ax, ay, 0, 1.05, pull * 1.25); K.arrow(ax - pull * 150 + 265, ay, 0, 1, pull); } });
    front(t);
  });
  const counted = (i, key, o) => shot(i, key, o, (lt, d, t, w) => {
    const T0 = cut(i) + lt;
    grove(t, { sx: 540 }); const n = row(T0, t); bigNum(T0, n);
    if (i === 13) { FX.sparkles(540, 800, 500, t, 18, '#FFE08A', 0.9); nm(lt, Wd('one', 13) - cut(13), 'WITH ONE ARROW!', 540, 590, '#C9791B', 58); }
    front(t);
  });
  counted(11, 'Two', { punch: 0.08, zoom: 0.05, cam: [540, 800], shake: () => 4, hit: 'slam', note: 'One, two, three: trees pierced on the words' });
  counted(12, 'Five', { punch: 0.08, zoom: 0.05, cam: [540, 800], shake: () => 5, hit: 'slam', note: 'Four, five, six' });
  counted(13, 'Seven', { punch: 0.12, zoom: 0.06, cam: [540, 800], shake: () => 6, hit: 'boom', note: 'Seven! all trees pierced' });
  shot(14, 'split', { zoom: 0.1, cam: [540, 800], shake: (lt) => 4, hit: 'thud', note: 'arrow splits the hill and returns to his quiver' }, (lt, d, t, w) => {
    grove(t, { sx: 760 });
    const u = eo(seg(lt, w, w + 0.5)), back = Wd('came', 14) - cut(14);
    FX.glow(760, 850, 380, '#FFF3B0', u);
    const half = (sd, pts) => { ctx.save(); ctx.translate(sd * 70 * u, 0); ctx.translate(760, 1230); ctx.rotate(sd * 0.09 * u); ctx.translate(-760, -1230); poly(pts, sd < 0 ? '#3E7A46' : '#2E6238', 7); for (let k = 0; k < 4; k++) ell(760 + sd * (60 + k * 55), 910 + k * 80, 36, 24, '#1F5030'); ctx.restore(); };
    half(-1, [[430, 1230], [500, 1020], [580, 880], [680, 800], [762, 780], [740, 900], [780, 1010], [745, 1110], [762, 1230]]);
    half(1, [[762, 1230], [745, 1110], [780, 1010], [740, 900], [762, 780], [860, 800], [960, 890], [1030, 1030], [1090, 1230]]);
    FX.shards(760, 880, seg(lt, w, w + 0.9), '#C9A25A', 22, 420);
    const s = 0.95, rx = 230, ry = feet(s, 1240);
    hero(K.RAM, { x: rx, y: ry, s, t, eyes: 'n', mouth: 'smile', look: 0.5, back: () => K.quiver(-70, -320, -0.35), armR: ARM.reach, holdR: (ax, ay) => K.bow(ax, ay, 0, 0.75, 0) });
    const q = [rx - 70 * s, ry - 345 * s];
    if (lt < back) { const a = seg(lt, 0, w + 0.25); if (a < 1) K.arrow(lerp(150, 830, a), 860, 0, 0.9, 1); }
    else {
      const a = eio(seg(lt, back, back + 0.85)), bz = (p, c, e) => (1 - a) * (1 - a) * p + 2 * a * (1 - a) * c + a * a * e;
      const x = bz(820, 330, q[0]), y = bz(860, 180, q[1]), dx = 2 * (1 - a) * (330 - 820) + 2 * a * (q[0] - 330), dy = 2 * (1 - a) * (180 - 860) + 2 * a * (q[1] - 180);
      if (a < 1) { FX.glow(x, y, 150, '#FFE060', 0.8); K.arrow(x, y, Math.atan2(dy, dx), 0.8, 1); } else { FX.glow(q[0], q[1], 130, '#FFE060', 0.8); FX.sparkles(q[0], q[1], 110, t, 8, '#FFF3B0', 1); }
    }
    front(t);
  });
  shot(15, 'fell', { zoom: 0.14, cam: [540, 820], hit: 'tock', note: 'Sugriva kneels at Ram\'s feet with folded hands' }, (lt, d, t, w) => {
    grove(t); FX.glow(760, 620, 420, '#FFE8A0', 0.55);
    const u = eio(seg(lt, w - 0.1, w + 0.6)), s = 0.95, y = lerp(feet(s, 1250), 1110, u);
    hero(K.RAM, { x: 760, y: feet(1.0, 1250), s: 1.0, t, eyes: 'n', mouth: 'smile', look: -0.7, armL: [-1.0, -0.7] });
    ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 1900, 1640); ctx.clip();
    hero(SUGRIVA, { x: 320, y, s, t, eyes: 'sad', mouth: 'o', look: 0.6, headTilt: 0.14 * u, armR: reach(1, 190, -250, 1), armL: reach(-1, 180, -240, 1) });
    ctx.restore();
    if (u > 0.6) { ell(345, 1232, 170, 36, SUGRIVA.lower, 0, 6); ell(440, 1228, 70, 30, SUGRIVA.lower, 0, 6); }
    nm(lt, Wd('Forgive', 15) - cut(15), 'FORGIVE ME', 320, 420, '#2F6E9A', 54); front(t);
  });
  shot(16, 'fight', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'Ram, grave: call your brother out' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 300 });
    FX.silhouette(() => hero(VALI, { x: 880, y: 860, s: 0.75, t, armL: [-0.6, 2.0], armR: [0.6, -2.0] }), '#04140F', 0.55);
    FX.glow(430, 750, 450, '#FFD060', 0.4);
    hero(K.RAM, { x: 430, y: cu(1.15, 420), s: 1.15, t, eyes: 'n', brow: -0.5, mouth: Math.sin(t * 11) > 0 && lt < d - 0.9 ? 'o' : 'flat', look: 0.4, armR: ARM.point, back: () => K.quiver(-70, -320, -0.35) });
    nm(lt, w, 'CALL HIM OUT', 540, 300, '#8E1E2E', 58); front(t);
  });
  shot(17, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: seven trees at dusk, slow fade' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 540 });
    for (let k = 0; k < 7; k++) sal(TX(k), 1225, k % 2 ? 0.8 : 0.88, t, k);
    K.arrow(lerp(180, 960, eio(seg(lt, 0, d))), 620 + Math.sin(t * 2) * 8, 0, 0.9, 1);
    front(t); FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#8E1E2E', '#FFFFFF', eo(seg(lt, w + 0.1, w + 0.6))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
