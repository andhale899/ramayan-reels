// FAMOUS MOMENT fm01: WHY HANUMAN FORGOT HIS STRENGTH. Two or three cuts per line, placed on the narration's words.
// Look: warm gold + deep sea blue. Signature visual: child Hanuman smashes a ritual pot; the grown Hanuman towers over the mountain.
// Local: JAMBAVAN, VANARAS, pot(), seaShore(), mountain(), sun(), fly().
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
// child body: shorter, stubbier, big head (squashed about the soles)
const kid = (o) => { const g = o.y + K.FEET * o.s; ctx.save(); ctx.translate(o.x, g); ctx.scale(1.04, 0.84); ctx.translate(-o.x, -g); hero(HAN, { kid: 1.7, ...o }); ctx.restore(); };
const JAMBAVAN = { ...HAN, skin: '#7D6A5C', shade: '#5E4E44', muzzle: '#C9B6A2', lower: '#8A5A2B', lowerDark: '#67421E', border: '#F2B632', stole: '#2F5A8A', stoleDark: '#21426A', hair: 'bald', beard: '#D9D4CC', brow: '#EDEAE4', tail: false, earring: false };
const VAN = [['#C98A4A', '#A86E36', '#2F6E9A'], ['#B4713C', '#93592C', '#2F7A4B'], ['#D9A060', '#B8824A', '#8E1E2E']].map(([skin, shade, lower]) => ({ ...HAN, skin, shade, muzzle: '#EDC48E', lower, lowerDark: '#3A2A3A', stole: null, hair: 'bald', necklace: false, armband: false, earring: false }));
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
// clay ritual pot with mango leaves; crack 0..1
function pot(x, y, s = 1, crack = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const a of [-0.9, -0.3, 0.3, 0.9]) ell(Math.sin(a) * 60, -95 - Math.cos(a) * 25, 18, 48, '#3E8E5A', a);
  ell(0, 0, 105, 90, '#C0622E'); ell(-35, -25, 28, 40, '#D9824A', 0.4);
  poly([[-55, -70], [55, -70], [70, -105], [-70, -105]], '#A84E22'); ell(0, -105, 72, 14, '#8A3C18');
  line([[-95, 0], [95, 0]], '#F2D28A', 14);
  if (crack > 0) line([[10, -100], [-20, -50], [25, -10], [-10, 40], [20, 85]], '#3A1608', 10 * crack);
  ctx.restore();
}
function halves(x, y, u) {   // the pot splitting in two
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(x + sd * 150 * eo(u), y + 120 * u * u); ctx.rotate(sd * 1.1 * u); ctx.beginPath(); ctx.rect(sd < 0 ? -200 : 0, -200, 200, 400); ctx.clip(); pot(0, 0, 1, 1); ctx.restore(); }
}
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
function seaShore(t, o = {}) {
  const hz = o.hz ?? 760, shore = o.shore ?? 1140;
  blueSky('#123A78', '#4E86B8', '#FFD98A', hz); sun(o.sunX ?? 200, o.sunY ?? 520, 75, t);
  water(t, hz);
  tinyLanka(o.lx ?? 760, hz + 4, o.ls ?? 0.8, t);
  ctx.fillStyle = '#E2B45E'; ctx.beginPath(); ctx.moveTo(-400, 2400); ctx.lineTo(-400, shore); ctx.quadraticCurveTo(300, shore - 50, 700, shore + 10); ctx.quadraticCurveTo(1000, shore + 40, 1500, shore - 20); ctx.lineTo(1500, 2400); ctx.fill();
  line([[-400, shore], [110, shore - 30 + Math.sin(t * 3) * 8], [420, shore - 20], [700, shore + 8 + Math.sin(t * 3 + 2) * 8], [1000, shore + 28], [1500, shore - 20]], '#FFFFFF', 14);
}
function mountain(x, base, w, h, c = '#3F6A5A', hi = '#5A8A6A') {
  poly([[x - w, base], [x - w * 0.45, base - h * 0.65], [x - w * 0.2, base - h * 0.55], [x, base - h], [x + w * 0.25, base - h * 0.6], [x + w * 0.5, base - h * 0.7], [x + w, base]], c);
  poly([[x, base - h], [x + w * 0.25, base - h * 0.6], [x + w * 0.05, base - h * 0.35], [x - w * 0.08, base - h * 0.65]], hi);
}
function vanara(i, x, s, t, o = {}, ground = 1330) { hero(VAN[i % 3], { x, y: feet(s, ground), s, t, ...o }); }
function bear(o) {   // Jambavan: old bear, round ears, grey-brown fur, staff
  hero(JAMBAVAN, { eyes: 'n', mouth: 'smile', ...o,
    extraHeads: () => { for (const sd of [-1, 1]) { ell(sd * 56, -484, 30, 30, '#5E4E44'); ell(sd * 56, -482, 16, 16, '#C9B6A2'); } ell(8, -428, 20, 13, '#2A1A14'); },
    holdR: (x, y) => K.staff(x + 6, y + 110, 0.04) });
}
function fly(x, y, s, rot, t, o = {}, c = HAN) {   // body tipped forward, one fist leading
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  hero(c, { x: 0, y: 0, s, t, armR: ARM.up, armL: [-0.25, -0.15], eyes: 'n', mouth: 'smile', wind: 1, ...o });
  ctx.restore();
}
function wind(x, y, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) { const r = 250 + i * 45, st = t * (3 + i * 0.3) + i * 1.7; ctx.strokeStyle = i % 2 ? '#BFE8FF' : '#FFE08A'; ctx.lineWidth = 12 - i; ctx.beginPath(); ctx.ellipse(x, y + (i - 3) * 85, r, r * 0.28, 0, st, st + 2.3); ctx.stroke(); }
  ctx.restore();
}
function splash(x, y, u) {
  if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = 1 - u * u;
  for (let i = 0; i < 18; i++) { const an = -Math.PI * (0.12 + 0.76 * rnd(i)), r = (180 + rnd(i + 4) * 240) * eo(u); ell(x + Math.cos(an) * r, y + Math.sin(an) * r + 200 * u * u, 16 + rnd(i + 2) * 18, 26, i % 3 ? '#BFE8FF' : '#FFFFFF'); }
  ctx.restore();
}

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('prank', 0), { punch: 0.1, zoom: 0.1, cam: [540, 900], shake: (lt) => 16 * (1 - clamp(lt / 0.6)), note: 'HOOK: child Hanuman mid-swing smashes a clay ritual pot, shards flying' }, (lt, d, t, w) => {
    PL.yajnaShala(t, { glow: 0.9 }); FX.glow(800, 900, 560, '#FFD040', 0.55);
    const u = eo(clamp(lt / 0.5)), a = lerp(1.6, 1.0, u);
    ell(770, 1330, 190, 34, 'rgba(60,30,10,0.35)'); poly([[680, 1040], [860, 1040], [900, 1330], [640, 1330]], '#C98E1B'); poly([[660, 1010], [880, 1010], [880, 1050], [660, 1050]], '#F2B632');
    ctx.save(); ctx.translate(770, 910); ctx.scale(1.4, 1.4); halves(0, 0, clamp(0.07 + lt * 0.16)); ctx.restore();
    kid({ x: 320, y: 1060 - 30 * Math.sin(clamp(lt) * Math.PI), s: 0.92, t, armR: [a, 0.1], armL: [-2.2, -0.4], eyes: 'wide', mouth: 'grin', look: 0.6, holdR: (x, y, an) => line([[x - Math.sin(an) * 30, y - Math.cos(an) * 30], [x + Math.sin(an) * 230, y + Math.cos(an) * 230]], '#7A4E2C', 30) });
    FX.shockLines(770, 900, 190, 1 - clamp(lt / 0.7), '#FFFFFF');
    FX.shards(770, 890, clamp(0.14 + lt * 0.4, 0, 0.98), '#E0763A', 30, 560);
    word(lt, w, 'Prank!', 540, 400, 140);
  });
  add(Wd('Hanuman', 0) - 0.08, Wd('forget', 0), { zoom: 0.1, cam: [540, 850], hit: 'tock', note: 'child Hanuman stares at his empty hands, the strength glow fades' }, (lt, d, t, w) => {
    blueSky('#081C44', '#163A6E', '#3A5C8A', 1400); const f = 1 - eo(clamp(lt / Math.max(0.6, d - 0.2)));
    FX.glow(540, 1050, 700, '#FFC040', 0.85 * f);
    kid({ x: 540, y: 1300, s: 1.3, t, armR: [0.55, 1.75], armL: [-0.55, -1.75], eyes: 'sad', mouth: 'o', look: 0 });
    FX.sparkles(540, 1000, 440, t, 18, '#FFE08A', f);
    word(lt, w, 'Power forgotten', 540, 330, 112);
  });
  // ---- line 1: play in the sages' hall
  add(cut(1), Wd('monkey', 1), { pan: [-40, 0, 40, 0], hit: 'pop', note: 'child Hanuman bounds past a startled sage, a pot in his hands' }, (lt, d, t, w) => {
    PL.yajnaShala(t, { glow: 0.5 });
    hero(K.SAGE, { x: 830, y: feet(0.95, 1340), s: 0.95, t, armR: ARM.up, armL: [-2.3, -0.3], eyes: 'wide', mouth: 'shout', look: -0.7 });
    const x = lerp(230, 480, clamp(lt / d)), hop = Math.abs(Math.sin(lt * 5.5)) * 160, y = 1010 - hop;
    kid({ x, y, s: 0.66, t, walk: lt * 12, run: true, armR: [2.4, 0.4], armL: [-2.4, -0.4], eyes: 'n', mouth: 'grin', look: 0.6 });
    pot(x, y - 500 - Math.sin(lt * 11) * 14, 0.8);
    nm(lt, w, 'Just for fun', 540, 1150, '#C9561C');
  });
  add(Wd('breaking', 1) - 0.08, Wd('pots', 1), { zoom: 0.14, cam: [540, 950], hit: 'slam', shake: (lt) => 8 * (1 - clamp(lt / 0.8)), note: 'insert: the ritual pots crack and burst' }, (lt, d, t, w) => {
    PL.yajnaShala(t, { glow: 0.8 }); const u = seg(lt, w, w + 0.8);
    pot(190, 1130, 1.1); pot(910, 1130, 1.1, u);
    if (lt < w) pot(540, lerp(650, 1080, eio(clamp(lt / Math.max(0.2, w)))), 1.6); else { halves(540, 1100, clamp(u)); FX.shards(540, 1080, clamp(u * 0.9 + 0.08, 0, 0.98), '#E0763A', 24, 600); }
    word(lt, w, 'Smash!', 540, 400, 130, '#FFB040');
  });
  // ---- line 2: the curse
  add(cut(2), Wd('cursed', 2), { zoom: 0.16, cam: [540, 850], hit: 'slam', note: 'sage raises his hand over the sacred fire and curses' }, (lt, d, t, w) => {
    PL.yajnaShala(t, { glow: 1 }); FX.flash('#1A0A30', 0.45);
    FX.flames(800, 1300, 380, 620 + 180 * eo(seg(lt, w, w + 0.3)), t, 1); FX.glow(800, 950, 520, '#FF8A2A', 0.55);
    hero(K.SAGE, { x: 390, y: 1330, s: 1.15, t, armR: [2.3, 0.3], armL: [-0.4, -2.2], eyes: 'angry', brow: -1, mouth: 'shout', look: 0.5 });
    word(lt, w, 'Cursed!', 640, 370, 150, '#FF8A2A');
  });
  add(Wd('until', 2) - 0.08, Wd('until', 2), { zoom: 0.1, cam: [540, 850], hit: 'whoosh', note: 'the glow of strength is pulled out of the child into the sky' }, (lt, d, t, w) => {
    blueSky('#081C44', '#1B3F72', '#8A5A6A', 1300); PL.tree(80, 1420, 1.3, ['#173A3A', '#10302F', '#245048'], '#1F1620');
    const u = eio(clamp(lt / d));
    kid({ x: 540, y: feet(1.0, 1420), s: 1.0, t, armR: [1.9, 0.5], armL: [-1.9, -0.5], eyes: 'closed', mouth: 'frown', headTilt: 0.12 });
    for (let i = 0; i < 24; i++) { const p = (rnd(i) + lt * 0.8) % 1; ell(540 + (rnd(i + 3) - 0.5) * 360 * (1 - p), lerp(1150, 420, p), 10, 16, '#FFD040'); }
    FX.glow(540, lerp(900, 470, u), 260, '#FFC040', 0.9);
    nm(lt, w, 'Power lost', 540, 320, '#8E1E2E', 60);
  });
  add(Wd('reminds', 2) - 0.08, Wd('reminds', 2), { zoom: 0.16, cam: [540, 850], hit: 'sparkle', note: 'his strength is sealed in a ball of light until someone reminds him' }, (lt, d, t, w) => {
    blueSky('#081C44', '#163A6E', '#2F5C8A', 1500);
    for (let i = 0; i < 40; i++) ell(rnd(i) * 1080, rnd(i + 5) * 1300, 3, 3, '#FFF1DE');
    FX.glow(540, 870, 560, '#FFC040', 0.6); ell(540, 870, 230, 230, 'rgba(255,208,64,0.9)'); ell(470, 800, 80, 80, '#FFF3B0');
    ctx.save(); ctx.translate(540, 870); ctx.rotate(t * 0.6);
    for (let i = 0; i < 22; i++) { const a = (i / 22) * TAU; ctx.strokeStyle = '#B9C6E0'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 275, Math.sin(a) * 275, 46, 24, a + Math.PI / 2 + (i % 2) * 0.35, 0, TAU); ctx.stroke(); }
    ctx.restore();
    FX.sparkles(540, 870, 420, t, 12, '#FFE08A', 0.8);
    word(lt, w, 'Until reminded', 540, 340, 96);
  });
  // ---- line 3: years later, the army at the sea
  add(cut(3), Wd('Sita', 3), { pan: [50, 0, -50, 0], shake: () => 3, hit: 'whoosh', note: 'years later: the vanara army runs through the forest' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 420 });
    for (let i = 0; i < 4; i++) vanara(i + 1, 90 + i * 270 + lt * 70, 0.48, t, { walk: lt * 12 + i, run: true, look: 0.7 }, 1190);
    for (let i = 0; i < 3; i++) vanara(i, 170 + i * 340 + lt * 110, 0.75, t, { walk: lt * 11 + i * 2, run: true, look: 0.7, mouth: 'shout', armR: i === 1 ? ARM.point : null }, 1420);
    nm(lt, 0.1, 'Years later', 540, 320, '#C9791B');
  });
  add(Wd('hit', 3) - 0.08, Wd('sea', 3), { zoom: 0.1, cam: [540, 850], hit: 'slam', shake: (lt) => 9 * (1 - clamp(lt / 0.5)), note: 'the army skids to a halt at the edge of the sea; Lanka tiny and far' }, (lt, d, t, w) => {
    seaShore(t, { sunY: 560 }); const u = eo(clamp(lt / 0.6));
    for (let i = 0; i < 4; i++) vanara(i + 2, lerp(-200, 90, u) + i * 210, 0.48, t, { armR: ARM.point, eyes: 'wide', mouth: 'o', look: 0.7 }, 1220);
    for (let i = 0; i < 3; i++) vanara(i, lerp(-150, 200, u) + i * 320, 0.72, t, { armR: i === 2 ? ARM.point : i ? ARM.up : ARM.chest, eyes: 'wide', mouth: 'o', look: 0.6 }, 1440);
    for (let i = 0; i < 8; i++) ell(120 + i * 110, 1430 + Math.sin(i * 3) * 20, 60 * (1 - u) + 1, 30 * (1 - u) + 1, '#F4DDA6');
    word(lt, w, 'The sea!', 540, 340, 140, '#7FD6FF');
  });
  // ---- line 4: who can leap that far
  add(cut(4), Wd('far', 4), { zoom: 0.2, cam: [760, 760], hit: 'tock', note: 'across the whole sea, tiny Lanka; a dotted line measures the distance' }, (lt, d, t, w) => {
    seaShore(t, { hz: 700, lx: 790, ls: 0.9, shore: 1250, sunX: 160, sunY: 420 });
    vanara(0, 190, 0.45, t, { armR: ARM.point, look: 0.8, eyes: 'wide', mouth: 'o' }, 1290);
    const u = eo(clamp(lt / Math.max(0.6, d - 0.4)));
    for (let i = 0; i <= 16 * u; i++) { const k = i / 16; ell(lerp(270, 770, k), lerp(1060, 720, k), 11 - k * 5, 11 - k * 5, '#FFFFFF'); }
    word(lt, w, 'So far!', 540, 400, 130);
  });
  add(Wd('Who', 4) - 0.08, Wd('jump', 4), { zoom: 0.08, cam: [540, 880], hit: 'slam', note: 'a vanara tries the leap and splashes into the sea close to shore' }, (lt, d, t, w) => {
    seaShore(t, { ls: 0.65, lx: 850 }); const u = clamp(lt / Math.max(0.8, d * 0.6));
    vanara(1, 180, 0.66, t, { armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.7 }, 1420);
    vanara(2, 940, 0.6, t, { armR: ARM.point, eyes: 'sad', mouth: 'frown', look: -0.7 }, 1400);
    if (u < 1) fly(lerp(300, 620, u), lerp(1000, 1030, u) - Math.sin(u * Math.PI) * 300, 0.42, lerp(0.3, 2.1, u), t, { eyes: 'wide', mouth: 'o' }, VAN[0]);
    splash(620, 1060, seg(lt, Math.max(0.8, d * 0.6), d + 0.2));
    word(lt, w, 'Who?', 540, 390, 150, '#FFD040');
  });
  // ---- line 5: Jambavan
  add(cut(5), Wd('Jambavan', 5), { zoom: 0.16, cam: [540, 850], hit: 'tock', note: 'old Jambavan the bear strikes his staff and speaks' }, (lt, d, t, w) => {
    seaShore(t, { lx: 900, ls: 0.6, sunX: 150, sunY: 470 });
    bear({ x: 460, y: feet(1.05, 1400) + 14 * (1 - eo(clamp(lt / 0.3))), s: 1.05, t, armR: [0.9, 0.9], armL: [-1.1, -0.9], mouth: Math.sin(t * 12) > 0 ? 'o' : 'smile', look: 0.4 });
    FX.shockLines(690, 1390, 40, 1 - seg(lt, 0.2, 0.8), '#FFF3B0');
    nm(lt, w, 'Jambavan', 540, 320, '#5A4232', 62);
  });
  add(Wd('Hanuman', 5) - 0.08, Wd('Wind', 5), { zoom: 0.14, cam: [540, 850], hit: 'whoosh', note: 'wind swirls around Hanuman as Jambavan points to him' }, (lt, d, t, w) => {
    seaShore(t, { lx: 930, ls: 0.5, sunX: 940, sunY: 420 });
    const up = eio(seg(lt, 0.2, 0.9));
    wind(720, 950, t, 0.4 + 0.6 * up);
    hero(HAN, { x: 720, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.down, eyes: up > 0.5 ? 'wide' : 'sad', mouth: up > 0.5 ? 'o' : 'flat', look: -0.5, headTilt: 0.22 * (1 - up), wind: up });
    bear({ x: 200, y: feet(0.8, 1420), s: 0.8, t, armR: ARM.down, armL: ARM.point, mouth: 'o', look: 0.7 });
    nm(lt, w, 'Son of the Wind', 540, 320, '#1E6E9A', 68);
  });
  // ---- line 6: the childhood leap at the sun
  add(cut(6), Wd('leapt', 6), { punch: 0.1, zoom: 0.12, cam: [540, 800], hit: 'whoosh', note: 'child Hanuman flies up at a huge sun' }, (lt, d, t, w) => {
    blueSky('#0B2458', '#2F6CA8', '#F6C56A', 1600); sun(770, 560, 360, t);
    FX.streaks(t, 1, 0.45);
    const u = eio(clamp(lt / d));
    fly(lerp(180, 440, u), lerp(1270, 880, u), 0.55, 0.85, t, { kid: 1, mouth: 'grin', eyes: 'wide' });
    word(lt, w, 'Big leap!', 420, 320, 110);
  });
  add(Wd('thinking', 6) - 0.08, Wd('fruit', 6), { zoom: 0.14, cam: [540, 850], hit: 'pop', note: 'memory: child Hanuman sees the sun as a ripe fruit' }, (lt, d, t, w) => {
    blueSky('#123A78', '#5A9AC8', '#FFD98A', 1300); sun(720, 650, 210, t, eo(seg(lt, w, w + 0.6)));
    mountain(300, 1900, 620, 640);
    kid({ x: 320, y: feet(0.8, 1330) + Math.sin(t * 8) * 6, s: 0.8, t, armR: [2.1, 0.2], armL: [-0.5, -1.6], eyes: 'wide', mouth: 'grin', look: 0.8 });
    word(lt, w, 'Fruit?', 370, 390, 140, '#FFB040');
  });
  // ---- line 7: he remembers and grows
  add(cut(7), Wd('remembered', 7), { zoom: 0.18, cam: [540, 830], hit: 'sparkle', note: 'Hanuman close-up: the memory returns, golden light floods back' }, (lt, d, t, w) => {
    blueSky('#081C44', '#1B4A82', '#3A7CA8', 1500); const g = eo(seg(lt, w, w + 0.6));
    FX.glow(540, 900, 800, '#FFC040', 0.3 + 0.6 * g); wind(540, 1100, t, 0.6);
    hero(HAN, { x: 540, y: 1470, s: 1.4, t, armR: ARM.chest, eyes: g > 0.5 ? 'wide' : 'closed', mouth: g > 0.5 ? 'smile' : 'flat', look: 0 });
    FX.sparkles(540, 850, 500, t, 20, '#FFE08A', g);
    word(lt, w, 'He remembers!', 540, 340, 102);
  });
  add(Wd('grew', 7) - 0.08, Wd('huge', 7), { punch: 0, zoom: 0.03, cam: [540, 900], hit: 'slam', shake: (lt) => 3 + 5 * clamp(lt), note: 'Hanuman grows from small to towering over the mountain' }, (lt, d, t, w) => {
    blueSky('#0F2F66', '#3A78B0', '#FFD98A', 1150); FX.glow(560, 700, 800, '#FFC040', 0.55);
    water(t, 1100);
    const u = eio(clamp(lt / Math.max(1, d - 0.35))), s = lerp(0.22, 0.93, u);
    mountain(820, 1300, 330, 430);
    hero(HAN, { x: lerp(330, 460, u), y: feet(s, 1310), s, t, armR: ARM.hip, armL: [-0.6, 2.0], eyes: 'n', mouth: 'smile', look: 0.3 });
    mountain(1040, 1360, 240, 200, '#2F5248', '#437060'); poly([[-400, 1330], [200, 1270], [700, 1330], [1500, 1280], [1500, 2400], [-400, 2400]], '#2F5A48');
    FX.shockLines(lerp(330, 460, u), 1290, 120 + 200 * u, 0.7 * u, '#FFF3B0');
    word(lt, w, 'Mountain size!', 540, 1150, 108);
  });
  // ---- line 8: the leap
  add(cut(8), Wd('jumped', 8), { zoom: 0.08, cam: [540, 850], hit: 'slam', shake: (lt) => 14 * clamp(1 - Math.abs(lt - 0.6) * 2), note: 'Hanuman crouches on the mountain top and launches' }, (lt, d, t, w) => {
    blueSky('#0F2F66', '#3A78B0', '#FFD98A', 1200); water(t, 1150); tinyLanka(930, 1152, 0.6, t);
    const go = eio(seg(lt, w, w + 0.7)), dip = eo(seg(lt, 0, w)) * (1 - go);
    mountain(330, 1560, 500, 520);
    if (go < 0.05) hero(HAN, { x: 340, y: feet(0.6, 1055) + 45 * dip, s: 0.6, t, armR: [-0.7, -0.4], armL: [0.7, 0.4], eyes: 'angry', mouth: 'shout', look: 0.7 });
    else { fly(lerp(350, 700, go), lerp(770, 560, go), 0.6, lerp(0.2, 1.1, go), t); FX.shockLines(340, 1040, 100 + 260 * go, 1 - go); for (let i = 0; i < 10; i++) ell(340 + (rnd(i) - 0.5) * 500 * go, 1050 - rnd(i + 3) * 220 * go + 300 * go * go, 22, 18, '#5A4A3A'); }
    word(lt, w, 'Leap!', 540, 360, 150);
  });
  add(Wd('flew', 8) - 0.08, Wd('flew', 8), { pan: [-30, 0, 30, 0], zoom: 0.08, cam: [540, 800], hit: 'whoosh', note: 'Hanuman flies over the waves toward Lanka' }, (lt, d, t, w) => {
    blueSky('#0B2458', '#2F6CA8', '#FFD98A', 940); sun(880, 700, 120, t); water(t * 5, 930); tinyLanka(890, 932, 0.8, t);
    FX.streaks(t, 1, 0.55);
    ell(400 + lt * 40, 1130, 220, 26, 'rgba(5,20,50,0.45)');
    fly(lerp(350, 520, clamp(lt / d)), 690 + Math.sin(t * 4) * 18, 0.82, 1.38, t);
    word(lt, w, 'He flies!', 540, 340, 130);
  });
  // ---- line 9: calm end card
  add(cut(9), Wd('next', 9), { punch: 0.08, zoom: 0.1, cam: [540, 800], note: 'Hanuman flies on into the dusk toward golden Lanka' }, (lt, d, t, w) => {
    blueSky('#0B1E4A', '#3A5A94', '#F2A65A', 960); sun(540, 880, 140, t); water(t, 950); tinyLanka(640, 952, 1.1, t);
    const u = clamp(lt / d);
    fly(lerp(230, 480, u), lerp(720, 640, u), lerp(0.62, 0.42, u), 1.3, t);
  });
  add(Wd('secret', 9) - 0.08, Wd('Ramayan', 9), { punch: 0, zoom: 0.06, cam: [540, 850], note: 'calm end card: Hanuman with folded hands by the evening sea, slow fade' }, (lt, d, t, w) => {
    seaShore(t, { sunX: 540, sunY: 700, lx: 870, ls: 0.6 }); FX.flash('#0B1E4A', 0.25); FX.glow(540, 800, 500, '#FFC040', 0.35);
    hero(HAN, { x: 540, y: feet(0.95, 1420), s: 0.95, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'smile', look: 0 });
    FX.pill('Follow for the next secret', 540, 1140, 52, '#C9561C', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
