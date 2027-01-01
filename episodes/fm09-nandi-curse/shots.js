// FAMOUS MOMENT fm09: THE CURSE OF NANDI ON RAVAN. Two or three cuts per line, placed on the narration's words.
// Look: bright Kailash blue-white, then thunder violet, then Lanka fire gold. Signature visual: Nandi grows against the storm.
// Local: NANDI, nandi(), trident(), kailash(), pushpak(), vanaras(), burningLanka(), storm(), plus the fm07 sea and fly().
// Source: Valmiki Ramayana, Uttara Kanda 16; Sundara Kanda 54.
import { ctx, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Wd } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
const HAN = K.HANUMAN;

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
function sun(x, y, r, t, fruit = 0) {
  FX.glow(x, y, r * 2.2, '#FFB030', 0.75);
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.15);
  for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); poly([[-r * 0.09, r * 1.08], [r * 0.09, r * 1.08], [0, r * 1.42]], '#FFC83D'); }
  ctx.restore();
  ell(x, y, r, r, '#FF9A1E'); ell(x - r * 0.08, y - r * 0.08, r * 0.82, r * 0.82, '#FFC232'); ell(x - r * 0.2, y - r * 0.22, r * 0.45, r * 0.45, '#FFE27A');
  if (fruit > 0) { ctx.save(); ctx.globalAlpha = fruit; line([[x, y - r], [x + 14, y - r - 70]], '#7A4E2C', 18); ell(x + 80, y - r - 55, 80, 32, '#3E9A52', -0.4); ctx.restore(); }
}
const blueSky = (top = '#0F2F66', mid = '#2F6CA8', low = '#F6C56A', hz = 900) => { const g = ctx.createLinearGradient(0, -200, 0, hz); g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, low); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); };
function water(t, y0, y1 = 2300) {
  const g = ctx.createLinearGradient(0, y0, 0, y0 + 700); g.addColorStop(0, '#2A78B0'); g.addColorStop(1, '#0B2A57'); ctx.fillStyle = g; ctx.fillRect(-400, y0, 1900, y1 - y0);
  for (let r = 0; r < 12; r++) { const y = y0 + 20 + r * r * 5 + r * 24, k = 0.35 + r * 0.09; for (let i = -2; i < 8; i++) { const x = i * 220 + ((t * (40 + r * 14)) % 220) + (r % 2) * 110; ctx.strokeStyle = r % 3 ? 'rgba(190,230,255,0.6)' : 'rgba(255,224,138,0.75)'; ctx.lineWidth = 4 + r * 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 60 * k, y - 30 * k, x + 120 * k, y); ctx.stroke(); } }
}
function tinyLanka(x, y, s, t) {
  FX.glow(x, y - 30, 190 * s, '#FFE08A', 0.7);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 4, 130, 22, '#3A2440');
  [[-70, 45], [-35, 75], [0, 110], [38, 70], [72, 40]].forEach(([tx, h]) => { poly([[tx - 17, 0], [tx + 17, 0], [tx + 13, -h], [tx, -h - 28], [tx - 13, -h]], '#FFD040'); });
  ctx.restore(); FX.sparkles(x, y - 60, 100 * s, t, 6, '#FFF3B0', 0.8);
}
function fly(x, y, s, rot, t, o = {}, c = HAN) {   // body tipped forward, one fist leading
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  hero(c, { x: 0, y: 0, s, t, armR: ARM.up, armL: [-0.25, -0.15], eyes: 'n', mouth: 'smile', wind: 1, ...o });
  ctx.restore();
}
const bez = (p, u) => [0, 1].map((k) => (1 - u) ** 3 * p[0][k] + 3 * (1 - u) ** 2 * u * p[1][k] + 3 * (1 - u) * u * u * p[2][k] + u ** 3 * p[3][k]);
function trail(p, u, t) {   // glowing light trail along a bezier path up to u
  for (let i = 0; i <= 46; i++) { const k = (i / 46) * u, [x, y] = bez(p, k), r = 4 + 16 * (i / 46); ell(x, y, r * 1.8, r * 1.8, 'rgba(255,208,64,0.3)'); ell(x, y, r, r, '#FFF3B0'); }
  const [x, y] = bez(p, u); FX.glow(x, y, 150, '#FFF3B0', 0.9); FX.sparkles(x, y, 90, t, 7, '#FFFFFF', 0.9);
}
const RAVAN1 = { ...K.RAVAN, tenHeads: false };   // one head, for the thrown-back laugh
// Nandi, Shiva's guard: monkey-like face, pale ash-white fur, curved bull horns, tripundra, rudraksha, trident
const NANDI = { skin: '#C9CDD4', shade: '#A4AAB6', muzzle: '#EBC2AE', lower: '#C9862A', lowerDark: '#8E5A14', border: '#3A2A1C', stole: '#2F4E8A', stoleDark: '#21386A', hair: 'short', hairCol: '#F4F2EE', brow: '#5A5E6A', rudraksha: true, armband: true, earring: true, bangles: true, belt: '#3A2A1C', plainBelt: true, tail: true };
function trident(x, y) {   // x, y = the gripping hand; the butt rests on the ground (local y 470)
  line([[x, 462], [x, y - 400]], '#1E1416', 30); line([[x, 462], [x, y - 400]], '#C98E1B', 18);
  const ty = y - 400;
  for (const [pts, w] of [[[[x - 78, ty - 130], [x - 70, ty - 20], [x, ty]], 20], [[[x + 78, ty - 130], [x + 70, ty - 20], [x, ty]], 20], [[[x, ty], [x, ty - 160]], 24]]) { line(pts, '#1E1416', w + 12); line(pts, '#FFD040', w); }
  ell(x, y, 27, 27, '#1E1416'); ell(x, y, 22, 22, NANDI.skin);
}
// o.blaze 0..1 = burning eyes; o.leftHand = the other arm holds the trident
function nandi(o) {
  const { x, y, s, leftHand = false, blaze = 0, ...rest } = o;
  ctx.save(); ctx.translate(x, y); ctx.scale(1.12, 1);
  const grip = !leftHand ? { armR: [0.5, 0.95], holdR: trident } : { armL: [-0.3, -1.0], holdL: trident };
  hero(NANDI, { x: 0, y: 0, s, mouth: 'flat', look: 0, ...grip, ...rest,
    back: () => { for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) ell(sd * (64 - i * i * 2), -452 + i * 30, 30, 24, '#F4F2EE'); },
    extraHeads: () => {
      const hy = -428, lk = 0.25 + (rest.look || 0) * 0.3, fx = lk * 25;
      for (const sd of [-1, 1]) {   // curved bull horns
        const horn = () => { ctx.beginPath(); ctx.moveTo(sd * 34, hy - 54); ctx.bezierCurveTo(sd * 96, hy - 58, sd * 124, hy - 100, sd * 96, hy - 158); ctx.bezierCurveTo(sd * 92, hy - 112, sd * 72, hy - 92, sd * 26, hy - 78); ctx.closePath(); };
        horn(); ctx.fillStyle = '#F2D28A'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#1E1416'; ctx.stroke();
      }
      for (let k = 0; k < 3; k++) { line([[fx - 22, hy - 44 + k * 8], [fx + 22, hy - 44 + k * 8]], '#4A4E5A', 6); line([[fx - 22, hy - 44 + k * 8], [fx + 22, hy - 44 + k * 8]], '#FFFFFF', 3.5); }
      ell(fx, hy - 36, 4.5, 7, '#C8283C');
      if (blaze > 0) for (const sd of [-1, 1]) { const ex = fx + sd * 24.5, ey = hy - 5; FX.glow(ex, ey, 30, '#FF5A1E', blaze); ell(ex, ey, 9 * blaze, 6 * blaze, '#FF7A1E'); ell(ex, ey, 4 * blaze, 3 * blaze, '#FFF3B0'); }
    } });
  ctx.restore();
}
function kailash(t, o = {}) {   // bright blue-white snow peaks; ground line about y 1250
  blueSky('#1E6FC8', '#79BEF0', '#EAF7FF', 1250);
  for (let i = 0; i < 5; i++) { const x = ((i * 370 + t * 18) % 1700) - 300, y = 340 + rnd(i) * 260; ell(x, y, 130, 30, 'rgba(255,255,255,0.75)'); ell(x + 55, y - 20, 70, 32, 'rgba(255,255,255,0.75)'); }
  const peak = (x, base, w, h, c, sh) => { poly([[x - w, base], [x - w * 0.4, base - h * 0.62], [x, base - h], [x + w * 0.38, base - h * 0.6], [x + w, base]], c); poly([[x, base - h], [x + w * 0.38, base - h * 0.6], [x + w, base], [x + w * 0.2, base], [x + w * 0.06, base - h * 0.5]], sh); poly([[x - w * 0.22, base - h * 0.79], [x, base - h], [x + w * 0.2, base - h * 0.8], [x + w * 0.08, base - h * 0.72], [x, base - h * 0.8], [x - w * 0.1, base - h * 0.7]], '#FFFFFF'); };
  peak(90, 1200, 400, 460, '#A9CDEB', '#86AFD6'); peak(1010, 1200, 420, 500, '#A9CDEB', '#86AFD6');
  peak(o.peakX ?? 540, 1240, 520, 700, '#DCEFFC', '#A9C8E8');
  poly([[-400, 1210], [200, 1170], [640, 1230], [1500, 1180], [1500, 2400], [-400, 2400]], '#F4FBFF');
  poly([[-400, 1330], [360, 1280], [900, 1350], [1500, 1300], [1500, 2400], [-400, 2400]], '#D6EAF8');
  for (let i = 0; i < 40; i++) { const x = (rnd(i) * 1100 + Math.sin(t + i) * 30), y = (rnd(i + 7) * 1500 + t * (40 + rnd(i + 2) * 40)) % 1500; ell(x, y, 5, 5, 'rgba(255,255,255,0.85)'); }
}
function storm(t, flashA = 0) {
  blueSky('#0E0A2A', '#3A2468', '#8A4A7A', 1300);
  for (let i = 0; i < 9; i++) { const x = ((i * 230 + t * 60) % 1600) - 260, y = 230 + rnd(i) * 330; ell(x, y, 190, 70, i % 2 ? '#2A1E4A' : '#3E2E66'); }
  const bolt = (x, k) => { if (Math.sin(t * 7 + k * 2.4) < 0.1) return; line([[x, 320], [x - 50, 520], [x + 25, 540], [x - 45, 800], [x + 10, 810], [x - 30, 1040]], '#FFF3B0', 14); };
  bolt(130, 0); bolt(960, 1);
  poly([[-400, 1300], [120, 1180], [420, 1290], [820, 1200], [1500, 1290], [1500, 2400], [-400, 2400]], '#2A2148');
  FX.flash('#CFC0FF', flashA);
}
// Pushpak with Ravan standing in it. x, y = deck centre
function pushpak(x, y, s, t, o = {}) {
  K.chariotBack(x, y, s, t);
  hero(K.RAVAN, { x: x + (o.dx || 0), y: y - 40 * s - K.FEET * 0.43 * s, s: 0.43 * s, t, armR: ARM.hip, eyes: 'n', mouth: 'grin', look: 0.6, ...o.r });
  K.chariotFront(x, y, s, t);
}
// a line of vanara warriors as dark shapes; u 0..1 rises them from the ground
function vanaras(t, u, base, col = '#160E30', n = 5, s = 0.42) {
  FX.silhouette(() => { for (let i = 0; i < n; i++) { const x = lerp(70, 1010, i / (n - 1)), k = eo(clamp(u * 1.6 - (i % 3) * 0.25)), up = i % 2;
    const y = feet(s, base + (i % 2) * 50) + (1 - k) * 520;
    hero(HAN, { x, y, s, t: t + i, armR: up ? ARM.up : [1.2, 1.2], armL: up ? [-0.6, -1.6] : [-2.75, -0.15], mouth: 'shout', holdR: up ? (hx, hy) => K.mace(hx, hy, 0.4, 0.8) : null, holdL: up ? null : (hx, hy) => K.mace(hx, hy, -0.4, 0.8) }); } }, col);
}
function burningLanka(t, k = 1) {
  PL.lanka(t); FX.flash('#FF5A10', 0.22 * k);
  for (const [x, h, w] of [[110, 200, 150], [390, 250, 180], [620, 210, 160], [880, 270, 190], [1040, 180, 130]]) FX.flames(x, 1085, w, h * k, t + x, 0.95);
  for (let i = 0; i < 10; i++) { const p = (t * 0.25 + rnd(i)) % 1; ell(rnd(i + 3) * 1080, 750 - p * 520, 40 + p * 80, 30 + p * 55, `rgba(50,25,50,${0.55 * (1 - p) * k})`); }
  for (let i = 0; i < 24; i++) { const p = (t * 0.5 + rnd(i + 11)) % 1; ell(rnd(i + 20) * 1080 + Math.sin(p * 9 + i) * 30, 1000 - p * 700, 6, 6, '#FFD040'); }
}
// Hanuman flying with his tail alight
function fireFly(x, y, s, rot, t, o = {}) {
  fly(x, y, s, rot, t, o);
  const tx = -200 * s, ty = -360 * s, c = Math.cos(rot), n = Math.sin(rot);
  FX.flames(x + tx * c - ty * n, y + tx * n + ty * c + 65 * s, 200 * s, 300 * s, t, 1);
}
const laugh = { mouth: 'shout', eyes: 'closed', brow: 0.6 };
const pointAt = ARM.point;

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('laughed', 0), { punch: 0.1, zoom: 0.07, cam: [540, 900], shake: (lt) => 5, hit: 'slam', note: 'HOOK: Ravan throws his head back laughing and points at Nandi' }, (lt, d, t, w) => {
    kailash(t, { peakX: 780 });
    nandi({ x: 850, y: feet(0.68, 1320), s: 0.68, t, eyes: 'angry', look: -0.8 });
    const b = Math.sin(t * 16);
    hero(RAVAN1, { x: 340, y: 1540 + b * 8, s: 1.15, t, ...laugh, headTilt: -0.22 + b * 0.03, armR: [1.75, 0.05], armL: [-0.6, 2.0], look: 0.7 });
    FX.glowText('HA HA HA!', 540, 330, 140, '#FF8A2A', 0.85 + 0.15 * eob(clamp(lt / 0.25)));
  });
  add(Wd('and', 0) - 0.08, Wd('golden', 0), { punch: 0.18, zoom: 0.1, cam: [540, 850], hit: 'slam', note: 'flash forward: golden Lanka in flames' }, (lt, d, t, w) => {
    burningLanka(t, 0.5 + 0.5 * eo(clamp(lt / 0.8))); FX.flash('#FFF3B0', 1 - clamp(lt / 0.3));
    word(lt, w, 'Lanka on fire!', 540, 330, 120, '#FFB040');
  });
  add(Wd('burned', 0) - 0.08, Wd('city', 0), { zoom: 0.12, cam: [540, 880], hit: 'tock', shake: (lt) => 7, note: 'one face, close: the laugh turns to shock, his city burning behind' }, (lt, d, t, w) => {
    burningLanka(t, 1);
    hero(RAVAN1, { x: 540, y: 1540, s: 1.15, t, eyes: 'wide', mouth: 'o', brow: 1, armR: [2.3, 1.2], armL: [-2.3, -1.2], look: 0 });
    word(lt, w, 'It cost him!', 540, 340, 120, '#FF8A5A');
  });
  // ---- line 1: Pushpak stops
  add(cut(1), Wd('flying', 1), { pan: [-25, 0, 25, 0], zoom: 0.06, hit: 'whoosh', note: 'Pushpak sails toward snowy Mount Kailash' }, (lt, d, t, w) => {
    kailash(t, { peakX: 720 }); FX.streaks(t, 1, 0.5);
    pushpak(lerp(220, 460, clamp(lt / d)), 940 + Math.sin(t * 4) * 16, 0.84, t);
    nm(lt, w, 'Mount Kailash', 540, 330, '#1E4E8A', 62);
  });
  add(Wd('when', 1) - 0.08, Wd('stopped', 1), { zoom: 0.1, cam: [540, 850], hit: 'slam', shake: (lt) => 28 * (1 - clamp((lt - 0.3) / 0.9)), note: 'the flying chariot jerks to a dead halt in mid air' }, (lt, d, t, w) => {
    kailash(t, { peakX: 760 });
    const u = eo(clamp(lt / 0.35)), j = lt > 0.35 ? Math.sin((lt - 0.35) * 22) * Math.max(0, 1 - (lt - 0.35) * 2) : 0;
    ctx.save(); ctx.translate(lerp(250, 520, u), 960); ctx.rotate(j * 0.16);
    pushpak(0, 80, 0.98, t, { dx: j * 60, r: { eyes: 'wide', mouth: 'o', armR: ARM.beg, armL: [-2.3, -0.4] } }); ctx.restore();
    FX.shockLines(lerp(250, 520, u) + 420, 850, 80, seg(lt, 0.3, 0.4) * (1 - seg(lt, 0.6, 1.1)), '#FF8A2A');
    word(lt, w, 'STOPPED!', 540, 320, 140, '#FF8A5A');
  });
  // ---- line 2: Nandi on guard
  add(cut(2), Wd('Nandi', 2), { punch: 0.08, zoom: 0.08, cam: [540, 850], hit: 'slam', note: 'reveal: Nandi stands guard before Kailash and plants his trident' }, (lt, d, t, w) => {
    kailash(t); const u = eo(clamp(lt / 0.5));
    FX.glow(500, 850, 520, '#FFF3B0', 0.6);
    nandi({ x: 480, y: feet(0.86, 1370) - (1 - u) * 60, s: 0.86, t, eyes: 'n' });
    FX.shockLines(760, 1370, 40, seg(lt, 0.45, 0.55) * (1 - seg(lt, 0.7, 1.1)), '#FFD040');
    nm(lt, w, 'Nandi', 540, 340, '#1E4E8A', 72);
  });
  add(Wd('Lord', 2) - 0.08, Wd('guard', 2), { zoom: 0.12, cam: [540, 880], hit: 'tock', note: 'close-up: the guard of Shiva, unblinking' }, (lt, d, t, w) => {
    kailash(t, { peakX: 540 });
    nandi({ x: 420, y: 1560, s: 1.34, t, eyes: 'n', look: Math.sin(lt * 2) * 0.35 });
    word(lt, w, "Shiva's guard", 540, 340, 116, '#FFD040');
  });
  // ---- line 3: go back
  add(cut(3), Wd('back', 3), { punch: 0.18, zoom: 0.08, cam: [540, 880], hit: 'slam', shake: (lt) => 10 * (1 - clamp(lt / 0.6)), note: 'close-up: Nandi throws up his palm, go back' }, (lt, d, t, w) => {
    kailash(t, { peakX: 760 });
    nandi({ x: 600, y: 1550, s: 1.35, t, flip: true, leftHand: true, armR: armMix(ARM.down, [1.35, 1.5], eob(seg(lt, 0, 0.3))), eyes: 'angry', brow: -1, mouth: Math.sin(t * 13) > 0 ? 'shout' : 'o', look: 0.4 });
    word(lt, w, 'GO BACK!', 540, 340, 140, '#FF8A5A');
  });
  add(Wd('No', 3) - 0.08, Wd('pass', 3), { zoom: 0.08, cam: [540, 850], hit: 'tock', note: 'wide: his trident bars the road; the chariot can go no further' }, (lt, d, t, w) => {
    kailash(t, { peakX: 820 });
    pushpak(250, 780 + Math.sin(t * 3) * 10, 0.5, t, { r: { eyes: 'angry', mouth: 'frown' } });
    nandi({ x: 770, y: feet(0.74, 1390), s: 0.74, t, flip: true, leftHand: true, armR: [1.4, 1.4], eyes: 'angry', brow: -1, look: 0.6 });
    for (let i = 0; i < 3; i++) { const p = (lt * 1.3 + i / 3) % 1, x = 600 - p * 130; line([[x + 30, 900], [x, 940], [x + 30, 980]], '#C8283C', 16); }
    word(lt, w, 'NO ONE PASSES!', 540, 320, 100, '#FF8A5A');
  });
  // ---- line 4: Ravan laughs
  add(cut(4), Wd('looked', 4), { zoom: 0.14, cam: [540, 880], hit: 'tock', note: 'Ravan steps down and peers at Nandi face' }, (lt, d, t, w) => {
    kailash(t);
    K.chariotBack(100, 1230, 0.42, t); K.chariotFront(100, 1230, 0.42, t);
    nandi({ x: 800, y: feet(0.72, 1390), s: 0.72, t, flip: true, leftHand: true, eyes: 'n', look: 0.7 });
    const u = eo(clamp(lt / 0.8));
    hero(RAVAN1, { x: lerp(220, 370, u), y: feet(0.76, 1420), s: 0.76, t, walk: u < 1 ? lt * 9 : null, armR: ARM.chest, eyes: 'wide', mouth: lt < w ? 'flat' : 'grin', look: 0.9 });
    word(lt, w, 'That face?', 540, 320, 120, '#FFD040');
  });
  add(Wd('and', 4) - 0.08, Wd('laughed', 4), { punch: 0.18, zoom: 0.08, cam: [540, 900], hit: 'slam', shake: (lt) => 9, note: 'close-up: Ravan roars with laughter, head thrown back' }, (lt, d, t, w) => {
    kailash(t, { peakX: 300 });
    const b = Math.sin(t * 17);
    hero(RAVAN1, { x: 540, y: 1520 + b * 10, s: 1.15, t, ...laugh, headTilt: -0.24 + b * 0.05, armR: [0.4, -2.0], armL: [-0.4, 2.0], look: 0 });
    word(lt, w, 'HA HA HA!', 540, 320, 150, '#FF8A2A');
  });
  // ---- line 5: the monkey face
  add(cut(5), Wd('face', 5), { zoom: 0.12, cam: [540, 880], hit: 'tock', note: 'insert: Nandi calm face, Ravan finger jabbing toward it' }, (lt, d, t, w) => {
    blueSky('#1E4E8A', '#6AAEE0', '#EAF7FF', 1400); FX.glow(580, 950, 620, '#FFFFFF', 0.5);
    nandi({ x: 530, y: 1580, s: 1.36, t, eyes: 'n', look: -0.4 });
    const x = lerp(60, 200, eob(seg(lt, 0, 0.35))) + Math.sin(t * 12) * 8;
    line([[-100, 1200], [x, 1060]], '#1E1416', 120); line([[-100, 1200], [x, 1060]], K.RAVAN.skin, 104); line([[x, 1050], [x + 100, 1010]], '#1E1416', 52); line([[x, 1050], [x + 100, 1010]], K.RAVAN.skin, 38); line([[x - 100, 1095], [x - 70, 1150]], '#F2B632', 30);
    word(lt, w, 'A monkey face', 540, 320, 110, '#FFD040');
  });
  add(Wd('of', 5) - 0.08, Wd('monkey', 5), { zoom: 0.08, cam: [540, 850], hit: 'pop', note: 'Ravan mocks and points; Nandi closes his eyes, holding still' }, (lt, d, t, w) => {
    kailash(t, { peakX: 800 });
    const b = Math.sin(t * 15);
    hero(RAVAN1, { x: 260, y: feet(0.72, 1410) + b * 8, s: 0.72, t, ...laugh, armR: pointAt, armL: [-0.6, 2.0], headTilt: -0.15, look: 0.8 });
    nandi({ x: 790, y: feet(0.8, 1390), s: 0.8, t, flip: true, leftHand: true, eyes: 'closed', brow: -1, look: 0.6 });
    word(lt, w, 'Monkey! Ha ha!', 540, 320, 108, '#FF8A5A');
  });
  // ---- line 6: the curse
  add(cut(6), Wd('laugh', 6), { punch: 0.18, zoom: 0.14, cam: [540, 880], hit: 'slam', shake: (lt) => 12 * (1 - clamp(lt / 0.8)), note: 'Nandi eyes blaze as the sky turns to thunder' }, (lt, d, t, w) => {
    storm(t, 0.7 * (1 - clamp(lt / 0.35)));
    nandi({ x: 480, y: 1560, s: 1.38, t, eyes: 'angry', brow: -1, mouth: 'frown', blaze: eo(seg(lt, 0.1, 0.6)) });
    word(lt, w, 'CURSE!', 540, 320, 160, '#FF5A3A');
  });
  add(Wd('at', 6) - 0.08, Wd('face', 6), { zoom: 0.12, cam: [540, 880], hit: 'tock', note: 'Nandi points to his own face: the face you laughed at' }, (lt, d, t, w) => {
    storm(t);
    nandi({ x: 570, y: 1560, s: 1.36, t, eyes: 'angry', brow: -1, mouth: Math.sin(t * 13) > 0 ? 'shout' : 'o', blaze: 1, leftHand: true, armR: [1.3, 2.8], look: 0 });
    word(lt, w, 'This face?', 540, 320, 130, '#FFD040');
  });
  add(Wd('will', 6) - 0.08, Wd('end', 6), { punch: 0.1, zoom: 0.06, cam: [540, 850], hit: 'slam', shake: (lt) => 8, note: 'Nandi grows giant against the thunder sky, Ravan small below' }, (lt, d, t, w) => {
    storm(t, Math.max(0, Math.sin(lt * 9)) * 0.18);
    const s = lerp(0.7, 1.08, eio(clamp(lt / Math.max(0.6, d - 0.3))));
    FX.glow(640, 900, 700, '#9A7AFF', 0.6);
    nandi({ x: 650, y: feet(s, 1440), s, t, flip: true, leftHand: true, armR: pointAt, eyes: 'angry', brow: -1, mouth: 'shout', blaze: 1, look: 0.5 });
    hero(K.RAVAN, { x: 170, y: feet(0.28, 1440), s: 0.28, t, eyes: 'angry', mouth: 'grin', look: 0.8 });
    word(lt, w, 'YOUR END!', 540, 310, 140, '#FF5A3A');
  });
  // ---- line 7: monkeys will be born
  add(cut(7), Wd('strong', 7), { zoom: 0.08, cam: [540, 850], hit: 'slam', shake: (lt) => 6, note: 'an army of vanara shadows rises behind Nandi' }, (lt, d, t, w) => {
    storm(t); FX.glow(540, 950, 750, '#FF8A2A', 0.6);
    vanaras(t, clamp(lt / Math.max(0.8, d - 0.2)), 1150, '#160E30', 6, 0.5);
    nandi({ x: 520, y: feet(0.84, 1500), s: 0.84, t, armL: [-2.5, -0.4], eyes: 'angry', brow: -1, mouth: 'shout', blaze: 1 });
    word(lt, w, 'Mighty monkeys!', 540, 320, 108, '#FFD040');
  });
  add(Wd('and', 7) - 0.08, Wd('destroy', 7), { pan: [30, 0, -30, 0], zoom: 0.08, hit: 'slam', shake: (lt) => 9, note: 'the vanara army marches on Ravan with raised maces' }, (lt, d, t, w) => {
    storm(t); FX.glow(320, 900, 700, '#FF5A2A', 0.55);
    ctx.save(); ctx.translate(-340 + eo(clamp(lt / d)) * 140, 0); vanaras(t * 3, 1, 1270, '#140C2A', 5, 0.46); ctx.restore();
    hero(K.RAVAN, { x: 810, y: feet(0.46, 1440), s: 0.46, t, flip: true, eyes: 'wide', mouth: 'grin', look: 0.7, armR: ARM.hip });
    word(lt, w, 'Your clan will fall!', 540, 320, 92, '#FF5A3A');
  });
  // ---- line 8: Ravan does not care
  add(cut(8), Wd('Ravan', 8), { zoom: 0.12, cam: [540, 880], hit: 'pop', note: 'close-up: Ravan smirks and flicks the curse away' }, (lt, d, t, w) => {
    kailash(t, { peakX: 760 });
    hero(RAVAN1, { x: 500, y: 1520, s: 1.12, t, eyes: 'closed', mouth: 'smile', brow: 0.8, armR: [1.5 + Math.sin(t * 11) * 0.3, 1.6], armL: [-0.6, 2.0], look: -0.6, headTilt: -0.08 });
    word(lt, w, 'Did not care', 540, 320, 116, '#FFD040');
  });
  add(Wd('care', 8) - 0.08, Wd('care', 8), { zoom: 0.06, cam: [540, 850], hit: 'whoosh', note: 'he flies off laughing; Nandi watches him go' }, (lt, d, t, w) => {
    kailash(t, { peakX: 760 });
    const u = eio(clamp(lt / Math.max(0.8, d)));
    pushpak(lerp(560, 150, u), lerp(900, 680, u), lerp(0.66, 0.42, u), t, { r: { ...laugh, look: -0.5 } });
    nandi({ x: 830, y: feet(0.62, 1390), s: 0.62, t, eyes: 'angry', brow: -1, look: -0.8 });
    word(lt, w, 'Off he went…', 540, 320, 110, '#FF8A5A');
  });
  // ---- line 9: years later
  add(cut(9), Wd('later', 9), { zoom: 0.1, cam: [540, 900], hit: 'sparkle', note: 'years pass: golden Lanka shining across the sea' }, (lt, d, t, w) => {
    PL.lanka(t); FX.glow(540, 900, 620, '#FFD040', 0.45); FX.sparkles(540, 850, 420, t, 16, '#FFF3B0', 0.9);
    word(lt, w, 'Years later', 540, 330, 130, '#FFD040');
  });
  add(Wd('monkey', 9) - 0.08, Wd('jumped', 9), { zoom: 0.06, cam: [540, 850], hit: 'whoosh', note: 'Hanuman leaps off a peak and soars over the sea' }, (lt, d, t, w) => {
    blueSky('#123A78', '#4E86B8', '#FFD98A', 900); sun(880, 560, 90, t); water(t * 3, 900); tinyLanka(910, 902, 1.0, t);
    poly([[-400, 2300], [-400, 1040], [60, 940], [170, 1060], [300, 1500], [330, 2300]], '#2F6A4A');
    const u = eo(clamp(lt / Math.max(0.6, d - 0.2))), p = [[120, 900], [220, 420], [560, 400], [800, 720]];
    trail(p, u, t); const [x, y] = bez(p, u); fly(x, y, 0.52, lerp(0.6, 1.7, u), t, { mouth: 'shout', eyes: 'angry' });
    word(lt, w, 'Across the sea', 540, 320, 104, '#7FD6FF');
  });
  add(Wd('and', 9) - 0.08, Wd('Lanka', 9), { punch: 0.18, zoom: 0.08, cam: [540, 850], hit: 'slam', shake: (lt) => 14 * (1 - clamp(lt / 0.9)), note: 'golden Lanka burning, Hanuman leaping above with his tail alight' }, (lt, d, t, w) => {
    burningLanka(t, eo(clamp(0.35 + lt / 0.9)));
    const u = clamp(lt / d); fireFly(lerp(330, 640, u), lerp(640, 560, u), 0.46, 1.0, t, { mouth: 'shout', eyes: 'angry' });
    word(lt, w, 'Golden Lanka', 540, 1180, 120, '#FFB040');
  });
  // ---- line 10: Hanuman
  add(cut(10), Wd('Hanuman', 10), { punch: 0.18, zoom: 0.1, cam: [540, 880], hit: 'slam', note: 'HERO SHOT: Hanuman with his mace, burning Lanka behind' }, (lt, d, t, w) => {
    burningLanka(t, 0.8); FX.flash('#2A0A20', 0.25); FX.glow(520, 850, 620, '#FFD040', 0.75);
    ctx.save(); ctx.translate(540, 850); ctx.rotate(t * 0.2); for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); poly([[0, 0], [-40, -560], [40, -560]], 'rgba(255,226,120,0.22)'); } ctx.restore();
    hero(HAN, { x: 500, y: 1520, s: 1.15, t, armR: [0.9, 1.6], armL: [-0.6, 2.0], eyes: 'n', mouth: 'smile', wind: 1, look: 0, holdR: (hx, hy) => { K.mace(hx, hy, 0.25, 1.1); ell(hx, hy, 24, 24, HAN.skin); } });
    word(lt, w, 'HANUMAN!', 540, 330, 150, '#FFD040');
  });
  // ---- line 11: calm end card
  add(cut(11), Wd('secret', 11), { punch: 0.08, zoom: 0.1, cam: [540, 850], note: 'calm evening on Kailash, Nandi keeps watch' }, (lt, d, t, w) => {
    kailash(t); FX.flash('#1A2060', 0.35); FX.glow(860, 520, 420, '#FFD98A', 0.7);
    nandi({ x: 480, y: feet(0.72, 1340), s: 0.72, t, eyes: 'closed', mouth: 'smile' });
    nm(lt, w, 'Ramayan secrets', 540, 340, '#1E4E8A', 60);
  });
  add(Wd('of', 11) - 0.08, Wd('Ramayan', 11), { punch: 0, zoom: 0.05, cam: [540, 850], note: 'end card: Nandi and Hanuman, follow pill, slow fade' }, (lt, d, t, w) => {
    kailash(t); FX.flash('#1A2060', 0.32); FX.glow(540, 520, 460, '#FFD98A', 0.7);
    nandi({ x: 720, y: feet(0.56, 1140), s: 0.56, t, eyes: 'closed', mouth: 'smile' });
    hero(HAN, { x: 300, y: feet(0.58, 1140), s: 0.58, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'smile', look: 0.4 });
    FX.pill('Follow for the next secret', 540, 1210, 52, '#C9561C', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
