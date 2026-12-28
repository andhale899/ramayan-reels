// FAMOUS MOMENT fm06: WHY HANUMAN IS OFFERED SINDOOR (folk tale). One to three cuts per line, placed on the narration's words.
// Look: vermilion orange + warm gold. Signature visual: clouds of sindoor; Hanuman turns orange from head to toe.
// Local: SINDOOR, KING, powder(), box(), handful(), court(), temple(), bell(), diya().
import { ctx, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Wd } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
const HAN = K.HANUMAN;
// Hanuman covered in sindoor: skin, muzzle and clothes all vivid vermilion-orange
const SINDOOR = { ...HAN, skin: '#FF5A0A', shade: '#D63E04', muzzle: '#FF8C32', lower: '#E23A10', lowerDark: '#AE2806', stole: '#FF8A1E', stoleDark: '#D8640C' };
const mixHex = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), u)).toString(16).padStart(2, '0')).join('');
const turning = (u) => ({ ...SINDOOR, ...Object.fromEntries(['skin', 'shade', 'muzzle', 'lower', 'lowerDark', 'stole', 'stoleDark'].map((k) => [k, mixHex(HAN[k], SINDOOR[k], clamp(u))])) });
const KING = { ...K.RAM, hair: 'crown', quiver: false };

// one shot per narration cut: at = start, key = time of the key word; draw(lt, d, t, w)
function add(at, key, o, draw) {
  const w = key - at;
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(at + (at ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(at + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E4E8A', size = 58) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const word = (lt, w, text, x, y, size = 130, col = '#FFD040') => FX.glowText(text, x, y, size, col, eob(seg(lt, w - 0.05, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.55 * eio(seg(lt, d - 1.4, d)));

const ell = (x, y, rx, ry, c, rot = 0) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); };
const poly = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); };
const line = (pts, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
const sky = (top, low, hz = 1300) => { const g = ctx.createLinearGradient(0, -200, 0, hz); g.addColorStop(0, top); g.addColorStop(1, low); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); };
const RED = ['#FF5A0A', '#FF7A14', '#E8300A', '#FFA028'];

// sindoor powder thrown out from (x, y): soft clouds plus flying grains, loops
function powder(x, y, t, r = 420, n = 60, a = 1) {
  if (a <= 0) return;
  ctx.save();
  for (let i = 0; i < 14; i++) { const p = (t * 0.8 + rnd(i)) % 1, an = rnd(i + 3) * TAU, d = r * (0.25 + p * 0.75); ctx.globalAlpha = a * 0.5 * (1 - p); ell(x + Math.cos(an) * d, y + Math.sin(an) * d * 0.85, 40 + p * 90, 34 + p * 76, RED[i % 4]); }
  for (let i = 0; i < n; i++) { const p = (t * (0.9 + rnd(i + 9) * 0.6) + rnd(i + 1)) % 1, an = rnd(i + 5) * TAU, d = r * (0.2 + p); ctx.globalAlpha = a * (1 - p * p); const rr = 7 + rnd(i + 2) * 14; ell(x + Math.cos(an) * d, y + Math.sin(an) * d * 0.9 + p * p * 140, rr, rr, RED[i % 4]); }
  ctx.restore();
}
function pour(x, y0, y1, t, w = 150) {   // a falling stream of sindoor
  ctx.save();
  for (let i = 0; i < 90; i++) { const p = (t * 1.8 + rnd(i)) % 1; ctx.globalAlpha = 0.95 - p * 0.4; const rr = 10 + rnd(i + 2) * 20; ell(x + (rnd(i + 4) - 0.5) * w * (0.4 + p), lerp(y0, y1, p), rr, rr * 1.3, RED[i % 4]); }
  ctx.restore();
}
function heap(x, y, rx) { ell(x, y, rx, rx * 0.32, '#E8300A'); ell(x, y - rx * 0.16, rx * 0.7, rx * 0.28, '#FF5A0A'); ell(x - rx * 0.2, y - rx * 0.26, rx * 0.3, rx * 0.12, '#FFA028'); }
function box(x, y, s = 1) {   // small gold sindoor box, open, base centre at x, y
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(-78, -54, 30, 58, '#C98E1B', -0.5); ell(-76, -54, 20, 42, '#FFE08A', -0.5);
  poly([[-62, -38], [62, -38], [46, 14], [-46, 14]], '#F2B632'); ell(0, 14, 46, 12, '#C98E1B'); line([[-52, -10], [52, -10]], '#C8283C', 9);
  ell(0, -38, 64, 18, '#C98E1B'); heap(0, -40, 52);
  ctx.restore();
}
function bigPot(x, y, s, rot) {   // a brass pot of sindoor, tipped by rot
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ell(0, 0, 130, 105, '#C98E1B'); ell(-40, -28, 34, 48, '#FFE08A', 0.4); line([[-118, 14], [118, 14]], '#C8283C', 18);
  poly([[-72, -84], [72, -84], [92, -138], [-92, -138]], '#F2B632'); ell(0, -138, 94, 22, '#8A5A2B'); heap(0, -140, 76);
  ctx.restore();
}
// Sita's vermilion parting, drawn over her head (local body coords); u = how far it is drawn
const maang = (u) => () => { line([[1, -497], [1 + 4 * u, -497 + 30 * u]], '#FF3A0A', 11); };
const sita = (o, u = 1) => hero(K.SITA, { extraHeads: maang(u), ...o });
// orange-covered Hanuman, with a light dusting of grains on him
const orange = (o) => hero(SINDOOR, o);
const namaskar = { armR: [0.35, -2.55], armL: [-0.35, 2.55] };
function chamber(t) { PL.palaceChamber(t, {}); FX.glow(540, 800, 700, '#FFE0A0', 0.35); }
function court(t, throne = true) { PL.ayodhyaCourt(t, { throne }); }
function laugher(c, x, y, s, t, i, o = {}) {
  const b = Math.abs(Math.sin(t * 9 + i * 1.7));
  hero(c, { x, y: y - b * 22 * s, s, t: t + i, eyes: 'closed', mouth: b > 0.4 ? 'shout' : 'grin', headTilt: (i % 2 ? 1 : -1) * 0.12 * b, armR: i % 3 === 0 ? [0.3, -2.3] : i % 3 === 1 ? ARM.point : [0.8, 1.6], armL: i % 3 === 1 ? [-0.4, 2.3] : null, ...o });
}
function haha(x, y, t, a = 1) { for (let i = 0; i < 3; i++) { const p = (t * 0.8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = a * (1 - p * p); FX.glowText('Ha ha!', x + [-260, 250, 0][i], y - p * 110, 58 + p * 26, '#FFD040', 1, [-0.18, 0.16, 0][i]); ctx.restore(); } }
function tear(x, y, t) { const p = (t * 0.7) % 1; ell(x, y + p * 46, 9, 14, '#BFE8FF'); ell(x - 3, y + p * 46 - 4, 3, 4, '#FFFFFF'); }
function armAround(pts, col) { line(pts, '#1E1416', 52); line(pts, col, 41); const [x, y] = pts[pts.length - 1]; ell(x, y, 27, 27, '#1E1416'); ell(x, y, 22, 22, col); }
function bell(x, y, t, s = 1, amp = 0.35) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 7) * amp); ctx.scale(s, s);
  line([[0, 0], [0, 110]], '#C98E1B', 12);
  ctx.fillStyle = '#F2B632'; ctx.beginPath(); ctx.moveTo(-75, 250); ctx.quadraticCurveTo(-55, 230, -52, 170); ctx.quadraticCurveTo(-45, 105, 0, 105); ctx.quadraticCurveTo(45, 105, 52, 170); ctx.quadraticCurveTo(55, 230, 75, 250); ctx.closePath(); ctx.fill();
  line([[-72, 248], [72, 248]], '#C98E1B', 18); ell(-24, 165, 10, 36, '#FFE08A', 0.2); ell(Math.sin(t * 7 + 1) * 18, 268, 17, 17, '#8A5A2B');
  ctx.restore();
}
function diya(x, y, s, t) {
  FX.glow(x, y - 70 * s, 190 * s, '#FFB030', 0.7);
  FX.flames(x, y - 22 * s, 80 * s, 130 * s, t + x, 1);
  ctx.fillStyle = '#B8652A'; ctx.beginPath(); ctx.ellipse(x, y - 24 * s, 90 * s, 52 * s, 0, 0, Math.PI); ctx.fill(); line([[x - 90 * s, y - 24 * s], [x + 90 * s, y - 24 * s]], '#F2B632', 12 * s);
}
function temple(t) {
  sky('#3A1020', '#8A2A1A'); FX.glow(540, 850, 800, '#FFB040', 0.55);
  ctx.fillStyle = '#5A1A14'; ctx.beginPath(); ctx.moveTo(150, 1350); ctx.lineTo(150, 760); ctx.arc(540, 760, 390, Math.PI, 0); ctx.lineTo(930, 1350); ctx.closePath(); ctx.fill(); ctx.lineWidth = 34; ctx.strokeStyle = '#F2B632'; ctx.stroke();
  for (const x of [80, 1000]) { poly([[x - 50, 420], [x + 50, 420], [x + 50, 1380], [x - 50, 1380]], '#C98E1B'); for (let k = 0; k < 5; k++) line([[x - 50, 520 + k * 190], [x + 50, 520 + k * 190]], '#FFE08A', 14); }
  for (let i = 0; i <= 20; i++) { const u = i / 20, x = 60 + u * 960, y = 440 + Math.sin(u * Math.PI * 2) ** 2 * 90 + Math.sin(t * 2 + i) * 4; ell(x, y, 28, 28, i % 2 ? '#FF9A1E' : '#FFD040'); }
  poly([[-400, 1350], [1500, 1350], [1500, 2400], [-400, 2400]], '#4A1A14'); line([[-400, 1350], [1500, 1350]], '#F2B632', 18);
}

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('red', 0), { punch: 0.08, zoom: 0.08, cam: [540, 880], shake: (lt) => 6 + 10 * (1 - clamp(lt / 0.6)), hit: 'slam', note: 'HOOK: Hanuman flings and rubs sindoor on himself, clouds flying' }, (lt, d, t, w) => {
    chamber(t); FX.glow(540, 1000, 750, '#FF8A2A', 0.6);
    const sw = Math.sin(lt * 10 + 1);
    powder(540, 1100, lt + 0.35, 480, 70);
    hero(turning(0.45 + lt * 0.3), { x: 540, y: 1450, s: 1.25, t, armR: [2.35 + sw * 0.4, 0.5], armL: [-0.45, 2.3 + sw * 0.3], eyes: 'closed', mouth: 'grin', look: 0.1 });
    heap(850, 730 - sw * 40, 60); powder(850, 730 - sw * 40, lt + 0.2, 220, 34); powder(500, 1180, lt * 1.3 + 0.5, 240, 30, 0.8);
    FX.glowText('Sindoor!', 540, 400, 150, '#FF7A14', 0.85 + 0.15 * eob(clamp(lt / 0.25)));
  });
  add(Wd('and', 0) - 0.08, Wd('laughed', 0), { zoom: 0.12, cam: [540, 850], hit: 'pop', shake: (lt) => 4, note: 'the whole court bursts out laughing at orange Hanuman' }, (lt, d, t, w) => {
    court(t, false);
    laugher(K.SHATRUGHNA, 190, feet(0.82, 1270), 0.82, t, 0, { look: 0.7 });
    laugher(K.BHARAT, 900, feet(0.85, 1290), 0.85, t, 1, { look: -0.7, flip: true });
    orange({ x: 540, y: feet(0.95, 1450), s: 0.95, t, armR: ARM.hip, armL: [-0.6, 2.0], eyes: 'n', mouth: 'smile', look: 0 });
    powder(540, 1050, lt, 300, 20, 0.55);
    word(lt, w, 'Ha ha ha!', 540, 370, 140);
  });
  // ---- line 1: Sita's morning
  add(cut(1), Wd('Sita', 1), { zoom: 0.1, cam: [540, 850], hit: 'sparkle', note: 'morning: Sita with a sindoor box in her chamber' }, (lt, d, t, w) => {
    chamber(t);
    sita({ x: 440, y: feet(1.0, 1420), s: 1.0, t, armR: [0.55, 1.6 + Math.sin(lt * 3) * 0.1], armL: [-0.4, -0.5], eyes: 'closed', mouth: 'smile', look: 0.4 }, 0);
    poly([[650, 1100], [930, 1100], [910, 1420], [670, 1420]], '#8A5A2B'); poly([[630, 1070], [950, 1070], [950, 1110], [630, 1110]], '#F2B632'); box(790, 1056, 1.3);
    nm(lt, w, 'Mother Sita', 540, 320, '#B8323E', 62);
  });
  add(Wd('sindoor', 1) - 0.08, Wd('hair', 1), { zoom: 0.14, cam: [540, 880], hit: 'tock', note: 'close-up: the red line goes into the parting of her hair' }, (lt, d, t, w) => {
    sky('#8A2A3A', '#F6B66B'); FX.glow(540, 800, 650, '#FFE0A0', 0.6);
    const u = eio(seg(lt, 0.1, Math.max(0.8, d - 0.35)));
    sita({ x: 540, y: 1640, s: 1.6, t, armR: [2.76, 1.81], armL: ARM.down.map((v) => -v), eyes: 'closed', mouth: 'smile', look: 0 }, u);
    FX.sparkles(545, 860, 130, t, 8, '#FFE08A', u);
    word(lt, w, 'Sindoor in her hair', 540, 380, 92, '#FF7A14');
  });
  // ---- line 2: the question
  add(cut(2), Wd('why', 2), { zoom: 0.14, cam: [540, 880], hit: 'pop', note: 'curious Hanuman points at the box and asks' }, (lt, d, t, w) => {
    chamber(t);
    sita({ x: 250, y: feet(0.82, 1400), s: 0.82, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.7 });
    hero(HAN, { x: 760, y: feet(0.92, 1430), s: 0.92, t, armR: ARM.chest, armL: [-1.45, -0.15], eyes: 'wide', mouth: Math.sin(t * 13) > 0 ? 'o' : 'smile', look: -0.8, headTilt: -0.14 });
    box(505, 1010, 0.8); line([[505, 1025], [505, 1420]], '#8A5A2B', 26); ell(505, 1420, 90, 18, '#8A5A2B');
    word(lt, w, 'Mother, why?', 540, 370, 120);
  });
  // ---- line 3: the answer
  add(cut(3), Wd('smiled', 3), { zoom: 0.14, cam: [540, 870], hit: 'sparkle', note: 'close-up: Sita smiles' }, (lt, d, t, w) => {
    chamber(t); FX.glow(540, 880, 600, '#FFD070', 0.5);
    sita({ x: 540, y: 1540, s: 1.45, t, armR: ARM.chest, eyes: 'closed', mouth: 'smile', look: 0 });
    FX.sparkles(540, 860, 360, t, 14, '#FFE08A', 0.9);
    nm(lt, w, 'Sita smiled', 540, 340, '#B8323E', 58);
  });
  add(Wd('Ram', 3) - 0.08, Wd('long', 3), { zoom: 0.08, cam: [540, 850], hit: 'tock', note: 'a golden vision of Ram glows above her' }, (lt, d, t, w) => {
    sky('#3A2458', '#E8904A'); FX.glow(540, 650, 560, '#FFF3B0', 0.85);
    ell(540, 660, 260, 260, 'rgba(255,240,190,0.55)');
    ctx.save(); ctx.beginPath(); ctx.arc(540, 660, 255, 0, TAU); ctx.clip(); hero(KING, { x: 540, y: 1080, s: 0.95, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0 }); ctx.restore();
    ctx.strokeStyle = '#F2B632'; ctx.lineWidth = 18; ctx.beginPath(); ctx.arc(540, 660, 262, 0, TAU); ctx.stroke();
    sita({ x: 250, y: feet(0.66, 1450), s: 0.66, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'smile', look: 0.6 });
    box(760, 1350, 1.4); FX.sparkles(540, 660, 360, t, 16, '#FFFFFF', 0.9);
    word(lt, w, 'Long life for Ram', 540, 1080, 96);
  });
  // ---- line 4: Hanuman thinks
  add(cut(4), Wd('thought', 4), { zoom: 0.14, cam: [540, 870], hit: 'tock', note: 'close-up: Hanuman thinking, hand on chin' }, (lt, d, t, w) => {
    sky('#1B2A66', '#C96A4A'); FX.glow(540, 900, 650, '#FFC040', 0.4);
    hero(HAN, { x: 540, y: 1540, s: 1.4, t, armR: [0.5, 2.75], armL: [-0.5, 1.9], eyes: 'wide', mouth: 'flat', look: 0.4, headTilt: 0.1 });
    for (const [x, y, r] of [[730, 730, 20], [790, 660, 32], [860, 560, 70]]) ell(x, y, r, r, '#FFFFFF');
    box(862, 585, 0.6);
    word(lt, w, 'Hmm…', 430, 380, 120);
  });
  add(Wd('pinch', 4) - 0.08, Wd('pinch', 4), { zoom: 0.16, cam: [540, 900], hit: 'pop', note: 'insert: one tiny pinch of sindoor over the box' }, (lt, d, t, w) => {
    sky('#2A1038', '#8A2A2A'); FX.glow(540, 900, 650, '#FFC060', 0.55);
    box(540, 1180, 2.6);
    const y = 800 - Math.sin(clamp(lt) * Math.PI / 2) * 60;
    armAround([[1200, y - 120], [860, y - 60], [620, y]], '#EEC39C'); line([[640, y - 14], [560, y + 30]], '#1E1416', 34); line([[640, y - 14], [560, y + 30]], '#EEC39C', 24); line([[650, y + 30], [568, y + 50]], '#1E1416', 34); line([[650, y + 30], [568, y + 50]], '#EEC39C', 24);
    ell(553, y + 40, 24, 22, '#FF5A0A'); pour(550, y + 60, 1060, lt * 0.7, 30);
    FX.sparkles(550, y + 40, 130, t, 10, '#FFE08A', 1);
    word(lt, w, 'Just a pinch!', 540, 380, 116);
  });
  add(Wd('what', 4) - 0.08, Wd('body', 4), { zoom: 0.14, cam: [540, 870], hit: 'slam', note: 'eyes shine: a whole pot of sindoor and a bright idea' }, (lt, d, t, w) => {
    sky('#5A1438', '#F6A04A'); FX.glow(540, 850, 750, '#FFD040', 0.55);
    FX.shockLines(540, 870, 300, eo(seg(lt, 0, 0.3)) * 0.8, '#FFF3B0');
    hero(HAN, { x: 540, y: feet(0.82, 1420), s: 0.82, t, armR: [2.5, 0.3], armL: [-2.5, -0.3], eyes: 'wide', mouth: 'grin', look: 0 });
    bigPot(870, 1330, 1.1, 0); heap(190, 1420, 150); powder(870, 1150, lt, 160, 20, 0.7);
    word(lt, w, 'Whole body?!', 540, 360, 116, '#FF7A14');
  });
  // ---- line 5: head to toe
  add(cut(5), Wd('head', 5), { zoom: 0.08, cam: [540, 850], hit: 'whoosh', shake: (lt) => 8, note: 'he upends the big pot over his own head' }, (lt, d, t, w) => {
    chamber(t); FX.glow(540, 900, 700, '#FF7A14', 0.6);
    hero(turning(lt / Math.max(0.6, d)), { x: 540, y: feet(0.95, 1430), s: 0.95, t, armR: [2.7, 0.35], armL: [-2.7, -0.35], eyes: 'closed', mouth: 'grin', look: 0 });
    bigPot(540, 520, 0.95, Math.PI * 0.92); pour(540, 650, 1400, lt, 220);
    heap(540, 1425, 120 + 160 * clamp(lt / d)); powder(540, 880, lt, 380, 36, 0.8);
    word(lt, w, 'Head…', 540, 300, 120);
  });
  add(Wd('to', 5) - 0.08, Wd('toe', 5), { punch: 0.1, zoom: 0.1, cam: [540, 870], hit: 'slam', shake: (lt) => 14 * (1 - clamp(lt / 0.6)), note: 'REVEAL: orange from head to toe inside a burst of sindoor' }, (lt, d, t, w) => {
    sky('#3A0E28', '#A8301A'); FX.glow(540, 900, 800, '#FFD040', 0.6);
    powder(540, 950, lt + 0.2, 520, 80);
    orange({ x: 540, y: feet(0.92, 1440), s: 0.92, t, armR: [1.9, 0.6], armL: [-1.9, -0.6], eyes: 'n', mouth: 'grin', look: 0 });
    heap(540, 1450, 260);
    word(lt, w, '…to toe!', 540, 370, 140, '#FF7A14');
  });
  // ---- line 6: into the court
  add(cut(6), Wd('court', 6), { zoom: 0.08, cam: [540, 850], hit: 'tock', note: 'orange Hanuman strides into the court leaving orange footprints' }, (lt, d, t, w) => {
    court(t); const x = lerp(230, 560, clamp(lt / Math.max(0.8, d)));
    for (let i = 0; i < 5; i++) { const fx = 80 + i * 110; if (fx < x - 60) ell(fx, 1425 + (i % 2) * 30, 46, 16, '#FF5A0A'); }
    orange({ x, y: feet(0.9, 1420), s: 0.9, t, walk: lt * 7, eyes: 'n', mouth: 'smile', look: 0.6 });
    powder(x, 1100, lt, 230, 16, 0.55);
    nm(lt, w, 'The royal court', 540, 320, '#8E1E2E', 62);
  });
  add(Wd('everybody', 6) - 0.08, Wd('laughed', 6), { zoom: 0.14, cam: [540, 900], hit: 'pop', shake: (lt) => 5, note: 'close on the courtiers, rocking with laughter' }, (lt, d, t, w) => {
    court(t, false);
    laugher(K.SUMITRA, 190, feet(0.82, 1420), 0.82, t, 0, { look: 0.5, armR: ARM.chest });
    laugher(K.BHARAT, 890, feet(0.88, 1430), 0.88, t, 1, { look: -0.6, flip: true });
    laugher(K.PRINCE_LAKSHMAN, 540, feet(0.95, 1460), 0.95, t, 2, { look: 0, armR: [0.3, -2.3], armL: [-0.3, 2.3] });
    haha(540, 430, t);
  });
  // ---- line 7: Ram does not laugh
  add(cut(7), Wd('not', 7), { zoom: 0.16, cam: [540, 860], hit: 'slam', note: 'close-up: Ram, quiet and serious' }, (lt, d, t, w) => {
    court(t, false); FX.flash('#1A1030', 0.45); FX.glow(540, 880, 560, '#FFE0A0', 0.45);
    hero(KING, { x: 540, y: 1540, s: 1.4, t, armR: ARM.down, eyes: 'n', mouth: 'flat', brow: 0.3, look: 0.2 });
    word(lt, w, 'Ram did not laugh', 540, 350, 96, '#BFE8FF');
  });
  add(Wd('Hanuman', 7) - 0.08, Wd('what', 7), { zoom: 0.1, cam: [540, 860], hit: 'tock', note: 'Ram on the throne asks orange Hanuman' }, (lt, d, t, w) => {
    court(t); PL.ayodhyaCourt(t, { throneX: 320 });
    hero(KING, { x: 320, y: feet(0.72, 1230), s: 0.72, t, armR: ARM.reach, eyes: 'n', mouth: Math.sin(t * 12) > 0 ? 'o' : 'smile', brow: 0.4, look: 0.7 });
    orange({ x: 780, y: feet(0.82, 1430), s: 0.82, t, armR: ARM.down, eyes: 'wide', mouth: 'smile', look: -0.8 });
    word(lt, w, 'What have you done?', 540, 370, 88);
  });
  // ---- line 8: the reason
  add(cut(8), Wd('lord', 8), { zoom: 0.1, cam: [540, 880], hit: 'sparkle', note: 'Hanuman bows with folded hands before Ram' }, (lt, d, t, w) => {
    court(t, false); PL.ayodhyaCourt(t, { throneX: 290 }); const b = eo(seg(lt, 0, 0.7));
    hero(KING, { x: 290, y: feet(0.72, 1230), s: 0.72, t, armR: ARM.bless, eyes: 'n', mouth: 'flat', look: 0.7 });
    ctx.save(); ctx.translate(770, 1430); ctx.rotate(-0.16 * b); orange({ x: 0, y: -470 * 0.82, s: 0.82, t, ...namaskar, eyes: 'closed', mouth: 'smile', look: -0.8, headTilt: -0.15 * b }); ctx.restore();
    nm(lt, w, 'My lord…', 540, 340, '#C9561C', 64);
  });
  add(Wd('your', 8) - 0.08, Wd('long', 8), { zoom: 0.14, cam: [540, 870], hit: 'sparkle', note: 'close-up: orange face, pure devotion' }, (lt, d, t, w) => {
    sky('#3A1A58', '#F6A04A'); FX.glow(540, 850, 700, '#FFF3B0', 0.65);
    orange({ x: 540, y: 1540, s: 1.4, t, ...namaskar, eyes: lt < w ? 'n' : 'closed', mouth: 'smile', look: 0 });
    FX.sparkles(540, 850, 440, t, 16, '#FFE08A', 0.9);
    word(lt, w, 'For your long life', 540, 360, 96);
  });
  // ---- line 9: the embrace
  add(cut(9), Wd('eyes', 9), { zoom: 0.18, cam: [540, 880], hit: 'sparkle', note: 'close-up: tears in the eyes of Ram' }, (lt, d, t, w) => {
    sky('#1B2A66', '#B87A9A'); FX.glow(540, 900, 650, '#FFE0A0', 0.5);
    const s = 1.5, x = 540, y = 1600;
    hero(KING, { x, y, s, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', brow: 0.7, look: 0 });
    tear(x - 22 * s, y - 420 * s, lt); tear(x + 42 * s, y - 420 * s, lt + 0.5);
    word(lt, w, 'Tears in his eyes', 540, 340, 96, '#BFE8FF');
  });
  add(Wd('held', 9) - 0.08, Wd('held', 9), { punch: 0.08, zoom: 0.12, cam: [540, 880], hit: 'sparkle', note: 'Ram embraces Hanuman' }, (lt, d, t, w) => {
    court(t, false); FX.glow(540, 900, 700, '#FFD070', 0.65);
    const k = eio(seg(lt, 0, 0.6)), rx = lerp(300, 440, k), hx = lerp(790, 645, k);
    orange({ x: hx, y: feet(0.92, 1430), s: 0.92, t, armR: [-0.3, -0.3], armL: [-1.25, -0.9], eyes: 'closed', mouth: 'smile', look: -0.6, headTilt: -0.1 * k });
    hero(KING, { x: rx, y: feet(1.0, 1430), s: 1.0, t, armR: [0.5, 0.5], armL: [-0.3, -0.3], eyes: 'closed', mouth: 'smile', look: 0.6, headTilt: 0.1 * k });
    armAround([[rx + 90, 1430 - 790], [rx + 190, 1430 - 640], [hx + 60, 1430 - 670]], '#4E7FC0');
    FX.sparkles(540, 850, 470, t, 18, '#FFE08A', k);
    word(lt, w, 'He held him close', 540, 340, 96);
  });
  // ---- line 10: the custom
  add(cut(10), Wd('People', 10), { zoom: 0.08, cam: [540, 850], hit: 'tock', note: 'a temple today: orange Hanuman, diyas and a swinging bell' }, (lt, d, t, w) => {
    temple(t);
    orange({ x: 540, y: feet(0.8, 1350), s: 0.8, t, armR: ARM.bless, armL: [-0.6, 2.0], eyes: 'n', mouth: 'smile', look: 0 });
    bell(200, 480, t, 1); bell(880, 480, t + 0.5, 1); diya(230, 1430, 1.0, t); diya(850, 1430, 1.0, t);
    word(lt, w, 'Even today', 540, 310, 120);
  });
  add(Wd('wears', 10) - 0.08, Wd('sindoor', 10), { zoom: 0.14, cam: [540, 900], hit: 'ding', note: 'a plate of sindoor is offered by the lamp' }, (lt, d, t, w) => {
    temple(t);
    orange({ x: 540, y: feet(0.72, 1240), s: 0.72, t, ...namaskar, eyes: 'closed', mouth: 'smile', look: 0 });
    const y = lerp(1420, 1290, eo(clamp(lt / 0.7)));
    ell(540, y, 250, 52, '#C98E1B'); ell(540, y - 12, 225, 40, '#F2B632'); heap(540, y - 26, 130);
    powder(540, y - 60, lt, 220, 24, 0.7); diya(160, 1420, 1.0, t); diya(920, 1420, 1.0, t); bell(880, 440, t, 0.9);
    word(lt, w, 'Sindoor', 540, 370, 130, '#FF7A14');
  });
  // ---- line 11: calm end card
  add(cut(11), Wd('next', 11), { punch: 0.08, zoom: 0.1, cam: [540, 850], note: 'quiet temple lamps, close on Hanuman' }, (lt, d, t, w) => {
    temple(t);
    orange({ x: 540, y: 1480, s: 1.2, t, ...namaskar, eyes: 'closed', mouth: 'smile', look: 0 });
    diya(160, 1430, 1.1, t); diya(920, 1430, 1.1, t);
    nm(lt, w, 'Ramayan secrets', 540, 320, '#8E1E2E', 60);
  });
  add(Wd('secret', 11) - 0.08, Wd('Ramayan', 11), { punch: 0, zoom: 0.05, cam: [540, 850], note: 'calm end card: temple, subscribe pill, slow fade' }, (lt, d, t, w) => {
    temple(t);
    orange({ x: 540, y: feet(0.82, 1330), s: 0.82, t, ...namaskar, eyes: 'closed', mouth: 'smile', look: 0 });
    bell(200, 480, t, 0.9, 0.15); bell(880, 480, t + 0.5, 0.9, 0.15); diya(190, 1420, 0.9, t); diya(890, 1420, 0.9, t);
    FX.pill('Follow for more', 540, 1210, 52, '#C9561C', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
