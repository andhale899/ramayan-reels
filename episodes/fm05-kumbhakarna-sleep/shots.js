// FAMOUS MOMENT fm05: WHY KUMBHAKARNA SLEPT FOR SIX MONTHS. Two or three cuts per line, placed on the narration's words.
// Look: night indigo + warm gold. Signature visual: a huge round-bellied giant; a golden throne turns into a bed.
// Local: KUMBH, SARASWATI, lying(), bed(), throne(), elephant(), drum(), food().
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
// Kumbhakarna: Ravan's body without the ten heads; moss-green, plum dhoti, big hair and one crown, round belly
const KUMBH = { ...K.RAVAN, skin: '#6F8F6A', shade: '#547252', lower: '#7A2F6A', lowerDark: '#551F4A', cape: null, armor: false, tenHeads: false, brow: 0, necklace: true, anklet: true };
const VIBHISHAN = { ...K.BHARAT, skin: '#C08A62', shade: '#A06E4A', lower: '#E9E2CF', lowerDark: '#C9C0A8', stole: '#2F6E9A', stoleDark: '#21506E' };
const SARASWATI = { ...K.SITA, skin: '#F2D2B4', shade: '#D8B496', saree: '#FFFDF4', sareeDark: '#D5DCEA', blouse: '#F4EFE0', hair: 'tiara' };
const DAITYA = { ...K.SUBAHU, armor: false };

const ell = (x, y, rx, ry, c, rot = 0) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); };
const poly = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); };
const line = (pts, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
const sky = (top, low, hz = 1300) => { const g = ctx.createLinearGradient(0, -200, 0, hz); g.addColorStop(0, top); g.addColorStop(1, low); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); };
const stars = (n = 40) => { for (let i = 0; i < n; i++) ell(rnd(i) * 1080, rnd(i + 5) * 900, 3, 3, '#FFF1DE'); };

function belly(dx = 0) {   // local body coords, drawn over the torso
  ell(dx, -150, 134, 124, '#1E1416'); ell(dx, -150, 128, 118, KUMBH.skin); ell(dx - 30, -195, 52, 38, 'rgba(255,255,255,0.14)');
  ell(dx + 6, -112, 9, 13, KUMBH.shade); line([[dx - 118, -82], [dx - 50, -44], [dx + 50, -44], [dx + 118, -82]], '#F2B632', 26); ell(dx, -46, 18, 18, '#C8283C');
}
const giant = (o) => hero(KUMBH, { extraHeads: () => belly(), ...o });
function lying(x, y, s, t, o = {}) {   // x, y = hips; head to the left
  const br = Math.sin(t * 2.6);
  ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2);
  hero(KUMBH, { x: 0, y: 0, s, t: 0, eyes: 'closed', mouth: br > 0.3 ? 'o' : 'smile', armR: [-0.12, -0.15], armL: [-0.15, -0.1], extraHeads: () => belly(36 + br * 10), ...o });
  ctx.restore();
}
function bed(x, y, w = 1000) {   // x, y = mattress top centre
  for (const sd of [-1, 1]) { poly([[x + sd * w / 2 - 26, y - (sd < 0 ? 230 : 120)], [x + sd * w / 2 + 26, y - (sd < 0 ? 230 : 120)], [x + sd * w / 2 + 26, y + 190], [x + sd * w / 2 - 26, y + 190]], '#8A5A2B'); ell(x + sd * w / 2, y - (sd < 0 ? 240 : 130), 34, 34, '#F2B632'); }
  poly([[x - w / 2, y + 40], [x + w / 2, y + 40], [x + w / 2, y + 110], [x - w / 2, y + 110]], '#A86E36');
  poly([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + 46], [x - w / 2, y + 46]], '#C8283C');
  line([[x - w / 2, y + 46], [x + w / 2, y + 46]], '#F2B632', 10);
  ell(x - w / 2 + 140, y - 6, 130, 46, '#F4E3C3');
}
function snore(x, y, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 3; i++) { const p = (t * 0.6 + i / 3) % 1; ctx.globalAlpha = a * (1 - p * p); FX.glowText('Zzz', x + p * 190, y - p * 260, 44 + p * 50, '#BFE8FF', 1, -0.15); }
  ctx.restore();
}
function dust(x, y, u, n = 16) {
  if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = 0.9 * (1 - u * u);
  for (let i = 0; i < n; i++) { const sd = i % 2 ? 1 : -1, r = (140 + rnd(i) * 460) * eo(u); ell(x + sd * r, y - rnd(i + 3) * 200 * u, 40 + rnd(i + 7) * 60 * u, 36 + rnd(i + 2) * 40 * u, i % 3 ? '#E8CFA0' : '#FFF1D0'); }
  ctx.restore();
}
function bedroom(t) {
  PL.palaceChamber(t, { night: true }); FX.glow(540, 900, 700, '#FFD070', 0.3);
}
function throne(x, y, s = 1) {   // x, y = base centre
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-210, 0], [210, 0], [180, -60], [-180, -60]], '#C98E1B'); poly([[-150, -300], [150, -300], [120, -520], [0, -610], [-120, -520]], '#F2B632');
  poly([[-112, -200], [112, -200], [92, -500], [0, -565], [-92, -500]], '#B01E32'); ell(0, -490, 30, 30, '#FFE27A');
  poly([[-170, -60], [170, -60], [160, -200], [-160, -200]], '#E8B84A'); poly([[-150, -205], [150, -205], [150, -160], [-150, -160]], '#B01E32');
  for (const sd of [-1, 1]) { poly([[sd * 150, -200], [sd * 215, -200], [sd * 215, -300], [sd * 150, -300]], '#C98E1B'); ell(sd * 182, -310, 44, 30, '#FFD040'); }
  ctx.restore();
}
function food(x, y, s = 1) {   // a heap of food on a big plate, base centre x, y
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 0, 210, 40, '#C98E1B'); ell(0, -8, 190, 30, '#F2B632');
  for (let r = 0; r < 4; r++) for (let i = 0; i < 6 - r; i++) { const px = (i - (5 - r) / 2) * 62, py = -40 - r * 52; ell(px, py, 36, 34, ['#F7C531', '#E8742C', '#F4EDE0'][(r + i) % 3]); ell(px - 10, py - 10, 10, 9, 'rgba(255,255,255,0.5)'); }
  for (const sd of [-1, 1]) { ell(sd * 190, -50, 46, 60, '#B8742F'); ell(sd * 190, -106, 34, 12, '#8A5A2B'); }
  ctx.restore();
}
function drum(x, y, s, hit) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-120, -200], [120, -200], [105, 0], [-105, 0]], '#B8323E'); for (let i = -3; i < 3; i++) line([[i * 38, -195], [i * 38 + 38, -5]], '#F2D28A', 7);
  ell(0, -200 + hit * 8, 125, 36, '#8A5A2B'); ell(0, -202 + hit * 8, 108, 28, '#F4E3C3'); ell(0, 0, 108, 22, '#8A5A2B');
  ctx.restore();
}
function elephant(x, y, s, t, ph = 0) {   // x, y = ground under the body, facing right
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const st = (i) => Math.max(0, Math.sin(t * 8 + ph + i * Math.PI)) * 34;
  for (const [lx, i] of [[-110, 1], [70, 0], [-70, 0], [110, 1]]) poly([[lx - 34, -160], [lx + 34, -160], [lx + 32, -st(i)], [lx - 32, -st(i)]], '#7E8A9C');
  line([[-170, -210], [-215, -130]], '#7E8A9C', 14);
  ell(0, -200, 180, 125, '#98A4B6'); poly([[-90, -310], [70, -315], [95, -170], [-110, -165]], '#B8323E'); line([[-108, -172], [94, -176]], '#F2B632', 14);
  ell(180, -255, 95, 90, '#98A4B6'); ell(130, -255, 52, 76, '#7E8A9C', -0.2);
  line([[245, -240], [285, -150], [280, -90], [320, -80]], '#98A4B6', 42); line([[225, -200], [290, -185]], '#FFF6E0', 16);
  ell(212, -280, 11, 11, '#1E1416'); poly([[140, -340], [215, -345], [180, -300]], '#F2B632');
  ctx.restore();
}
function lipLight(x, y, u, t) {   // golden light settling on the lips, the goddess tiny inside it
  const yy = lerp(y - 390, y, eio(u));
  FX.glow(x, yy, 190, '#FFF3B0', 0.95); FX.sparkles(x, yy, 150, t, 12, '#FFFFFF', 0.9);
  if (u < 0.92) { const s = 0.2 * (1 - 0.6 * u); hero(SARASWATI, { x, y: yy + 30 - K.FEET * s * 0.3, s, t, armR: ARM.bless, eyes: 'closed', mouth: 'smile' }); }
  else { ell(x, y, 46, 20, 'rgba(255,240,160,0.9)'); ell(x, y, 18, 9, '#FFFFFF'); }
}

// one shot per narration cut: at = start, key = time of the key word; draw(lt, d, t, w)
function add(at, key, o, draw) {
  const w = key - at;
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(at + (at ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(at + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E4E8A', size = 58) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const word = (lt, w, text, x, y, size = 130, col = '#FFD040') => FX.glowText(text, x, y, size, col, eob(seg(lt, w - 0.05, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.55 * eio(seg(lt, d - 1.4, d)));

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('slip', 0), { punch: 0.08, zoom: 0.08, cam: [540, 850], shake: (lt) => (lt > 0.53 ? 30 * (1 - clamp((lt - 0.53) / 0.8)) : 4), hit: 'slam', note: 'HOOK: the giant topples and crashes onto his bed, dust flying' }, (lt, d, t, w) => {
    bedroom(t); bed(540, 1190);
    const u = clamp(lt / 0.55), a = lerp(0.72, 0, u * u), b = lt > 0.55 ? Math.abs(Math.sin((lt - 0.55) * 9)) * 60 * Math.max(0, 1 - (lt - 0.55) * 1.6) : 0;
    ctx.save(); ctx.translate(820, 1110 - b); ctx.rotate(a); lying(-230, 0, 0.95, t, { eyes: u < 1 ? 'wide' : 'closed', mouth: u < 1 ? 'shout' : 'o', armR: u < 1 ? [2.2, 0.3] : [-0.12, -0.15] }); ctx.restore();
    dust(540, 1220, seg(lt, 0.53, 1.6), 22); FX.shockLines(540, 1190, 340, 1 - seg(lt, 0.55, 1.2), '#FFF3B0');
    FX.glowText('THUD!', 540, 350, 150, '#FFB040', 0.75 + 0.25 * eob(clamp(lt / 0.25)));
    if (lt > w) nm(lt, w, 'Kumbhakarna', 540, 600, '#7A2F6A', 62);
  });
  add(Wd('tongue', 0) - 0.12, Wd('tongue', 0) + 0.1, { punch: 0.08, zoom: 0.14, cam: [540, 850], hit: 'tock', note: 'close-up: the giant mouth wide, a slip of the tongue' }, (lt, d, t, w) => {
    sky('#2A1550', '#8A4A8A'); FX.glow(540, 900, 700, '#FFC040', 0.45);
    giant({ x: 540, y: 1520, s: 1.45, t, eyes: 'wide', mouth: lt < w ? 'o' : 'shout', look: 0, armR: ARM.down, armL: [-0.1, -0.12] });
    word(lt, w, 'Slip of the tongue!', 540, 420, 88, '#FF8A5A');
  });
  add(Wd('sleep', 0) - 0.08, Wd('six', 0), { zoom: 0.1, cam: [540, 850], hit: 'pop', note: 'he snores on the bed' }, (lt, d, t, w) => {
    bedroom(t); bed(540, 1190); lying(590, 1110, 0.95, t); snore(260, 820, t);
    word(lt, w, '6 months asleep', 540, 400, 108);
  });
  // ---- line 1: penance
  add(cut(1), Wd('years', 1), { pan: [-40, 0, 40, 0], hit: 'tock', note: 'three brothers do penance around blazing fires' }, (lt, d, t, w) => {
    sky('#1A0E38', '#B8502A'); stars(); poly([[-400, 1330], [260, 1270], [800, 1320], [1500, 1260], [1500, 2400], [-400, 2400]], '#4A2A22');
    const n = { armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'flat', look: 0 };
    giant({ x: 540, y: feet(0.95, 1330), s: 0.95, t, ...n });
    hero(K.RAVAN, { x: 190, y: feet(0.52, 1390), s: 0.52, t, ...n });
    hero(VIBHISHAN, { x: 900, y: feet(0.56, 1390), s: 0.56, t, ...n });
    for (const [x, h] of [[360, 280], [730, 300]]) FX.flames(x, 1450, 210, h, t + x, 1);
    word(lt, w, 'Years of penance', 540, 300, 92);
  });
  add(Wd('through', 1) - 0.08, Wd('fire', 1), { zoom: 0.18, cam: [540, 850], hit: 'sparkle', note: 'close-up: eyes closed, seasons pass, fire all round' }, (lt, d, t, w) => {
    sky('#200A2A', '#C8622A'); FX.glow(540, 1000, 750, '#FF8A2A', 0.55);
    giant({ x: 540, y: 1520, s: 1.35, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'flat', look: 0 });
    FX.flames(130, 1500, 300, 620, t, 1); FX.flames(950, 1500, 300, 620, t + 3, 1); FX.flames(540, 1620, 900, 340, t + 1, 0.9);
    word(lt, w, 'Fire and hunger', 540, 360, 100, '#FF8A2A');
  });
  // ---- line 2: Brahma arrives
  add(cut(2), Wd('Brahma', 2), { zoom: 0.08, cam: [540, 800], hit: 'sparkle', note: 'Brahma descends on a lotus in golden light' }, (lt, d, t, w) => {
    PL.heaven(t, { palaceX: 540 }); const u = eo(clamp(lt / Math.max(0.6, d * 0.8))), y = lerp(500, 1150, u);
    FX.glow(540, y - 380, 650, '#FFF3B0', 0.7);
    K.lotus(540, y + 120, 1.9); hero(K.BRAHMA, { x: 540, y: feet(0.72, y), s: 0.72, t, armR: ARM.bless, armL: [-0.4, -2.2], mouth: 'smile' });
    nm(lt, w, 'Lord Brahma', 540, 310, '#C9561C', 64);
  });
  add(Wd('Ask', 2) - 0.08, Wd('boon', 2), { zoom: 0.14, cam: [540, 850], hit: 'slam', note: 'Brahma offers a boon; the giant looks up with folded hands' }, (lt, d, t, w) => {
    PL.heaven(t, { palaceX: 760 }); FX.glow(250, 800, 450, '#FFF3B0', 0.8);
    hero(K.BRAHMA, { x: 260, y: feet(0.68, 1230), s: 0.68, t, armR: ARM.reach, armL: [-0.3, -0.2], mouth: 'smile', look: 0.6 });
    giant({ x: 780, y: feet(0.9, 1420), s: 0.9, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'wide', mouth: 'grin', look: -0.7 });
    FX.sparkles(480, 850, 220, t, 14, '#FFD040', seg(lt, w, w + 0.3));
    word(lt, w, 'A boon!', 540, 320, 140);
  });
  // ---- line 3: the gods are afraid
  add(cut(3), Wd('terrified', 3), { zoom: 0.14, cam: [540, 900], hit: 'slam', shake: (lt) => 6, note: 'the gods huddle and tremble under the giant shadow' }, (lt, d, t, w) => {
    sky('#140A30', '#5A3A78'); stars(20);
    ctx.save(); ctx.globalAlpha = 0.75; FX.silhouette(() => giant({ x: 540, y: 850, s: 1.15, t, armR: ARM.up, armL: [-2.75, -0.15] }), '#0B0612', 1); ctx.restore();
    for (const sd of [-1, 1]) ell(540 + sd * 30, 355, 16, 9, '#FFD040');
    for (let i = 0; i < 9; i++) ell(i * 140, 1400 + (i % 2) * 40, 150, 70, '#E8DCF0');
    K.devaRow(540, 1420, 0.55, t, { n: 4, gap: 250, eyes: 'wide', mouth: 'o', raise: lt > w });
    word(lt, w, 'Gods terrified!', 540, 1180, 116, '#FF8A5A');
  });
  add(Wd('This', 3) - 0.08, Wd('ate', 3), { zoom: 0.12, cam: [540, 850], hit: 'pop', note: 'the giant gulps from mountains of food' }, (lt, d, t, w) => {
    PL.yajnaShala(t, { glow: 0.6 });
    const b = Math.abs(Math.sin(lt * 9));
    giant({ x: 540, y: feet(1.0, 1340), s: 1.0, t, armR: [0.6 + b * 0.5, 2.1], armL: [-0.6 - (1 - b) * 0.5, -2.1], eyes: 'wide', mouth: b > 0.5 ? 'shout' : 'grin', look: 0 });
    food(190, 1420, 0.95); food(890, 1420, 0.95); food(540, 1520, 0.8);
    for (let i = 0; i < 8; i++) { const p = (lt * 1.3 + rnd(i)) % 1, x0 = i % 2 ? 900 : 180; ell(lerp(x0, 550, p), lerp(1250, 720, p) - Math.sin(p * Math.PI) * 200, 26, 24, i % 3 ? '#F7C531' : '#E8742C'); }
    word(lt, w, 'Ate everything!', 540, 290, 104);
  });
  // ---- line 4: Saraswati
  add(cut(4), Wd('Saraswati', 4), { zoom: 0.1, cam: [540, 830], hit: 'sparkle', note: 'goddess Saraswati in white with her veena, in a halo' }, (lt, d, t, w) => {
    sky('#1B2A66', '#C9B8F0'); stars(); FX.glow(540, 850, 720, '#FFF6D0', 0.85);
    ell(540, 900, 300, 300, 'rgba(255,248,215,0.55)');
    K.lotus(540, 1400, 2.3);
    hero(SARASWATI, { x: 540, y: feet(0.95, 1260), s: 0.95, t, armR: [0.3, -1.9], armL: [-0.5, -2.1], eyes: 'n', mouth: 'smile', look: 0 });
    K.veena(416, 590, -0.9, 0.85);
    for (const [hx, hy] of [[308, 520], [531, 648]]) ell(hx, hy, 20, 20, SARASWATI.skin);
    FX.sparkles(540, 850, 460, t, 18, '#FFFFFF', 0.9);
    nm(lt, w, 'Goddess Saraswati', 540, 300, '#2F5A8A', 62);
  });
  add(Wd('sat', 4) - 0.08, Wd('tongue', 4), { punch: 0.08, zoom: 0.14, cam: [540, 900], hit: 'sparkle', note: 'her light settles on the giant lips' }, (lt, d, t, w) => {
    sky('#101A48', '#4A4A90'); stars(); FX.glow(540, 930, 600, '#FFE08A', 0.35);
    giant({ x: 540, y: 1520, s: 1.45, t, eyes: 'closed', mouth: 'o', look: 0, armR: ARM.down, armL: [-0.1, -0.12] });
    lipLight(552, 952, clamp(lt / Math.max(0.6, d - 0.35)), t);
    word(lt, w, 'On his tongue!', 540, 330, 100);
  });
  // ---- line 5: Indrasana becomes Nidrasana
  add(cut(5), Wd('Indrasana', 5), { zoom: 0.1, cam: [540, 850], hit: 'pop', note: 'the giant dreams of a golden throne' }, (lt, d, t, w) => {
    sky('#2A1550', '#D98A4A'); const k = eob(seg(lt, 0.15, 0.6));
    ell(430, 1090, 22, 22, '#FFFFFF'); ell(480, 1000, 36, 36, '#FFFFFF');
    ctx.save(); ctx.translate(660, 680); ctx.scale(k, k); for (const [x, y, r] of [[0, 0, 270], [-190, 60, 150], [200, 50, 160], [-60, -170, 160], [120, -150, 150]]) ell(x, y, r, r, '#FFFFFF'); throne(0, 240, 0.75); ctx.restore();
    giant({ x: 270, y: feet(0.88, 1440), s: 0.88, t, armR: ARM.chest, eyes: 'wide', mouth: 'grin', look: 0.8 });
    word(lt, w, 'Indrasana?', 540, 1180, 126);
  });
  add(Wd('throne', 5) - 0.3, Wd('throne', 5), { zoom: 0.16, cam: [540, 850], hit: 'sparkle', note: 'insert: Indra on his golden throne' }, (lt, d, t, w) => {
    PL.heaven(t, { palaceX: 540 }); FX.glow(540, 900, 620, '#FFD040', 0.6);
    throne(540, 1330, 1.35);
    hero(K.INDRA, { x: 540, y: feet(0.6, 1260), s: 0.6, t, armR: ARM.bless, armL: [-0.5, -1.2], mouth: 'smile', eyes: 'n' });
    FX.sparkles(540, 850, 430, t, 16, '#FFF3B0', 0.9);
    word(lt, w, "Indra's throne", 540, 310, 108);
  });
  add(Wd('But', 5) - 0.08, Wd('came', 5), { zoom: 0.18, cam: [540, 850], hit: 'whoosh', shake: (lt) => 5, note: 'close-up: out comes the wrong word' }, (lt, d, t, w) => {
    sky('#1A0E38', '#6A3A7A'); FX.glow(540, 950, 600, '#FFE08A', 0.45);
    giant({ x: 540, y: 1520, s: 1.45, t, eyes: 'closed', mouth: Math.sin(lt * 11) > -0.2 ? 'shout' : 'o', look: 0, armR: ARM.down, armL: [-0.1, -0.12] });
    FX.rings(555, 955, lt, '#FFE08A', 3);
    word(lt, w, 'But out came…', 540, 380, 118, '#FFFFFF');
  });
  add(Wd('Nidrasana', 5) - 0.08, Wd('Nidrasana', 5), { zoom: 0.08, cam: [540, 900], hit: 'slam', shake: (lt) => 18 * (1 - clamp((lt - 0.45) / 0.5)) * (lt > 0.45 ? 1 : 0), note: 'GAG: the golden throne flips into a bed' }, (lt, d, t, w) => {
    sky('#101A48', '#6A4A9A'); stars(); FX.glow(540, 1000, 700, '#FFD040', 0.45);
    const u = seg(lt, 0.12, 0.6);
    ctx.save(); ctx.translate(540, 0); ctx.scale(Math.max(0.04, Math.abs(Math.cos(u * Math.PI))), 1); ctx.translate(-540, 0);
    if (u < 0.5) throne(540, 1330, 1.35); else { bed(540, 1090, 900); FX.sparkles(540, 1050, 420, t, 14, '#FFF3B0', 1); }
    ctx.restore();
    FX.smoke(540, 1080, 460, seg(lt, 0.3, 0.65), '#E8DCF0', 0.5);
    word(lt, w, 'Nidrasana!', 540, 420, 150, '#7FD6FF');
  });
  add(Wd('Sleep', 5) - 0.08, Wd('Sleep', 5), { zoom: 0.12, cam: [540, 850], hit: 'tock', note: 'he drops asleep on the new bed' }, (lt, d, t, w) => {
    sky('#0B1440', '#3A3A80'); stars(); ell(880, 640, 90, 90, '#FFF6D0'); ell(920, 615, 80, 80, '#1F2760');
    bed(540, 1190); lying(590, 1110, 0.95, t); dust(540, 1220, seg(lt, 0, 0.7), 14); snore(280, 840, t);
    word(lt, w, 'Sleep!', 540, 400, 130);
  });
  // ---- line 6: Ravan pleads
  add(cut(6), Wd('No', 6), { zoom: 0.14, cam: [540, 850], hit: 'slam', note: 'Ravan rushes to Brahma, alarmed' }, (lt, d, t, w) => {
    PL.heaven(t, { palaceX: 540 });
    hero(K.BRAHMA, { x: 850, y: feet(0.72, 1270), s: 0.72, t, armR: ARM.bless, armL: [-0.4, -0.3], mouth: 'flat', look: -0.7 });
    hero(K.RAVAN, { x: lerp(200, 360, eo(clamp(lt / 0.5))), y: feet(0.74, 1420), s: 0.74, t, armR: ARM.beg, armL: [-2.2, -0.5], eyes: 'wide', mouth: 'shout', look: 0.7 });
    word(lt, w, 'No!', 540, 360, 150, '#FF8A5A');
  });
  add(Wd('Do', 6) - 0.08, Wd('forever', 6), { zoom: 0.12, cam: [540, 850], hit: 'tock', note: 'Ravan with folded hands; the sleeping brother beside him' }, (lt, d, t, w) => {
    bedroom(t); bed(540, 720, 920); lying(590, 640, 0.72, t); snore(330, 520, t, 0.6);
    hero(K.RAVAN, { x: 540, y: feet(0.68, 1520), s: 0.68, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'sad', mouth: 'o', brow: 0.7, look: 0 });
    word(lt, w, 'Not forever!', 540, 340, 120);
  });
  // ---- line 7: six months and one day
  add(cut(7), Wd('six', 7), { zoom: 0.08, cam: [540, 850], hit: 'tock', note: 'six moons light up one by one over the sleeper' }, (lt, d, t, w) => {
    sky('#0B1440', '#2F3A78'); stars();
    for (let i = 0; i < 6; i++) { const x = 210 + (i % 3) * 330, y = 520 + Math.floor(i / 3) * 210, on = seg(lt, i * 0.2, i * 0.2 + 0.2);
      ell(x, y, 92, 92, on > 0 ? '#FFF6D0' : '#39457F'); if (on > 0) { FX.glow(x, y, 140, '#FFF3B0', 0.4 * on); ell(x + 34, y - 20, 70, 70, '#27306A'); }
      FX.glowText(['1', '2', '3', '4', '5', '6'][i], x - 24, y + 14, 70, '#FFD040', eob(on)); }
    bed(540, 1270); lying(590, 1190, 0.72, t); snore(300, 990, t, 0.7);
    word(lt, w, '6 months of sleep', 540, 320, 108);
  });
  add(Wd('said', 7) - 0.08, Wd('Brahma', 7), { zoom: 0.16, cam: [540, 850], hit: 'sparkle', note: 'Brahma close: the decree' }, (lt, d, t, w) => {
    sky('#3A3C94', '#F6B66B'); FX.glow(540, 850, 700, '#FFF3B0', 0.7);
    hero(K.BRAHMA, { x: 540, y: 1500, s: 1.25, t, armR: ARM.bless, armL: [-0.4, -2.2], mouth: Math.sin(t * 12) > 0 ? 'o' : 'smile' });
    nm(lt, w, 'Brahma said', 540, 340, '#C9561C', 60);
  });
  add(Wd('wake', 7) - 0.08, Wd('one', 7), { zoom: 0.14, cam: [540, 850], hit: 'pop', note: 'one day: sunrise, he wakes, stretches and eats' }, (lt, d, t, w) => {
    sky('#3A78B0', '#FFD98A'); FX.glow(540, 700, 800, '#FFC040', 0.8); ell(540, 720, 290, 290, '#FFC232');
    ctx.save(); ctx.translate(540, 720); ctx.rotate(t * 0.2); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); poly([[-26, -320], [26, -320], [0, -430]], '#FFD25A'); } ctx.restore();
    giant({ x: 540, y: feet(0.82, 1340), s: 0.82, t, armR: [2.45, 0.4], armL: [-2.45, -0.4], eyes: lt < w - 0.2 ? 'closed' : 'wide', mouth: 'shout', look: 0 });
    food(170, 1450, 0.8); food(910, 1450, 0.8);
    word(lt, w, '1 day awake', 540, 300, 112);
  });
  // ---- line 8: waking him in the war
  add(cut(8), Wd('war', 8), { pan: [-40, 0, 40, 0], hit: 'slam', shake: (lt) => 4, note: 'war over Lanka: demons run to the sleeping giant' }, (lt, d, t, w) => {
    PL.lanka(t); FX.flash('#5A1008', 0.3); bed(540, 1100); lying(590, 1020, 0.82, t); snore(300, 760, t);
    for (let i = 0; i < 4; i++) hero(DAITYA, { x: -60 + i * 250 + lt * 120, y: feet(0.4, 1500), s: 0.4, t: t + i, walk: lt * 12 + i, run: true, eyes: 'wide', mouth: 'shout', look: 0.6 });
    word(lt, w, 'War! Wake up!', 540, 370, 108, '#FF8A5A');
  });
  add(Wd('drums', 8) - 0.08, Wd('drums', 8), { zoom: 0.14, cam: [540, 900], hit: 'slam', shake: (lt) => 6 + 12 * Math.max(0, Math.sin(lt * 14)), note: 'huge drums and conches beside his ear' }, (lt, d, t, w) => {
    PL.lanka(t); FX.flash('#3A0A20', 0.3); bed(540, 890, 940); lying(590, 810, 0.72, t, { mouth: 'o' }); snore(330, 650, t, 0.7);
    const b = Math.sin(lt * 14);
    for (const [x, sd] of [[230, 1], [850, -1]]) {
      hero(DAITYA, { x: x - sd * 90, y: feet(0.46, 1400), s: 0.46, t, armR: [1.6 + sd * b * 0.6, 0.4], armL: [-1.6 + sd * b * 0.6, -0.4], eyes: 'angry', mouth: 'shout', look: sd * 0.6 });
      drum(x, 1470, 1.0, Math.max(0, sd * b)); FX.rings(x, 1260, (lt + (sd > 0 ? 0 : 0.22)) % 0.7, '#FFE08A', 3);
    }
    K.conch(540, 1310, -0.3, 1.2); FX.rings(600, 1250, lt % 0.8, '#FFFFFF', 3);
    word(lt, w, 'Drums! Conches!', 540, 360, 96);
  });
  add(Wd('marching', 8) - 0.08, Wd('elephants', 8), { zoom: 0.08, cam: [540, 900], hit: 'slam', shake: (lt) => 7 + 7 * Math.abs(Math.sin(lt * 8)), note: 'elephants march across the snoring giant' }, (lt, d, t, w) => {
    PL.lanka(t); FX.flash('#5A1008', 0.25); bed(540, 1250); lying(590, 1170, 0.82, t);
    for (let i = 0; i < 3; i++) { const x = 470 + i * 230 + lt * 60; elephant(x, 1160 - 40 * Math.sin(clamp((x - 400) / 600) * Math.PI), 0.6, t, i * 2); }
    dust(540, 1330, (lt * 1.2) % 1, 10); snore(220, 900, t);
    word(lt, w, 'Even elephants!', 540, 380, 118);
  });
  // ---- line 9: calm end card
  add(cut(9), Wd('next', 9), { punch: 0.08, zoom: 0.1, cam: [540, 850], note: 'quiet night: the giant sleeps on' }, (lt, d, t, w) => {
    sky('#0B1440', '#4A4A90'); stars(); ell(820, 480, 110, 110, '#FFF6D0'); FX.glow(820, 480, 320, '#FFF3B0', 0.5);
    bed(540, 1190); lying(590, 1110, 0.95, t); snore(280, 840, t, 0.8);
    nm(lt, w, 'Secrets of the Ramayan', 540, 320, '#5A3A8A', 60);
  });
  add(Wd('secret', 9) - 0.08, Wd('Ramayan', 9), { punch: 0, zoom: 0.05, cam: [540, 850], note: 'calm end card: moonlit, sleeping giant, subscribe pill, slow fade' }, (lt, d, t, w) => {
    sky('#0B1440', '#6A5A9A'); stars(); ell(540, 500, 140, 140, '#FFF6D0'); FX.glow(540, 500, 420, '#FFF3B0', 0.5);
    bed(540, 1000, 940); lying(590, 920, 0.76, t); snore(300, 720, t, 0.6);
    FX.pill('Follow for the next secret', 540, 1200, 52, '#C9561C', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
