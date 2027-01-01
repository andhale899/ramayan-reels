// EP 56 (English): Tara's Warning. Direct sequel of EP55.
// Look: EP55's dusty orange + red rock and the cave city. Signature visual: Tara's hand gripping Vali's wrist.
// Vali wears SUGRIVA's exact look (EP55); only Sugriva wears the flower garland.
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
const cu = (s, top = 420) => top + 620 * s;
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
// one shot per narration cut: at = start, key = time of the key word; draw(lt, d, t, w)
function add(at, key, o, draw) {
  const w = key - at;
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.12, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(at + (at ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(at + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E7F86', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const word = (lt, w, text, x, y, size = 130, col = '#FFE08A') => FX.glowText(text, x, y, size, col, eob(seg(lt, w - 0.05, w + 0.2)), 0);
const endFade = (lt, d) => FX.flash('#000000', 0.55 * eio(seg(lt, d - 1.4, d)));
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
function gate(t) {   // the stone cave city of Kishkindha
  mesa(760, 1190, 800, 930, '#8E3A26', '#77301E');
  ctx.fillStyle = '#B8A088'; ctx.beginPath(); ctx.moveTo(530, 1190); ctx.lineTo(530, 750); ctx.arc(755, 750, 225, Math.PI, 0); ctx.lineTo(980, 1190); ctx.fill();
  ctx.fillStyle = '#22100E'; ctx.beginPath(); ctx.moveTo(600, 1190); ctx.lineTo(600, 760); ctx.arc(755, 760, 155, Math.PI, 0); ctx.lineTo(910, 1190); ctx.fill();
  for (let i = 0; i <= 8; i++) { const a = Math.PI + i / 8 * Math.PI; disc(755 + Math.cos(a) * 192, 752 + Math.sin(a) * 192, 17, '#8E7660'); }
  for (const x of [565, 945]) { for (let k = 0; k < 5; k++) poly([[x - 35, 790 + k * 80], [x + 35, 790 + k * 80], [x + 35, 800 + k * 80], [x - 35, 800 + k * 80]], '#8E7660'); FX.flames(x, 705, 60, 100, t + x, 1); }
}

const marks = (lt, w, y, x1 = 310, x2 = 770, size = 190) => { for (const [x, d, r] of [[x1, 0, -0.14], [x2, 0.15, 0.14]]) FX.glowText('?', x, y + Math.sin(lt * 4 + d * 20) * 12, size, '#FFE08A', eob(seg(lt, w + d - 0.25, w + d + 0.05)), r); };

// Tara, vanara queen: the Sita config with the vanaras' muzzle and tail, green saree, gold
const TARA = { ...K.SITA, skin: '#D99A66', shade: '#BC7E4C', muzzle: '#EFC593', saree: '#1F8A5A', sareeDark: '#13623F', blouse: '#C8283C', hair: 'tiara', bindi: true, armband: true, tail: true };
const VS = 0.93, TS = 0.86, G = 1290, GG = 1320;
// arm angles so that the hand of a figure (x, y, s, flip) lands on world point (px, py); sd = 1 front arm, -1 back arm
function reachTo(x, y, s, flip, sd, px, py, bend = 1) {
  const dx = (px - x) / s * (flip ? -1 : 1) - sd * 92, dy = (py - y) / s + 322, l1 = 158, l2 = 148;
  const d = clamp(Math.hypot(dx, dy), 20, l1 + l2 - 1), e = bend * Math.acos(clamp((d * d - l1 * l1 - l2 * l2) / (2 * l1 * l2), -1, 1));
  return [Math.atan2(dx, dy) - Math.atan2(l2 * Math.sin(e), l1 + l2 * Math.cos(e)), e];
}
// Vali striding out while Tara's hand holds his trailing wrist. free 0..1 pulls the hands apart
function grip(t, o = {}) {
  const free = o.free || 0, vx = o.vx ?? 815, tx = o.tx ?? 240, ph = o.ph ?? t * 6;
  const vy = feet(VS, GG), bob = (-Math.abs(Math.cos(ph)) * 12 + 4) * VS;
  const wx = vx - 360 * VS, wy = vy - 150 * VS + bob;          // Vali's wrist
  const back = reachTo(vx, vy + bob, VS, false, -1, wx - 26 * VS, wy + 6, 1);
  hero(SUGRIVA, { x: vx, y: vy, s: VS, t, walk: ph, armL: back, armR: [0.45 + Math.sin(ph) * 0.15, 0.6], eyes: 'angry', mouth: o.vm || 'shout', brow: -1, look: 0.8, ...(o.v || {}) });
  const ty = feet(TS, GG), hx = wx + 6 - free * 130, hy = wy + free * 40;
  const arm = reachTo(tx, ty, TS, false, 1, hx, hy, 1);
  hero(TARA, { x: tx, y: ty, s: TS, t, armR: arm, armL: ARM.chest, eyes: 'sad', mouth: 'o', brow: 0.9, look: 0.8, headTilt: 0.05, ...(o.w || {}) });
  if (!free) for (let k = 0; k < 3; k++) { ctx.fillStyle = '#D99A66'; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 3; ctx.beginPath(); ctx.ellipse(wx - 12 + k * 15, wy + 12, 7, 17, -0.15, 0, TAU); ctx.fill(); ctx.stroke(); }
}
// big insert: her fingers round his wrist. u 0..1 = he pulls free
function hands(t, u = 0) {
  const line = (a, b, w, col) => { ctx.lineCap = 'round'; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = w + 14; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b); ctx.stroke(); };
  const j = u ? 0 : Math.sin(t * 19) * 6, dx = u * 330, y = 830;
  // Vali: arm from the right, fist pulling away
  line([1500 + dx, y - 90], [500 + dx + j, y + 10], 150, '#C98A4A');
  disc(440 + dx + j, y + 20, 112, '#1E1416'); disc(440 + dx + j, y + 20, 104, '#C98A4A');
  for (let k = 0; k < 4; k++) line([385 + dx + j, y - 45 + k * 44], [440 + dx + j, y - 40 + k * 44], 30, '#C98A4A');
  line([800 + dx + j, y - 105], [825 + dx + j, y + 60], 46, '#F2B632');
  // Tara: arm from the lower left, hand round the wrist
  const tx = 640 - u * 260, ty = y + 40 + u * 150;
  line([-300 - u * 200, 1300 + u * 150], [tx - 90, ty + 80], 110, '#D99A66');
  line([-300 - u * 200, 1300 + u * 150], [60 - u * 220, 1105 + u * 150], 160, '#1F8A5A');
  line([tx - 225, ty + 125], [tx - 185, ty + 190], 42, '#F2B632'); line([tx - 260, ty + 150], [tx - 220, ty + 215], 22, '#F2B632');
  line([tx - 90, ty + 80], [tx + 20, ty + 60], 100, '#D99A66');
  for (let k = 0; k < 4; k++) { const x = tx - 55 + k * 52; line([x, ty + 55 - u * 20], [x + 35 + u * 40, ty - 95 + k * 4 + u * 110], 40, '#D99A66'); disc(x + 33 + u * 40, ty - 88 + k * 4 + u * 110, 10, '#C8283C'); }
}
// the stone city gate, moved dx sideways
const cave = (t, dx = 0) => { ctx.save(); ctx.translate(dx, 0); gate(t); ctx.restore(); };
// sitting on the ground: upper body over a folded dhoti. u 0 = standing, 1 = down
function sink(x, s, t, u, o = {}) {
  const down = u > 0.4, y = down ? lerp(feet(s, G), G - 70 * s, u) : feet(s, G) + u * 70 * s;
  ctx.save(); if (down) { ctx.beginPath(); ctx.rect(-500, -500, 2100, y - 20 * s + 500); ctx.clip(); }
  hero(SUGRIVA, { x, y, s, t, ...o }); ctx.restore();
  if (down) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.lineWidth = 5; ctx.strokeStyle = '#1E1416';
    ctx.fillStyle = '#2F6E9A'; ctx.beginPath(); ctx.moveTo(-85, -45); ctx.lineTo(85, -45); ctx.quadraticCurveTo(230, 0, 215, 65); ctx.quadraticCurveTo(0, 100, -215, 65); ctx.quadraticCurveTo(-230, 0, -85, -45); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#F2B632'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-195, 55); ctx.quadraticCurveTo(0, 85, 195, 55); ctx.stroke();
    ctx.strokeStyle = '#1E4E74'; ctx.beginPath(); ctx.moveTo(-150, -5); ctx.quadraticCurveTo(0, 60, 150, -5); ctx.stroke();
    for (const sd of [-1, 1]) { ctx.fillStyle = '#A86E36'; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(sd * 185, 68, 46, 22, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
}
function throne() { poly([[280, 1290], [310, 860], [420, 760], [660, 760], [770, 860], [800, 1290]], '#8E7660'); poly([[350, 1290], [370, 870], [450, 810], [630, 810], [710, 870], [730, 1290]], '#B8A088'); poly([[300, 1180], [780, 1180], [800, 1290], [280, 1290]], '#6E5A48'); }
function uproot(x, y, rot, s, t) {   // a whole tree torn out, roots and all; (x, y) = where it is held
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  poly([[-170, -32], [230, -24], [230, 24], [-170, 32]], '#7A4A2A');
  ctx.strokeStyle = '#5A2E1C'; ctx.lineCap = 'round'; ctx.lineWidth = 18; for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.4; ctx.beginPath(); ctx.moveTo(-160, 0); ctx.quadraticCurveTo(-220, Math.sin(a) * 40, -170 - Math.cos(a) * 105, Math.sin(a) * 140 + Math.sin(t * 9 + i) * 8); ctx.stroke(); }
  for (let i = 0; i < 11; i++) disc(290 + Math.cos(i * 2.4) * (30 + i * 9), Math.sin(i * 2.4) * (30 + i * 8), 62, i % 2 ? '#56752E' : '#6E8E36');
  ctx.restore();
}
function boulder(x, y, r, rot) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); poly([[-r, -r * 0.2], [-r * 0.6, -r * 0.85], [r * 0.3, -r], [r, -r * 0.3], [r * 0.75, r * 0.7], [-r * 0.2, r], [-r * 0.85, r * 0.6]], '#6E4A40'); poly([[-r * 0.6, -r * 0.6], [r * 0.2, -r * 0.75], [r * 0.5, -r * 0.2], [-r * 0.3, -r * 0.1]], '#9A6E5C'); ctx.restore(); }
const armU = (u, a, b) => K.armMix(a, b, clamp(u));
const calm = { armR: ARM.down, armL: ARM.down, mouth: 'flat', eyes: 'n', brow: 0, look: 0.3 };
const tear = (x, y, u, r = 11) => { ctx.save(); ctx.globalAlpha = 1 - u; disc(x, y + u * 120, r, '#BFE8FF'); ctx.restore(); };
const queen = (x, y, s, t, o = {}) => hero(TARA, { x, y, s, t, armR: ARM.chest, armL: ARM.down, eyes: 'sad', mouth: Math.sin(t * 11) > 0 ? 'o' : 'flat', brow: 0.8, look: 0.3, ...o });
const king = (x, y, s, t, o = {}) => hero(SUGRIVA, { x, y, s, t, ...calm, ...o });

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('last', 0), { punch: 0.06, zoom: 0.06, cam: [540, 820], hit: 'slam', shake: (lt) => 8 * (1 - clamp(lt / 0.6)), note: 'HOOK: Vali strides out, Tara grips his wrist' }, (lt, d, t, w) => {
    rocks(t); cave(t, -470); FX.glow(700, 760, 420, '#FFF6D0', 0.4); dust(800, 1270, t);
    grip(t, { vx: 815 + Math.sin(lt * 3) * 16 });
    word(lt, -0.3, 'Stop!', 540, 295, 124); FX.vignette(0.3);
  });
  add(Wd('and', 0) - 0.08, Wd('last', 0), { zoom: 0.1, cam: [540, 830], hit: 'thud', note: 'insert: her fingers round his wrist' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.45); FX.glow(560, 840, 420, '#FFE08A', 0.35);
    hands(t, 0); word(lt, w, 'His last fight', 540, 370, 118, '#FF9A40');
  });
  // ---- line 1: Sugriva at the gate
  add(cut(1), Wd('Sugriva', 1), { zoom: 0.1, cam: [540, 800], hit: 'pop', note: 'Sugriva with the garland outside the gate' }, (lt, d, t, w) => {
    rocks(t); cave(t); const u = eo(seg(lt, 0, 1.2)), x = lerp(120, 300, u);
    wearer({ x, y: feet(0.92, G), s: 0.92, t, walk: u < 0.98 ? lt * 9 : null, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.7 });
    dust(x, 1280, t, 0.6); nm(lt, w, 'Sugriva', 640, 480, '#2F7A4B', 64); FX.vignette(0.35);
  });
  add(Wd('roaring', 1) - 0.5, Wd('roaring', 1), { zoom: 0.08, cam: [540, 760], shake: () => 7, hit: 'boom', note: 'close: Sugriva roars' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.45);
    FX.rings(590, 680, t, '#FFF6D0', 4, -0.1);
    wearer({ x: 500, y: cu(1.08, 520), s: 1.08, t, armR: [2.2 + Math.sin(t * 8) * 0.12, 0.7], armL: [-2.2, -0.7], eyes: 'angry', mouth: 'shout', brow: -1, look: 0.5 });
    word(lt, w, 'Come out!', 540, 340, 130, '#FF9A40');
  });
  // ---- line 2: Vali jumps up, Tara stops him
  add(cut(2), Wd('jumped', 2), { zoom: 0.1, cam: [540, 820], shake: () => 4, hit: 'slam', note: 'Vali leaps up from his stone seat' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.4); throne();
    const u = eob(seg(lt, w - 0.3, w + 0.15));
    sink(540, 0.86, t, 1 - clamp(u), { eyes: 'angry', mouth: u > 0.5 ? 'shout' : 'frown', brow: -1, look: 0.2, armR: armU(u, [0.6, 0.9], [2.5, 0.5]), armL: armU(u, [-0.6, -0.9], [-2.5, -0.5]) });
    if (u > 0.5) FX.shockLines(540, 560, 260, 0.5, '#FFF6D0');
    word(lt, w, 'Rage!', 540, 290, 116, '#FF9A40');
  });
  add(Wd('But', 2) - 0.08, Wd('stopped', 2), { zoom: 0.1, cam: [540, 800], hit: 'tock', note: 'Tara steps into his path, arms spread' }, (lt, d, t, w) => {
    rocks(t); cave(t, -470); FX.glow(700, 750, 380, '#FFF6D0', 0.45);
    const u = eo(seg(lt, 0, w));
    king(270, feet(0.9, G), 0.9, t, { eyes: 'angry', mouth: 'frown', brow: -1, armR: ARM.hip, look: 0.7 });
    queen(lerp(960, 730, u), feet(0.84, G), 0.84, t, { flip: true, armR: [1.9, 0.25], armL: [-1.9, -0.25], mouth: 'o', look: 0.6 });
    nm(lt, 0.5, 'Tara', 750, 340, '#1F8A5A', 66); word(lt, w, 'Wait!', 330, 290, 90); FX.vignette(0.35);
  });
  // ---- line 3: why is he back so soon?
  add(cut(3), Wd('You', 3), { zoom: 0.1, cam: [540, 740], note: 'Tara close, worried' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.5); FX.glow(540, 760, 460, '#FFE08A', 0.35);
    queen(540, cu(1.14, 470), 1.14, t, { armR: [0.9 + Math.sin(t * 3) * 0.1, 2.0], look: 0.2 });
  });
  add(Wd('him', 3) - 0.08, Wd('now', 3), { zoom: 0.08, shake: () => 3, hit: 'whoosh', note: 'memory: Sugriva runs away beaten' }, (lt, d, t, w) => {
    rocks(t, { scroll: -lt * 650 });
    const x = lerp(760, 380, seg(lt, 0, d));
    dust(x + 190, 1260, t * 1.6, 0.9);
    king(x, feet(0.95, G), 0.95, t, { flip: true, walk: lt * 13, run: true, armR: undefined, armL: undefined, eyes: 'sad', mouth: 'o', brow: 0.9, look: 0.5 });
    FX.streaks(t, 1, 0.3, '#FFF1DE', 6); nm(lt, 0.15, 'Just now', 290, 320, '#8E5A1E', 64); FX.vignette(0.45);
  });
  add(Wd('Why', 3) - 0.08, Wd('back', 3), { zoom: 0.1, cam: [540, 800], hit: 'slam', note: 'Sugriva is back already, chest out' }, (lt, d, t, w) => {
    rocks(t); cave(t); FX.glow(300, 760, 380, '#FFF6D0', 0.45);
    wearer({ x: 310, y: feet(0.9, G), s: 0.9, t, armR: ARM.hip, armL: ARM.hip.map((a) => -a), eyes: 'angry', mouth: 'grin', brow: -0.5, look: 0.6 });
    marks(lt, w, 340, 180, 620, 170);
  });
  // ---- line 4: someone is with him: Ram
  add(cut(4), Wd('helping', 4), { zoom: 0.12, cam: [540, 800], hit: 'tock', note: 'behind Sugriva, the shadow of a great archer' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.5); const u = eo(seg(lt, 0, w + 0.2));
    ctx.save(); ctx.globalAlpha = u * 0.9; FX.silhouette(() => archer(720, feet(1.08, G), 1.08, t, 1, { flip: true }), '#1A0A18', 1); ctx.restore();
    wearer({ x: 350, y: feet(0.86, G), s: 0.86, t, armR: ARM.hip, eyes: 'n', mouth: 'grin', look: 0.6 });
    word(lt, w, 'He has help!', 540, 320, 112);
  });
  add(Wd('hear', 4) - 0.08, Wd('Ram', 4), { zoom: 0.12, cam: [540, 780], hit: 'boom', note: 'Ram beside Sugriva, his new friend' }, (lt, d, t, w) => {
    rocks(t); FX.glow(720, 740, 460, '#FFF6D0', 0.55);
    wearer({ x: 300, y: feet(0.86, G), s: 0.86, t, armR: [1.25, 0.3], eyes: 'n', mouth: 'smile', look: 0.6 });
    archer(740, feet(0.92, G), 0.92, t, 0, { flip: true, mouth: 'smile', armL: [-1.25, -0.3] });
    nm(lt, 0.05, 'Ram', 905, 300, '#1E4E9A', 72); word(lt, w, 'Friend!', 300, 340, 110); FX.vignette(0.35);
  });
  // ---- line 5: Vali trusts Ram's dharma
  add(cut(5), Wd('good', 5), { zoom: 0.1, cam: [540, 760], note: 'Vali calm, hand on heart' }, (lt, d, t, w) => {
    rocks(t); FX.vignette(0.45); FX.glow(540, 800, 500, '#FFE08A', 0.4);
    king(540, cu(1.14, 470), 1.14, t, { armR: [0.5, -2.33 + Math.sin(t * 2) * 0.06], mouth: Math.sin(t * 9) > 0 ? 'o' : 'smile', look: 0.2, brow: 0.4 });
    word(lt, w, 'Ram is a good man', 540, 330, 96);
  });
  add(Wd('Why', 5) - 0.08, Wd('hurt', 5), { zoom: 0.12, cam: [540, 800], hit: 'tock', note: 'Vali shrugs; Tara lowers her eyes' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.45);
    queen(290, feet(0.86, G), 0.86, t, { mouth: 'frown', headTilt: 0.12, look: 0.5 });
    const sh = Math.sin(lt * 5) * 0.12;
    king(760, feet(0.92, G), 0.92, t, { flip: true, armR: [0.9 + sh, 1.3], armL: [-0.9 - sh, -1.3], mouth: 'smile', brow: 0.7, look: 0.5 });
    word(lt, w, 'Why me?', 330, 300, 100);
  });
  // ---- line 6: he frees his hand and goes
  add(cut(6), Wd('go', 6), { zoom: 0.08, cam: [540, 830], hit: 'whoosh', note: 'insert: the hands slip apart' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.5);
    hands(t, eio(seg(lt, w - 0.15, w + 0.6)));
  });
  add(Wd('and', 6) - 0.08, Wd('walked', 6), { zoom: 0.08, cam: [540, 820], note: 'Vali walks out; Tara left at the gate, hand outstretched' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); cave(t, -470); const u = seg(lt, 0, d), x = lerp(580, 830, u);
    queen(270, feet(0.82, G), 0.82, t, { armR: [1.45, 0.15], mouth: 'o', look: 0.8 });
    king(x, feet(0.86, G), 0.86, t, { walk: lt * 8, armR: undefined, armL: undefined, eyes: 'angry', brow: -1, mouth: 'flat', look: 0.8 });
    dust(x, 1285, t, 0.6); FX.vignette(0.45);
  });
  // ---- line 7: the fight
  add(cut(7), Wd('Fists', 7), { punch: 0.18, zoom: 0.08, cam: [540, 760], shake: () => 11, hit: 'thud', note: 'fists' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.4); const k = eo(clamp(lt / 0.2)), s = 1.02, y = cu(s, 480);
    wearer({ x: 290 + k * 30, y, s, t, armR: [lerp(0.4, 1.75, k), lerp(2, 0.05, k)], armL: [0.5, 2.2], eyes: 'angry', mouth: 'shout', brow: -1, look: 0.8 });
    king(800, y, s, t, { flip: true, armR: [1.2, 1.6], armL: [0.5, 2.2], eyes: 'angry', mouth: 'o', brow: -1, headTilt: -0.14 * k, look: 0.8 });
    FX.shockLines(630, 720, 60 + lt * 90, 0.95, '#FFF6D0'); word(lt, 0.05, 'Fists!', 540, 340, 130, '#FF9A40');
  });
  add(Wd('Trees', 7) - 0.06, Wd('Trees', 7), { punch: 0.18, zoom: 0.08, cam: [540, 760], shake: () => 10, hit: 'slam', note: 'an uprooted tree swung' }, (lt, d, t, w) => {
    rocks(t); dust(330, 1280, t, 0.9); const k = eio(seg(lt, 0.1, d)), s = 0.86, y = feet(s, G);
    const vx = 330, px = vx + 40 + k * 90, py = 800 + k * 60;
    king(vx, y, s, t, { armR: reachTo(vx, y, s, false, 1, px + 60, py + 10, -1), armL: reachTo(vx, y, s, false, -1, px - 60, py - 10, 1), eyes: 'angry', mouth: 'shout', brow: -1, look: 0.7 });
    uproot(px, py, -0.12 + k * 0.35, 0.95, t);
    wearer({ x: 830, y: feet(0.78, G), s: 0.78, t, flip: true, eyes: 'wide', mouth: 'o', brow: 0.8, armR: [2.3, 0.9], armL: [0.9, 1.4], look: 0.7, headTilt: -0.1 });
    word(lt, 0.05, 'Trees!', 540, 310, 130, '#C8F08A');
  });
  add(Wd('Rocks', 7) - 0.06, Wd('Rocks', 7), { punch: 0.18, zoom: 0.08, cam: [540, 760], shake: () => 10, hit: 'boom', note: 'rocks fly' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); const u = eo(seg(lt, 0, d)), s = 0.86, y = feet(s, G);
    wearer({ x: 260, y, s, t, armR: [lerp(2.9, 1.3, clamp(lt * 4)), 0.2], armL: [-0.9, -0.6], eyes: 'angry', mouth: 'shout', brow: -1, look: 0.8 });
    king(830, y, s, t, { flip: true, armR: [1.9, 0.9], armL: [1.2, 1.5], eyes: 'angry', mouth: 'o', brow: -1, look: 0.7 });
    boulder(lerp(460, 620, u), 850 - Math.sin(u * 3) * 90, 88, lt * 7);
    for (let i = 0; i < 6; i++) boulder(420 + ((i * 47 + lt * 300 * (i % 2 ? 1 : -1)) % 260 + 260) % 260, 430 + rnd(i) * 140 + (i % 2) * 520, 22 + rnd(i + 3) * 18, lt * 9 + i);
    word(lt, 0.05, 'Rocks!', 540, 330, 130);
  });
  add(Wd('two', 7) - 0.08, Wd('crashed', 7), { punch: 0.16, zoom: 0.1, cam: [540, 800], shake: () => 9, hit: 'slam', note: 'the brothers crash together' }, (lt, d, t, w) => {
    rocks(t); dust(540, 1280, t, 0.9); const u = eo(seg(lt, 0, w + 0.05)), gap = lerp(760, 360, u), s = 0.88, y = feet(s, G);
    const a = { s, t, y, eyes: 'angry', mouth: 'shout', brow: -1, armR: ARM.reach, armL: [0.9, 0.9], look: 0.7, walk: u < 0.98 ? lt * 13 : null, run: u < 0.98 };
    wearer({ ...a, x: 540 - gap / 2 }); king(540 + gap / 2, y, s, t, { ...a, x: 540 + gap / 2, flip: true });
    if (u > 0.9) FX.shockLines(540, 800, 130, 0.9, '#FFF6D0');
  });
  // ---- line 8: losing, but the garland shows
  add(cut(8), Wd('losing', 8), { zoom: 0.12, cam: [540, 820], shake: () => 6, hit: 'thud', note: 'Vali forces Sugriva down' }, (lt, d, t, w) => {
    rocks(t); dust(330, 1280, t, 0.8); const u = eo(seg(lt, 0.1, w + 0.3)), s = 0.9;
    const o = { eyes: 'closed', mouth: 'o', brow: 1, headTilt: -0.15 * u, armR: [2.0, 0.8], armL: [-1.4, -0.9], look: 0.7 };
    sink(320, s, t, u * 0.9, o); garland(320 + 3 * s, lerp(feet(s, G), G - 70 * s, u * 0.9) - 345 * s, s);
    king(750 - u * 60, feet(0.92, G), 0.92, t, { flip: true, eyes: 'angry', mouth: 'shout', brow: -1, armR: [1.35 + Math.sin(t * 14) * 0.05, -0.2], armL: [1.1, 0.5], look: 0.7 });
  });
  add(Wd('But', 8) - 0.08, Wd('vine', 8), { zoom: 0.08, cam: [540, 800], hit: 'pop', note: 'close: the garland on Sugriva' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.55); FX.glow(540, 960, 380, '#FFE08A', 0.5);
    wearer({ x: 540, y: cu(1.18, 420), s: 1.18, t, armR: ARM.down, armL: ARM.down, eyes: 'sad', mouth: 'o', brow: 0.8, look: 0.2 });
    FX.sparkles(540, 1000, 260, t, 10, '#FFF6D0', 0.9); word(lt, w, 'A vine of flowers!', 540, 310, 104);
  });
  // ---- line 9: Ram knows him, the arrow
  add(cut(9), Wd('knew', 9), { zoom: 0.12, cam: [540, 800], hit: 'tock', note: 'Ram behind his tree sees the garland' }, (lt, d, t, w) => {
    rocks(t); FX.glow(770, 720, 300, '#FFE08A', 0.7);
    dust(770, 960, t); wearer({ x: 730, y: feet(0.56, 950), s: 0.56, t, armR: ARM.reach, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.6 });
    king(940, feet(0.56, 950), 0.56, t, { flip: true, armR: ARM.reach, eyes: 'angry', mouth: 'shout', look: 0.6 });
    archer(330, feet(0.95, 1340), 0.95, t, eio(seg(lt, w - 0.5, w + 0.5)), { brow: -0.3 }); tree(70, t, 100);
    nm(lt, w, 'That one!', 700, 300, '#2F7A4B', 60); FX.vignette(0.35);
  });
  add(Wd('And', 9) - 0.08, Wd('arrow', 9), { zoom: 0.1, cam: [540, 780], hit: 'slam', shake: () => 4, note: 'Ram releases the arrow' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.45); const go = lt > w;
    const s = 1.0, y = feet(s, 1340);
    hero(K.RAM, { x: 310, y, s, t, armR: [1.4, 0], armL: go ? [0.9, 1.9] : [1.4, 0.15], eyes: 'angry', mouth: 'flat', brow: -0.5, look: 0.7,
      holdR: (hx, hy) => { K.bow(hx, hy, 0, 1, go ? 0 : 1.3); if (!go) K.arrow(hx + 100, hy, 0, 1, 0.8); } });
    if (go) { const x = lerp(760, 1500, seg(lt, w, w + 0.7)), ay = y - 322 * s; ctx.save(); ctx.globalAlpha = 0.6; ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(560, ay); ctx.lineTo(x - 250, ay); ctx.stroke(); ctx.restore(); FX.glow(x, ay, 170, '#FFE08A', 0.9); K.arrow(x, ay, 0, 1.2, 1); FX.streaks(t, 1, 0.35, '#FFF1DE', 8); }
    word(lt, w, 'Arrow!', 700, 360, 140);
  });
  // ---- line 10: Vali sinks; Tara was right
  add(cut(10), Wd('fell', 10), { zoom: 0.1, cam: [540, 850], note: 'Vali sinks to the ground, no wound' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); FX.vignette(0.5); const u = eio(seg(lt, w - 0.4, w + 0.7));
    sink(540, 1.0, t, u, { eyes: 'sad', mouth: 'frown', brow: 0.8, headTilt: 0.18 * u, armR: armU(u, [0.7, 0.3], [0.3, 0.1]), armL: armU(u, [-0.7, -0.3], [-0.3, -0.1]), look: 0.3 });
    dust(540, 1290, t, 0.5 * u);
  });
  add(Wd('had', 10) - 0.08, Wd('right', 10), { zoom: 0.1, cam: [540, 780], note: 'Tara at the gate, tears' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1 }); cave(t, -215); FX.vignette(0.5);
    queen(540, cu(1.05, 540), 1.05, t, { mouth: 'frown', armR: ARM.chest, armL: [-0.15, -0.15], headTilt: 0.07, look: 0.4 });
    tear(515, 745, (lt * 0.8) % 1, 11); tear(592, 745, (lt * 0.8 + 0.5) % 1, 11);
    word(lt, w, 'Tara was right', 540, 330, 104, '#BFE8FF');
  });
  // ---- line 11: calm end card
  add(cut(11), Wd('Follow', 11), { punch: 0, zoom: 0.06, note: 'calm end card: dusk, slow fade' }, (lt, d, t, w) => {
    rocks(t, { dusk: 1, scroll: lt * 12 }); FX.vignette(0.5);
    queen(340, feet(0.9, G), 0.9, t, { mouth: 'flat', eyes: 'n', brow: 0.3, look: 0.5 });
    wearer({ x: 740, y: feet(0.9, G), s: 0.9, t, flip: true, eyes: 'sad', mouth: 'flat', brow: 0.6, look: 0.4, armR: ARM.down });
    FX.sparkles(540, 800, 420, t, 9, '#FFE08A', 0.5);
    FX.pill('Follow for the next secret', 540, 275, 58, '#8E1E2E', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
