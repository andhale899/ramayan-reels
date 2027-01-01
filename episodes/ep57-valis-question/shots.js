// EP 57: DYING VALI'S QUESTION. Two or three cuts per line, placed on the narration's words.
// Look: evening forest. Vali half-sits on the ground, propped on one arm, golden garland at his neck (no wound, no arrow).
// Vanara look, Ram, archer, flower garland and gate come from ep55-twin-brothers.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Wd } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as FX from '../../src/kit/fx.js';
import * as PL from '../../src/kit/places.js';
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
const word = (lt, w, text, x, y, size = 130, col = '#FFE08A') => FX.glowText(text, x, y, Math.min(size, 1240 / text.length + 8), col, eob(seg(lt, w - 0.05, w + 0.2)), 0);
const endFade = (lt, d) => FX.flash('#000000', 0.55 * eio(seg(lt, d - 1.4, d)));
const SUGRIVA = { ...K.HANUMAN, skin: '#C98A4A', shade: '#A86E36', muzzle: '#E4B27A', lower: '#2F6E9A', lowerDark: '#1E4E74', stole: '#E8742C', stoleDark: '#BF5A1C' };

const poly = (pts, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fill(); };
const disc = (x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };
function mesa(x, base, w, h, col, strata) {
  poly([[x - w * 0.62, base], [x - w * 0.46, base - h * 0.55], [x - w * 0.4, base - h], [x - w * 0.1, base - h * 0.93], [x + w * 0.34, base - h * 1.04], [x + w * 0.46, base - h * 0.5], [x + w * 0.64, base]], col);
  for (let k = 1; k < 4; k++) poly([[x - w * 0.45, base - h * k * 0.23], [x + w * 0.45, base - h * k * 0.24], [x + w * 0.46, base - h * k * 0.24 + 16], [x - w * 0.46, base - h * k * 0.23 + 16]], strata);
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

// ---------- EP 57: the forest, Vali on the ground, Ruma, Angad, the golden garland ----------
const VALI = SUGRIVA;
const tear = (x, y, u, r = 11) => { ctx.save(); ctx.globalAlpha = 1 - u; disc(x, y + u * 120, r, '#BFE8FF'); ctx.restore(); };
const RUMA = { ...K.SITA, skin: '#D59A62', shade: '#B57E48', muzzle: '#EBC08C', saree: '#2F7A6A', sareeDark: '#1F5A4E', blouse: '#E8742C', hair: 'tiara', tail: true };
const ANGAD = { ...SUGRIVA, lower: '#2F8A5A', lowerDark: '#1F6A42', stole: '#F2BE2E', stoleDark: '#C9961A', hair: 'short', hairCol: '#5A2E1C' };
function woods(t, o = {}) { PL.forest(t, { dark: o.dark ?? 0.1, scroll: o.scroll || 0 }); motes(t); }
const memory = () => { FX.flash('#8A4A14', 0.16); FX.vignette(0.65); };
function chain(pts, r) { for (const [x, y] of pts) { disc(x, y, r + 3, '#5A3A0C'); disc(x, y, r, '#F2B632'); disc(x - r * 0.3, y - r * 0.3, r * 0.35, '#FFF0B0'); } }
// golden garland in the wearer's local units (inside holdR / a scaled frame)
const goldNeck = () => { const p = []; for (let i = 0; i < 15; i++) { const a = Math.PI * i / 14; p.push([-Math.cos(a) * 66, -348 + Math.pow(Math.sin(a), 0.8) * 150]); } chain(p, 14); disc(0, -188, 27, '#5A3A0C'); disc(0, -188, 23, '#FFD43B'); disc(0, -188, 9, '#C8283C'); };
// golden garland as a loop in world space, held at both ends
function loop(x, y, w, h) { const p = []; for (let i = 0; i < 30; i++) { const a = i / 30 * TAU; p.push([x + Math.cos(a) * w, y + Math.sin(a) * h]); } chain(p, Math.max(9, w * 0.085)); disc(x, y + h, w * 0.15, '#FFD43B'); disc(x, y + h, w * 0.06, '#C8283C'); }
const band = (pts, w, col) => { ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [lw, c] of [[w + 10, '#1E1416'], [w, col]]) { ctx.lineWidth = lw; ctx.strokeStyle = c; ctx.beginPath(); ctx.moveTo(...pts[0]); for (const p of pts.slice(1)) ctx.lineTo(...p); ctx.stroke(); } };
const foot = (x, y) => { ctx.fillStyle = VALI.shade; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x + 8, y - 24, 24, 48, 0.25, 0, TAU); ctx.fill(); ctx.stroke(); };
// two palms pressed together, in the wearer's local units
const namaste = () => { for (const sd of [-1, 1]) band([[sd * 131, -169], [sd * 14, -245]], 30, sd < 0 ? VALI.shade : VALI.skin); for (const sd of [-1, 1]) band([[sd * 13, -246], [sd * 6, -306]], 22, VALI.skin); };
// Vali half-sitting on the ground, back against a mossy rock, legs stretched to screen right. (x = hips, G = ground)
// o.lean (rad), o.point = front arm, o.join = folded hands, o.neck = false once the garland is given away
function vali(x, G, s, t, o = {}) {
  const th = o.lean ?? -0.5;
  ctx.save(); ctx.translate(x, G - 60 * s); ctx.scale(s, s);
  for (const [rx, ry, w, h, c] of [[-250, -55, 180, 150, '#5C6658'], [-280, -130, 130, 80, '#6F7A68']]) { ctx.fillStyle = c; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(rx, ry, w, h, 0, 0, TAU); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(80, 55, 480, 45, 0, 0, TAU); ctx.fill();
  band([[-40, 20], [-200, 50], [-340, 30], [-390, -30 + Math.sin(t * 1.6) * 8]], 24, VALI.skin);
  band([[10, 0], [250, 10], [440, 25]], 44, VALI.shade); foot(450, 42);
  ctx.save(); ctx.rotate(th); ctx.beginPath(); ctx.rect(-700, -950, 1400, 935); ctx.clip();
  const arms = o.join ? { armR: [0.25, -2.4], armL: [-0.25, 2.4] } : { armR: o.point || [0.45 - th * 0.3, 0.5], armL: [-0.55 + th, -0.1] };
  hero({ ...VALI, tail: false }, { x: 0, y: 0, s: 1, t, eyes: o.eyes || 'sad', mouth: o.mouth || 'flat', brow: o.brow ?? 0.7, look: o.look ?? 0.6, headTilt: o.tilt ?? -th * 0.6, ...arms,
    holdR: () => { if (o.neck !== false) goldNeck(); if (o.join) namaste(); } });
  ctx.restore();
  band([[0, -5], [200, -80], [370, 30]], 50, VALI.skin); foot(382, 46);
  // dhoti over hips and thighs
  ctx.fillStyle = VALI.lower; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-85, -40); ctx.lineTo(50, -55); ctx.lineTo(215, -115); ctx.lineTo(268, -45); ctx.lineTo(250, 45); ctx.lineTo(-70, 45); ctx.closePath(); ctx.fill(); ctx.stroke();
  band([[222, -103], [264, -45], [248, 38]], 9, '#F2B632');
  ctx.save(); ctx.rotate(th * 0.6); band([[-62, -36], [66, -36]], 26, '#F2B632'); ctx.restore();
  ctx.restore();
}
// close-up of Vali: head near (cx, 780)
const valiCu = (t, o = {}, s = 1.08, cx = 540) => { const th = o.lean ?? -0.5; vali(cx - 428 * Math.sin(th) * s, 780 + (428 * Math.cos(th) + 60) * s, s, t, o); };
// Ram calm, bow lowered in the screen-right hand
const ramStand = (x, y, s, t, o = {}) => hero(K.RAM, { x, y, s, t, flip: true, armR: [0.55, 0.35], armL: ARM.down, eyes: 'n', mouth: 'smile', look: 0.6, holdR: (hx, hy) => K.bow(hx, hy, -0.12, 0.85, 0), ...o });
const talk = (t) => (Math.sin(t * 11) > 0 ? 'o' : 'flat');
const angad = (x, G, t, o = {}) => hero(ANGAD, { x, y: feet(o.s ?? 0.62, G), s: o.s ?? 0.62, t, kid: 0.9, eyes: 'sad', mouth: 'frown', brow: 0.8, look: 0.5, ...o });
// the gate with a stone door sliding across; Ruma stands inside, face clear
function rumaGate(t, u) {
  ctx.save(); ctx.translate(720, 1230); ctx.scale(1.3, 1.3); ctx.translate(-755, -1190);
  gate(t);
  hero(RUMA, { x: 800, y: feet(0.6, 1190), s: 0.6, t, flip: true, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.6, armR: [1.25, 0.3] });
  ctx.beginPath(); ctx.moveTo(600, 1190); ctx.lineTo(600, 760); ctx.arc(755, 760, 155, Math.PI, 0); ctx.lineTo(910, 1190); ctx.clip();
  const x = lerp(600, 738, u);
  poly([[590, 590], [x, 590], [x, 1190], [590, 1190]], '#7A4A26');
  for (let k = 0; k < 6; k++) poly([[590, 660 + k * 95], [x, 660 + k * 95], [x, 678 + k * 95], [590, 678 + k * 95]], '#4A2A16');
  poly([[x - 16, 590], [x, 590], [x, 1190], [x - 16, 1190]], '#D9A441');
  ctx.restore();
}

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('question', 0), { punch: 0.08, zoom: 0.06, cam: [540, 840], hit: 'slam', note: 'HOOK: Vali on the ground points at Ram, Ram with lowered bow' }, (lt, d, t, w) => {
    woods(t); vali(340, 1250, 0.9, t, { point: [1.15 + Math.sin(lt * 6) * 0.1, 0.3], mouth: talk(t), eyes: 'wide', brow: 0.9 });
    ramStand(910, feet(0.84, 1250), 0.84, t, { mouth: 'flat', eyes: 'sad' });
    word(lt, -0.3, 'ONE QUESTION!', 540, 280, 140); FX.vignette(0.3);
  });
  add(Wd('that', 0) - 0.08, Wd('today', 0), { zoom: 0.08, cam: [540, 800], hit: 'tock', note: 'close: Vali asking, pointing' }, (lt, d, t, w) => {
    woods(t, { dark: 0.35 }); valiCu(t, { point: [1.35 + Math.sin(lt * 5) * 0.08, 0.5], mouth: talk(t), eyes: 'n' }, 1.05, 500);
    word(lt, w, 'STILL ASKED!', 540, 340, 130); FX.vignette(0.45);
  });
  // ---- line 1: struck, on the ground
  add(cut(1), Wd('lay', 1), { zoom: 0.1, cam: [540, 860], hit: 'thud', note: 'Vali sinks back, propped on one arm; leaves fall' }, (lt, d, t, w) => {
    woods(t); const u = eo(seg(lt, 0, 0.9));
    vali(520, 1240, 0.95, t, { lean: lerp(-0.2, -0.65, u), eyes: 'closed', mouth: 'o' });
    for (let i = 0; i < 12; i++) { const p = (lt * 0.35 + rnd(i)) % 1; ctx.fillStyle = i % 2 ? '#C98A2E' : '#8FAE3E'; ctx.beginPath(); ctx.ellipse(rnd(i + 2) * 1080 + Math.sin(t * 2 + i) * 30, 350 + p * 950, 18, 9, t * 2 + i, 0, TAU); ctx.fill(); }
    word(lt, w, 'VALI FALLS', 540, 330, 112); FX.vignette(0.4);
  });
  add(Wd('struck', 1) - 0.08, Wd('arrow', 1), { zoom: 0.12, cam: [540, 900], hit: 'tock', note: 'wide: the king on the ground, Ram walks near' }, (lt, d, t, w) => {
    woods(t, { dark: 0.25 });
    vali(320, 1230, 0.75, t, { eyes: 'sad', look: 0.7 });
    const x = lerp(990, 870, seg(lt, 0, d));
    ramStand(x, feet(0.75, 1230), 0.75, t, { walk: lt * 6, eyes: 'sad', mouth: 'flat' });
    nm(lt, 0.1, 'KING VALI', 330, 480, '#8E1E2E', 62); FX.vignette(0.4);
  });
  // ---- line 2: why from hiding
  add(cut(2), Wd('brother', 2), { zoom: 0.1, cam: [540, 800], hit: 'pop', note: 'memory: the brothers wrestling' }, (lt, d, t, w) => {
    woods(t); const k = Math.sin(lt * 11) * 30; dust(540, 1240, t, 0.9);
    twins(t, { s: 0.74, gap: 360, lunge: k, a: { armL: ARM.reach, armR: [2.1 + k / 70, 0.5] }, b: { armL: ARM.reach, armR: [2.1 - k / 70, 0.5] } });
    memory(); word(lt, w, 'BROTHER VS BROTHER', 540, 300, 108);
  });
  add(Wd('Why', 2) - 0.08, Wd('hide', 2), { zoom: 0.08, cam: [540, 800], hit: 'whoosh', note: 'memory: Ram behind the tree lets the arrow go' }, (lt, d, t, w) => {
    woods(t, { dark: 0.3 });
    const go = w + 0.15, shot = lt > go;
    hero(K.RAM, { x: 360, y: feet(0.74, 1260), s: 0.74, t, armR: [1.4, 0], armL: shot ? [0.9, 0.5] : [1.4, 0.15], eyes: 'n', mouth: 'flat', look: 0.6,
      holdR: (hx, hy) => { K.bow(hx, hy, 0, 1, shot ? 0 : 1.3); if (!shot) K.arrow(hx + 104, hy, 0, 1, 0.5); } });
    tree(190, t, 105);
    if (shot) { const u = (lt - go) * 2200; K.arrow(700 + u, feet(0.74, 1260) - 238, 0, 1.2, 1); FX.streaks(t, 1, 0.3, '#FFF1DE', 6); }
    memory(); word(lt, w, 'FROM HIDING?', 580, 310, 130, '#FF9A40');
  });
  add(Wd('shoot', 2) - 0.08, Wd('me', 2), { zoom: 0.1, cam: [540, 800], shake: () => 3, hit: 'boom', note: 'close: Vali demands an answer' }, (lt, d, t, w) => {
    woods(t, { dark: 0.4 }); valiCu(t, { point: [1.5 + Math.sin(lt * 9) * 0.1, 0.2], mouth: 'shout', eyes: 'angry', brow: -1 }, 1.05, 500);
    word(lt, w, 'WHY SHOOT?', 540, 340, 130, '#FF9A40'); FX.vignette(0.45);
  });
  // ---- line 3
  add(cut(3), Wd('ever', 3), { zoom: 0.08, cam: [540, 800], hit: 'tock', note: 'close: hurt, hand on chest' }, (lt, d, t, w) => {
    woods(t, { dark: 0.45 }); valiCu(t, { point: [0.3, 2.4], mouth: talk(t), look: 0.3, tilt: 0.38 }, 1.05);
    word(lt, w, 'MY FAULT?', 540, 340, 130); FX.vignette(0.5);
  });
  // ---- line 4: Ram answers
  add(cut(4), Wd('answered', 4), { zoom: 0.08, cam: [540, 760], hit: 'pop', note: 'Ram, calm and kind' }, (lt, d, t, w) => {
    woods(t); FX.glow(540, 780, 480, '#FFE08A', 0.35);
    hero(K.RAM, { x: 540, y: cu(1.05, 440), s: 1.05, t, armR: [0.35, 2.2 + Math.sin(t * 2) * 0.08], armL: ARM.down, eyes: 'n', mouth: talk(t), brow: 0.2, look: -0.4 });
    nm(lt, w, 'RAM ANSWERS', 540, 320, '#1E7F86', 64); FX.vignette(0.35);
  });
  add(Wd('drove', 4) - 0.08, Wd('home', 4), { zoom: 0.08, cam: [540, 800], shake: () => 3, hit: 'slam', note: 'memory: Vali drives Sugriva out of the gate' }, (lt, d, t, w) => {
    woods(t); gate(t); const u = seg(lt, 0, d);
    hero(VALI, { x: lerp(730, 650, u), y: feet(0.8, 1240), s: 0.8, t, flip: true, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.6, armR: [1.75, 0.1], armL: ARM.hip.map((a) => -a), holdR: () => {} });
    const x = lerp(390, 170, u); dust(x, 1240, t, 0.7);
    hero(SUGRIVA, { x, y: feet(0.8, 1240), s: 0.8, t, flip: true, walk: lt * 11, run: true, eyes: 'sad', mouth: 'o', brow: 0.9, look: -0.4 });
    memory(); word(lt, w, 'DRIVEN OUT', 540, 340, 108, '#FF9A40');
  });
  // ---- line 5: Ruma
  add(cut(5), Wd('lived', 5), { zoom: 0.14, cam: [540, 760], hit: 'tock', note: 'memory: Sugriva outside, alive and alone, looks back' }, (lt, d, t, w) => {
    woods(t, { dark: 0.4, scroll: lt * 30 });
    hero(SUGRIVA, { x: 540, y: cu(1.08, 450), s: 1.08, t, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.8, headTilt: 0.08, armR: ARM.chest, armL: ARM.down });
    tear(470, 690, (lt * 0.7) % 1);
    memory(); word(lt, w, 'HE STILL LIVED', 540, 340, 108);
  });
  add(Wd('you', 5) - 0.08, Wd('wife', 5), { zoom: 0.08, cam: [540, 820], hit: 'thud', note: 'memory: the gate closes between Ruma and Sugriva' }, (lt, d, t, w) => {
    woods(t); rumaGate(t, eio(seg(lt, 0.1, d - 0.2)));
    hero(SUGRIVA, { x: 220, y: feet(0.75, 1250), s: 0.75, t, eyes: 'sad', mouth: 'o', brow: 0.9, look: 0.7, armR: [1.45 + Math.sin(t * 4) * 0.08, 0.15] });
    memory(); nm(lt, 0.1, 'HIS WIFE, RUMA', 540, 320, '#2F7A4B', 64);
  });
  // ---- line 6: why it was wrong
  add(cut(6), Wd('daughter', 6), { zoom: 0.08, cam: [540, 800], hit: 'pop', note: 'how it should be: an elder blesses her like a daughter' }, (lt, d, t, w) => {
    woods(t, { dark: 0 }); FX.glow(540, 800, 520, '#FFE08A', 0.4);
    hero(VALI, { x: 330, y: feet(0.75, 1250), s: 0.75, t, eyes: 'n', mouth: 'smile', brow: 0, look: 0.6, armR: [1.9 + Math.sin(t * 3) * 0.05, 0.7] });
    hero(RUMA, { x: 740, y: feet(0.62, 1250), s: 0.62, t, flip: true, eyes: 'closed', mouth: 'smile', look: 0.5, headTilt: 0.15, armR: [0.25, -2.4], armL: [-0.25, 2.4] });
    word(lt, w, 'LIKE A DAUGHTER', 540, 300, 130); FX.vignette(0.3);
  });
  add(Wd('That', 6) - 0.08, Wd('wrong', 6), { zoom: 0.08, cam: [540, 760], hit: 'boom', note: 'Ram, firm but not angry, one hand raised' }, (lt, d, t, w) => {
    woods(t, { dark: 0.45 });
    hero(K.RAM, { x: 520, y: cu(1.05, 450), s: 1.05, t, armR: [1.0, 2.0], armL: ARM.down, eyes: 'n', mouth: talk(t), brow: 0, look: -0.5 });
    word(lt, w, 'THAT WAS WRONG', 540, 330, 118, '#FF9A40'); FX.vignette(0.5);
  });
  add(Wd('and', 6) - 0.08, Wd('price', 6), { zoom: 0.1, cam: [540, 880], hit: 'tock', note: 'Vali hears it, looks down; Ram stands by' }, (lt, d, t, w) => {
    woods(t, { dark: 0.3 });
    vali(320, 1230, 0.78, t, { eyes: 'closed', mouth: 'frown', tilt: 0.55, point: [0.5, 1.6] });
    ramStand(885, feet(0.8, 1230), 0.8, t, { eyes: 'sad', mouth: talk(t), armL: [-0.9, -0.6] });
    word(lt, w, 'THE PRICE', 540, 340, 112); FX.vignette(0.45);
  });
  // ---- line 7: he accepts
  add(cut(7), Wd('silent', 7), { zoom: 0.08, cam: [540, 800], note: 'close: silent, eyes closed' }, (lt, d, t, w) => {
    woods(t, { dark: 0.5 }); valiCu(t, { eyes: 'closed', mouth: 'flat', tilt: lerp(0.3, 0.65, eo(seg(lt, 0, d))), look: 0.3 }, 1.05);
    word(lt, w, 'SILENCE...', 540, 340, 130); FX.vignette(0.55);
  });
  add(Wd('Then', 7) - 0.08, Wd('hands', 7), { zoom: 0.08, cam: [540, 860], hit: 'pop', note: 'close: Vali joins his hands' }, (lt, d, t, w) => {
    woods(t, { dark: 0.2 }); FX.glow(540, 900, 450, '#FFE08A', 0.35);
    valiCu(t, { join: true, lean: -0.25, mouth: talk(t), eyes: 'n' }, 1.05);
    word(lt, w, 'FOLDED HANDS', 540, 340, 130); FX.vignette(0.4);
  });
  add(Wd('You', 7) - 0.08, Wd('right', 7), { zoom: 0.1, cam: [540, 880], note: 'folded hands to Ram, Ram blesses' }, (lt, d, t, w) => {
    woods(t); vali(320, 1230, 0.8, t, { join: true, lean: -0.3, eyes: 'n', mouth: 'smile' });
    ramStand(870, feet(0.8, 1230), 0.8, t, { armL: [-0.5, -2.2] });
    word(lt, w, 'YOU ARE RIGHT', 540, 340, 118); FX.vignette(0.35);
  });
  // ---- line 8: Angad
  add(cut(8), Wd('worry', 8), { zoom: 0.08, cam: [540, 800], hit: 'tock', note: 'close: worried father' }, (lt, d, t, w) => {
    woods(t, { dark: 0.45 }); valiCu(t, { eyes: 'wide', mouth: 'frown', brow: 1, look: 0.8 }, 1.05);
    tear(470, 800, (lt * 0.8) % 1, 10);
    word(lt, w, 'ONE WORRY', 540, 340, 112); FX.vignette(0.5);
  });
  add(Wd('His', 8) - 0.08, Wd('Angad', 8), { zoom: 0.08, cam: [540, 860], hit: 'whoosh', note: 'Angad runs to his father' }, (lt, d, t, w) => {
    woods(t); const u = seg(lt, 0, d - 0.2), x = lerp(990, 760, u);
    vali(330, 1240, 0.82, t, { eyes: 'wide', mouth: 'smile', point: [1.1, 0.3] });
    dust(x + 90, 1240, t, 0.6);
    angad(x, 1240, t, { s: 0.66, flip: true, walk: u < 1 ? lt * 12 : null, run: u < 1, mouth: 'o', armR: [1.3, 0.3] });
    nm(lt, w, 'HIS SON, ANGAD', 660, 360, '#2F7A4B', 66); FX.vignette(0.35);
  });
  // ---- line 9: the promise
  add(cut(9), Wd('promised', 9), { zoom: 0.08, cam: [540, 820], hit: 'pop', note: 'Ram puts his hand on Angad\'s shoulder; Vali watches' }, (lt, d, t, w) => {
    woods(t); FX.glow(700, 800, 420, '#FFE08A', 0.35);
    vali(210, 1240, 0.58, t, { join: true, lean: -0.3, eyes: 'n', mouth: 'smile' });
    angad(620, 1240, t, { eyes: 'n', mouth: 'flat', look: -0.6 });
    hero(K.RAM, { x: 900, y: feet(0.9, 1240), s: 0.9, t, armL: [-0.66, 0], armR: [0.4, 1.9], eyes: 'n', mouth: talk(t), look: -0.6 });
    word(lt, w, 'A PROMISE!', 540, 340, 140); FX.vignette(0.35);
  });
  add(Wd('your', 9) - 0.08, Wd("father's", 9), { zoom: 0.08, cam: [540, 800], note: 'close: Ram and Angad, his hand on the boy\'s shoulder' }, (lt, d, t, w) => {
    woods(t, { dark: 0.15 }); FX.glow(540, 800, 520, '#FFE08A', 0.4);
    angad(356, 1300, t, { s: 0.78, eyes: 'n', mouth: 'smile', brow: 0.2, look: 0.8 });
    hero(K.RAM, { x: 760, y: feet(0.85, 1300), s: 0.85, t, armL: [-1.36, 0], armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.7 });
    word(lt, w, "A FATHER'S LOVE", 540, 300, 104); FX.vignette(0.35);
  });
  // ---- line 10: the golden garland
  add(cut(10), Wd('garland', 10), { zoom: 0.14, cam: [540, 800], hit: 'pop', note: 'insert: the golden garland passes from hand to hand' }, (lt, d, t, w) => {
    woods(t, { dark: 0.55 }); FX.glow(540, 820, 520, '#FFE08A', 0.5);
    const u = eio(seg(lt, 0.2, d - 0.2)), x = lerp(470, 610, u);
    const arm = (x0, y0, x1, y1, col) => { band([[x0, y0], [x1, y1]], 96, col); band([[lerp(x0, x1, 0.82), lerp(y0, y1, 0.82)], [lerp(x0, x1, 0.86), lerp(y0, y1, 0.86)]], 100, '#F2B632'); disc(x1, y1, 66, col); };
    arm(1250, 1120, x + 200, 850, SUGRIVA.skin);
    arm(-170, 1050, x - 200, 820, VALI.shade);
    loop(x, 850, 200, 150);
    for (const [hx, hy, col] of [[x - 200, 835, VALI.shade], [x + 200, 860, SUGRIVA.skin]]) for (let k = 0; k < 3; k++) band([[hx - 30, hy - 30 + k * 30], [hx + 30, hy - 24 + k * 30]], 20, col);
    FX.sparkles(x, 850, 300, t, 10, '#FFF6D0', 0.9); word(lt, w, 'GOLDEN GARLAND', 540, 340, 112); FX.vignette(0.4);
  });
  add(Wd('to', 10) - 0.08, Wd('brother', 10), { zoom: 0.08, cam: [540, 860], hit: 'tock', note: 'Vali holds out the garland, Sugriva takes it' }, (lt, d, t, w) => {
    woods(t); FX.glow(540, 900, 460, '#FFE08A', 0.35);
    vali(330, 1240, 0.82, t, { neck: false, point: [1.3, 0.2], eyes: 'n', mouth: 'smile' });
    hero(SUGRIVA, { x: 840, y: feet(0.82, 1240), s: 0.82, t, flip: true, eyes: 'sad', mouth: 'frown', brow: 0.8, look: 0.6, armR: [0.34, 0.02], armL: [-0.3, -0.3] });
    loop(592, 835, 90, 66); garland(837, feet(0.82, 1240) - 345 * 0.82, 0.82);
    word(lt, w, 'TO SUGRIVA', 500, 340, 112); FX.vignette(0.35);
  });
  add(Wd('he', 10) - 0.08, Wd('fought', 10), { zoom: 0.08, cam: [540, 840], note: 'both brothers: Sugriva wears the golden garland' }, (lt, d, t, w) => {
    woods(t, { dark: 0.3 }); FX.glow(750, 800, 420, '#FFE08A', 0.4);
    vali(330, 1240, 0.82, t, { neck: false, point: [1.15, 0.25], eyes: 'n', mouth: 'smile' });
    const s = 0.86, y = feet(s, 1240);
    hero(SUGRIVA, { x: 840, y, s, t, flip: true, eyes: 'sad', mouth: 'flat', brow: 0.8, look: 0.6, headTilt: 0.1, armR: ARM.down, armL: ARM.down, holdR: () => goldNeck() });
    word(lt, w, 'HIS BROTHER', 490, 340, 118); FX.vignette(0.35);
  });
  // ---- line 11: calm end card
  add(cut(11), Wd('secret', 11), { punch: 0, zoom: 0.06, note: 'calm end card: evening forest, slow fade' }, (lt, d, t, w) => {
    woods(t, { dark: 0.35, scroll: lt * 12 }); FX.vignette(0.45);
    hero(SUGRIVA, { x: 220, y: feet(0.82), s: 0.82, t, eyes: 'n', mouth: 'smile', look: 0.6, armR: ARM.down, holdR: () => goldNeck() });
    angad(530, 1250, t, { eyes: 'n', mouth: 'smile', look: 0.6 });
    hero(K.RAM, { x: 820, y: feet(0.78), s: 0.78, t, armL: [-0.7, -0.45], armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.5 });
    FX.sparkles(540, 800, 420, t, 9, '#FFE08A', 0.5);
    FX.pill('Follow for the next secret', 540, 300, 58, '#8E1E2E', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
