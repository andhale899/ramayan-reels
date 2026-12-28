// EP 54 (Hindi): राम ने एक तीर से सात पेड़ क्यों छेदे? Two or three cuts per line, placed on the narration's words.
// Look: deep green + gold light. Signature visual: seven giant sal trees and one glowing arrow.
// Drawings (seven trees, bone heap, arrow, hill, Sugriva, buffalo demon) come from the English ep54-seven-trees.
import { ctx, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Wd } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
// close-up placement: hips y so the crown top sits at `top` for scale s
const cu = (s, top = 420) => top + 620 * s;
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
// one shot per narration cut: at = start, key = time of the key word; draw(lt, d, t, w, at)
function add(at, key, o, draw) {
  const w = key - at;
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w, at) });
  cue(at + (at ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(at + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E6B45', size = 58) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const word = (lt, w, text, x, y, size = 130, col = '#FFD040') => FX.glowText(text, x, y, size, col, eob(seg(lt, w - 0.05, w + 0.2)), 0);
const endFade = (lt, d) => FX.flash('#000000', 0.55 * eio(seg(lt, d - 1.4, d)));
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


const AY = 900, TX = (k) => 165 + k * 125;
const quiv = () => K.quiver(-70, -320, -0.35);
const trail = (x, y, x0 = -200) => { line(x0, y, x, y, 14, 'rgba(255,230,120,0.6)'); FX.glow(x - 40, y, 170, '#FFE060', 0.9); };
function chips(x, y, u, n = 26, r = 420) { FX.shards(x, y, u, '#E8B25A', n, r); FX.shards(x, y, u * 0.8 + 0.05, '#8A5A30', Math.round(n * 0.6), r * 0.75); }
function crown(x, y, rot, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); FX.glow(0, 0, 150, '#FFE060', 0.8);
  poly([[-80, 40], [-92, -50], [-42, -5], [0, -78], [42, -5], [92, -50], [80, 40]], '#F2B632', 7); poly([[-80, 40], [80, 40], [80, 62], [-80, 62]], '#C98E1B', 6); ell(0, 16, 14, 18, '#C9222E'); ctx.restore();
}
function hill(u) {   // the hill splitting where the arrow goes through
  const half = (sd, pts) => { ctx.save(); ctx.translate(sd * 80 * u, 0); ctx.translate(540, 1230); ctx.rotate(sd * 0.09 * u); ctx.translate(-540, -1230); poly(pts, sd < 0 ? '#5E8A4A' : '#46703A', 8); for (let k = 0; k < 4; k++) ell(540 + sd * (70 + k * 70), 800 + k * 105, 46, 30, '#2A5A34'); ctx.restore(); };
  half(-1, [[80, 1230], [180, 960], [300, 780], [420, 660], [542, 620], [515, 790], [565, 940], [520, 1080], [542, 1230]]);
  half(1, [[542, 1230], [520, 1080], [565, 940], [515, 790], [542, 620], [670, 650], [800, 770], [920, 960], [1010, 1230]]);
}
function bigfoot(x, y, k) {   // insert: Ram's foot, the big toe flicking; (x, y) = heel on the ground, k = flick 0..1
  const sk = K.RAM.skin;
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.22 * k);
  poly([[-190, -900], [30, -900], [20, -190], [-150, -180]], sk, 8);
  poly([[-230, -900], [80, -900], [60, -560], [-10, -500], [-190, -540]], '#F2B632', 8);
  poly([[-160, -215], [20, -225], [30, -175], [-155, -165]], '#F2B632', 7);
  // bare foot: round heel, high arch, small toes in a row and the big toe in front
  ctx.beginPath(); ctx.moveTo(-150, -180); ctx.bezierCurveTo(-215, -110, -205, 0, -110, 0); ctx.quadraticCurveTo(-10, -4, 40, -34); ctx.quadraticCurveTo(100, -10, 175, -8); ctx.lineTo(195, -80); ctx.quadraticCurveTo(60, -100, 20, -190); ctx.closePath(); ctx.fillStyle = sk; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#22171A'; ctx.stroke();
  for (const [tx, ty, r] of [[150, -92, 24], [182, -76, 28], [208, -56, 31]]) { ell(tx, ty, r * 1.25, r, sk, 0.3, 7); ell(tx + r * 0.55, ty - r * 0.25, r * 0.4, r * 0.3, '#F4D6C4', 0.3); }
  ctx.save(); ctx.translate(185, -35); ctx.rotate(-0.6 * k); ell(62, 0, 82, 40, sk, 0, 8); ell(112, -13, 27, 17, '#F4D6C4', 0, 4); ctx.restore();
  ell(-105, -110, 24, 28, '#3E68A8');
  ctx.restore();
}

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('तीर', 0), { punch: 0.1, zoom: 0.08, cam: [540, 860], hit: 'slam', shake: (lt) => 16 * (1 - clamp(lt / 0.7)), note: 'HOOK: the glowing arrow already bursting through huge trees, splinters flying' }, (lt, d, t, w) => {
    grove(t, { sx: 540 });
    const P = [170, 540, 910], x = 700 + 300 * clamp(lt / 1.7);
    P.forEach((px, k) => sal(px, 1300, 1.55, t, k, clamp((x - px) / 380), 930));
    trail(x, 930); K.arrow(x + 30, 930, 0, 2.2, 1);
    chips(170, 930, 0.45 + lt * 0.4); chips(540, 930, 0.18 + lt * 0.45, 34, 520); chips(910, 930, (x - 910) / 700, 34, 520);
    FX.shockLines(540, 930, 150 + lt * 120, 1 - clamp(lt / 0.9), '#FFFFFF');
    word(lt, w, 'एक तीर!', 540, 380, 150); front(t);
  });
  add(Wd('सात', 0) - 0.08, Wd('सात', 0), { zoom: 0.08, cam: [540, 820], hit: 'boom', shake: (lt) => 9 * (1 - clamp(lt / 0.8)), note: 'seven giant trees, pierced one after another' }, (lt, d, t, w) => {
    grove(t);
    const x = lerp(0, 1350, clamp(lt / 1.1));
    for (let k = 0; k < 7; k++) sal(TX(k), 1225, k % 2 ? 0.94 : 1, t, k, clamp((x - TX(k)) / 220), AY);
    trail(x, AY); K.arrow(x + 40, AY, 0, 1.1, 1);
    for (let k = 0; k < 7; k++) chips(TX(k), AY, (x - TX(k)) / 500, 12, 230);
    word(lt, w, '७ पेड़!', 540, 370, 160, '#9BE070'); front(t);
  });
  add(Wd('सिर्फ़', 0) - 0.08, Wd('शक', 0), { zoom: 0.14, cam: [540, 800], hit: 'tock', note: 'Sugriva doubts, scratching his head; the question marks burst' }, (lt, d, t, w) => {
    grove(t, { dark: 1 });
    hero(SUGRIVA, { x: 500, y: cu(1.1, 520), s: 1.1, t, eyes: 'n', brow: 1, mouth: 'frown', headTilt: Math.sin(t * 4) * 0.09, look: Math.sin(t * 5) * 0.6, armR: reach(1, 70, -430, 1) });
    for (let i = 0; i < 3; i++) if (lt < w) FX.glowText('?', [190, 880, 850][i], [620, 560, 860][i] + Math.sin(t * 4 + i) * 20, 170, '#FFD040', eob(seg(lt, i * 0.2, i * 0.2 + 0.25)), Math.sin(t * 3 + i) * 0.2);
    else chips([190, 880, 850][i], [620, 560, 860][i], (lt - w) / 0.7, 14, 200);
    word(lt, w, 'शक!', 540, 340, 150); front(t);
  });
  // ---- line 1: Sugriva's lost kingdom
  add(cut(1), Wd('सुग्रीव', 1), { zoom: 0.14, cam: [540, 800], hit: 'pop', note: 'Ram takes his friend Sugriva by the hand' }, (lt, d, t, w) => {
    grove(t); FX.glow(540, 800, 480, '#FFE8A0', 0.45);
    const u = eo(clamp(lt / 0.7)), s = 1.0, y = feet(s, 1300), sx = lerp(230, 340, u), rx = lerp(850, 740, u);
    hero(SUGRIVA, { x: sx, y, s, t, walk: u < 1 ? lt * 10 : null, eyes: 'sad', mouth: 'smile', look: 0.7, armR: reach(1, (540 - sx) / s, -250 + Math.sin(t * 9) * 16, 1) });
    hero(K.RAM, { x: rx, y, s, t, walk: u < 1 ? lt * 10 : null, eyes: 'n', mouth: 'smile', look: -0.7, back: quiv, armL: reach(-1, (540 - rx) / s, -250 + Math.sin(t * 9) * 16, 1) });
    FX.sparkles(540, y - 250, 120, t, 8, '#FFF3B0', 1);
    nm(lt, w, 'सुग्रीव', 320, 360, '#2F6E9A', 66); front(t);
  });
  add(Wd('राज्य', 1) - 0.08, Wd('बाली', 1), { zoom: 0.1, cam: [540, 820], hit: 'slam', shake: (lt) => 8 * (1 - clamp(lt / 0.8)), note: 'Vali snatches the crown off Sugriva\'s head' }, (lt, d, t, w) => {
    grove(t, { dark: 1 });
    const u = eio(seg(lt, 0.25, Math.max(0.9, w + 0.1))), got = u >= 1;
    hero(got ? VALI : { ...VALI, hair: 'bald' }, { x: 770, y: feet(1.05, 1330), s: 1.05, t, eyes: 'angry', brow: -1, mouth: 'grin', look: -0.7, armL: [-2.2, -0.3], armR: ARM.hip });
    hero(SUGRIVA, { x: 270 - 80 * u, y: feet(0.9, 1330), s: 0.9, t, eyes: 'wide', mouth: 'shout', brow: 1, look: 0.7, headTilt: -0.14 * u, armR: [2.2, 0.3], armL: [-1.6, -0.6] });
    if (!got) crown(lerp(270, 770, u), lerp(720, 620, u) - Math.sin(u * Math.PI) * 220, u * 5, 0.9);
    else FX.sparkles(770, 640, 180, t, 10, '#FFE08A', 1);
    nm(lt, w, 'भाई बाली', 640, 330, '#8E141E', 66); front(t);
  });
  // ---- line 2: fear
  add(cut(2), Wd('डर', 2), { zoom: 0.14, cam: [540, 800], hit: 'tock', note: 'Sugriva trembles and hides his face behind his hands' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 200 });
    FX.silhouette(() => hero(VALI, { x: 800, y: 950, s: 1.2, t, armL: [-2.3, -0.4], armR: [2.3, 0.4] }), '#04140F', 0.65 * eo(clamp(lt / 0.8)));
    hero(SUGRIVA, { x: 380 + Math.sin(t * 34) * 7, y: cu(1.1, 620), s: 1.1, t, eyes: 'wide', mouth: 'o', brow: 0.8, look: 0.6, armR: ARM.chest, armL: reach(-1, -60, -300, 1) });
    for (let i = 0; i < 5; i++) { const u = (t * 1.3 + i / 5) % 1; ell(i % 2 ? 190 - u * 40 : 580 + u * 40, 750 + u * 160 + i * 20, 10, 18, `rgba(170,225,255,${1 - u})`); }
    word(lt, w, 'डर!', 380, 370, 150, '#9FD8FF'); front(t);
  });
  add(Wd('बाली', 2) - 0.08, Wd('नहीं', 2), { zoom: 0.14, cam: [540, 820], hit: 'boom', shake: (lt) => 7, note: 'Vali roars and beats his chest, the ground cracks' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 540 }); FX.glow(540, 800, 620, '#FF7A2A', 0.6);
    const b = Math.sin(t * 13);
    hero(VALI, { x: 540, y: feet(0.95, 1360), s: 0.95, t, eyes: 'angry', brow: -1, mouth: 'shout', armR: reach(1, 40 + 45 * Math.max(0, b), -270, 1), armL: reach(-1, -40 - 45 * Math.max(0, -b), -270, 1) });
    FX.shockLines(540, 1355, 140 + ((lt * 500) % 260), 0.8, '#FFD060');
    word(lt, w, 'कोई नहीं हरा सकता!', 540, 340, 92, '#FF9A40'); front(t);
  });
  // ---- line 3: the buffalo demon
  add(cut(3), Wd('दुंदुभि', 3), { zoom: 0.12, shake: () => 6, hit: 'thud', note: 'Vali grapples the buffalo demon Dundubhi by the horns' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 540 }); FX.glow(560, 850, 560, '#FFB040', 0.55);
    const push = Math.sin(t * 8) * 26, vx = 220, vy = 870, vs = 0.95, to = (wx, wy, sd) => reach(sd, (wx - vx) / vs, (wy - vy) / vs, sd);
    buffalo(715 + push, 960, 1.2, Math.sin(t * 5) * 0.04, t);
    hero(VALI, { x: vx + push, y: vy, s: vs, t, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.7, armR: to(370, 830, 1), armL: to(345, 770, -1) });
    for (let i = 0; i < 7; i++) { const u = (t * 1.6 + i / 7) % 1; ell(560 + (i - 3) * 90, 1245 - u * 90, 30 + u * 50, 20 + u * 34, `rgba(214,180,110,${0.55 * (1 - u)})`); }
    nm(lt, w, 'दुंदुभि', 700, 330, '#3A1E4A', 68); front(t);
  });
  add(Wd('मारकर', 3) - 0.08, Wd('मारकर', 3), { zoom: 0.1, cam: [540, 850], hit: 'slam', shake: (lt) => 18 * (1 - clamp(lt / 0.7)), note: 'Vali\'s blow lands: a flash of impact, the demon reels back' }, (lt, d, t, w) => {
    grove(t, { sx: 540 });
    const u = eo(seg(lt, w, w + 0.5));
    buffalo(720 + 140 * u, 980 - 90 * u, 1.05, 0.55 * u, t);
    hero(VALI, { x: 270 + 80 * eo(seg(lt, 0, w + 0.1)), y: feet(0.95, 1320), s: 0.95, t, eyes: 'angry', brow: -1, mouth: 'shout', look: 0.8, armR: lt < w ? [-0.9, -1.2] : ARM.point, armL: [-0.8, 1.6] });
    if (lt >= w) { FX.glow(560, 900, 260, '#FFFFFF', 1 - u); FX.shockLines(560, 900, 60 + 240 * u, 1 - u * 0.7, '#FFF3B0'); }
    word(lt, w, 'धड़ाम!', 540, 370, 150, '#FF9A40'); front(t);
  });
  add(Wd('बहुत', 3) - 0.08, Wd('फेंक', 3), { zoom: 0.08, cam: [540, 800], shake: () => 5, hit: 'whoosh', note: 'Vali lifts the demon and flings him far away' }, (lt, d, t, w) => {
    grove(t);
    const u = eo(seg(lt, w, d + 0.1)), lift = eo(seg(lt, 0, Math.max(0.2, w - 0.1)));
    hero(VALI, { x: 320, y: feet(0.85, 1310), s: 0.85, t, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.6, armR: u > 0 ? [2.0, 0.2] : ARM.up, armL: u > 0 ? [1.4, 0.5] : [-ARM.up[0], -ARM.up[1]] });
    buffalo(u > 0 ? lerp(360, 960, u) : 360, u > 0 ? lerp(520, 480, u) - Math.sin(u * Math.PI) * 120 : lerp(760, 520, lift), lerp(0.65, 0.25, u), u * 3.5, t);
    if (u > 0) { FX.streaks(t, 1, 0.55, '#FFF3B0', 8); FX.shockLines(360, 620, 90 + u * 200, 1 - u, '#FFE08A'); }
    word(lt, w, 'बहुत दूर!', 540, 330, 120); front(t);
  });
  // ---- line 4: the mountain of bones
  add(cut(4), Wd('पहाड़', 4), { zoom: 0.14, cam: [540, 880], hit: 'slam', shake: (lt) => 8 * (1 - clamp(lt / 0.8)), note: 'the skeleton rears up out of the dust like a mountain' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 300 }); FX.glow(540, 900, 560, '#FFE8A0', 0.4);
    const u = eob(seg(lt, 0, 0.6));
    heap(560, 1215 + 260 * (1 - u), 1.7);
    for (let i = 0; i < 8; i++) { const k = (t * 0.7 + i / 8) % 1; ell(90 + i * 130, 1270 - k * 80, 50 + k * 70, 30 + k * 40, `rgba(214,190,140,${0.6 * (1 - k)})`); }
    word(lt, w, 'पहाड़ जैसा!', 540, 350, 120); front(t);
  });
  add(Wd('अब', 4) - 0.08, Wd('वहीं', 4), { zoom: 0.14, cam: [540, 880], hit: 'tock', note: 'Sugriva walks up and points at the old bones, tiny beside them' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 800 }); FX.glow(640, 950, 420, '#FFE8A0', 0.35);
    heap(640, 1225, 1.35);
    const u = eo(clamp(lt / 0.8));
    hero(SUGRIVA, { x: lerp(60, 190, u), y: feet(0.66, 1330), s: 0.66, t, walk: u < 1 ? lt * 11 : null, eyes: 'wide', mouth: 'o', look: 0.8, armR: ARM.point });
    FX.smoke(540, 1250, 520, 0.4, '#9FC8A8', 0.18);
    nm(lt, w, 'दुंदुभि का कंकाल', 540, 350, '#5A4A2A', 56); front(t);
  });
  // ---- line 5: one toe
  add(cut(5), Wd('पैर', 5), { zoom: 0.14, cam: [540, 800], hit: 'tock', note: 'Ram smiles and steps up to the bones' }, (lt, d, t, w) => {
    grove(t);
    heap(880, 1240, 0.8);
    const u = eo(clamp(lt / 1.0)), s = 1.1;
    hero(K.RAM, { x: lerp(200, 390, u), y: feet(s, 1350), s, t, walk: u < 1 ? lt * 9 : null, eyes: 'n', mouth: 'smile', look: 0.7, back: quiv, armL: [-0.15, -0.15], armR: ARM.down });
    front(t);
  });
  add(Wd('अँगूठे', 5) - 0.08, Wd('उछाल', 5), { zoom: 0.08, cam: [540, 950], hit: 'thud', shake: (lt) => 4, note: 'insert: the big toe slips under a bone and flicks' }, (lt, d, t, w) => {
    grove(t, { sx: 800 });
    const k = eo(seg(lt, w - 0.1, w + 0.15)), fl = eo(seg(lt, w, w + 0.5));
    bone(720 + 420 * fl, 1185 - 700 * fl, 340, -0.1 + 6 * fl, 66);
    bigfoot(330, 1250, k);
    if (lt >= w) { FX.glow(620, 1190, 220, '#FFF0A0', 1 - fl * 0.6); FX.shockLines(620, 1190, 60 + 220 * fl, 1 - fl, '#FFE08A'); }
    word(lt, 0.15, 'अँगूठे से!', 620, 380, 118); front(t);
  });
  add(Wd('उछाल', 5) + 0.45, Wd('दिया', 5), { zoom: 0.08, cam: [540, 760], shake: (lt) => 10 * Math.max(0, 1 - lt), hit: 'whoosh', note: 'the whole skeleton sails away across the sky' }, (lt, d, t, w) => {
    grove(t, { sx: 820 });
    heap(230, 1100, 0.8, 0.18 + seg(lt, 0, d + 0.3) * 0.75);
    FX.streaks(t, 1, 0.45, '#FFF3B0', 9);
    hero(SUGRIVA, { x: 300, y: cu(0.9, 800), s: 0.9, t, eyes: 'wide', mouth: 'shout', brow: 1, look: 0.7, armR: ARM.up, armL: [-ARM.up[0], -ARM.up[1]] });
    FX.sparkles(600, 500, 420, t, 14, '#FFE08A', 0.8); word(lt, 0.05, 'दूर!', 540, 360, 150); front(t);
  });
  // ---- line 6: dry bones are light
  add(cut(6), Wd('बोले', 6), { zoom: 0.14, cam: [540, 800], note: 'Sugriva shakes his head, still unsure' }, (lt, d, t, w) => {
    grove(t, { dark: 1 });
    const sh = Math.sin(lt * 10);
    hero(SUGRIVA, { x: 540, y: cu(1.15, 440), s: 1.15, t, eyes: 'sad', mouth: Math.sin(t * 12) > 0 ? 'o' : 'flat', headTilt: sh * 0.1, look: sh, armR: reach(1, 120 + sh * 70, -270, 1), armL: ARM.chest });
    front(t);
  });
  add(Wd('सूखी', 6) - 0.08, Wd('हल्की', 6), { zoom: 0.12, cam: [540, 850], hit: 'pop', note: 'Sugriva tosses a dry bone like a feather' }, (lt, d, t, w) => {
    grove(t, { sx: 800 });
    const toss = Math.abs(Math.sin(lt * 4.2)), s = 1.0, y = feet(s, 1340);
    hero(SUGRIVA, { x: 330, y, s, t, eyes: 'n', brow: 0.8, mouth: 'o', look: 0.7, armR: reach(1, 250, -290 - 90 * toss, 1) });
    bone(600, y - 340 * s - 270 * toss, 250, -0.2 + Math.sin(lt * 4.2) * 0.8, 44);
    for (let i = 0; i < 4; i++) { const k = (t * 0.6 + i / 4) % 1; ell(700 + i * 90 + Math.sin(t * 3 + i) * 30, 560 + k * 500, 34, 12, '#F4F0E4', Math.sin(t * 2 + i)); }
    word(lt, w, 'हल्की!', 640, 350, 140, '#BFE8FF'); front(t);
  });
  // ---- line 7: the test
  add(cut(7), Wd('तीर', 7), { zoom: 0.14, cam: [540, 820], hit: 'pop', note: 'Sugriva points to the giant sal trees' }, (lt, d, t, w) => {
    grove(t);
    for (let k = 0; k < 4; k++) sal(540 + k * 150, 1225, 1.15 - k * 0.05, t, k);
    hero(SUGRIVA, { x: 220 + 40 * eo(clamp(lt / 0.5)), y: feet(1.0, 1340), s: 1.0, t, eyes: 'n', brow: 0.8, mouth: 'o', look: 0.7, armR: [ARM.point[0] + Math.sin(t * 9) * 0.12, ARM.point[1]] });
    nm(lt, w, 'एक तीर से', 320, 360, '#8E1E2E', 62); front(t);
  });
  add(Wd('इस', 7) - 0.08, Wd('भेदकर', 7), { zoom: 0.16, cam: [700, 880], hit: 'tock', note: 'a glowing target on the huge trunk; Ram turns to it and raises his bow' }, (lt, d, t, w) => {
    grove(t, { sx: 760 });
    sal(760, 1300, 1.55, t, 1);
    const p = 1 + Math.sin(t * 8) * 0.08, a = eob(seg(lt, 0.1, 0.45));
    FX.glow(760, 930, 180, '#FFE060', 0.8 * a);
    ctx.save(); ctx.strokeStyle = '#FFD040'; ctx.lineWidth = 14; for (const r of [90, 45]) { ctx.beginPath(); ctx.arc(760, 930, r * p * a, 0, TAU); ctx.stroke(); } ctx.restore();
    const up = eio(seg(lt, w - 0.4, w + 0.2)), s = 0.9;
    hero(K.RAM, { x: 260, y: feet(s, 1340), s, t, eyes: 'n', mouth: 'smile', look: 0.8, back: quiv, armR: reach(1, lerp(150, 270, up), lerp(-100, -330, up), 1), holdR: (ax, ay) => K.bow(ax, ay, 0, 0.85, 0) });
    word(lt, w, 'भेदिए!', 540, 370, 130); front(t);
  });
  // ---- line 8: the draw and the shot
  const drawBow = (lt, t, pull, up, loose) => {
    const hx = lerp(200, 300, up), hy = lerp(-90, -340, up), sx = hx - pull * 150, x = 410, s = 1.1, y = cu(s, 440);
    FX.glow(x + hx * s, y + hy * s, 330, '#FFE060', 0.25 + 0.5 * pull);
    hero(K.RAM, { x, y, s, t, eyes: 'n', brow: -0.4, mouth: 'flat', look: 0.8, back: quiv, armR: reach(1, hx, hy, 1), armL: reach(-1, loose ? hx - 260 : sx, lerp(hy, -335, pull), 1),
      holdR: (ax, ay) => { K.bow(ax, ay, 0, 1.05, loose ? 0 : pull * 1.25); if (!loose) K.arrow(ax - pull * 150 + 265, ay, 0, 1, pull); } });
    return [x + hx * s, y + hy * s];
  };
  add(cut(8), Wd('धनुष', 8), { zoom: 0.12, cam: [540, 800], hit: 'tock', note: 'Ram raises the great bow with the arrow on the string' }, (lt, d, t, w) => {
    grove(t, { sx: 540 });
    drawBow(lt, t, 0.25 * eio(seg(lt, w, d)), eio(seg(lt, 0, w + 0.3)), false);
    front(t);
  });
  add(Wd('खींचा', 8) - 0.08, Wd('खींचा', 8), { punch: 0.1, zoom: 0.2, cam: [640, 760], hit: 'tock', note: 'close: the string drawn all the way back, the arrow glowing' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 800 }); FX.streaks(t, -1, 0.25, '#FFF3B0', 7);
    drawBow(lt, t, lerp(0.3, 1, eo(clamp(lt / 0.6))), 1, false);
    word(lt, w, 'खींचा!', 540, 340, 140); front(t);
  });
  add(Wd('छोड़', 8) - 0.08, Wd('छोड़', 8), { zoom: 0.06, cam: [540, 800], hit: 'whoosh', shake: (lt) => 14 * (1 - clamp(lt / 0.5)), note: 'release: the arrow leaps from the bow' }, (lt, d, t, w) => {
    grove(t, { sx: 800 }); FX.streaks(t, 1, 0.55, '#FFF3B0', 9);
    const loose = lt >= w, [bx, by] = drawBow(lt, t, loose ? 0 : 1, 1, loose);
    if (loose) { const u = seg(lt, w, w + 0.45); trail(lerp(bx + 200, 1500, u), by, bx); K.arrow(lerp(bx + 200, 1500, u), by, 0, 1.4, 1); FX.shockLines(bx, by, 60 + 220 * u, 1 - u, '#FFFFFF'); }
    word(lt, w, 'छोड़ दिया!', 540, 330, 120); front(t);
  });
  // ---- line 9: trees, hill, back to the quiver
  add(cut(9), Wd('पेड़', 9), { punch: 0.08, zoom: 0.05, hit: 'boom', shake: () => 7, note: 'the arrow tears through all seven trees' }, (lt, d, t, w) => {
    grove(t, { sx: 540 });
    const x = lerp(-20, 1280, clamp(lt / Math.max(0.8, d - 0.1)));
    for (let k = 0; k < 7; k++) sal(TX(k), 1225, k % 2 ? 0.94 : 1, t, k, clamp((x - TX(k)) / 200), AY);
    trail(x, AY); K.arrow(x + 40, AY, 0, 1.1, 1);
    for (let k = 0; k < 7; k++) chips(TX(k), AY, (x - TX(k)) / 520, 14, 250);
    word(lt, w, 'सातों पेड़!', 540, 370, 130, '#9BE070'); front(t);
  });
  add(Wd('पहाड़ी', 9) - 0.08, Wd('चीरकर', 9), { zoom: 0.1, cam: [540, 850], shake: () => 8, hit: 'thud', note: 'the arrow goes clean through the hill and splits it' }, (lt, d, t, w) => {
    grove(t, { sx: 540 });
    const x = lerp(-100, 1250, eio(seg(lt, 0, w + 0.5))), u = eo(seg(lt, w - 0.15, w + 0.45));
    FX.glow(540, 880, 420, '#FFF3B0', u); hill(u); trail(x, 880); K.arrow(x + 40, 880, 0, 1.2, 1);
    chips(540, 880, seg(lt, w - 0.15, w + 0.9), 30, 520);
    word(lt, w, 'पहाड़ी भी!', 540, 390, 130); front(t);
  });
  add(Wd('वापस', 9) - 0.08, Wd('लौट', 9), { zoom: 0.1, cam: [480, 820], hit: 'sparkle', note: 'the arrow curves back through the air into Ram\'s quiver' }, (lt, d, t, w) => {
    grove(t, { sx: 800 });
    const s = 1.05, rx = 330, ry = feet(s, 1330), q = [rx - 85 * s, ry - 360 * s];
    hero(K.RAM, { x: rx, y: ry, s, t, eyes: 'n', mouth: 'smile', look: 0.6, back: quiv, armR: ARM.reach, holdR: (ax, ay) => K.bow(ax, ay, 0, 0.75, 0) });
    const a = eio(seg(lt, 0, Math.max(0.8, w + 0.35))), P0 = [1150, 900], P1 = [520, 180];
    const bz = (i, a) => (1 - a) * (1 - a) * P0[i] + 2 * a * (1 - a) * P1[i] + a * a * q[i];
    for (let j = 1; j < 12; j++) { const b = Math.max(0, a - j * 0.03); ell(bz(0, b), bz(1, b), 16 - j, 16 - j, 'rgba(255,230,120,0.75)'); }
    if (a < 1) { const x = bz(0, a), y = bz(1, a), b = Math.min(a, 0.99); FX.glow(x, y, 170, '#FFE060', 0.8); K.arrow(x, y, Math.atan2(bz(1, b + 0.01) - bz(1, b), bz(0, b + 0.01) - bz(0, b)), 1, 1); }
    else { FX.glow(q[0], q[1], 150, '#FFE060', 0.9); FX.sparkles(q[0], q[1], 140, t, 10, '#FFF3B0', 1); }
    word(lt, w, 'वापस तरकश में!', 560, 340, 100); front(t);
  });
  // ---- line 10: Sugriva falls at Ram's feet
  add(cut(10), Wd('गिर', 10), { zoom: 0.16, cam: [500, 920], hit: 'tock', note: 'Sugriva runs in and drops to his knees at Ram\'s feet' }, (lt, d, t, w) => {
    grove(t); FX.glow(760, 620, 420, '#FFE8A0', 0.55);
    const run = eo(seg(lt, 0, w - 0.3)), u = eio(seg(lt, w - 0.35, w + 0.25)), s = 0.95, x = lerp(40, 340, run), y = lerp(feet(s, 1250), 1110, u);
    hero(K.RAM, { x: 760, y: feet(1.05, 1250), s: 1.05, t, eyes: 'n', mouth: 'smile', look: -0.7, back: quiv, armL: [-1.0, -0.7] });
    ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 1900, 1640); ctx.clip();
    hero(SUGRIVA, { x, y, s, t, walk: run < 1 ? lt * 11 : null, eyes: u > 0.5 ? 'closed' : 'wide', mouth: 'o', look: 0.6, headTilt: 0.22 * u, armR: reach(1, 190, -250, 1), armL: reach(-1, 180, -240, 1) });
    ctx.restore();
    if (u > 0.6) { ell(x + 25, 1232, 170, 36, SUGRIVA.lower, 0, 6); ell(x + 120, 1228, 70, 30, SUGRIVA.lower, 0, 6); }
    nm(lt, w, 'चरणों में', 320, 420, '#2F6E9A', 62); front(t);
  });
  // ---- line 11: call him out
  add(cut(11), Wd('अब', 11), { zoom: 0.14, cam: [540, 800], hit: 'slam', note: 'Ram, grave, points toward Vali\'s city' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 300 }); FX.glow(430, 750, 450, '#FFD060', 0.4);
    const p = eob(seg(lt, w - 0.3, w + 0.1));
    hero(K.RAM, { x: 430, y: cu(1.15, 420), s: 1.15, t, eyes: 'n', brow: -0.5, mouth: Math.sin(t * 11) > 0 ? 'o' : 'flat', look: 0.5, armR: [lerp(0.2, ARM.point[0], p), ARM.point[1] * p], back: quiv });
    front(t);
  });
  add(Wd('लड़ने', 11) - 0.08, Wd('ललकारो', 11), { zoom: 0.16, cam: [540, 820], shake: (lt) => 7, hit: 'boom', note: 'Sugriva roars his challenge at Vali\'s cave; two angry eyes open inside' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 800 });
    poly([[560, 1240], [620, 800], [760, 600], [930, 620], [1100, 780], [1150, 1240]], '#4A3A34', 8);
    poly([[690, 1240], [720, 930], [830, 820], [960, 900], [1000, 1240]], '#140A10', 8);
    const e = eo(seg(lt, w - 0.3, w)); if (e > 0) for (const sd of [-1, 1]) { FX.glow(850 + sd * 50, 990, 70, '#FF5A2A', e); ell(850 + sd * 50, 990, 24, 12 * e, '#FFB020', -sd * 0.3); }
    hero(SUGRIVA, { x: 290, y: feet(1.0, 1340), s: 1.0, t, eyes: 'angry', brow: -1, mouth: 'shout', look: 0.8, armR: [ARM.up[0] + Math.sin(t * 10) * 0.15, ARM.up[1]], armL: ARM.hip.map((a) => -a) });
    for (let i = 0; i < 3; i++) { const k = (t * 1.5 + i / 3) % 1; ctx.save(); ctx.strokeStyle = `rgba(255,224,138,${1 - k})`; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(370, 800, 80 + k * 260, -0.5, 0.5); ctx.stroke(); ctx.restore(); }
    word(lt, w, 'ललकारो!', 540, 370, 140, '#FF9A40'); front(t);
  });
  // ---- line 12: calm end card
  add(cut(12), Wd('सब्सक्राइब', 12), { punch: 0, zoom: 0.06, cam: [540, 850], note: 'calm end card: Ram and Sugriva walk on past the seven trees at dusk, slow fade' }, (lt, d, t, w) => {
    grove(t, { dark: 1, sx: 540 });
    for (let k = 0; k < 7; k++) sal(TX(k), 1225, k % 2 ? 0.8 : 0.88, t, k);
    const x = lerp(230, 430, clamp(lt / d));
    hero(SUGRIVA, { x, y: feet(0.6, 1400), s: 0.6, t, walk: lt * 6, look: 0.6, mouth: 'smile' });
    hero(K.RAM, { x: x + 270, y: feet(0.66, 1400), s: 0.66, t, walk: lt * 6 + 2, look: 0.6, mouth: 'smile', back: quiv });
    front(t); FX.pill('आगे की कहानी के लिए सब्सक्राइब करें', 540, 390, 54, '#8E1E2E', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
