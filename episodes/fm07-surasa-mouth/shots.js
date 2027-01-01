// FAMOUS MOMENT fm07: WHY HANUMAN WENT INTO THE MOUTH OF SURASA. Two or three cuts per line, placed on the narration's words.
// Look: deep sea blue + sea green + gold. Signature visual: SCALE. A giant mouth and Hanuman grow in turn, then he turns thumb-size.
// Local: surasa(), NAGAMATA (naga()), thumb(), trail(), plus the fm01 sea (blueSky, water, sun, tinyLanka, fly).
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
const NAGAMATA = { ...K.SITA, skin: '#E8BC8A', shade: '#CB9A6A', saree: '#F2B632', sareeDark: '#B98316', blouse: '#1F7A64', hair: 'tiara' };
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
function mountain(x, base, w, h, c = '#3F6A5A', hi = '#5A8A6A') {
  poly([[x - w, base], [x - w * 0.45, base - h * 0.65], [x - w * 0.2, base - h * 0.55], [x, base - h], [x + w * 0.25, base - h * 0.6], [x + w * 0.5, base - h * 0.7], [x + w, base]], c);
  poly([[x, base - h], [x + w * 0.25, base - h * 0.6], [x + w * 0.05, base - h * 0.35], [x - w * 0.08, base - h * 0.65]], hi);
}
function fly(x, y, s, rot, t, o = {}, c = HAN) {   // body tipped forward, one fist leading
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  hero(c, { x: 0, y: 0, s, t, armR: ARM.up, armL: [-0.25, -0.15], eyes: 'n', mouth: 'smile', wind: 1, ...o });
  ctx.restore();
}
const curve = (pts, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...pts[0]); ctx.bezierCurveTo(...pts[1], ...pts[2], ...pts[3]); ctx.stroke(); };

function serpentHead(x, y, r, sd) {   // small cobra head facing side sd
  ell(x, y, r, r * 1.2, '#1E1416'); ell(x, y, r - 5, r * 1.2 - 5, '#F2B632'); ell(x + sd * r * 0.25, y - r * 0.25, r * 0.18, r * 0.18, '#C8283C');
  line([[x + sd * r * 0.7, y + r * 0.3], [x + sd * r * 1.6, y + r * 0.5]], '#C8283C', 6);
}
// Surasa as a giant: x, y = centre of the mouth; open 0..1. o.smile = gentle face, o.look -1..1
function surasa(x, y, s, t, open = 1, o = {}) {
  const rx = 215 + 90 * open, ry = 28 + 250 * open, top = -ry - 300, bot = ry + 95, SK = '#3FA68C', SH = '#2B7D6A', INK = '#1E1416';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  // wild hair
  for (let i = 0; i < 16; i++) {
    const a = Math.PI * (0.82 + 1.36 * (i / 15)), w = Math.sin(t * 3 + i * 1.3) * 60, cy = -ry * 0.6 - 90;
    const p0 = [Math.cos(a) * rx * 0.8, cy + Math.sin(a) * 250], p3 = [Math.cos(a) * (rx + 250) + w, cy + Math.sin(a) * 430 + 120 + w];
    const pts = [p0, [p0[0] * 1.5, p0[1] - 120], [p3[0] * 0.95 - w, p3[1] - 150], p3];
    curve(pts, INK, 74); curve(pts, i % 2 ? '#14463F' : '#1D5C4E', 58);
  }
  // shoulders down into the sea
  poly([[-rx - 260, bot + 900], [-rx - 190, bot + 80], [-rx * 0.45, bot - 110], [rx * 0.45, bot - 110], [rx + 190, bot + 80], [rx + 260, bot + 900]], SH);
  line([[-rx * 0.9, bot + 40], [0, bot + 130], [rx * 0.9, bot + 40]], '#F2B632', 34); ell(0, bot + 130, 34, 34, '#C8283C');
  // face
  const face = (k, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-rx - 80 - k, -ry * 0.5 - 40); ctx.bezierCurveTo(-rx - 70 - k, top - 30 - k, rx + 70 + k, top - 30 - k, rx + 80 + k, -ry * 0.5 - 40); ctx.bezierCurveTo(rx + 90 + k, ry * 0.6, rx * 0.55, bot + 30 + k, 0, bot + 35 + k); ctx.bezierCurveTo(-rx * 0.55, bot + 30 + k, -rx - 90 - k, ry * 0.6, -rx - 80 - k, -ry * 0.5 - 40); ctx.fill(); };
  face(9, INK); face(0, SK);
  for (const sd of [-1, 1]) { ell(sd * (rx + 88), -ry * 0.5, 34, 60, SH); ell(sd * (rx + 92), -ry * 0.5 + 80, 42, 42, '#F2B632'); }
  // crown with horns and serpents
  const cy = top + 55;
  for (const sd of [-1, 1]) { const pts = [[sd * 150, cy], [sd * 330, cy - 20], [sd * 350, cy - 130], [sd * 275, cy - 190]]; curve(pts, INK, 62); curve(pts, '#F4E3C3', 44); serpentHead(sd * 130, cy - 150 + Math.sin(t * 4 + sd) * 8, 38, sd); line([[sd * 90, cy - 40], [sd * 140, cy - 90], [sd * 130, cy - 130]], '#F2B632', 24); }
  poly([[-175, cy + 26], [-150, cy - 80], [-80, cy - 35], [0, cy - 180], [80, cy - 35], [150, cy - 80], [175, cy + 26]], '#F2B632');
  ell(0, cy - 40, 26, 32, '#C8283C');
  // eyes and brows
  const ey = -ry - 105;
  for (const sd of [-1, 1]) {
    const ex = sd * 120;
    if (o.smile) { ctx.strokeStyle = INK; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(ex, ey + 18, 48, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); line([[ex - 62, ey - 66], [ex, ey - 84], [ex + 62, ey - 66]], INK, 14); }
    else {
      ell(ex, ey, 68, 50, INK); ell(ex, ey, 60, 43, '#FFF3B0'); ell(ex + (o.look || 0) * 22, ey + 6, 26, 28, '#D9480F'); ell(ex + (o.look || 0) * 22, ey + 6, 11, 18, INK); ell(ex + (o.look || 0) * 22 - 9, ey - 6, 7, 7, '#FFFFFF');
      poly([[ex - sd * 82, ey - 48], [ex + sd * 88, ey - 100], [ex + sd * 80, ey - 62], [ex - sd * 80, ey - 24]], INK);
    }
  }
  line([[-12, ey + 20], [-34, -ry - 34], [0, -ry - 24], [34, -ry - 34]], SH, 14); ell(36, -ry - 36, 13, 13, '#F2B632');
  // mouth
  if (open < 0.04) {
    ctx.strokeStyle = '#8E1E2E'; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-rx * 0.7, -24); ctx.quadraticCurveTo(0, o.smile ? 100 : 20, rx * 0.7, -24); ctx.stroke();
    if (!o.smile) for (const sd of [-1, 1]) poly([[sd * 100 - 22, -6], [sd * 100 + 22, -6], [sd * 100, 52]], '#FFF6E0');
  } else {
    ell(0, 0, rx + 26, ry + 26, INK); ell(0, 0, rx + 17, ry + 17, '#8E1E3E');
    ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(0, 0, 8, 0, 0, Math.max(rx, ry)); g.addColorStop(0, '#FFE27A'); g.addColorStop(0.3, '#FF9A2E'); g.addColorStop(0.65, '#E0452A'); g.addColorStop(1, '#6A1024'); ctx.fillStyle = g; ctx.fillRect(-rx, -ry, rx * 2, ry * 2);
    ell(0, ry * 0.95, rx * 0.6, ry * 0.42, '#D9485A'); line([[0, ry * 0.62], [0, ry]], '#A82E44', 10);
    const th = Math.min(ry * 0.55, 62);
    for (let i = -4; i <= 4; i++) for (const sd of [-1, 1]) { const tx = i * rx * 0.215, edge = sd * ry * Math.sqrt(Math.max(0, 1 - (tx / rx) ** 2)), h = Math.abs(i) === 2 ? th * 1.7 : th * 0.75; poly([[tx - rx * 0.09, edge + sd * 30], [tx + rx * 0.09, edge + sd * 30], [tx, edge - sd * h]], '#FFF6E0'); }
    ctx.restore();
  }
  ctx.restore();
}
function sea(t, o = {}) {   // evening-blue sky with sun and tiny Lanka; water is drawn after whoever rises from it
  const hz = o.hz ?? 1080; blueSky('#0B2458', '#2F6CA8', '#FFD98A', hz); sun(o.sunX ?? 150, o.sunY ?? 620, 90, t);
  for (let i = 0; i < 6; i++) { const x = ((i * 310 + t * 24) % 1500) - 200, y = 380 + rnd(i) * 420; ell(x, y, 120, 34, 'rgba(255,255,255,0.6)'); ell(x + 50, y - 22, 70, 36, 'rgba(255,255,255,0.6)'); }
}
function foam(t, y, x = 540, w = 420) { for (let i = 0; i < 16; i++) { const k = i / 15 - 0.5; ell(x + k * w * 2, y + Math.sin(t * 5 + i * 2) * 14, 60 + rnd(i) * 30, 24 + rnd(i + 2) * 12, i % 2 ? '#FFFFFF' : '#BFE8FF'); } }
function tiny(x, y, s, rot, t, o = {}) { FX.glow(x, y, 520 * s + 60, '#FFF3B0', 0.95); fly(x, y, s, rot, t, o); }
const bez = (p, u) => [0, 1].map((k) => (1 - u) ** 3 * p[0][k] + 3 * (1 - u) ** 2 * u * p[1][k] + 3 * (1 - u) * u * u * p[2][k] + u ** 3 * p[3][k]);
function trail(p, u, t) {   // glowing light trail along a bezier path up to u
  for (let i = 0; i <= 46; i++) { const k = (i / 46) * u, [x, y] = bez(p, k), r = 4 + 16 * (i / 46); ell(x, y, r * 1.8, r * 1.8, 'rgba(255,208,64,0.3)'); ell(x, y, r, r, '#FFF3B0'); }
  const [x, y] = bez(p, u); FX.glow(x, y, 150, '#FFF3B0', 0.9); FX.sparkles(x, y, 90, t, 7, '#FFFFFF', 0.9);
}
function thumb(x, y) {   // a fist with the thumb up; x = thumb centre, y = thumb tip
  const INK = '#1E1416', SK = '#E6B48A', SH = '#C9946A';
  line([[x, y + 85], [x - 6, y + 480]], INK, 182); line([[x, y + 85], [x - 6, y + 480]], SK, 164);
  ell(x, y + 82, 46, 72, INK); ell(x, y + 82, 40, 66, '#F6D3B4');
  line([[x - 45, y + 300], [x + 45, y + 292]], SH, 10);
  for (let i = 0; i < 4; i++) { const yy = y + 440 + i * 112; line([[x + 30, yy], [x + 215, yy + 8]], INK, 122); line([[x + 30, yy], [x + 215, yy + 8]], i % 2 ? SK : '#DDAA80', 104); }
  ell(x - 10, y + 640, 135, 230, SK);
}
function naga(x, y, s, t, o = {}) {   // Surasa in her true form: golden mother of serpents, x = centre, y = ground
  hero(NAGAMATA, { x, y: feet(s, y), s, t, armR: ARM.bless, armL: [-0.4, -2.2], eyes: 'closed', mouth: 'smile', look: 0, ...o, back: () => {
    for (let i = 0; i < 2; i++) { ell(0, 420 - i * 80, 260 - i * 60, 76, '#1E1416'); ell(0, 420 - i * 80, 250 - i * 60, 68, i ? '#3FA68C' : '#2B7D6A'); }
    for (const a of [-1.15, -0.58, 0, 0.58, 1.15]) {
      const hx = Math.sin(a) * 215, hy = -370 - Math.cos(a) * 215 + Math.sin(t * 3 + a * 3) * 7;
      line([[0, -250], [hx * 0.7, (hy - 250) / 2 - 40], [hx, hy]], '#1E1416', 118); line([[0, -250], [hx * 0.7, (hy - 250) / 2 - 40], [hx, hy]], '#2F9A80', 102);
      ell(hx, hy, 70, 88, '#1E1416', a * 0.6); ell(hx, hy, 62, 80, '#3FB89A', a * 0.6); ell(hx, hy + 8, 30, 48, '#FFE08A', a * 0.6);
      for (const sd of [-1, 1]) ell(hx + sd * 22, hy - 32, 9, 9, '#C8283C');
    }
  } });
}

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('into', 0), { punch: 0.08, zoom: 0.1, cam: [540, 900], shake: () => 4, note: 'HOOK: Hanuman flies straight into an enormous open mouth' }, (lt, d, t, w) => {
    sea(t); surasa(560, 880, 0.86, t, 1, { look: -0.5 }); water(t, 1240); foam(t, 1245);
    const u = clamp(lt / Math.max(1, d)), x = lerp(300, 440, u), y = lerp(1130, 990, u), s = lerp(0.66, 0.48, u);
    FX.streaks(t, 1, 0.35); FX.glow(x + 90, y - 110, 300, '#FFF3B0', 0.8); fly(x, y, s, 0.78, t, { mouth: 'shout', eyes: 'wide' });
    FX.glowText('INTO THE MOUTH!', 540, 300, 100, '#FFD040', 0.8 + 0.2 * eob(clamp(lt / 0.3)));
  });
  add(Wd('that', 0) - 0.08, Wd('won', 0), { zoom: 0.12, cam: [540, 850], hit: 'slam', note: 'he bursts back out of the mouth, fist first, golden' }, (lt, d, t, w) => {
    sea(t); surasa(540, 800, 0.66, t, 0.8, { look: 0.3 }); water(t, 1180); foam(t, 1185);
    const u = eo(clamp(lt / Math.max(0.6, d))), y = lerp(880, 1010, u);
    FX.rings(540, 830, lt, '#FFF3B0', 3); FX.glow(540, y, 420, '#FFD040', 0.85); fly(540, y, lerp(0.3, 0.55, u), 0.12, t, { mouth: 'grin' });
    word(lt, w, 'That is how he won!', 540, 1190, 88);
  });
  // ---- line 1: searching for Sita
  add(cut(1), Wd('sea', 1), { zoom: 0.08, cam: [540, 850], hit: 'whoosh', note: 'wide: he streaks far across the endless ocean' }, (lt, d, t, w) => {
    blueSky('#123A78', '#4E86B8', '#FFD98A', 760); sun(190, 520, 80, t); water(t * 3, 760); tinyLanka(860, 764, 0.8, t);
    const u = clamp(lt / d), p = [[-100, 900], [200, 700], [450, 620], [760, 600]];
    trail(p, 0.45 + 0.45 * u, t); const [x, y] = bez(p, 0.45 + 0.45 * u); fly(x, y, 0.36, 1.35, t);
    ell(x - 20, 1100, 120, 18, 'rgba(5,20,50,0.4)');
    word(lt, w, 'Across the sea', 540, 340, 100, '#7FD6FF');
  });
  add(Wd('looking', 1) - 0.08, Wd('Sita', 1), { pan: [-30, 0, 30, 0], zoom: 0.08, hit: 'whoosh', note: 'Hanuman flies over the sea, thinking of Sita' }, (lt, d, t, w) => {
    blueSky('#0B2458', '#2F6CA8', '#FFD98A', 940); sun(880, 700, 120, t); water(t * 5, 930); tinyLanka(880, 932, 0.8, t); FX.streaks(t, 1, 0.5);
    ell(380 + lt * 40, 1170, 220, 26, 'rgba(5,20,50,0.45)');
    fly(lerp(350, 500, clamp(lt / d)), 850 + Math.sin(t * 4) * 18, 0.66, 1.34, t);
    const k = eob(seg(lt, w, w + 0.3));
    if (k > 0) { ctx.save(); ctx.translate(300, 500); ctx.scale(k, k); ell(0, 0, 170, 170, '#F2B632'); ell(0, 0, 156, 156, '#FFF4DC'); ctx.beginPath(); ctx.arc(0, 0, 156, 0, TAU); ctx.clip(); hero(K.SITA, { x: 0, y: 610, s: 1.4, t, eyes: 'sad', mouth: 'flat', look: 0 }); ctx.restore(); }
    nm(lt, w, 'Mother Sita', 690, 420, '#8E2230', 60);
  });
  // ---- line 2: Surasa blocks the way
  add(cut(2), Wd('Surasa', 2), { zoom: 0.08, cam: [540, 850], hit: 'slam', shake: (lt) => 18 * (1 - clamp(lt / 1.2)), note: 'Surasa rises from the waves in front of him' }, (lt, d, t, w) => {
    sea(t); const u = eo(clamp(lt / 0.9));
    surasa(680, lerp(1750, 850, u), 0.66, t, 0.35, { look: -1 }); water(t, 1170); foam(t, 1175, 680, 360);
    FX.shards(680, 1170, clamp(lt * 0.8, 0, 0.98), '#BFE8FF', 30, 620);
    fly(lerp(60, 190, u), 850, 0.33, 1.2, t, { eyes: 'wide', mouth: 'o', armR: ARM.beg });
    word(lt, w, 'SURASA!', 540, 300, 150, '#6FF0C8');
  });
  add(Wd('No', 2) - 0.08, Wd('mouth', 2), { zoom: 0.14, cam: [540, 850], hit: 'tock', note: 'close: the demand, a finger of light points into her mouth' }, (lt, d, t, w) => {
    sea(t); const o = 0.45 + 0.35 * Math.abs(Math.sin(lt * 7));
    surasa(540, 900, 0.82, t, o); water(t, 1250);
    for (let i = 0; i < 3; i++) { const p = (lt * 1.6 + i / 3) % 1; poly([[470, 1210 - p * 190], [540, 1140 - p * 190], [610, 1210 - p * 190], [540, 1180 - p * 190]], '#FFE08A'); }
    word(lt, w, 'Enter my mouth!', 540, 290, 104, '#FF8A5A');
  });
  // ---- line 3: mountain-size Hanuman
  add(cut(3), Wd('grew', 3), { punch: 0.08, zoom: 0.06, cam: [540, 900], hit: 'whoosh', shake: (lt) => 6, note: 'Hanuman swells, light bursting round him' }, (lt, d, t, w) => {
    sea(t); water(t, 1150);
    const u = eio(clamp(lt / Math.max(0.6, d - 0.2))), s = lerp(0.45, 1.0, u);
    FX.glow(540, 850, 750, '#FFC040', 0.4 + 0.5 * u); FX.rings(540, 900, lt % 0.9, '#FFF3B0', 3);
    hero(HAN, { x: 540, y: feet(s, 1420), s, t, armR: ARM.hip, armL: [-0.6, 2.0], eyes: 'angry', mouth: 'grin', look: 0 });
    foam(t, 1420, 540, 120 + 180 * u);
    word(lt, w, 'BIGGER!', 540, 310, 120);
  });
  add(Wd('big', 3) - 0.08, Wd('mountain', 3), { punch: 0.12, zoom: 0.06, cam: [540, 850], hit: 'slam', shake: (lt) => 12 * (1 - clamp(lt / 0.6)), note: 'wide: he stands as tall as a mountain' }, (lt, d, t, w) => {
    sea(t, { sunY: 500 }); mountain(810, 1190, 330, 650); water(t, 1150); tinyLanka(980, 1154, 0.4, t);
    FX.glow(340, 800, 550, '#FFC040', 0.5);
    hero(HAN, { x: 340, y: feet(0.8, 1270), s: 0.8, t, armR: ARM.hip, armL: [-0.6, 2.0], eyes: 'n', mouth: 'smile', look: 0.6 });
    foam(t, 1270, 340, 230);
    word(lt, w, 'Like a mountain!', 540, 320, 110);
  });
  // ---- line 4: the mouth grows wider
  add(cut(4), Wd('opened', 4), { punch: 0.08, zoom: 0.08, cam: [540, 880], hit: 'whoosh', shake: (lt) => 8, note: 'close-up: the jaws stretch open' }, (lt, d, t, w) => {
    sea(t); surasa(540, 920, lerp(0.8, 0.9, clamp(lt / d)), t, lerp(0.15, 1, eio(clamp(lt / Math.max(0.6, d - 0.2))))); water(t, 1300);
    word(lt, w, 'AAAAH!', 540, 280, 110, '#FF8A5A');
  });
  add(Wd('even', 4) - 0.08, Wd('wider', 4), { punch: 0.05, zoom: 0.08, cam: [540, 850], hit: 'slam', note: 'her mouth is now bigger than the giant Hanuman' }, (lt, d, t, w) => {
    sea(t); surasa(690, 790, 0.74, t, 1, { look: -0.8 }); water(t, 1150); foam(t, 1155, 690, 330);
    hero(HAN, { x: 190, y: feet(0.46, 1240), s: 0.46, t, armR: ARM.hip, eyes: 'wide', mouth: 'o', look: 0.8 }); foam(t, 1240, 190, 120);
    word(lt, w, 'Even wider!', 540, 1190, 110, '#6FF0C8');
  });
  // ---- line 5: the growing contest
  add(cut(5), Wd('again', 5), { punch: 0.1, zoom: 0.04, cam: [540, 850], hit: 'slam', shake: (lt) => 6, note: 'his turn: Hanuman grows past her' }, (lt, d, t, w) => {
    sea(t); surasa(810, 830, 0.46, t, 0.6, { look: -1 }); water(t, 1080);
    const s = lerp(0.55, 0.9, eob(seg(lt, 0.05, 0.7)));
    FX.glow(330, 850, 520, '#FFC040', 0.55); hero(HAN, { x: 330, y: feet(s, 1360), s, t, armR: ARM.point, eyes: 'angry', mouth: 'grin', look: 0.7 }); foam(t, 1360, 330, 250);
    word(lt, w, 'He grew again!', 540, 310, 130);
  });
  add(Wd('And', 5) - 0.08, Wd('mouth', 5), { punch: 0, zoom: 0.02, cam: [540, 850], hit: 'slam', shake: (lt) => 10, note: 'camera pulls back: both tower over mountains, mouth bigger again' }, (lt, d, t, w) => {
    sea(t, { hz: 1120, sunX: 100, sunY: 430 });
    const u = eio(clamp(lt / Math.max(0.6, d - 0.3))), k = lerp(1.25, 1, u);
    surasa(700, 800, lerp(0.5, 0.78, u), t, 1, { look: -0.8 }); water(t, 1150); foam(t, 1155, 700, 340);
    mountain(90, 1190, 150 * k, 170 * k); mountain(1010, 1200, 130 * k, 150 * k); tinyLanka(455, 1154, 0.35, t);
    hero(HAN, { x: 200, y: feet(0.56 * k, 1240), s: 0.56 * k, t, armR: ARM.hip, eyes: 'wide', mouth: 'o', look: 0.8 }); foam(t, 1240, 200, 140);
    word(lt, w, 'So did the mouth!', 540, 290, 100, '#6FF0C8');
  });
  // ---- line 6: wits, not strength
  add(cut(6), Wd('working', 6), { zoom: 0.1, cam: [540, 850], hit: 'tock', note: 'Hanuman close-up, the huge mouth looming behind' }, (lt, d, t, w) => {
    sea(t); surasa(760, 700, 0.62, t, 0.9, { look: -1 }); water(t, 1080); FX.flash('#0B1E4A', 0.4);
    hero(HAN, { x: 330, y: 1500, s: 1.15, t, armR: ARM.chest, eyes: 'closed', mouth: 'flat', look: 0.2 });
    word(lt, w, 'Not strength', 540, 290, 110, '#FF8A5A');
  });
  add(Wd('So', 6) - 0.08, Wd('mind', 6), { zoom: 0.14, cam: [540, 850], hit: 'sparkle', note: 'his eyes open: an idea lights up' }, (lt, d, t, w) => {
    const g = eo(seg(lt, w - 0.2, w + 0.2));
    blueSky('#081C44', '#1B4A82', '#3A7CA8', 1500); FX.glow(540, 800, 800, '#FFC040', 0.3 + 0.5 * g);
    hero(HAN, { x: 540, y: 1500, s: 1.3, t, armR: [0.3, 2.6], eyes: g > 0.5 ? 'wide' : 'closed', mouth: g > 0.5 ? 'grin' : 'flat', look: 0 });
    FX.shockLines(548, 800, 190, g * 0.9, '#FFF3B0'); FX.sparkles(540, 800, 430, t, 18, '#FFE08A', g);
    word(lt, w, 'HIS MIND!', 540, 320, 150);
  });
  // ---- line 7: thumb-size
  add(cut(7), Wd('small', 7), { punch: 0, zoom: 0.04, cam: [540, 850], hit: 'whoosh', note: 'from giant to tiny in a swirl of light' }, (lt, d, t, w) => {
    sea(t); water(t, 1150);
    const u = eio(seg(lt, w * 0.5, Math.max(w + 0.4, d - 0.15))), s = lerp(0.95, 0.17, u), cy = lerp(940, 820, u);
    FX.glow(540, cy, lerp(750, 300, u), '#FFF3B0', 0.8); if (u > 0.05) FX.rings(540, cy, (1 - lt % 0.6), '#FFE08A', 3);
    hero(HAN, { x: 540, y: cy, s, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0 });
    FX.sparkles(540, cy, lerp(520, 170, u), t, 18, '#FFFFFF', 0.9);
    word(lt, w, 'SUDDENLY!', 540, 310, 130);
  });
  add(Wd('as', 7) - 0.08, Wd('thumb', 7), { zoom: 0.12, cam: [540, 850], hit: 'sparkle', note: 'insert: tiny glowing Hanuman, only as big as a thumb' }, (lt, d, t, w) => {
    blueSky('#081C44', '#1B4A82', '#4E86B8', 1500); for (let i = 0; i < 30; i++) ell(rnd(i) * 1080, rnd(i + 5) * 1200, 4, 4, '#FFF1DE');
    thumb(680, 640);
    const s = 0.4, x = 330, y = 640 + 500 * s + Math.sin(t * 5) * 10;
    FX.glow(x, y, 330, '#FFF3B0', 0.95); hero(HAN, { x, y, s, t, armR: ARM.wave, eyes: 'wide', mouth: 'grin', look: 0.6 }); FX.sparkles(x, y, 250, t, 12, '#FFFFFF', 0.9);
    line([[150, 640], [850, 640]], 'rgba(255,224,138,0.7)', 7);
    word(lt, w, 'Thumb size!', 540, 360, 120);
  });
  // ---- line 8: in and out
  add(cut(8), Wd('into', 8), { zoom: 0.12, cam: [540, 880], hit: 'whoosh', note: 'the tiny light zips into the mouth' }, (lt, d, t, w) => {
    sea(t); surasa(560, 860, 0.82, t, 1, { look: -0.7 }); water(t, 1240); foam(t, 1245);
    const p = [[90, 1220], [80, 750], [360, 700], [570, 870]], u = eio(clamp(lt / Math.max(0.6, d - 0.15)));
    trail(p, u, t); const [x, y] = bez(p, u); tiny(x, y, 0.17, 0.9, t);
    word(lt, w, 'IN!', 540, 290, 140);
  });
  add(Wd('and', 8) - 0.08, Wd('out', 8), { zoom: 0.08, cam: [540, 880], hit: 'whoosh', note: 'he is already out again, a light trail looping behind' }, (lt, d, t, w) => {
    sea(t); surasa(640, 860, 0.7, t, 0.55 * (1 - seg(lt, w, w + 0.5)) + 0.1, { look: -1 }); water(t, 1190); foam(t, 1195, 640, 330);
    const p = [[640, 870], [1050, 720], [500, 330], [200, 760]], u = eo(clamp(lt / Math.max(0.5, w + 0.3)));
    trail(p, u, t); const [x, y] = bez(p, u); tiny(x, y, 0.23, -0.9 * (1 - u) - 0.1, t, { mouth: 'grin' });
    word(lt, w, 'AND OUT!', 540, 1180, 140);
  });
  add(Wd('before', 8) - 0.08, Wd('close', 8), { punch: 0.18, zoom: 0.05, cam: [540, 860], hit: 'slam', shake: (lt) => 22 * (1 - clamp(lt / 0.5)), note: 'too late: the jaws snap shut, he is already outside' }, (lt, d, t, w) => {
    sea(t); const o = 1 - eio(clamp((lt - w) / 0.22));
    surasa(540, 860, 0.82, t, o); water(t, 1240); foam(t, 1245);
    FX.shockLines(540, 860, 360, seg(lt, w + 0.1, w + 0.2) * (1 - seg(lt, w + 0.2, w + 0.8)), '#FFF3B0'); tiny(190, 760, 0.23, -0.1, t, { mouth: 'grin' });
    FX.glowText('SNAP!', 540, 290, 150, '#FF8A5A', eob(seg(lt, w + 0.05, w + 0.3)));
  });
  // ---- line 9: the true form
  add(cut(9), Wd('smiled', 9), { zoom: 0.12, cam: [540, 850], hit: 'sparkle', note: 'the giant face softens into a smile' }, (lt, d, t, w) => {
    sea(t); FX.glow(540, 800, 750, '#FFD040', 0.55 * eo(clamp(lt / d)));
    surasa(540, 860, 0.84, t, 0, { smile: lt > w * 0.6 }); water(t, 1230); foam(t, 1235);
    word(lt, w, 'Surasa smiled', 540, 290, 104);
  });
  add(Wd('She', 9) - 0.08, Wd('mother', 9), { punch: 0.05, zoom: 0.1, cam: [540, 850], hit: 'sparkle', note: 'transformation: golden naga mother with serpent hood' }, (lt, d, t, w) => {
    blueSky('#123A78', '#8A6AC8', '#FFE2A0', 1300); FX.glow(540, 800, 800, '#FFF3B0', 0.8); water(t, 1180);
    K.lotus(540, 1350, 2.0);
    naga(540, 1250, 0.82, t);
    FX.sparkles(540, 800, 470, t, 20, '#FFFFFF', 0.95); FX.flash('#FFF6D0', 1 - clamp(lt / 0.6));
    word(lt, w, 'Mother of serpents', 540, 290, 96);
  });
  add(Wd('sent', 9) - 0.08, Wd('gods', 9), { zoom: 0.08, cam: [540, 850], hit: 'pop', note: 'the gods who sent her watch from the clouds' }, (lt, d, t, w) => {
    blueSky('#3A3C94', '#8A6AC8', '#FFE2A0', 1300); FX.glow(540, 700, 750, '#FFF3B0', 0.6);
    K.devaRow(540, 930, 0.52, t, { n: 4, gap: 245, eyes: 'n', mouth: 'smile', brow: 0 });
    for (let i = 0; i < 9; i++) { ell(i * 140, 930 + (i % 2) * 30, 140, 66, '#FFFFFF'); ell(i * 140 + 60, 900, 90, 50, '#FFF8E8'); }
    water(t, 1180); hero(HAN, { x: 290, y: feet(0.52, 1420), s: 0.52, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'n', mouth: 'smile', look: 0.6 });
    naga(780, 1400, 0.54, t, { armR: ARM.point, armL: [-0.2, -0.3], eyes: 'n' });
    word(lt, w, 'Sent by the gods', 540, 340, 100);
  });
  add(Wd('to', 9) - 0.08, Wd('test', 9), { zoom: 0.12, cam: [540, 880], hit: 'sparkle', note: 'she blesses Hanuman, who bows: the test is passed' }, (lt, d, t, w) => {
    sea(t); FX.glow(720, 750, 600, '#FFF3B0', 0.75); water(t, 1150);
    K.lotus(750, 1340, 1.4); naga(750, 1290, 0.74, t, { armR: ARM.bless, armL: [-1.25, -0.4], eyes: 'n', look: -0.7 });
    hero(HAN, { x: 270, y: feet(0.66, 1380), s: 0.66, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'smile', headTilt: 0.14, look: 0.7 });
    FX.sparkles(300, 820, 180, t, 12, '#FFE08A', seg(lt, w, w + 0.4));
    word(lt, w, 'TEST PASSED!', 540, 300, 120);
  });
  // ---- line 10: calm end card
  add(cut(10), Wd('secret', 10), { punch: 0.08, zoom: 0.1, cam: [540, 800], note: 'Hanuman flies on into the dusk toward golden Lanka' }, (lt, d, t, w) => {
    blueSky('#0B1E4A', '#3A5A94', '#F2A65A', 960); sun(540, 880, 140, t); water(t, 950); tinyLanka(690, 952, 1.1, t);
    const u = clamp(lt / d);
    fly(lerp(250, 500, u), lerp(720, 640, u), lerp(0.62, 0.42, u), 1.3, t);
    nm(lt, w, 'Ramayan secrets', 540, 340, '#1E6E7A', 60);
  });
  add(Wd('of', 10) - 0.08, Wd('Ramayan', 10), { punch: 0, zoom: 0.05, cam: [540, 850], note: 'calm end card: folded hands, the naga mother blessing, slow fade' }, (lt, d, t, w) => {
    blueSky('#0B1E4A', '#4A5A94', '#F2A65A', 1000); sun(540, 640, 110, t); water(t, 980);
    naga(760, 1100, 0.52, t); hero(HAN, { x: 320, y: feet(0.6, 1100), s: 0.6, t, armR: [0.35, -2.55], armL: [-0.35, 2.55], eyes: 'closed', mouth: 'smile', look: 0.4 });
    FX.pill('Follow for the next secret', 540, 1190, 52, '#C9561C', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
