// EP 53 HINDI: WHY HANUMAN LIFTED RAM ONTO HIS SHOULDERS. Two or three cuts per line, placed on the narration's words.
// Look: mountain green + fire orange. Signature visual: Hanuman striding up the mountain with a prince on each shoulder; the fire pact.
// Local: SUGRIVA, BALI, carry()/seated(), mount(), fire(), hill(), bundle(), payal(), jewels(), vimana().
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
const HAN = K.HANUMAN, RAM = K.RAM, LAK = K.LAKSHMAN;
const SUGRIVA = { ...HAN, skin: '#C98A4A', shade: '#A86E36', muzzle: '#E4B27A', lower: '#2F6E9A', lowerDark: '#1E4E74', stole: '#E8742C', stoleDark: '#BF5A1C' };
const BALI = { ...HAN, skin: '#8A4A2E', shade: '#6C3620', muzzle: '#D9A276', lower: '#4A1A3E', lowerDark: '#33102A', stole: '#8E1E2E', stoleDark: '#681422' };

// one shot per narration cut: at = start, key = time of the key word; draw(lt, d, t, w)
function add(at, key, o, draw) {
  const w = key - at;
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(at + (at ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(at + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E7F86', size = 58) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const word = (lt, w, text, x, y, size = 130, col = '#FFD040') => FX.glowText(text, x, y, size, col, eob(seg(lt, w - 0.05, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.55 * eio(seg(lt, d - 1.4, d)));

const ell = (x, y, rx, ry, c, rot = 0) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); };
const poly = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); };
const line = (pts, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
const sky = (top, mid, low, hz = 1100) => { const g = ctx.createLinearGradient(0, -100, 0, hz); g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, low); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); };

// a prince sitting on a shoulder: upper body of the hero, thighs forward, shins hanging. (x, y) = his hips
function seated(c, x, y, s, t, sd, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x - 400 * s, y - 800 * s, 800 * s, 815 * s); ctx.clip();
  hero(c, { x, y, s, t, mouth: 'smile', ...o }); ctx.restore();
  for (const k of [-1, 1]) {
    const hx = x + k * 36 * s, kx = x + k * 52 * s + sd * 16 * s, ky = y + 70 * s, fx = kx + sd * 8 * s, fy = y + 250 * s + Math.sin(t * 6 + k) * 8 * s;
    line([[hx, y - 10 * s], [kx, ky]], '#1E1416', 76 * s); line([[kx, ky], [fx, fy]], '#1E1416', 46 * s);
    line([[hx, y - 10 * s], [kx, ky]], c.lower, 66 * s); line([[kx, ky], [fx, fy]], c.skin, 36 * s);
    ell(fx + 10 * s, fy + 12 * s, 32 * s, 17 * s, c.shade);
  }
  line([[x - 66 * s, y - 8 * s], [x + 66 * s, y - 8 * s]], '#F2B632', 22 * s);
}
// Hanuman with Ram (screen left) and Lakshman (right). rise 0..1: the princes go from the ground up to his shoulders
function carry(x, y, s, t, o = {}) {
  const u = o.rise ?? 1, bob = o.walk != null ? -Math.abs(Math.cos(o.walk)) * 12 * s : 0;
  hero(HAN, { x, y, s, t, walk: o.walk, armR: u > 0.6 ? ARM.chest : ARM.reach, armL: u > 0.6 ? [-ARM.chest[0], -ARM.chest[1]] : [-ARM.reach[0], -ARM.reach[1]], eyes: 'n', mouth: 'smile', look: o.look || 0, wind: o.walk != null ? 0.6 : 0 });
  const ps = s * 0.58;
  for (const [c, sd] of [[RAM, -1], [LAK, 1]]) {
    const px = x + sd * lerp(340, 178, u) * s, py = lerp(y + (K.FEET * s - K.FEET * ps), y - 345 * s + bob, u) - Math.sin(u * Math.PI) * 140 * s;
    if (u < 0.35) hero(c, { x: px, y: py, s: ps, t, mouth: 'smile', look: -sd * 0.6 });
    else { seated(c, px, py, ps, t + sd, sd, { armR: sd > 0 ? ARM.down : [-0.9, -0.6], armL: sd > 0 ? [0.9, 0.6] : [-0.1, -0.12], look: -sd * 0.3 }); ell(x + sd * 181 * s, y - 250 * s + bob, 26 * s, 24 * s, HAN.skin); }
  }
}
// the mountain path: a slope that climbs to the right, rocks sliding back as he walks up
function slope(t, scroll = 0, base = 1500) {
  sky('#2F6CA8', '#8FCBE6', '#FFE3A8', 1300); ell(860, 420, 80, 80, '#FFE08A');
  poly([[-400, 1300], [-40, 800], [240, 1100], [520, 760], [900, 1120], [1180, 880], [1500, 1150], [1500, 2400], [-400, 2400]], '#8FB6A0');
  const gy = (x) => base - (x - 540) * 0.38;
  poly([[-400, gy(-400)], [1500, gy(1500)], [1500, 2400], [-400, 2400]], '#4E7A4A');
  line([[-400, gy(-400)], [1500, gy(1500)]], '#C9A36A', 46);
  for (let i = 0; i < 16; i++) { const x = ((i * 137 - scroll) % 1900 + 1900) % 1900 - 400; ell(x, gy(x) + 10 + rnd(i) * 40, 24 + rnd(i + 2) * 26, 18, '#7A6A52'); if (i % 3 === 0) PL.tree(x + 60, gy(x + 60) + 200 + rnd(i) * 120, 0.55, ['#2F7A4B', '#3E8E5A', '#4FA36A'], '#5E3A22'); }
}
// flat hilltop (Rishyamuka); ground near y 1290
function hill(t, o = {}) {
  if (o.dusk) sky('#2A1B4D', '#8A4A6E', '#F6A96B', 1150); else sky('#2F6CA8', '#8FCBE6', '#FFE3A8', 1150);
  if (o.sun) ell(o.sun[0], o.sun[1], 110, 110, '#FFD36B');
  poly([[-400, 1180], [-60, 820], [180, 1040], [430, 880], [700, 1100], [960, 780], [1500, 1180]], o.dusk ? '#5A3A62' : '#8FB6A0');
  poly([[-400, 1200], [200, 1120], [560, 1160], [900, 1110], [1500, 1200], [1500, 2400], [-400, 2400]], o.dusk ? '#3A4A38' : '#4E7A4A');
  for (const [x, y, r] of [[70, 1190, 80], [1010, 1180, 95], [930, 1215, 55]]) { ell(x, y, r, r * 0.6, o.dusk ? '#5A4A52' : '#8A7A66'); ell(x - r * 0.25, y - r * 0.2, r * 0.45, r * 0.24, o.dusk ? '#72606A' : '#A8967C'); }
}
const fire = (x, y, t, k = 1) => { if (k <= 0) return; FX.glow(x, y - 100, 420 * k, '#FF8A2A', 0.5); line([[x - 110 * k, y + 8], [x + 110 * k, y - 22]], '#6A4428', 34); line([[x - 110 * k, y - 22], [x + 110 * k, y + 8]], '#7A4E2C', 34); FX.flames(x, y, 210 * k, 310 * k, t, 1); };
function anklet(x, y, s, t) {   // payal: gold ring with bells
  ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 34 * s; ctx.beginPath(); ctx.ellipse(x, y, 130 * s, 62 * s, 0, 0, TAU); ctx.stroke();
  ctx.strokeStyle = '#F2B632'; ctx.lineWidth = 24 * s; ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU, bx = x + Math.cos(a) * 140 * s, by = y + Math.sin(a) * 72 * s + Math.max(0, Math.sin(a)) * 16 * s + Math.sin(t * 7 + i) * 3; ell(bx, by, 17 * s, 19 * s, '#FFD978'); ell(bx, by + 6 * s, 5 * s, 5 * s, '#7A4E2C'); }
  for (let i = 0; i < 5; i++) ell(x + (i - 2) * 48 * s, y + 62 * s * Math.sqrt(1 - ((i - 2) * 48 / 130) ** 2), 10 * s, 10 * s, i % 2 ? '#2F8FC0' : '#C8283C');
}
function jewels(x, y, s, t) {   // Sita's ornaments: necklace, earrings, anklet
  ctx.strokeStyle = '#F2B632'; ctx.lineWidth = 20 * s; ctx.beginPath(); ctx.arc(x - 90 * s, y - 70 * s, 110 * s, 0.1, Math.PI - 0.1); ctx.stroke();
  ell(x - 90 * s, y + 52 * s, 28 * s, 34 * s, '#C8283C');
  for (const ex of [130, 215]) { ell(x + ex * s, y - 60 * s, 30 * s, 30 * s, '#FFD040'); ell(x + ex * s, y - 60 * s, 12 * s, 12 * s, '#2F8FC0'); ell(x + ex * s, y - 18 * s, 14 * s, 18 * s, '#FFD978'); }
  anklet(x + 120 * s, y + 60 * s, 0.7 * s, t);
}
function cloth(x, y, s, open) {   // the bundle; open 0..1
  if (open < 0.5) { ell(x, y, 105 * s, 85 * s, '#E8D9B8'); poly([[x - 40 * s, y - 75 * s], [x - 75 * s, y - 145 * s], [x, y - 100 * s], [x + 75 * s, y - 145 * s], [x + 40 * s, y - 75 * s]], '#D9C59C'); line([[x - 42 * s, y - 78 * s], [x + 42 * s, y - 78 * s]], '#C8283C', 18 * s); }
  else poly([[x - 440 * s, y], [x - 110 * s, y - 210 * s], [x + 150 * s, y - 190 * s], [x + 430 * s, y + 20 * s], [x + 90 * s, y + 200 * s], [x - 200 * s, y + 170 * s]], '#E8D9B8');
}
function vimana(x, y, s) {   // Ravan's flying chariot
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-260, 0], [260, 0], [180, 110], [-180, 110]], '#C98E1B'); line([[-260, 0], [260, 0]], '#FFD040', 26);
  for (const sd of [-1, 1]) { line([[sd * 210, 0], [sd * 210, -300]], '#F2B632', 20); for (let i = 0; i < 3; i++) ell(sd * (290 + i * 45), 40 + i * 22, 90 - i * 14, 28, '#F4EDE0', sd * -0.4); }
  poly([[-250, -300], [250, -300], [150, -370], [0, -440], [-150, -370]], '#F2B632');
  ctx.restore();
}
function puff(x, y, r, u) {   // pale cloud burst for the change of dress; gone by u = 1
  if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = 0.95 * (1 - u * u);
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU, d = r * (0.25 + eo(u)); ell(x + Math.cos(a) * d, y + Math.sin(a) * d * 1.2, 90 * (1 - u * 0.5), 80 * (1 - u * 0.5), i % 2 ? '#FFF6E4' : '#FFE08A'); }
  ctx.restore();
}
function tear(x, y, u) { if (u <= 0) return; const p = u % 1; ell(x, y + p * 90, 8, 13 + p * 5, '#BFE8FF'); ell(x, y + p * 90 - 3, 3, 5, '#FFFFFF'); }

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('जासूस', 0), { punch: 0.04, zoom: 0.06, cam: [540, 850], hit: 'slam', note: 'HOOK: big Hanuman already striding up the mountain, a prince on each shoulder' }, (lt, d, t, w) => {
    slope(t, lt * 260, 1700);
    FX.glow(540, 800, 620, '#FFD040', 0.4);
    carry(540 + lt * 10, 1180 - lt * 10, 1.15, t, { walk: lt * 6.5 + 0.6 });
    word(lt, -0.3, 'जासूस पकड़ने?', 540, 305, 112);
  });
  add(Wd('और', 0) - 0.08, Wd('कंधों', 0), { zoom: 0.1, cam: [540, 820], hit: 'slam', note: 'closer: the two princes ride high as Hanuman marches' }, (lt, d, t, w) => {
    slope(t, 600 + lt * 260, 1900); FX.vignette(0.35); FX.sparkles(540, 800, 470, t, 10, '#FFE08A', 0.7);
    carry(540, 1255, 1.25, t, { walk: lt * 6.5 });
    word(lt, w, 'कंधों पर!', 540, 330, 130);
  });
  // ---- line 1: the disguise
  add(cut(1), Wd('साधु', 1), { zoom: 0.14, cam: [540, 850], hit: 'pop', note: 'Hanuman spins in a puff of smoke and comes out as a holy man' }, (lt, d, t, w) => {
    PL.forest(t); FX.vignette(0.35); const sage = lt > w;
    if (!sage) hero(HAN, { x: 540, y: feet(1.05, 1360), s: 1.05, t, armR: ARM.chest, armL: ARM.up.map((a) => -a), eyes: 'closed', mouth: 'smile' });
    else hero(K.SAGE, { x: 540, y: feet(1.05, 1360), s: 1.05, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', holdL: (x, y) => K.staff(x, y + 90, -0.05) });
    puff(540, 1000, 260, seg(lt, w - 0.3, w + 0.6));
    word(lt, w, 'साधु का वेश', 540, 340, 110);
  });
  add(Wd('राम', 1) - 0.08, Wd('पहुँचे', 1), { pan: [-30, 0, 30, 0], hit: 'tock', note: 'the holy man walks up to Ram and Lakshman with his staff' }, (lt, d, t, w) => {
    PL.forest(t); FX.vignette(0.35); const u = eo(clamp(lt / Math.max(0.6, d - 0.4)));
    hero(RAM, { x: 700, y: feet(0.85, 1340), s: 0.85, t, look: -0.7, armR: ARM.down, mouth: 'flat' });
    hero(LAK, { x: 930, y: feet(0.82, 1340), s: 0.82, t, look: -0.7, armR: ARM.down, armL: [-0.6, 2.0], eyes: 'n', brow: -0.5, mouth: 'flat' });
    hero(K.SAGE, { x: lerp(60, 290, u), y: feet(0.9, 1360), s: 0.9, t, walk: u < 0.97 ? lt * 8 : null, armR: ARM.bless, look: 0.7, holdL: (x, y) => K.staff(x, y + 90, -0.05) });
    nm(lt, 0.15, 'राम और लक्ष्मण', 700, 420, '#C9561C', 52);
  });
  // ---- line 2: Sugriva sent him
  add(cut(2), Wd('सुग्रीव', 2), { zoom: 0.12, cam: [540, 850], hit: 'pop', note: 'Sugriva points down the valley and sends Hanuman, who runs off' }, (lt, d, t, w) => {
    hill(t); const u = eio(seg(lt, w + 0.2, d));
    hero(SUGRIVA, { x: 330, y: feet(1.05, 1370), s: 1.05, t, armR: ARM.point, eyes: 'wide', mouth: 'shout', look: 0.7 });
    hero(HAN, { x: lerp(730, 1000, u), y: feet(0.85, 1370), s: 0.85, t, walk: u > 0 ? lt * 11 : null, run: u > 0, look: u > 0 ? 0.8 : -0.7, armR: u > 0 ? null : ARM.chest, mouth: 'smile' });
    nm(lt, w, 'राजा सुग्रीव', 540, 330, '#2F6E9A', 62);
  });
  add(Wd('जो', 2) - 0.08, Wd('बाली', 2), { zoom: 0.1, cam: [540, 850], hit: 'slam', shake: (lt) => 9 * (1 - clamp(lt / 0.9)), note: 'mighty Bali searches with his mace while Sugriva trembles behind a rock' }, (lt, d, t, w) => {
    hill(t, { dusk: true }); FX.glow(760, 850, 500, '#C8283C', 0.4);
    hero(BALI, { x: lerp(900, 800, eo(clamp(lt / d))), y: feet(0.98, 1400), s: 0.98, t, walk: lt * 5, flip: true, armR: [1.35, 0.7], eyes: 'angry', brow: -1, mouth: 'shout', look: 0.6, holdR: (x, y) => K.mace(x, y, 0.3 + Math.sin(t * 6) * 0.2, 0.9) });
    hero(SUGRIVA, { x: 250 + Math.sin(t * 34) * 5, y: feet(0.72, 1400), s: 0.72, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.8 });
    ell(230, 1340, 230, 190, '#6A5A62'); ell(180, 1280, 110, 70, '#82707A'); ell(400, 1390, 110, 80, '#5A4A52');
    nm(lt, w, 'भाई बाली', 790, 340, '#8E1E2E', 60);
    word(lt, Wd('छिपे', 2) - Wd('जो', 2) + 0.08, 'छिपे हुए!', 300, 520, 92, '#BFE8FF');
  });
  // ---- line 3: Ram is looking only for Sita
  add(cut(3), Wd('राम', 3), { zoom: 0.14, cam: [540, 850], hit: 'whoosh', note: 'Ram cups his mouth and calls Sita through the forest' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 120 }); FX.vignette(0.45);
    FX.rings(650, 700, t, '#FFF3B0', 3, 0);
    hero(RAM, { x: 450, y: 1240, s: 1.2, t, walk: lt * 5, armR: [1.1, 2.0], armL: [-0.15, -0.2], eyes: 'sad', mouth: 'shout', look: 0.6 });
    word(lt, w + 0.3, 'सीते!', 780, 440, 110, '#FFE08A');
  });
  add(Wd('सीता', 3) - 0.08, Wd('सीता', 3), { pan: [30, 0, -30, 0], note: 'Ram walks and searches; Sita fills his thoughts' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 140 + lt * 260 }); FX.vignette(0.45);
    hero(RAM, { x: 300, y: feet(0.85, 1370), s: 0.85, t, walk: lt * 8, eyes: 'sad', mouth: 'flat', look: 0.6, holdR: (x, y) => K.bow(x, y, 0.15, 0.7) });
    const g = eob(seg(lt, 0, 0.35));
    ctx.save(); ctx.translate(760, 620); ctx.scale(g, g); ctx.translate(-760, -620);
    for (const [bx, by, r] of [[500, 790, 20], [560, 745, 34]]) ell(bx, by, r, r, '#FFF6E4');
    ell(760, 620, 240, 250, '#FFF6E4'); FX.glow(760, 620, 220, '#FFC040', 0.6);
    ctx.save(); ctx.beginPath(); ctx.ellipse(760, 620, 232, 242, 0, 0, TAU); ctx.clip(); hero(K.SITA, { x: 750, y: 900, s: 0.75, t, mouth: 'smile', eyes: 'n', armR: ARM.chest, look: -0.3 }); ctx.restore();
    ctx.restore();
    nm(lt, 0.2, 'पत्नी सीता', 760, 330, '#8E1E2E', 58);
  });
  // ---- line 4: Hanuman understands
  add(cut(4), Wd('बातें', 4), { zoom: 0.12, cam: [540, 850], note: 'Ram tells his sorrow, the holy man listens closely' }, (lt, d, t, w) => {
    PL.forest(t); FX.vignette(0.4);
    hero(K.SAGE, { x: 280, y: feet(1.0, 1370), s: 1.0, t, armR: [0.5, 2.5], eyes: 'wide', mouth: 'flat', look: 0.7, headTilt: 0.12, holdL: (x, y) => K.staff(x, y + 90, -0.05) });
    FX.rings(690, 720, t, '#FFF3B0', 3, Math.PI);
    hero(RAM, { x: 820, y: feet(1.0, 1370), s: 1.0, t, look: -0.7, eyes: 'sad', mouth: Math.sin(t * 13) > 0 ? 'o' : 'flat', armR: ARM.chest, armL: [-1.0, -0.7] });
    nm(lt, w, 'सीता की खोज', 540, 330, '#2F7A4B', 58);
  });
  add(Wd('समझ', 4) - 0.08, Wd('दुश्मन', 4), { zoom: 0.14, cam: [540, 800], hit: 'sparkle', note: 'the disguise bursts into light: Hanuman bows with folded hands' }, (lt, d, t, w) => {
    PL.forest(t); FX.vignette(0.45); const g = eo(seg(lt, w - 0.2, w + 0.3));
    FX.glow(540, 850, 650, '#FFC040', 0.3 + 0.5 * g);
    if (lt < w) hero(K.SAGE, { x: 540, y: 1240, s: 1.25, t, armR: [0.5, 2.5], eyes: 'wide', mouth: 'smile', look: 0.3 });
    else hero(HAN, { x: 540, y: 1240, s: 1.25, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'smile', headTilt: 0.14 * eo(seg(lt, w, w + 0.6)) });
    puff(540, 950, 320, seg(lt, w - 0.2, w + 0.45));
    FX.sparkles(540, 850, 470, t, 16, '#FFE08A', g);
    word(lt, w, 'दुश्मन नहीं!', 540, 310, 116);
  });
  // ---- line 5: onto his shoulders, up the mountain
  add(cut(5), Wd('बिठाकर', 5), { zoom: 0.06, cam: [540, 850], hit: 'whoosh', note: 'Ram and Lakshman rise onto his shoulders' }, (lt, d, t, w) => {
    PL.forest(t); FX.vignette(0.35);
    const u = eio(seg(lt, 0.45, d - 0.25));
    carry(540, feet(0.95, 1450), 0.95, t, { rise: u });
    FX.shockLines(540, 1430, 180, seg(lt, 0.3, 0.6) * (1 - seg(lt, 0.9, 1.4)), '#FFF3B0');
    word(lt, w, 'कंधों पर!', 540, 320, 120);
  });
  add(Wd('वो', 5) - 0.08, Wd('पहाड़', 5), { zoom: 0.08, cam: [540, 850], hit: 'slam', shake: () => 3, note: 'wide: Hanuman climbs the steep mountain path with both princes' }, (lt, d, t, w) => {
    slope(t, lt * 300, 1300); const u = clamp(lt / d);
    carry(lerp(300, 560, u), lerp(1110, 1012, u), 0.62, t, { walk: lt * 9, look: 0.5 });
    word(lt, w, 'पहाड़ पर!', 540, 340, 130, '#FFB040');
  });
  add(Wd('सुग्रीव', 5) - 0.08, Wd('पास', 5), { zoom: 0.1, cam: [540, 850], hit: 'pop', note: 'they reach the hilltop: Sugriva rises to welcome them' }, (lt, d, t, w) => {
    hill(t); const u = eo(clamp(lt / Math.max(0.6, d - 0.3)));
    hero(SUGRIVA, { x: 870, y: feet(0.82, 1380), s: 0.82, t, armR: ARM.chest, armL: [-2.3 + Math.sin(t * 9) * 0.3, -0.5], eyes: 'wide', mouth: 'grin', look: -0.8 });
    carry(lerp(150, 380, u), feet(0.72, 1380), 0.72, t, { walk: u < 0.97 ? lt * 9 : null, look: 0.7 });
    nm(lt, 0.15, 'सुग्रीव', 850, 480, '#2F6E9A', 56);
  });
  // ---- line 6: the fire pact
  add(cut(6), Wd('आग', 6), { zoom: 0.14, cam: [540, 950], hit: 'slam', note: 'Hanuman kindles the witness fire; flames leap up' }, (lt, d, t, w) => {
    hill(t, { dusk: true }); const k = eo(seg(lt, w - 0.2, w + 0.5));
    hero(HAN, { x: 260, y: feet(1.0, 1400), s: 1.0, t, armR: [1.0 + Math.sin(t * 14) * 0.18 * (1 - k), 0.5], armL: [0.5, 1.0], eyes: 'n', mouth: 'smile', look: 0.7 });
    fire(700, 1330, t, 0.3 + 0.95 * k); FX.shards(700, 1150, seg(lt, w, w + 0.9), '#FFB030', 16, 330);
    word(lt, w, 'अग्नि साक्षी', 540, 360, 116, '#FF8A2A');
  });
  add(Wd('राम', 6) - 0.08, Wd('सुग्रीव', 6), { zoom: 0.12, cam: [540, 850], hit: 'tock', note: 'Ram and Sugriva step toward the fire from both sides, hands reaching' }, (lt, d, t, w) => {
    hill(t, { dusk: true }); const u = eo(clamp(lt / Math.max(0.6, d - 0.2)));
    hero(RAM, { x: lerp(90, 250, u), y: feet(0.95, 1390), s: 0.95, t, walk: u < 0.96 ? lt * 8 : null, armR: ARM.reach, look: 0.7 });
    hero(SUGRIVA, { x: lerp(990, 830, u), y: feet(0.95, 1390), s: 0.95, t, walk: u < 0.96 ? lt * 8 + 2 : null, armL: ARM.reach.map((a) => -a), look: -0.7 });
    fire(540, 1350, t, 0.9);
    nm(lt, 0.1, 'राम', 250, 400, '#1E4E8A', 56); nm(lt, w, 'सुग्रीव', 830, 400, '#2F6E9A', 56);
  });
  add(Wd('दोस्ती', 6) - 0.08, Wd('कसम', 6), { zoom: 0.16, cam: [540, 800], hit: 'slam', shake: (lt) => 6 * (1 - clamp(lt / 0.9)), note: 'insert: two hands clasp above the flames' }, (lt, d, t, w) => {
    sky('#2A1B4D', '#6A3360', '#C25A3E', 1400); fire(540, 1500, t, 2.1);
    const u = eio(seg(lt, 0, w)), dx = 260 * (1 - u);
    for (const [sd, c] of [[-1, RAM], [1, SUGRIVA]]) {
      const x = 540 + sd * dx;
      line([[x + sd * 700, 1020], [x + sd * 80, 820]], '#1E1416', 156); line([[x + sd * 700, 1020], [x + sd * 80, 820]], c.skin, 140);
      line([[x + sd * 250, 815], [x + sd * 215, 925]], '#F2B632', 40);
      ell(x + sd * 42, 800, 110, 90, '#1E1416'); ell(x + sd * 42, 800, 102, 82, c.skin);
    }
    for (let i = 0; i < 4; i++) line([[540 - dx + 10, 750 + i * 36], [540 - dx + 80, 758 + i * 36]], SUGRIVA.shade, 24);
    FX.shockLines(540, 800, 210, seg(lt, w, w + 0.15) * (1 - seg(lt, w + 0.3, w + 0.8)), '#FFF3B0');
    word(lt, w, 'दोस्ती की कसम', 540, 370, 108);
  });
  // ---- line 7: the vow
  add(cut(7), Wd('मित्र', 7), { zoom: 0.14, cam: [540, 800], hit: 'pop', note: 'Ram, hand on heart, speaks the vow by the fire' }, (lt, d, t, w) => {
    hill(t, { dusk: true }); FX.glow(800, 900, 600, '#FF8A2A', 0.45);
    hero(RAM, { x: 470, y: 1250, s: 1.3, t, armR: ARM.chest, armL: [-1.0, -0.9], eyes: 'n', mouth: Math.sin(t * 13) > 0 ? 'o' : 'smile', look: 0.4 });
    fire(900, 1330, t, 0.8);
    word(lt, w, 'मित्र = मित्र', 540, 320, 112);
  });
  add(Wd('शत्रु', 7) - 0.47, Wd('शत्रु', 7), { zoom: 0.14, cam: [540, 850], hit: 'slam', shake: (lt) => 8 * (1 - clamp(lt / 0.7)), note: 'back to back: Ram draws his bow, Sugriva raises his mace' }, (lt, d, t, w) => {
    hill(t, { dusk: true }); FX.glow(540, 900, 600, '#C8283C', 0.4); const u = eo(clamp(lt / 0.35));
    hero(RAM, { x: 350, y: feet(1.0, 1390), s: 1.0, t, flip: true, armR: ARM.bowHold, armL: [1.3, 1.9], eyes: 'angry', brow: -1, mouth: 'flat', look: 0.7, holdR: (x, y) => { K.bow(x, y, 0, 0.9, u); K.arrow(x + 120, y, 0, 0.8); } });
    hero(SUGRIVA, { x: 730, y: feet(1.0, 1390), s: 1.0, t, armR: [lerp(0.5, 2.3, u), 0.4], eyes: 'angry', brow: -1, mouth: 'shout', look: 0.6, holdR: (x, y) => K.mace(x, y, 0.35, 0.8) });
    word(lt, w, 'शत्रु = शत्रु', 540, 320, 112, '#FF8A2A');
  });
  // ---- line 8: the jewels
  add(cut(8), Wd('पोटली', 8), { zoom: 0.14, cam: [540, 850], hit: 'tock', note: 'Sugriva carries a cloth bundle to Ram' }, (lt, d, t, w) => {
    hill(t); const u = eo(clamp(lt / Math.max(0.6, d - 0.3)));
    hero(RAM, { x: 830, y: feet(0.95, 1380), s: 0.95, t, look: -0.7, armL: [-1.0, -0.5], mouth: 'flat' });
    hero(SUGRIVA, { x: lerp(100, 390, u), y: feet(0.95, 1380), s: 0.95, t, walk: u < 0.97 ? lt * 8 : null, armR: ARM.reach, armL: [0.9, 0.7], look: 0.8, holdR: (x, y) => cloth(x + 20, y + 30, 0.85, 0) });
    word(lt, w, 'पोटली!', 540, 340, 130);
  });
  add(Wd('उसमें', 8) - 0.08, Wd('गहने', 8), { zoom: 0.16, cam: [540, 850], hit: 'sparkle', note: 'insert: the cloth falls open and the ornaments spill out' }, (lt, d, t, w) => {
    hill(t); FX.flash('#1A0A20', 0.45);
    const u = eo(seg(lt, w - 0.35, w + 0.1));
    if (u <= 0) cloth(540, 900, 2.2, 0); else { cloth(540, 930, 0.7 + 0.4 * u, 1); jewels(520, 920, 0.45 + 0.75 * u, t); }
    FX.sparkles(540, 900, 430, t, 16, '#FFE08A', u);
    word(lt, w, 'गहने!', 540, 380, 140);
  });
  add(Wd('जो', 8) - 0.08, Wd('गिराए', 8), { zoom: 0.08, cam: [540, 850], hit: 'whoosh', note: 'memory: from the flying chariot Sita drops her bundle to the vanaras below' }, (lt, d, t, w) => {
    sky('#1B1440', '#5A2E6A', '#C25A6E', 1300); FX.streaks(t, -1, 0.3);
    const x = lerp(520, 660, clamp(lt / d)), y = 660;
    vimana(x, y, 0.85);
    hero(K.SITA, { x: x - 30, y: y - 80, s: 0.42, t, armL: [-1.2, -0.3], armR: ARM.chest, eyes: 'sad', mouth: 'o', look: -0.7 });
    poly([[x - 221, y], [x + 221, y], [x + 153, y + 94], [x - 153, y + 94]], '#C98E1B'); line([[x - 221, y], [x + 221, y]], '#FFD040', 22);
    const p = seg(lt, 0.3, d);
    cloth(lerp(x - 240, 230, p), lerp(y - 120, 1080, p * p), 0.65, 0); FX.sparkles(lerp(x - 240, 230, p), lerp(y - 120, 1080, p * p), 140, t, 8, '#FFE08A', 1);
    poly([[-400, 1330], [60, 1170], [420, 1210], [760, 1330], [1500, 1250], [1500, 2400], [-400, 2400]], '#2F3A38');
    hero(SUGRIVA, { x: 150, y: feet(0.34, 1215), s: 0.34, t, armR: ARM.up, eyes: 'wide', look: 0.6 }); hero(HAN, { x: 320, y: feet(0.34, 1225), s: 0.34, t, armR: ARM.point, eyes: 'wide', look: 0.6 });
    word(lt, w, 'आकाश से गिरे', 540, 330, 104, '#BFE8FF');
  });
  // ---- line 9: Ram weeps
  add(cut(9), Wd('रो', 9), { zoom: 0.14, cam: [540, 800], note: 'close-up: Ram presses the ornament to his heart, tears fall' }, (lt, d, t, w) => {
    hill(t, { dusk: true }); FX.vignette(0.55);
    const s = 1.35, y = 1260;
    hero(RAM, { x: 540, y, s, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: lt < w ? 'sad' : 'closed', mouth: 'frown', headTilt: 0.08, look: 0 });
    anklet(540, y - 270 * s, 0.6, t);
    for (const [k, dx] of [[0, -22], [1, 34]]) tear(540 + dx * s, y - 415 * s, lt > w - 0.2 ? (lt - w + 0.2) * 1.1 + k * 0.4 : 0);
  });
  add(Wd('वो', 9) - 0.08, Wd('सीता', 9), { zoom: 0.16, cam: [540, 850], hit: 'sparkle', note: 'the ornaments in his palms; Sita appears in their glow' }, (lt, d, t, w) => {
    sky('#10102E', '#3A2450', '#8A4A5E', 1500); const g = eo(seg(lt, w - 0.2, w + 0.4));
    FX.glow(540, 620, 420, '#FFC040', 0.75 * g);
    ctx.save(); ctx.globalAlpha = 0.85 * g; hero(K.SITA, { x: 540, y: 830, s: 0.7, t, mouth: 'smile', eyes: 'n', armR: ARM.chest }); ctx.restore();
    for (const sd of [-1, 1]) { line([[540 + sd * 520, 1500], [540 + sd * 250, 1140]], RAM.shade, 150); ell(540 + sd * 175, 1100, 200, 105, RAM.skin, sd * -0.2); }
    jewels(505, 1010, 0.85, t);
    word(lt, w, 'सीता के!', 540, 300, 124);
  });
  // ---- line 10: Lakshman and the anklets
  add(cut(10), Wd('लक्ष्मण', 10), { zoom: 0.14, cam: [540, 850], note: 'Lakshman lowers his eyes and points to the anklet in his palm' }, (lt, d, t, w) => {
    hill(t, { dusk: true }); FX.vignette(0.45);
    hero(LAK, { x: 440, y: 1250, s: 1.25, t, armR: [1.0, 0.9], armL: [-0.35, 2.55], eyes: 'sad', mouth: Math.sin(t * 12) > 0 ? 'o' : 'flat', look: 0.6, headTilt: 0.14, holdR: (x, y) => anklet(x + 60, y - 20, 0.6, t) });
    nm(lt, 0.15, 'लक्ष्मण', 540, 330, '#BF5A1C', 62);
  });
  add(Wd('तो', 10) - 0.08, Wd('पायल', 10), { zoom: 0.2, cam: [540, 850], hit: 'tock', note: 'insert: the pair of anklets, bells shaking' }, (lt, d, t, w) => {
    sky('#2A1B4D', '#7A3E5E', '#E8A06B', 1500); FX.glow(540, 880, 560, '#FFC040', 0.6);
    ell(540, 960, 420, 250, '#E8D9B8');
    anklet(420 + Math.sin(t * 9) * 8, 840, 1.25, t); anklet(660 - Math.sin(t * 9) * 8, 1060, 1.25, t + 1);
    FX.sparkles(540, 930, 420, t, 12, '#FFF3B0', 0.9);
    word(lt, w, 'सिर्फ़ पायल', 540, 420, 130);
  });
  add(Wd('रोज़', 10) - 0.45, Wd('चरण', 10), { zoom: 0.12, cam: [540, 900], hit: 'sparkle', note: 'memory: Lakshman bows and touches Sita\'s feet' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dawn', hutX: 300 }); FX.glow(720, 1100, 420, '#FFE08A', 0.5);
    hero(K.SITA, { x: 760, y: feet(1.0, 1380), s: 1.0, t, armR: ARM.bless, eyes: 'closed', mouth: 'smile', look: -0.6 });
    const u = eio(seg(lt, 0, Math.max(0.6, w)));
    // kneeling, bent forward from the hips, hands on her feet
    const hx = 330, hy = 1250;
    line([[hx, hy], [hx + 110, 1370]], LAK.lower, 100); line([[hx + 110, 1372], [hx - 110, 1380]], LAK.shade, 56);
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(lerp(0.25, 1.2, u)); ctx.beginPath(); ctx.rect(-400, -800, 800, 815); ctx.clip();
    hero(LAK, { x: 0, y: 0, s: 0.82, t, armR: [lerp(0.3, 0.1, u), 0.2], armL: [lerp(-0.2, -0.55, u), 0.1], eyes: 'closed', mouth: 'smile', look: 0.6 });
    ctx.restore();
    word(lt, w, 'रोज़ चरण वंदन', 540, 330, 108);
  });
  // ---- line 11: a friend and a clue
  add(cut(11), Wd('दोस्त', 11), { zoom: 0.14, cam: [540, 850], hit: 'pop', note: 'Sugriva lays a hand on Ram\'s shoulder; Ram lifts his head' }, (lt, d, t, w) => {
    hill(t, { sun: [540, 760] }); const u = eo(seg(lt, 0.1, w));
    hero(RAM, { x: 400, y: feet(1.05, 1400), s: 1.05, t, eyes: u > 0.6 ? 'n' : 'sad', mouth: u > 0.6 ? 'smile' : 'flat', headTilt: 0.16 * (1 - u), look: 0.6, armR: ARM.chest });
    hero(SUGRIVA, { x: 760, y: feet(1.05, 1400), s: 1.05, t, armL: [lerp(-0.2, -1.55, u), lerp(-0.1, -0.15, u)], look: -0.7, mouth: 'smile' });
    word(lt, w, 'एक दोस्त', 540, 330, 130);
  });
  add(Wd('और', 11) - 0.08, Wd('सुराग', 11), { zoom: 0.14, cam: [540, 850], hit: 'slam', note: 'Ram holds up the anklet and points south, where the chariot flew' }, (lt, d, t, w) => {
    hill(t, { dusk: true, sun: [900, 900] });
    hero(RAM, { x: 380, y: feet(1.05, 1400), s: 1.05, t, armR: ARM.point, armL: [-0.5, -2.1], eyes: 'n', brow: -0.4, mouth: 'flat', look: 0.8, holdL: (x, y) => anklet(x, y - 40, 0.55, t) });
    const u = eo(seg(lt, 0.2, w + 0.3));
    for (let i = 0; i <= 12 * u; i++) ell(640 + i * 34, 940 - Math.sin(i / 12 * Math.PI) * 190, 12, 12, '#FFF3B0');
    word(lt, w, 'पहला सुराग!', 560, 330, 118);
  });
  // ---- line 12: calm end card
  add(cut(12), Wd('सब्सक्राइब', 12), { punch: 0, zoom: 0.06, cam: [540, 850], note: 'calm end card: Ram and Sugriva by the fire at dusk, Hanuman with folded hands, slow fade' }, (lt, d, t, w) => {
    hill(t, { dusk: true, sun: [540, 800] }); FX.flash('#0B1E4A', 0.2);
    hero(HAN, { x: 540, y: feet(0.8, 1300), s: 0.8, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'smile' });
    hero(RAM, { x: 230, y: feet(0.82, 1420), s: 0.82, t, look: 0.6, armR: ARM.chest });
    hero(SUGRIVA, { x: 850, y: feet(0.82, 1420), s: 0.82, t, look: -0.6, armL: [-0.35, 2.55] });
    fire(540, 1420, t, 0.6);
    FX.pill('आगे की कहानी के लिए सब्सक्राइब करें', 540, 360, 50, '#C9561C', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
