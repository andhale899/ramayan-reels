// EP 55: THE DAY RAM COULD NOT SHOOT. One shot per line, placed on the narration's words.
// Look: dusty orange + red rock. Signature visual: two IDENTICAL monkey kings, and the flower garland that tells them apart.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Wd } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1250) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
// close-up placement: hips y so the crown top sits at `top` (world px) for scale s
const cu = (s, top = 400) => top + 620 * s;
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
// one shot per line i; key = a word in that line; draw(lt, d, t, w) with w = key word time inside the shot
function shot(i, key, o, draw) {
  const st = cut(i), w = Wd(key, i) - st;
  S.push({ id: 'S' + String(i + 1).padStart(2, '0'), at: st, punch: o.punch ?? 0.1, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(st + (i ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(st + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E7F86', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
// Sugriva and Vali share this one look: nobody can tell them apart
const SUGRIVA = { ...K.HANUMAN, skin: '#C98A4A', shade: '#A86E36', muzzle: '#E4B27A', lower: '#2F6E9A', lowerDark: '#1E4E74', stole: '#E8742C', stoleDark: '#BF5A1C' };

// ---------- the place: red rock country ----------
const poly = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); };
const disc = (x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
function mesa(x, base, w, h, col, strata) {
  poly([[x - w * 0.62, base], [x - w * 0.46, base - h * 0.55], [x - w * 0.4, base - h], [x - w * 0.1, base - h * 0.93], [x + w * 0.34, base - h * 1.04], [x + w * 0.46, base - h * 0.5], [x + w * 0.64, base]], col);
  for (let k = 1; k < 4; k++) poly([[x - w * 0.45, base - h * k * 0.23], [x + w * 0.45, base - h * k * 0.24], [x + w * 0.46, base - h * k * 0.24 + 16], [x - w * 0.46, base - h * k * 0.23 + 16]], strata);
}
function rocks(t, o = {}) {
  const sc = o.scroll || 0, dusk = o.dusk || 0;
  const g = ctx.createLinearGradient(0, -200, 0, 1100);
  g.addColorStop(0, dusk ? '#4A2450' : '#E8823A'); g.addColorStop(0.6, dusk ? '#A8465A' : '#F6B15A'); g.addColorStop(1, dusk ? '#E8884E' : '#FFE3A8');
  ctx.fillStyle = g; ctx.fillRect(-500, -500, 2100, 3000);
  disc(850, dusk ? 800 : 330, 110, dusk ? '#FFB45A' : '#FFF0C0');
  for (let i = -1; i < 5; i++) mesa(i * 420 - (sc * 0.2) % 420 + 90, 1080, 330, 300 + rnd(i + 2) * 180, dusk ? '#7A3248' : '#D9773F', dusk ? '#68283E' : '#C4622F');
  for (let i = -1; i < 4; i++) mesa(i * 640 - (sc * 0.5) % 640 + 300, 1190, 300, 170 + rnd(i + 7) * 150, dusk ? '#5A2234' : '#A8452A', dusk ? '#4A1A2A' : '#8E3620');
  poly([[-500, 1150], [1600, 1150], [1600, 2500], [-500, 2500]], dusk ? '#6E3428' : '#C9773C');
  poly([[-500, 1270], [1600, 1240], [1600, 2500], [-500, 2500]], dusk ? '#57281F' : '#B0602E');
  for (let i = 0; i < 16; i++) { const x = ((i * 137 - sc) % 1500 + 1500) % 1500 - 200; ctx.fillStyle = dusk ? '#40201C' : '#8E4626'; ctx.beginPath(); ctx.ellipse(x, 1200 + rnd(i) * 420, 22 + rnd(i + 3) * 34, 12 + rnd(i + 5) * 14, 0, 0, TAU); ctx.fill(); }
  motes(t);
}
function motes(t) { ctx.save(); ctx.globalAlpha = 0.55; for (let i = 0; i < 22; i++) disc(((rnd(i) * 1300 + t * (25 + rnd(i + 2) * 60)) % 1300) - 100, 300 + rnd(i + 5) * 1100 + Math.sin(t * 1.5 + i) * 25, 3 + rnd(i + 9) * 5, '#FFE9C0'); ctx.restore(); }
const dust = (x, y, t, a = 0.7) => { ctx.save(); for (let i = 0; i < 12; i++) { const ph = (t * (0.7 + rnd(i) * 0.6) + rnd(i + 4)) % 1; ctx.globalAlpha = a * (1 - ph); disc(x + (rnd(i + 1) - 0.5) * 420 * (0.4 + ph), y - ph * 110 + rnd(i + 6) * 30, 20 + ph * 45, i % 2 ? '#E8B27A' : '#D9955A'); } ctx.restore(); };
function tree(x, t, w = 110) {   // foreground trunk Ram hides behind
  poly([[x - w * 0.55, -300], [x + w * 0.45, -300], [x + w * 0.5, 1150], [x + w * 0.9, 1330], [x - w, 1330], [x - w * 0.5, 1150]], '#5A2E1C');
  for (let k = 0; k < 6; k++) poly([[x - w * 0.3 + (k % 3) * w * 0.25, 150 + k * 180], [x - w * 0.22 + (k % 3) * w * 0.25, 150 + k * 180], [x - w * 0.27 + (k % 3) * w * 0.25, 290 + k * 180]], '#3E1E12');
  for (let i = 0; i < 9; i++) disc(x - 130 + rnd(i) * 300 + Math.sin(t * 1.6 + i) * 8, 90 + rnd(i + 3) * 190, 55 + rnd(i + 6) * 40, i % 2 ? '#56752E' : '#6E8E36');
}
// Ram aiming: aim 1 = bow raised and drawn, 0 = lowered
function archer(x, y, s, t, aim, o = {}) {
  hero(K.RAM, { x, y, s, t, armR: [lerp(0.25, 1.4, aim), lerp(0.15, 0, aim)], armL: [lerp(-0.1, 1.4, aim), lerp(-0.12, 0.15, aim)], look: 0.6, eyes: 'n', mouth: 'flat', ...o,
    holdR: (hx, hy) => { const p = 1.3 * aim; K.bow(hx, hy, lerp(0.35, 0, aim), 1, p); if (aim > 0.6) K.arrow(hx + 260 - 120 * p, hy, 0, 1, 0.5 + 0.4 * Math.sin(t * 5)); } });
}
// the twins: one look, mirrored. a = left pose, b = right pose overrides
function twins(t, o = {}) {
  const s = o.s ?? 0.85, gap = o.gap ?? 420, y = o.y ?? feet(s), k = o.lunge ?? 0, base = { s, t, eyes: 'angry', mouth: 'shout', brow: -1, armR: ARM.reach, armL: ARM.hip, look: 0.5 };
  hero(SUGRIVA, { ...base, x: 540 - gap / 2 + k, y, ...(o.a || {}) });
  hero(SUGRIVA, { ...base, x: 540 + gap / 2 - k * 0.3, y, flip: true, ...(o.b || {}) });
}
const marks = (lt, w, y, x1 = 310, x2 = 770, size = 190) => { for (const [x, d, r] of [[x1, 0, -0.14], [x2, 0.15, 0.14]]) FX.glowText('?', x, y + Math.sin(lt * 4 + d * 20) * 12, size, '#FFE08A', eob(seg(lt, w + d - 0.25, w + d + 0.05)), r); };
function blossom(x, y, r, i) { for (let k = 0; k < 5; k++) { const a = k / 5 * TAU + i; disc(x + Math.cos(a) * r * 0.6, y + Math.sin(a) * r * 0.6, r * 0.55, i % 2 ? '#FF8FBC' : '#FFFFFF'); } disc(x, y, r * 0.35, '#FFD43B'); }
// flower garland; (x, y) = neck, s = the wearer's scale, u = how much has been tied on
function garland(x, y, s, u = 1) {
  if (u <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const n = 17, m = Math.ceil(n * clamp(u)), at = (i) => { const a = Math.PI * i / (n - 1); return [-Math.cos(a) * 86, -8 + Math.pow(Math.sin(a), 0.8) * 165]; };
  ctx.strokeStyle = '#3E7A2E'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i < m; i++) { const p = at(i); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke();
  for (let i = 0; i < m; i++) { const p = at(i); blossom(p[0], p[1], 23, i); }
  ctx.restore();
}
const wearer = (o, u = 1) => { hero(SUGRIVA, o); garland(o.x + (o.flip ? -1 : 1) * 3 * o.s, o.y - 345 * o.s, o.s, u); };
// a loose flowering creeper from (x1, y1) to (x2, y2), sagging
function vine(x1, y1, x2, y2, t, sag = 120) {
  const mx = (x1 + x2) / 2 + Math.sin(t * 2.4) * 25, my = Math.max(y1, y2) + sag, pt = (u) => [(1 - u) ** 2 * x1 + 2 * u * (1 - u) * mx + u * u * x2, (1 - u) ** 2 * y1 + 2 * u * (1 - u) * my + u * u * y2];
  ctx.strokeStyle = '#3E7A2E'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo(mx, my, x2, y2); ctx.stroke();
  for (let i = 0; i <= 10; i++) { const [x, y] = pt(i / 10); blossom(x, y + Math.sin(t * 3 + i) * 4, 24, i); }
}
function gate(t) {   // the stone cave city of Kishkindha
  mesa(760, 1190, 800, 930, '#8E3A26', '#77301E');
  ctx.fillStyle = '#B8A088'; ctx.beginPath(); ctx.moveTo(530, 1190); ctx.lineTo(530, 750); ctx.arc(755, 750, 225, Math.PI, 0); ctx.lineTo(980, 1190); ctx.fill();
  ctx.fillStyle = '#22100E'; ctx.beginPath(); ctx.moveTo(600, 1190); ctx.lineTo(600, 760); ctx.arc(755, 760, 155, Math.PI, 0); ctx.lineTo(910, 1190); ctx.fill();
  for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; disc(755 + Math.cos(a) * 192, 752 + Math.sin(a) * 192, 17, '#8E7660'); }
  for (const x of [565, 945]) { for (let k = 0; k < 5; k++) poly([[x - 35, 790 + k * 80], [x + 35, 790 + k * 80], [x + 35, 800 + k * 80], [x - 35, 800 + k * 80]], '#8E7660'); FX.flames(x, 705, 60, 100, t + x, 1); }
}

export function buildShots() {
  shot(0, 'arrow', { zoom: 0.08, cam: [540, 800], hit: 'slam', note: 'HOOK: Ram behind a tree, bow drawn, twins fighting beyond' }, (lt, d, t, w) => {
    rocks(t); const j = Math.sin(t * 9) * 14;
    mesa(860, 1190, 360, 370, '#8E3620', '#77301E');
    dust(900, 900, t);
    twins(t, { s: 0.45, y: feet(0.45, 900), a: { x: 830 + j }, b: { x: 975 - j * 0.4 } });
    archer(300, feet(0.9, 1290), 0.9, t, 1); tree(140, t);
    FX.pill("HE COULDN'T SHOOT", 540, 270, 66, '#8E1E2E', '#FFFFFF', eob(seg(lt, 0.05, 0.35))); FX.vignette(0.35);
  });
  shot(1, 'fighting', { zoom: 0.08, shake: () => 4, hit: 'thud', note: 'two identical kings fight' }, (lt, d, t, w) => {
    rocks(t); const k = Math.max(0, Math.sin(lt * 7)) * 50;
    dust(540, 1240, t); twins(t, { lunge: k }); FX.shockLines(540, 600, 50, clamp(k / 50 - 0.3)); FX.vignette(0.35);
  });
  shot(2, 'Sugriva', { zoom: 0.08, note: 'name pill: Sugriva' }, (lt, d, t, w) => {
    rocks(t); FX.glow(330, 700, 330, '#FFF6D0', 0.7); dust(540, 1240, t);
    twins(t, { lunge: Math.sin(lt * 6) * 18 }); nm(lt, w, 'SUGRIVA', 320, 320, '#2F7A4B', 54); FX.vignette(0.35);
  });
  shot(3, 'Vali', { zoom: 0.08, note: 'name pill: Vali, identical' }, (lt, d, t, w) => {
    rocks(t); FX.glow(750, 700, 330, '#FF5A3A', 0.6); dust(540, 1240, t);
    twins(t, { lunge: Math.sin(lt * 6) * 18 }); nm(lt, w, 'VALI', 760, 320, '#8E1E2E', 54); FX.vignette(0.45);
  });
  shot(4, 'thunder', { zoom: 0.12, shake: () => 9, hit: 'slam', note: 'wrestling, shock lines' }, (lt, d, t, w) => {
    rocks(t, { scroll: Math.sin(lt * 5) * 60 }); const k = Math.sin(lt * 11) * 35;
    dust(540, 1240, t, 0.9);
    twins(t, { s: 0.95, gap: 350, lunge: k, a: { armL: ARM.reach, armR: [2.1 + k / 70, 0.5] }, b: { armL: ARM.reach, armR: [2.1 - k / 70, 0.5] } });
    FX.shockLines(540, 560, 70, 0.55 + 0.45 * Math.sin(lt * 14), '#FFF6D0'); FX.vignette(0.4);
  });
  shot(5, 'Help', { zoom: 0.14, shake: () => 6, hit: 'whoosh', note: 'locked together, one cries for help' }, (lt, d, t, w) => {
    rocks(t); const k = Math.sin(lt * 8) * 14; dust(540, 1240, t, 0.9);
    twins(t, { s: 1.0, gap: 380, lunge: k, a: { eyes: 'wide', brow: 0.9, look: -0.6, armL: [-1.8 + Math.sin(t * 8) * 0.15, -0.6] } });
    FX.rings(280, 420, t, '#FFF6D0', 3, Math.PI); FX.vignette(0.55);
  });
  shot(6, 'other', { zoom: 0.08, note: 'Ram compares the two: spotlight hops, question marks' }, (lt, d, t, w) => {
    rocks(t); const u = eio(seg(lt, w - 0.45, w));
    FX.vignette(0.6); FX.glow(lerp(310, 770, u), 720, 340, '#FFF6D0', 0.75);
    twins(t, { gap: 460, lunge: Math.sin(lt * 5) * 8, a: { mouth: 'frown', armR: ARM.hip }, b: { mouth: 'frown', armR: ARM.hip } });
    marks(lt, 0.3, 300);
  });
  shot(7, 'friend', { zoom: 0.12, cam: [540, 760], hit: 'tock', note: 'two identical faces, which one' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.5);
    twins(t, { s: 1.1, gap: 500, y: cu(1.1, 500), a: { armR: ARM.down, armL: ARM.down, mouth: 'flat', eyes: 'n', brow: 0, look: 0.2 }, b: { armR: ARM.down, armL: ARM.down, mouth: 'flat', eyes: 'n', brow: 0, look: 0.2 } });
    marks(lt, 0.2, 340, 290, 790, 210);
  });
  shot(8, 'mistake', { punch: 0.08, zoom: 0.16, cam: [560, 680], shake: () => 3, hit: 'thud', note: 'Ram tense, arrow drawn' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.6);
    archer(360 + Math.sin(t * 23) * 3, cu(1.15), 1.15, t, 1, { eyes: 'wide', mouth: 'frown', brow: 0.8 });
    const sw = seg(lt, 0.3, 1.2); ctx.fillStyle = '#BFE8FF'; ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.ellipse(415, 570 + sw * 90, 9, 15, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
  });
  shot(9, 'lowered', { zoom: 0.1, cam: [540, 800], note: 'Ram lowers the bow' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.5);
    archer(540, feet(1.05, 1310), 1.05, t, 1 - eio(seg(lt, w - 0.1, w + 0.9)), { eyes: 'sad', mouth: 'frown', look: 0.3 }); tree(250, t, 120);
  });
  shot(10, 'ran', { zoom: 0.08, shake: () => 3, hit: 'whoosh', note: 'Sugriva runs, beaten' }, (lt, d, t, w) => {
    rocks(t, { scroll: -lt * 650 });
    const x = lerp(720, 420, seg(lt, 0, d));
    dust(x + 190, 1230, t * 1.6, 0.9);
    hero(SUGRIVA, { x, y: feet(1.0), s: 1.0, t, flip: true, walk: lt * 13, run: true, eyes: 'sad', mouth: 'o', brow: 0.9, look: 0.5 });
    for (let i = 0; i < 3; i++) { const p = (lt * 1.6 + i / 3) % 1; ctx.globalAlpha = 1 - p; disc(x + 40 + p * 150, 370 + i * 45 + p * 70, 11, '#BFE8FF'); } ctx.globalAlpha = 1;
    FX.streaks(t, 1, 0.3, '#FFF1DE', 6); FX.vignette(0.4);
  });
  shot(11, 'shoot', { zoom: 0.22, cam: [540, 670], shake: () => 4, hit: 'slam', note: 'Sugriva angry close-up' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.55); FX.glow(540, 680, 520, '#FF5A3A', 0.4);
    hero(SUGRIVA, { x: 540 + Math.sin(t * 17) * 4, y: cu(1.15), s: 1.15, t, armR: [1.9 + Math.sin(t * 6) * 0.15, 0.9], eyes: 'angry', mouth: Math.sin(t * 11) > -0.3 ? 'shout' : 'frown', brow: -1, look: 0.1 });
  });
  shot(12, 'Forgive', { zoom: 0.22, cam: [540, 670], note: 'Ram sorry, hand on heart' }, (lt, d, t, w) => {
    rocks(t); FX.vignette(0.45); FX.glow(540, 820, 500, '#FFE08A', 0.45);
    hero(K.RAM, { x: 540, y: cu(1.15), s: 1.15, t, armR: [0.5, -2.33 + Math.sin(t * 2) * 0.06], eyes: 'sad', mouth: Math.sin(t * 7) > 0 ? 'o' : 'flat', brow: 0.8, look: -0.3 });
    FX.sparkles(540, 850, 360, t, 8, '#FFF6D0', 0.7);
  });
  shot(13, 'vine', { zoom: 0.1, cam: [540, 800], hit: 'pop', note: 'Lakshman picks a flowering vine' }, (lt, d, t, w) => {
    rocks(t);
    for (let i = 0; i < 16; i++) disc(760 + rnd(i) * 340, 430 + rnd(i + 3) * 320 + Math.sin(t * 1.5 + i) * 6, 65 + rnd(i + 6) * 45, i % 2 ? '#56752E' : '#6E8E36');
    for (let i = 0; i < 12; i++) blossom(770 + rnd(i + 20) * 290, 450 + rnd(i + 23) * 320, 24, i);
    const u = eio(seg(lt, w - 0.3, w + 0.7)), s = 1.05, x = 400, y = feet(s, 1310), arm = [lerp(2.0, 1.25, u), 0.3];
    let hand = [0, 0];
    hero(K.LAKSHMAN, { x, y, s, t, armR: arm, eyes: 'n', mouth: 'smile', look: 0.6, holdR: (hx, hy) => { hand = [x + hx * s, y + hy * s]; } });
    vine(hand[0], hand[1], lerp(900, hand[0] + 150, u), lerp(520, hand[1] + 90, u), t, 130);
    FX.sparkles(hand[0], hand[1], 200, t, 8, '#FFF6D0', 0.8); FX.vignette(0.35);
  });
  shot(14, 'tied', { zoom: 0.1, cam: [540, 780], hit: 'pop', note: 'Lakshman ties the garland on Sugriva' }, (lt, d, t, w) => {
    rocks(t); FX.glow(720, 750, 400, '#FFE08A', 0.45);
    const u = eio(seg(lt, w - 0.1, w + 1.1)), s = 1.0;
    wearer({ x: 700, y: feet(s), s, t, flip: true, eyes: u > 0.9 ? 'closed' : 'n', mouth: 'smile', look: 0.4, armR: ARM.down }, u);
    hero(K.LAKSHMAN, { x: 290, y: feet(s), s, t, armR: [1.3 + Math.sin(t * 5) * 0.06 * (1 - u * 0.7), 0.1], armL: [1.3, 0.3], eyes: 'n', mouth: 'smile', look: 0.6 });
    FX.sparkles(700, 850, 240, t, 10, '#FFF6D0', u); FX.vignette(0.35);
  });
  shot(15, 'know', { zoom: 0.1, cam: [540, 780], hit: 'tock', note: 'Ram: now I will know you' }, (lt, d, t, w) => {
    rocks(t); FX.vignette(0.45); FX.glow(750, 800, 380, '#FFE08A', 0.45);
    hero(K.RAM, { x: 310, y: feet(1.0), s: 1.0, t, armR: [1.2, 0.5 + Math.sin(t * 2.5) * 0.08], eyes: 'n', mouth: Math.sin(t * 7) > 0 ? 'o' : 'flat', brow: -0.3, look: 0.6 });
    wearer({ x: 760, y: feet(1.0), s: 1.0, t, flip: true, eyes: 'n', mouth: 'smile', look: 0.4, armR: ARM.down });
    FX.sparkles(750, 830, 220, t, 10, '#FFF6D0', 0.9);
  });
  shot(16, 'roared', { zoom: 0.1, cam: [540, 800], shake: (lt) => (lt > 2 ? 5 : 1), hit: 'slam', note: 'at the cave gate of Kishkindha, roaring' }, (lt, d, t, w) => {
    rocks(t); gate(t);
    const stop = Math.max(0.6, w - 0.35), walking = lt < stop, ph = lt * 8, s = 1.0, x = lerp(80, 300, seg(lt, 0, stop)), y = feet(s), roar = lt > w - 0.15;
    const bob = walking ? (-Math.abs(Math.cos(ph)) * 12 + 4) * s : 0;
    if (roar) FX.rings(x + 80, y - 390 * s, t, '#FFFFFF', 4, -0.1);
    hero(SUGRIVA, { x, y, s, t, walk: walking ? ph : null, armR: roar ? [1.9, 0.7] : undefined, armL: roar ? [-1.9, -0.7] : undefined, eyes: 'angry', mouth: roar ? 'shout' : 'flat', brow: -1, look: 0.6 });
    garland(x + 3, y + bob - 345 * s, s); dust(x, 1240, t, 0.5); FX.vignette(0.4);
  });
  shot(17, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: dusk, slow fade' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1, scroll: lt * 12 }); FX.vignette(0.5);
    hero(K.RAM, { x: 340, y: feet(0.9), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.5 });
    wearer({ x: 740, y: feet(0.9), s: 0.9, t, flip: true, eyes: 'n', mouth: 'smile', look: 0.4, armR: ARM.down });
    FX.sparkles(540, 800, 420, t, 9, '#FFE08A', 0.5);
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 330, 44, '#8E1E2E', '#FFFFFF', eo(seg(lt, w + 0.1, w + 0.6))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
