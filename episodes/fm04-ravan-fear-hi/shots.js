// Famous moment (Hindi): Ravan's fear. Spoken drama (VoxCPM2 voices), 5-step script (docs/SCRIPT_METHOD.md).
// Look: night garden blue-green for Sita, wine red + gold for Ravan; the green blade of grass is the only bright green.
// Local props: hand() (Ravan's ringed hand), foot(), tray(), goldPile(), toyPalace(), cracks(), blade().
import { ctx, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
import { seated, grassBlade } from '../../src/kit/wide.js';
const { ARM } = K, INK = '#1E1416';
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cut = (i) => (i === 0 ? 0 : L(i) - 0.1);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
const add = (at, o, draw) => S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.08, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw });
const talk = (i, t, open, shut) => (T.words.some((w) => w.line === i && t >= w.s && t < w.e) && (t * 6.2) % 1 < 0.68 ? open : shut);
const big = (lt, w, text, x, y, size = 130, col = '#FFD23F') => FX.glowText(text, x, y, size, col, eob(seg(lt, w, w + 0.22)));
const SITA = { ...K.SITA, lower: K.P.sitaSaree, lowerDark: K.P.sitaSareeDark };
const KING = { ...K.RAVAN, tenHeads: false, brow: -1 };            // one head: private moments
const MINISTER = { ...K.SUBAHU, hair: 'hcrown', lower: '#1E4A5A', lowerDark: '#12303C' };

const path = (pts, fill, w = 7) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); if (fill) { ctx.fillStyle = fill; ctx.fill(); } if (w) { ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.stroke(); } };
const disc = (x, y, r, fill, w = 0) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); if (w) { ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.stroke(); } };
const ln = (x0, y0, x1, y1, w, col) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); };
const limb = (x0, y0, x1, y1, w, col) => { ln(x0, y0, x1, y1, w + 12, INK); ln(x0, y0, x1, y1, w, col); };
const wash = (stops) => { const g = ctx.createLinearGradient(0, -100, 0, 1900); stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); ctx.fillStyle = g; ctx.fillRect(-500, -500, 2100, 3000); };

/** a big hand on a forearm coming from the left; (x, y) = wrist. open 1 = fingers stretched, 0 = fist */
function hand(x, y, s, rot, open, skin = K.P.ravSkin, shade = K.P.ravShade, king = true) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  path([[-900, -95], [0, -58], [0, 58], [-900, 105]], skin); path([[-900, 40], [0, 26], [0, 58], [-900, 105]], shade, 0);
  if (king) { path([[-170, -92], [-60, -82], [-60, 82], [-170, 94]], K.P.gold); for (const k of [-44, 0, 44]) disc(-115, k, 15, k ? '#2F8FC0' : K.P.red, 4); }
  else { path([[-120, -78], [-92, -76], [-92, 76], [-120, 80]], K.P.gold, 5); path([[-70, -72], [-46, -70], [-46, 70], [-70, 74]], K.P.red, 5); }
  // fingers behind the palm edge: each one bends from straight to curled
  const F = [[128, -56, 150, -0.2], [146, -16, 172, -0.05], [142, 24, 158, 0.1], [124, 58, 120, 0.24]];
  F.forEach(([fx, fy, len, a], i) => { const b = (1 - open) * 2.5, m = len * 0.5, ex = fx + Math.cos(a + b * 0.45) * m, ey = fy + Math.sin(a + b * 0.45) * m, tx = ex + Math.cos(a + b) * m, ty = ey + Math.sin(a + b) * m;
    limb(fx, fy, ex, ey, 40, skin); limb(ex, ey, tx, ty, 34, skin); ln(fx, fy, ex, ey, 40, skin); if (king && i === 1) { ln(lerp(fx, ex, 0.4), fy - 20, lerp(fx, ex, 0.4), fy + 20, 15, K.P.gold); disc(lerp(fx, ex, 0.4), fy, 13, K.P.red, 4); } });
  ctx.beginPath(); ctx.moveTo(-10, -62); ctx.quadraticCurveTo(70, -100, 146, -78); ctx.quadraticCurveTo(170, 0, 140, 82); ctx.quadraticCurveTo(60, 100, -10, 62); ctx.closePath(); ctx.fillStyle = skin; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke();
  limb(40, -56, lerp(96, 120, open), lerp(-20, -150, open), 38, skin); ln(30, -46, 60, -66, 34, skin);
  ctx.restore();
}
/** the blade of grass, planted at (x, ground) */
const blade = (x, g, s, t, glow = 0.5) => { FX.glow(x, g - 100 * s, 260 * s, '#B8F07A', glow); grassBlade(x, g - 86 * s, s, Math.sin(t * 1.7) * 0.05, '#A9E05A'); };
/** grassy ground filling the frame from y */
function lawn(y, t, col = '#1F2C26', tuft = '#2C4034') { ctx.fillStyle = col; ctx.fillRect(-500, y, 2100, 2000); for (let i = 0; i < 46; i++) { const x = -200 + rnd(i) * 1500, yy = y + 10 + rnd(i + 9) * 620, h = 26 + rnd(i + 4) * 34; path([[x - 16, yy], [x - 5 + Math.sin(t + i) * 3, yy - h], [x + 4, yy], [x + 14, yy - h * 0.8], [x + 22, yy]], tuft, 0); } }
function garden(t) { PL.ashokVatika(t, {}); }
const nightClose = (t) => { wash(['#151230', '#2A2450', '#263A38', '#1F2C26']); disc(860, 330, 90, '#FFF1C8'); FX.glow(860, 330, 300, '#FFF1C8', 0.3); for (let i = 0; i < 22; i++) disc(rnd(i) * 1080, 180 + rnd(i + 3) * 620, 2 + rnd(i + 6) * 3, '#FFF1DE'); };
const sita = (x, y, s, t, o = {}) => seated(SITA, x, y, s, { t, eyes: 'sad', mouth: 'flat', look: 0.6, armR: [0.35, 0.9], armL: [-0.3, 0.9], ...o });
function goldPile(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let r = 0; r < 4; r++) for (let k = 0; k < 7 - r * 1.6; k++) disc(-150 + r * 40 + k * 50 + rnd(r * 9 + k) * 10, -30 - r * 34, 30, (k + r) % 2 ? '#F2B632' : '#FFD96A', 5); disc(-70, -120, 18, '#C8283C', 4); disc(60, -92, 16, '#2F8FC0', 4); ctx.restore(); }
function tray(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 230, 46, 0, 0, TAU); ctx.fillStyle = '#C98E1B'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = INK; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -8, 196, 32, 0, 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill(); ctx.restore(); }
function toyPalace(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); path([[-170, 0], [170, 0], [150, -110], [-150, -110]], '#F2B632'); for (const [dx, h, r] of [[-110, 180, 42], [0, 260, 58], [110, 180, 42]]) { path([[dx - r, -100], [dx + r, -100], [dx + r * 0.9, -h], [dx - r * 0.9, -h]], '#E0A12A'); ctx.beginPath(); ctx.arc(dx, -h, r, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#FFE08A'; ctx.fill(); ctx.lineWidth = 6; ctx.stroke(); path([[dx - 8, -h - r], [dx + 8, -h - r], [dx, -h - r - 46]], '#C8283C', 4); } path([[-32, 0], [32, 0], [32, -60], [0, -92], [-32, -60]], '#7A1E2E', 5); ctx.restore(); }
function crownBig(x, y, r) { ctx.save(); ctx.translate(x, y); K.crown(0, 0, r); ctx.restore(); }
/** Ravan's foot and robe hem; (x, g) = toe tip on ground g */
function foot(x, g, s) { ctx.save(); ctx.translate(x, g); ctx.scale(s, s); limb(-250, -560, -230, -120, 130, K.P.ravSkin); path([[-300, -150], [-170, -150], [-120, -84], [40, -56], [84, -34], [88, 0], [-310, 0]], K.P.ravSkin); path([[-310, -6], [92, -6], [104, 26], [-318, 26]], '#7A2A1E'); ln(-300, -150, -160, -150, 30, K.P.gold); disc(-230, -150, 18, K.P.red, 4); path([[-96, -80], [-40, -72], [-40, -8], [-100, -8]], K.P.gold, 5); path([[-480, -980], [60, -980], [10, -330], [-60, -300], [-420, -330]], K.P.ravRobe); path([[-420, -330], [-60, -300], [10, -330], [6, -380], [-60, -350], [-430, -384]], K.P.gold, 5); ctx.restore(); }
/** glowing cracks spreading from (x, y), u 0..1 */
function cracks(x, y, u, r = 420) { if (u <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; for (const [w, c] of [[20, 'rgba(255,120,40,0.45)'], [7, '#FFF1B8']]) { ctx.lineWidth = w; ctx.strokeStyle = c; for (let i = 0; i < 11; i++) { let a = i / 11 * TAU + rnd(i) * 0.4, px = x, py = y; ctx.beginPath(); ctx.moveTo(px, py); for (let k = 0; k < 5; k++) { const st = r * u * 0.2; a += (rnd(i * 7 + k) - 0.5) * 1.1; px += Math.cos(a) * st; py += Math.sin(a) * st; ctx.lineTo(px, py); } ctx.stroke(); } } ctx.restore(); }
function cup(x, y, s, t, shake) { ctx.save(); ctx.translate(x + Math.sin(t * 41) * shake, y); ctx.scale(s, s); path([[-60, -120], [60, -120], [44, -20], [12, 0], [12, 40], [46, 60], [-46, 60], [-12, 40], [-12, 0], [-44, -20]], K.P.gold); ctx.beginPath(); ctx.ellipse(0, -120, 58, 14 + Math.sin(t * 30) * shake * 0.4, 0, 0, TAU); ctx.fillStyle = '#6A1226'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = INK; ctx.stroke(); disc(0, -66, 14, K.P.red, 4); ctx.restore(); }

export function buildShots() {
  const w = (word, i) => Wd(word, i);
  // 0 HOOK: the fist that beat the gods... then the same hand stops in front of one blade of grass
  add(0, { zoom: 0.14, shake: (lt) => 16 * (1 - clamp(lt / 0.5)), note: 'ten heads, the gods\' crowns fall' }, (lt, d, t) => {
    PL.redSky(t); FX.glow(540, 800, 700, '#FF5A2A', 0.45); hero(K.RAVAN, { x: 540, y: 1330, s: 1.45, t, armR: ARM.up, armL: [-0.6, 2.0], mouth: 'grin' });
    for (let i = 0; i < 6; i++) { const u = clamp((lt + 0.35 + rnd(i) * 0.5) / 1.5), x = 110 + i * 175; ctx.save(); ctx.translate(x + (i - 2.5) * 40 * u, lerp(760, 1420, u * u)); ctx.rotate((rnd(i) - 0.5) * 7 * u); K.crown(0, 0, 46); ctx.restore(); }
  });
  add(w('पर', 0) - 0.08, { zoom: 0.12, cam: [640, 860], note: 'his hand stops before the blade of grass' }, (lt, d, t) => {
    nightClose(t); lawn(1180, t); const u = eo(seg(lt, 0, 0.7)), tr = Math.sin(t * 38) * 5 * seg(lt, 0.6, 0.9); hand(lerp(40, 390, u) + tr, 900 + tr * 0.6, 1.25, 0.1, 1); blade(860, 1200, 2.0, t, 0.75);
    big(lt, Math.max(0.1, w('डरता', 0) - (w('पर', 0) - 0.08)), 'रावण का डर', 540, 430, 150);
  });
  // 1 PROMISE
  add(cut(1), { zoom: 0.12, note: 'Ravan stops in front of Sita' }, (lt, d, t) => {
    garden(t); FX.vignette(0.35); sita(300, 1285, 0.85, t, { look: -0.4, eyes: 'closed' }); const u = eo(seg(lt, 0, d * 0.4)), back = eio(seg(lt, d * 0.5, d * 0.85));
    hero(K.RAVAN, { x: lerp(1080, 790, u), y: feet(1.0), s: 1.0, t, flip: true, walk: u < 0.97 ? lt * 7 : null, armR: K.armMix(ARM.reach, ARM.chest, back), mouth: back > 0.3 ? 'frown' : 'grin' });
  });
  // 2 CHANGE: carried off, then everything offered
  add(cut(2), { zoom: 0.08, pan: [-50, 0, 60, -20], note: 'the flying chariot' }, (lt, d, t) => {
    PL.sky(t, { mood: 'storm', scroll: lt * 900 }); FX.streaks(t, -1, 0.5); const y = 1060 + Math.sin(t * 5) * 14; K.chariotBack(540, y, 1.15, t);
    hero(K.SITA, { x: 430, y: y - 300, s: 0.72, t, eyes: 'sad', mouth: 'o', armL: [-2.5, -0.3], armR: ARM.chest, look: -0.8, wind: 1 }); hero(K.RAVAN, { x: 660, y: y - 330, s: 0.8, t, armR: ARM.point, mouth: 'grin', look: 0.8 }); K.chariotFront(540, y, 1.15, t);
  });
  const g0 = w('सोना', 2) - 0.1;
  add(g0, { zoom: 0.1, cam: [540, 900], note: 'gold, a palace, a crown' }, (lt, d, t) => {
    nightClose(t); lawn(1080, t); const drop = (word, x, y, fn) => { const k = seg(t, w(word, 2) - 0.1, w(word, 2) + 0.2); if (k > 0) { const e = eob(k); ctx.save(); ctx.translate(x, y + (1 - k) * -260); ctx.scale(e, e); fn(); ctx.restore(); FX.sparkles(x, y - 120, 170, t, 7); } };
    FX.glow(540, 1000, 620, '#FFC65A', 0.35); drop('महल', 540, 1060, () => toyPalace(0, 0, 1.35)); drop('सोना', 250, 1180, () => { tray(0, 0, 0.95); goldPile(0, 0, 0.95); }); drop('ताज', 830, 1180, () => { tray(0, 0, 0.95); crownBig(0, -24, 88); });
  });
  // 3 BUT: one blade of grass
  add(cut(3), { zoom: 0.14, cam: [540, 800], note: 'Sita turns away and picks a blade' }, (lt, d, t) => {
    garden(t); FX.vignette(0.4); const u = eio(seg(lt, 0.2, d * 0.8)); FX.glow(540, 800, 480, '#FFD9A0', 0.25);
    seated(SITA, 540, 1270, 1.45, { t, eyes: 'closed', mouth: 'flat', look: 0.3, armL: [-0.3, 0.9], armR: K.armMix([0.5, 0.2], [0.9, 0.9], u), holdR: (x, y) => { if (u > 0.25) grassBlade(x + 8, y - 70, 0.8, 0.2, '#A9E05A'); } });
  });
  add(w('बीच', 3) - 0.2, { zoom: 0.16, cam: [560, 900], note: 'the blade is set between them' }, (lt, d, t) => {
    nightClose(t); lawn(1080, t); const u = eo(seg(lt, 0, 0.45)), out = eio(seg(lt, 0.7, 1.2)); blade(620, lerp(860, 1180, u), 2.2, t, 0.4 + 0.4 * u);
    ctx.save(); ctx.translate(lerp(0, -420, out), 0); hand(300, lerp(700, 1010, u), 0.95, 0.12, 0.35, K.P.sitaSkin, K.P.sitaShade, false); ctx.restore(); if (u > 0.95) FX.rings(620, 1130, t, '#B8F07A', 2, -Math.PI / 2);
  });
  // 4 Sita answers; Ram is coming
  add(cut(4), { zoom: 0.14, cam: [540, 760], note: 'Sita speaks to the blade, not to him' }, (lt, d, t) => { garden(t); FX.vignette(0.45); FX.glow(540, 760, 480, '#FFD9A0', 0.25); hero(K.SITA, { x: 540, y: 1430, s: 1.5, t, armR: [0.5, 2.0], armL: [-0.3, 0.6], eyes: 'n', brow: -0.4, mouth: talk(4, t, 'o', 'flat'), look: 0.35, holdR: (x, y) => grassBlade(x + 4, y - 60, 0.7, 0.1, '#A9E05A') }); });
  add(w('राम', 4) - 0.12, { zoom: 0.12, cam: [540, 800], note: 'Ram on his way' }, (lt, d, t) => {
    wash(['#F2A65A', '#F6C98A', '#8A5A3A']); disc(760, 620, 170, '#FFF1B8'); FX.glow(760, 620, 520, '#FFE08A', 0.6); path([[-300, 1150], [250, 930], [620, 1060], [1000, 900], [1500, 1120], [1500, 1400], [-300, 1400]], '#7A4A44', 0); ctx.fillStyle = '#5A3630'; ctx.fillRect(-400, 1270, 2000, 1500);
    hero(K.LAKSHMAN, { noQuiver: false, x: lerp(150, 270, lt / d), y: feet(0.84), s: 0.84, t, walk: t * 6 + 1, eyes: 'n', mouth: 'flat', look: 0.6 });
    hero(K.RAM, { noQuiver: false, x: lerp(500, 640, lt / d), y: feet(0.95), s: 0.95, t, walk: t * 6, eyes: 'n', mouth: 'flat', brow: -0.4, look: 0.6, wind: 0.6, holdL: (x, y) => K.bow(x, y, 0.1, 0.9) });
  });
  // 5 SO: rage, but his foot stops short
  add(cut(5), { zoom: 0.2, cam: [540, 760], shake: () => 7, note: 'Ravan shakes with anger' }, (lt, d, t) => { PL.redSky(t); FX.glow(540, 760, 560, '#FF3B1E', 0.4); hero(K.RAVAN, { x: 540, y: 1420, s: 1.5, t, armR: [0.5, 2.3], armL: [-0.5, -2.3], mouth: 'shout', eyes: 'angry' }); });
  add(w('फिर', 5) - 0.1, { zoom: 0.14, cam: [560, 960], shake: (lt) => (lt > 0.42 && lt < 0.7 ? 9 : 0), note: 'the foot stops short of the blade' }, (lt, d, t) => {
    nightClose(t); lawn(1120, t); const u = seg(lt, 0, 0.42), back = eio(seg(lt, d * 0.6, d)); foot(lerp(260, 520, eo(u)) - back * 130, 1190 - Math.sin(u * Math.PI) * 260, 1.25); blade(760, 1200, 1.9, t, 0.8); if (lt > 0.42) FX.shockLines(590, 1190, 40 + 60 * seg(lt, 0.42, 0.7), 0.7 * (1 - seg(lt, 0.42, 0.8)), '#D8E8C8');
  });
  // 6 the deadline
  add(cut(6), { zoom: 0.16, cam: [540, 780], note: 'two months' }, (lt, d, t) => { garden(t); FX.vignette(0.6); hero(K.RAVAN, { x: 540, y: 1430, s: 1.35, t, armR: ARM.point, armL: [-0.4, -0.4], mouth: talk(6, t, 'o', 'frown'), look: 0.2 }); big(lt, 0.12, 'दो महीने', 540, 380, 140, '#FF8A5A'); });
  // 7 TWIST: why? the secret, at night
  add(cut(7), { zoom: 0.3, cam: [540, 1000], note: 'why?' }, (lt, d, t) => { wash(['#07060F', '#0E1420', '#0A120E']); lawn(1140, t, '#0E1612', '#16241C'); blade(540, 1200, 2.4, t, 0.9); big(lt, 0.06, 'क्यों?', 540, 520, 230); });
  add(w('उसने', 7) - 0.12, { zoom: 0.14, note: 'a closed room at night' }, (lt, d, t) => {
    PL.palaceChamber(t, { night: true }); FX.vignette(0.6); hero(MINISTER, { x: 270, y: feet(0.9, 1300), s: 0.9, t, armR: [0.3, 0.8], armL: [-0.3, -0.8], eyes: 'n', mouth: 'flat', look: 0.7 });
    hero(KING, { x: 780, y: feet(1.0, 1310), s: 1.0, t, flip: true, armR: [0.5, 1.5], eyes: 'n', mouth: 'frown', look: lerp(-0.6, 0.7, eio(seg(lt, 0.3, d * 0.7))), holdR: (x, y) => cup(x + 10, y - 10, 0.55, t, 0) });
  });
  add(cut(8), { zoom: 0.14, cam: [540, 780], note: 'Ravan admits it' }, (lt, d, t) => { PL.palaceChamber(t, { night: true }); FX.vignette(0.7); hero(KING, { x: 540, y: 1440, s: 1.5, t, armR: [0.4, 2.2], armL: [-0.3, -0.5], eyes: 'sad', brow: 0.3, mouth: talk(8, t, 'o', 'frown'), look: -0.5, headTilt: 0.06 }); });
  add(w('किसी', 8) - 0.1, { zoom: 0.12, cam: [540, 800], note: 'the memory of Brahma\'s curse' }, (lt, d, t) => {
    wash(['#2A1046', '#5A2A6A', '#C9703A']); FX.glow(540, 620, 640, '#FFE08A', 0.6); hero(K.BRAHMA, { x: 540, y: 1130, s: 1.2, t, armR: ARM.point, eyes: 'angry', brow: -0.8, mouth: 'flat', look: 0.1 }); FX.sparkles(540, 640, 460, t, 14);
    FX.silhouette(() => hero(KING, { x: 540, y: 1700, s: 0.95, t, armR: ARM.beg, armL: [-0.65, -1.25] }), '#14060F', 0.96);
  });
  const k0 = w('सिर', 8) - 0.15;
  add(k0, { zoom: 0.2, cam: [540, 800], shake: (lt) => (lt + k0 > w('सौ', 8) ? 7 : 0), note: 'his crown cracks in his mind' }, (lt, d, t) => {
    wash(['#12060F', '#3A0E1E', '#12060F']); FX.glow(540, 820, 560, '#FF5A2A', 0.5); const u = eo(seg(t, w('सौ', 8) - 0.05, w('सौ', 8) + 0.6)); crownBig(540, 1080, 230); cracks(540, 840, u, 560); if (u > 0) FX.shards(540, 840, clamp(seg(t, w('टुकड़े', 8) - 0.05, w('टुकड़े', 8) + 1.0)), '#F2B632', 26, 760);
    FX.flash('#FFE9A8', 0.55 * (1 - seg(t, w('सौ', 8), w('सौ', 8) + 0.25)) * (t >= w('सौ', 8) ? 1 : 0)); big(t, w('सौ', 8), 'सौ टुकड़े', 540, 420, 150, '#FF8A5A');
  });
  add(Le(8) - 0.05, { zoom: 0.1, cam: [540, 860], note: 'the cup trembles in his hand' }, (lt, d, t) => { PL.palaceChamber(t, { night: true }); FX.flash('#0A0410', 0.45); const q = Math.sin(t * 41) * 5; hand(330 + q, 940, 1.15, 0.05, 0.12); cup(560, 930, 2.0, t, 5); });
  // 9 REWARD: what Sita had
  add(cut(9), { zoom: 0.1, note: 'Sita alone, the gold untouched' }, (lt, d, t) => { garden(t); FX.vignette(0.35); FX.glow(540, 900, 420, '#FFD9A0', 0.25); sita(540, 1280, 1.0, t, { eyes: 'n', look: 0.2 }); tray(170, 1240, 0.6); goldPile(170, 1240, 0.6); tray(920, 1240, 0.6); crownBig(920, 1226, 54); });
  add(w('उनके', 9) - 0.12, { zoom: 0.16, cam: [540, 980], note: 'only a blade of grass' }, (lt, d, t) => { nightClose(t); lawn(1080, t); blade(540, 1190, 2.6, t, 0.9); FX.sparkles(540, 960, 260, t, 8, '#D8FFA0', 0.8); });
  add(w('फिर', 9) - 0.12, { zoom: 0.14, cam: [540, 760], note: 'she does not bend' }, (lt, d, t) => { wash(['#3A2A5A', '#C9705A', '#F6B26B', '#5A4A3A']); FX.glow(540, 700, 620, '#FFE08A', 0.6); hero(K.SITA, { x: 540, y: 1430, s: 1.5, t, armR: [0.5, 2.0], armL: [-0.3, 0.6], eyes: 'n', brow: 0.1, mouth: 'flat', look: 0.15, holdR: (x, y) => grassBlade(x + 4, y - 60, 0.7, 0.1, '#A9E05A') }); });
  // 10 next question + calm end
  add(cut(10), { zoom: 0.12, cam: [540, 800], note: 'Ravan laughs; Ram\'s bow' }, (lt, d, t) => { PL.lanka(t, {}); FX.vignette(0.5); hero(K.RAVAN, { x: 540, y: 1440, s: 1.3, t, armR: ARM.hip, armL: [-0.6, 2.0], mouth: (t * 4) % 1 < 0.5 ? 'grin' : 'shout' }); });
  add(w('सब्सक्राइब', 10) - 0.15, { zoom: 0.08, cam: [540, 820], punch: 0, note: 'end card' }, (lt, d, t) => {
    wash(['#1A1030', '#6A2E4A', '#F0A050']); disc(540, 760, 250, '#FFE9B0'); FX.glow(540, 760, 620, '#FFD27A', 0.55); ctx.fillStyle = '#1A0E1C'; ctx.fillRect(-400, 1210, 2000, 1500);
    FX.silhouette(() => hero(K.RAM, { noQuiver: false, x: 540, y: feet(0.88, 1225), s: 0.88, t, armL: [-1.4, 0], armR: ARM.down, holdL: (x, y) => K.bow(x, y, 0, 1) }), '#1A0E1C', 1);
    FX.pill('चैनल को सब्सक्राइब करें', 540, 1580, 62, '#D62839', '#FFFFFF', eob(seg(lt, 0.15, 0.4))); FX.flash('#000000', 0.6 * eio(seg(lt, d - 1.2, d)));
  });
  return { shots: S, cues: CUES };
}
