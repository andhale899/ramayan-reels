// FM03: THE SQUIRREL AND THE BRIDGE (popular retelling, not Valmiki). Look: turquoise sea, warm sand, sunny.
// Local: squirrel(), bridge(), seaScene(), beach(), palm(), fingers(), rock(), splash(), sandSpray(), branch().
// Stripes: hook (line 0) has them; lines 1-7 none; line 8 draws them; lines 9-10 have them.
import { ctx, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Wd } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const INK = K.P.ink;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
const pop = (lt, w) => eob(seg(lt, w, w + 0.2));

// ---------- drawing helpers ----------
const ink = (w = 6) => { ctx.lineWidth = w; ctx.strokeStyle = INK; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); };
function ell(x, y, rx, ry, fill, rot = 0, ol = false, w = 6) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); if (ol) ink(w); }
function poly(pts, fill, ol = false) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (ol) ink(); }
function stroke(pts, w, col) { ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
const bez = (p, u) => { const v = 1 - u; return [0, 1].map((k) => v * v * v * p[0][k] + 3 * v * v * u * p[1][k] + 3 * v * u * u * p[2][k] + u * u * u * p[3][k]); };

// ---------- the squirrel (local units: origin = ground under the body, facing right) ----------
const FUR = '#8E7A66', FURD = '#655446', FURL = '#A99580', CREAM = '#F6E7C4', PINK = '#D98C86';
const SPINE = { run: [[100, -170], [30, -240], [-120, -215], [-165, -95]], stand: [[-10, -300], [-95, -265], [-130, -140], [-85, -35]] };
// point on stripe k (0..2) at fraction u from neck to rump, local units
function stripePt(pose, k, u) {
  const p = SPINE[pose], a = bez(p, u), b = bez(p, Math.min(1, u + 0.02)), c = bez(p, Math.max(0, u - 0.02));
  const dx = b[0] - c[0], dy = b[1] - c[1], n = Math.hypot(dx, dy) || 1, off = 17 + k * 27;
  return [a[0] + (dy / n) * off, a[1] - (dx / n) * off];
}
function bushyTail(pts, t, rMax) {
  const sway = Math.sin(t * 7) * 10, p = pts.map(([x, y], i) => [x + (i > 1 ? sway : 0), y]);
  const at = (u) => [...bez(p, u), 24 + (rMax - 24) * Math.sin(Math.min(1, u * 0.9 + 0.08) * Math.PI * 0.82)];
  const N = 22;
  for (let i = 0; i <= N; i++) { const [x, y, r] = at(i / N); ell(x, y, r + 7, r + 7, INK); }
  for (let i = 0; i <= N; i++) { const [x, y, r] = at(i / N); ell(x, y, r, r, i % 3 === 0 ? FURL : FUR); }
  for (let i = 2; i < N; i += 2) { const [x, y, r] = at(i / N), [x2, y2] = at((i + 1.6) / N); stroke([[x, y], [x2, y2]], r * 0.34, FURD); }
  for (let i = 3; i < N; i += 2) { const [x, y, r] = at(i / N), a = i * 2.4; stroke([[x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5], [x + Math.cos(a) * r * 0.82, y + Math.sin(a) * r * 0.82]], 6, CREAM); }
}
function sqHead(x, y, t, o) {
  const m = o.mouth || 'smile', blink = !o.wide && (t % 2.7) < 0.1;
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.tilt || 0);
  for (const [ex, ey, col] of [[14, -62, FURD], [-32, -58, FUR]]) { ell(ex, ey, 22, 30, col, -0.25, true); ell(ex + 2, ey + 2, 10, 17, PINK, -0.25); }
  ell(0, 0, 76, 70, FUR, 0, true);
  ell(50, 18, 46, 34, CREAM, 0.1, true, 4); ell(16, 30, 46, 30, CREAM);
  if (o.closed || blink) { ctx.beginPath(); ctx.arc(22, -10, 20, Math.PI * 1.1, Math.PI * 1.9); ink(8); }
  else {
    ell(22, -12, 29, 31, CREAM); ell(23, -12, 23, 26, '#1B100C', 0, true, 3);
    ell(31, -22, 9, 10, '#FFFFFF'); ell(15, -1, 4.5, 4.5, '#FFFFFF');
  }
  ell(92, 6, 12, 10, '#5A2E2A', 0, true, 3);
  if (m === 'open') { ell(68, 36, 17, 15, '#7A2830', 0.1, true, 4); ell(68, 42, 10, 6, PINK); }
  else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(48, 28); ctx.quadraticCurveTo(66, 58, 86, 26); ctx.closePath(); ctx.fillStyle = '#7A2830'; ctx.fill(); ink(4); }
  else { ctx.beginPath(); ctx.moveTo(90, 17); ctx.quadraticCurveTo(84, 36, 68, 32); ctx.quadraticCurveTo(60, 40, 48, 30); ink(4); }
  ell(2, 20, 15, 10, 'rgba(226,110,100,0.45)');
  for (const k of [-1, 0, 1]) stroke([[76, 18 + k * 7], [128, 8 + k * 20]], 3, '#3A2A24');
  ctx.restore();
}
const paw = (x, y, rot = 0) => { ell(x, y, 25, 13, '#C9A88E', rot, true, 5); for (const k of [-1, 0, 1]) stroke([[x + 10, y + k * 6], [x + 24, y + k * 8]], 4, INK); };
/** o: stripes 0..1, sand 0..1, pose 'run'|'roll'|'stand'|'look', mouth 'smile'|'open'|'grin', gait (run cycle, false = still), flip, shine 0..1, closed, shadow false */
function squirrel(x, y, s, t, o = {}) {
  const pose = o.pose || 'run', stripes = o.stripes || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(o.flip ? -s : s, s);
  if (o.shadow !== false) ell(-10, 4, 190, 22, 'rgba(70,40,20,0.22)');
  const sandOn = (cx, cy, rx, ry) => { if (!o.sand) return; for (let i = 0; i < 90; i++) { const a = rnd(i) * TAU, d = Math.sqrt(rnd(i + 40)); ell(cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, 4 + rnd(i + 7) * 5, 4 + rnd(i + 3) * 4, i % 3 ? '#E9C27A' : '#FFF0BE'); } };
  if (pose === 'roll') {
    ctx.translate(0, -125); ctx.rotate(o.spin ?? t * 7);
    bushyTail([[-80, 60], [-190, -20], [-120, -200], [60, -150]], t, 56);
    ell(0, 0, 125, 115, FUR, 0, true); ell(22, 40, 78, 58, CREAM, -0.3);
    paw(-10, 100, 0.3); paw(75, 75, -0.6);
    sandOn(-10, -20, 115, 100);
    sqHead(62, -38, t, { ...o, closed: true, mouth: 'grin', tilt: 0.35 });
    ctx.restore(); return;
  }
  const up = pose === 'stand' || pose === 'look', key = up ? 'stand' : 'run', p = SPINE[key];
  const g = o.gait === false || up ? 0 : t * 15, moving = !up && o.gait !== false;
  if (moving) ctx.translate(0, -Math.abs(Math.sin(g)) * 20);
  if (up) bushyTail([[-80, -45], [-300, -30], [-290, -330], [-130, -385]], t, 68);
  else bushyTail([[-140, -100], [-330, -100], [-330, -345], [-130, -335]], t, 70);
  const sw = moving ? Math.sin(g) * 40 : 0;
  if (!up) { paw(-120 - sw, -10, 0.2); paw(60 + sw, -12); }
  const body = () => {
    ctx.beginPath(); ctx.moveTo(...p[0]); ctx.bezierCurveTo(...p[1], ...p[2], ...p[3]);
    if (up) { ctx.bezierCurveTo(-40, 8, 70, 0, 76, -90); ctx.bezierCurveTo(100, -190, 90, -270, 55, -310); }
    else { ctx.bezierCurveTo(-150, -25, -60, -22, 20, -40); ctx.bezierCurveTo(100, -40, 165, -90, 150, -160); }
    ctx.closePath();
  };
  body(); ctx.fillStyle = FUR; ctx.fill();
  ctx.save(); body(); ctx.clip();
  if (up) ell(68, -140, 62, 150, CREAM, 0.08); else ell(30, -28, 150, 52, CREAM, -0.08);
  sandOn(up ? -10 : -20, up ? -160 : -120, up ? 110 : 160, up ? 150 : 90);
  if (stripes > 0) {
    for (let k = 0; k < 3; k++) {
      const pts = []; for (let i = 0; i <= 24; i++) pts.push(stripePt(key, k, (i / 24) * stripes * 0.96 + 0.02));
      if (o.shine) { ctx.save(); ctx.shadowColor = '#FFE45A'; ctx.shadowBlur = 40 * o.shine; stroke(pts, 16, '#FFF2A8'); ctx.restore(); }
      stroke(pts, 20, '#4A3A30'); stroke(pts, 12, o.shine ? '#FFF8CC' : '#F8E9C0');
    }
  }
  ctx.restore();
  body(); ink();
  if (up) {
    ell(-35, -70, 58, 62, FUR, 0, true, 5); paw(-10, -8); paw(52, -6);
    const wave = o.mouth === 'open' ? Math.sin(t * 8) * 8 : 0;
    stroke([[36, -215], [80, -175 + wave]], 34, INK); stroke([[36, -215], [80, -175 + wave]], 24, FUR); paw(92, -173 + wave, -0.4);
    stroke([[5, -200], [55, -160 - wave]], 34, INK); stroke([[5, -200], [55, -160 - wave]], 24, FURL); paw(68, -157 - wave, -0.3);
    sqHead(25, -345, t, { ...o, tilt: pose === 'look' ? -0.38 : (o.tilt || 0) });
  } else {
    ell(-100, -78, 62, 54, FUR, -0.3, true, 5); paw(-85 + sw, -8);
    stroke([[75, -80], [100 - sw * 0.6, -18]], 40, INK); stroke([[75, -80], [100 - sw * 0.6, -18]], 29, FURL); paw(108 - sw * 0.6, -14);
    sqHead(145, -178, t, o);
  }
  if (o.sand) for (let i = 0; i < 14; i++) { const u = (t * 1.6 + rnd(i)) % 1; ell(-200 + rnd(i + 2) * 360, -230 + rnd(i + 5) * 120 + u * 170, 6, 6, '#F4D590'); }
  ctx.restore();
}

// ---------- places ----------
function seaScene(t, hz = 820, o = {}) {
  const band = (y0, y1, c) => { ctx.fillStyle = c; ctx.fillRect(-400, y0, 1900, y1 - y0); };
  band(-400, hz * 0.5, '#7FD0F2'); band(hz * 0.5, hz * 0.8, '#A9E2F5'); band(hz * 0.8, hz, '#DDF4EE');
  FX.glow(880, 330, 260, '#FFF3B0', 0.9); ell(880, 330, 70, 70, '#FFE680');
  for (let i = 0; i < 4; i++) { const x = ((rnd(i) * 1500 + t * 20) % 1500) - 200, y = 240 + rnd(i + 3) * 260; ell(x, y, 110, 34, '#FFFFFF'); ell(x + 50, y - 22, 66, 40, '#FFFFFF'); }
  band(hz, 2400, '#17B3B5'); band(hz + 160, 2400, '#0F9AA8'); band(hz + 520, 2400, '#0B8294');
  if (o.lanka !== false) {
    const lx = o.lx ?? 780;
    poly([[lx - 260, hz + 6], [lx - 150, hz - 50], [lx, hz - 74], [lx + 160, hz - 46], [lx + 270, hz + 6]], '#4F8F7A');
    [[-120, 70], [-55, 115], [10, 150], [75, 100], [135, 66]].forEach(([dx, h]) => { poly([[lx + dx - 24, hz - 45], [lx + dx - 20, hz - 45 - h], [lx + dx, hz - 80 - h], [lx + dx + 20, hz - 45 - h], [lx + dx + 24, hz - 45]], '#F2B632'); ell(lx + dx, hz - 83 - h, 7, 7, '#FFF0A0'); });
  }
  for (let i = 0; i < 40; i++) { const y = hz + 20 + rnd(i) * 900, x = ((rnd(i + 5) * 1500 + t * (20 + rnd(i) * 40)) % 1500) - 200; stroke([[x, y], [x + 30, y - 8], [x + 60 + rnd(i + 2) * 30, y]], 6, 'rgba(230,255,250,0.55)'); }
}
function rock(x, y, r, i = 0, col = null) {
  const c = col || ['#B9A48A', '#A89078', '#C6B298'][i % 3], pts = [];
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU, q = r * (0.85 + rnd(i * 9 + k) * 0.28); pts.push([x + Math.cos(a) * q, y + Math.sin(a) * q * 0.74]); }
  poly(pts, c, true); stroke([[x - r * 0.45, y - r * 0.28], [x - r * 0.05, y - r * 0.42]], r * 0.1, '#E4D5BC');
}
// stone causeway running from the foreground to Lanka: flat paved deck, boulders along both sides
function bridge(hz, o = {}) {
  const x0 = o.x0 ?? 430, y0 = o.y0 ?? 1700, x1 = o.x1 ?? 780, w0 = o.w0 ?? 300, w1 = 22, y1 = hz + 8, th = w0 * 0.34;
  const at = (i, n) => { const u = 1 - Math.pow(1 - i / n, 1.7); return [lerp(x0, x1, u), lerp(y0, y1, u), lerp(w0, w1, u), lerp(th, 4, u)]; };
  poly([[x0 - w0 - 30, y0 + th], [x1 - w1 - 4, y1 + 6], [x1 + w1 + 4, y1 + 6], [x0 + w0 + 30, y0 + th]], 'rgba(220,255,250,0.45)');
  poly([[x0 - w0, y0], [x1 - w1, y1], [x1 - w1, y1 + 5], [x0 - w0, y0 + th]], '#8A7462', true);
  poly([[x0 + w0, y0], [x1 + w1, y1], [x1 + w1, y1 + 5], [x0 + w0, y0 + th]], '#8A7462', true);
  poly([[x0 - w0, y0], [x1 - w1, y1], [x1 + w1, y1], [x0 + w0, y0]], '#D8C4A2', true);
  for (let i = 1; i < 14; i++) { const [x, y, w] = at(i, 14); stroke([[x - w, y], [x + w, y]], Math.max(2, w * 0.025), '#A8917A'); stroke([[x + ((i % 2) - 0.5) * w * 0.8, y], [x + ((i % 2) - 0.5) * w * 0.8, at(i - 1, 14)[1]]], Math.max(2, w * 0.02), '#A8917A'); }
  for (let i = 12; i >= 0; i--) { const [x, y, w] = at(i, 13); for (const sd of [-1, 1]) rock(x + sd * w, y + w * 0.04, w * 0.2 + 4, i + sd + 1); }
}
function beach(t, sandY = 1100, o = {}) {
  seaScene(t, o.hz ?? 760, o);
  ctx.beginPath(); ctx.moveTo(-400, sandY + 30); for (let x = -400; x <= 1500; x += 100) ctx.lineTo(x, sandY + Math.sin(x * 0.011 + t * 2) * 18); ctx.lineTo(1500, 2400); ctx.lineTo(-400, 2400); ctx.closePath();
  ctx.fillStyle = '#F2CF86'; ctx.fill(); stroke([[-400, sandY + 36], [1500, sandY + 36]], 1, '#F2CF86');
  for (let i = 0; i < 90; i++) ell(((i * 173 - (o.scroll || 0)) % 1500 + 1500) % 1500 - 200, sandY + 60 + rnd(i + 2) * 700, 5 + rnd(i) * 9, 4 + rnd(i) * 4, i % 3 ? '#DDB264' : '#FBE2A6');
}
function sandSpray(x, y, t, n = 40, dir = -1, k = 1) {
  for (let i = 0; i < n; i++) { const u = (t * (1.3 + rnd(i)) + rnd(i + 4)) % 1; ell(x + dir * u * (260 + rnd(i + 2) * 330) * k, y - Math.sin(u * Math.PI) * (80 + rnd(i + 6) * 240) * k + u * 40, (7 + rnd(i + 8) * 14) * (1 - u * 0.6), (7 + rnd(i + 8) * 12) * (1 - u * 0.6), i % 3 ? '#E9B960' : '#FFF0BE'); }
}
function splash(x, y, u, s = 1) {
  if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = clamp((1 - u) * 2.5);
  for (let i = 0; i < 16; i++) { const a = -Math.PI * (0.1 + 0.8 * rnd(i)), v = 180 + rnd(i + 3) * 260; ell(Math.cos(a) * v * u, Math.sin(a) * v * u * 1.6 + 420 * u * u, 20 * (1 - u * 0.5), 34 * (1 - u * 0.5), i % 2 ? '#E8FFFB' : '#8EE6E4', a + Math.PI / 2, true, 4); }
  ctx.strokeStyle = '#E8FFFB'; ctx.lineWidth = 14; ctx.beginPath(); ctx.ellipse(0, 20, 90 + u * 220, 28 + u * 60, 0, 0, TAU); ctx.stroke();
  ctx.restore();
}

// ---------- hands ----------
const BLUE = K.P.ramSkin, BLUED = K.P.ramShade;
// Ram's open palm: forearm from the lower left, four fingers to the right, thumb in front. The squirrel stands at (x, y)
function capsule(pts, w, col) { stroke(pts, w + 13, INK); stroke(pts, w, col); }
function palm(x, y, s, sh = null) {   // sh = [x, y] of Ram's shoulder: draws his real bent arm
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (sh) capsule([[-215, 105], [-330, 250], [(sh[0] - x) / s, (sh[1] - y) / s]], 84, BLUE); else capsule([[-220, 100], [-430, 520]], 140, BLUED);
  if (!sh) { stroke([[-290, 190], [-176, 250]], 50, INK); stroke([[-290, 190], [-176, 250]], 38, K.P.gold); }
  [[120, 8, 318, -52], [130, 40, 352, -8], [125, 76, 346, 40], [105, 108, 300, 84]].forEach(([ax, ay, bx, by]) => capsule([[ax, ay], [lerp(ax, bx, 0.7), lerp(ay, by, 0.4) + 14], [bx, by]], 46, BLUE));
  ctx.beginPath(); ctx.moveTo(-270, 60); ctx.quadraticCurveTo(-170, -10, 20, -6); ctx.quadraticCurveTo(170, -10, 170, 60); ctx.quadraticCurveTo(150, 140, -10, 148); ctx.quadraticCurveTo(-160, 165, -262, 136); ctx.closePath();
  ctx.fillStyle = BLUE; ctx.fill(); ink(7);
  stroke([[-170, 62], [-30, 80], [90, 48]], 6, BLUED);
  capsule([[-170, 118], [-40, 150], [80, 138]], 54, BLUE);
  ctx.restore();
}
// three fingers from above, tips on the given points (one per stripe)
function fingers(tips) {
  const hx = tips[1][0] - 20, hy = Math.min(...tips.map((p) => p[1])) - 330;
  capsule([[hx - 60, hy - 40], [hx - 420, hy - 260]], 150, BLUED);
  tips.forEach(([x, y], k) => { const root = [hx + (1 - k) * 92, hy + 20], mid = [lerp(root[0], x, 0.45) + 20, lerp(root[1], y, 0.55)]; capsule([root, mid, [x, y - 24]], 48, BLUE); ell(x + 2, y - 28, 12, 19, '#B7D2F2', -0.3); });
  ell(hx, hy, 135, 92, BLUE, 0.35, true, 7);
}

// ---------- cast ----------
const vanara = (skin, shade, muzzle, lower, stole) => ({ ...K.HANUMAN, skin, shade, muzzle, lower, lowerDark: shade, stole, stoleDark: shade });
const V1 = vanara('#C98A4A', '#A86E36', '#E4B27A', '#2F6E9A', '#E8742C');
const V2 = vanara('#A9714A', '#875535', '#DDB088', '#3E8E5A', '#F2BE2E');
const V3 = vanara('#D9783A', '#B65A28', '#F2C08A', '#C8283C', '#2F6E9A');

// ---------- shots ----------
const add = (at, draw, o = {}) => {
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.12, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 900], pan: o.pan, shake: o.shake, note: o.note, draw });
  cue(at + (at ? 0 : 0.1), 'whoosh', { gain: 0.4 });
};

export function buildShots() {
  S.length = 0; CUES.length = 0;
  // line 0: hook
  const c0 = Wd('got', 0) - 0.08;
  add(0, (lt, d, t) => {
    beach(t + 3, 1080, { scroll: (t + 3) * 900, lanka: false });
    FX.streaks(t + 1, -1, 0.6);
    sandSpray(360, 1190, t + 0.6, 60, -1, 1.2);
    squirrel(630, 1200, 1.5, t + 0.1, { stripes: 1, mouth: 'open', wide: true });
    sandSpray(520, 1220, t + 0.2, 16, -1, 0.7);
  }, { note: 'HOOK: huge squirrel running, sand flying', punch: 0.04, zoom: 0.07, cam: [540, 950] });
  const wS = Wd('stripes', 0) - c0;
  add(c0, (lt, d, t) => {
    beach(t, 1150, { lanka: false }); FX.flash('#06505C', 0.35);
    FX.glow(520, 850, 620, '#FFF0A0', 0.55);
    squirrel(610, 1150, 1.56, t, { gait: false, stripes: eio(seg(lt, 0.1, Math.max(0.6, wS + 0.2))), shine: 1, mouth: 'smile', shadow: false });
    FX.sparkles(470, 830, 360, t, 16, '#FFF2A8', 0.9);
    FX.glowText('The stripes', 540, 430, 146, '#FFC21A', pop(lt, wS));
  }, { note: 'HOOK: back close-up, three glowing stripes drawn, huge word', punch: 0.1, zoom: 0.05, cam: [540, 850] });
  // line 1: the bridge
  const c1 = Wd('bridge', 1) - 0.08;
  const army = (t, y, s) => { hero(V1, { x: 160, y: feet(s, y), s, t, armR: ARM.up, mouth: 'grin' }); hero(V2, { x: 930, y: feet(s, y - 40), s: s * 0.94, t: t + 1, armL: [-2.75, -0.15], mouth: 'smile', look: -0.5 }); };
  const label = () => FX.pill('Folk tale', 540, 300, 46, '#8E3B1E', '#FFF4DC', 1);
  add(cut(1), (lt, d, t) => {
    beach(t, 1180); bridge(760, { y0: 1500 });
    hero(K.RAM, { x: 190, y: feet(0.75, 1340), s: 0.75, t, armR: ARM.point, mouth: 'smile', look: 0.5 });
    hero(V3, { x: 900, y: feet(0.66, 1320), s: 0.66, t, walk: t * 5, armR: ARM.up, armL: [-2.75, -0.15] });
    rock(900, 800, 100, 2);
    label();
  }, { note: 'wide: stone bridge over blue sea, Lanka far; Ram watching', pan: [-30, 0, 30, 0] });
  add(c1, (lt, d, t) => {
    seaScene(t, 700); bridge(700, { x0: 480, y0: 1800, w0: 460 });
    const x = lerp(360, 500, seg(lt, 0, d));
    hero(V2, { x: 830, y: feet(0.62, 1080), s: 0.62, t, walk: t * 6 + 2, armR: ARM.up, armL: [-2.75, -0.15], look: -0.3 }); rock(830, 640, 90, 5);
    hero(V1, { x, y: feet(0.82, 1450), s: 0.82, t, walk: t * 7, armR: ARM.up, armL: [-2.75, -0.15], mouth: 'o' }); rock(x, 800 - Math.abs(Math.sin(t * 7)) * 14, 140, 1);
    label();
  }, { note: 'vanaras carry rocks onto the bridge' });
  // line 2: rocks into the water
  const c2 = cut(2) + 1.65;
  add(cut(2), (lt, d, t) => {
    beach(t, 1190); bridge(760, { x0: 1040, x1: 790, y0: 1200, w0: 150 });
    const fly = (x, y, delay, i, r) => { const u = seg(lt, delay, delay + 0.8); rock(lerp(x, x + 420, u), lerp(y, 1060, u * u) - Math.sin(u * Math.PI) * 230, r, i); splash(x + 420, 1070, seg(lt, delay + 0.8, delay + 1.6)); };
    hero(V3, { x: 600, y: feet(0.7, 1290), s: 0.7, t: t + 2, armR: ARM.reach, armL: [1.2, 0.3], mouth: 'shout', look: 0.5 });
    hero(V1, { x: 270, y: feet(0.95, 1380), s: 0.95, t, armR: ARM.up, armL: [-2.75, -0.15], mouth: 'shout', look: 0.5 });
    fly(300, 640, 0.3, 1, 135); fly(620, 790, 0.05, 4, 85);
  }, { note: 'vanaras throw huge rocks', shake: (lt) => (lt > 1 ? 7 : 0) });
  add(c2, (lt, d, t) => {
    seaScene(t, 620);
    const hit = 0.35, u = seg(lt, 0, hit);
    if (lt < hit + 0.25) rock(540, lerp(420, 1110, u * u) + seg(lt, hit, hit + 0.25) * 120, 210, 1);
    splash(540, 1140, seg(lt, hit, hit + 1.2), 1.7); splash(540, 1180, seg(lt, hit + 0.3, hit + 1.6), 1.1);
  }, { note: 'insert: huge rock hits the sea, big splash', shake: (lt) => (lt > 0.35 && lt < 0.8 ? 22 : 0), zoom: 0.14 });
  // line 3: the tiny squirrel rolls in sand
  const c3 = Wd('rolled', 3) - 0.08;
  add(cut(3), (lt, d, t) => {
    beach(t, 1020); rock(180, 940, 270, 1); rock(960, 1010, 160, 2);
    const u = eo(seg(lt, 0, d * 0.8)); sandSpray(lerp(150, 520, u), 1270, t, 14, -1, 0.5);
    squirrel(lerp(300, 610, u), 1270, 1.05, t, { gait: u < 0.98 ? undefined : false, mouth: 'smile' });
  }, { note: 'tiny squirrel beside a giant rock, running in' });
  add(c3, (lt, d, t) => {
    beach(t, 920, { lanka: false });
    const x = 540 + Math.sin(lt * 4) * 130;
    sandSpray(x - 80, 1240, t, 30, -1, 0.9); sandSpray(x + 80, 1240, t + 0.4, 30, 1, 0.9);
    squirrel(x, 1220, 1.7, t, { pose: 'roll', sand: 1, spin: Math.sin(lt * 4) * 2.6 });
    for (let i = 0; i < 26; i++) ell(x - 300 + i * 24, 1232 + rnd(i) * 40, 34, 20, i % 2 ? '#EBC374' : '#F7D893');
  }, { note: 'squirrel rolling in the sand', zoom: 0.14 });
  // line 4: to the bridge, shake the sand off
  const c4 = Wd('shook', 4) - 0.08;
  add(cut(4), (lt, d, t) => {
    seaScene(t, 760);
    for (let i = 0; i < 9; i++) rock(i * 150 - 60, 1210 + (i % 2) * 24, 120, i);
    for (let i = 0; i < 8; i++) rock(i * 160 + 20, 1360, 110, i + 9);
    const x = lerp(240, 700, seg(lt, 0, d));
    sandSpray(x - 180, 1100, t, 18, -1, 0.6);
    squirrel(x, 1105, 1.15, t, { sand: 1, mouth: 'open' });
  }, { note: 'sandy squirrel runs along the bridge' });
  add(c4, (lt, d, t) => {
    seaScene(t, 420, { lanka: false });
    rock(150, 1180, 370, 1); rock(930, 1190, 370, 2);
    poly([[430, 1000], [650, 1000], [610, 1500], [470, 1500]], '#4A3A34');
    const h = 320 * eo(seg(lt, 0.15, d));
    poly([[462, 1500], [618, 1500], [618 - h * 0.05, 1470 - h], [540, 1430 - h], [462 + h * 0.05, 1470 - h]], '#F2CF86', true);
    for (let i = 0; i < 70; i++) { const u = (t * 1.5 + rnd(i)) % 1; ell(540 + (rnd(i + 2) - 0.5) * (260 - 150 * u), 770 + u * u * (640 - h), 8, 11, i % 3 ? '#E9B960' : '#FFF0BE'); }
    const sh = Math.sin(t * 34);
    squirrel(540 + sh * 16, 800, 1.05, t, { gait: false, sand: 1 - 0.7 * seg(lt, 0, d), closed: true, shadow: false });
    for (const sd of [-1, 1]) stroke([[540 + sd * 310 + sh * 12, 500], [540 + sd * 350 + sh * 12, 580], [540 + sd * 320 + sh * 12, 660]], 10, '#FFFFFF');
    rock(280, 900, 130, 4); rock(850, 900, 130, 5);
  }, { note: 'insert: squirrel shakes sand into the gaps between rocks' });
  // line 5: a vanara laughs
  const c5 = Wd('Little', 5) - 0.08;
  add(cut(5), (lt, d, t) => {
    beach(t, 1150); const b = Math.abs(Math.sin(t * 9)) * 14;
    hero(V1, { x: 340, y: feet(0.98, 1340) - b, s: 0.98, t, armR: ARM.point, armL: [-0.6, 2.0], eyes: 'closed', mouth: 'grin', look: 0.7, headTilt: 0.12 });
    squirrel(860, 1330, 0.6, t, { pose: 'look', flip: true, sand: 0.5 });
    FX.glowText('Ha ha!', 760, 450, 130, '#FF8A2A', pop(lt, Wd('laughed', 5) - cut(5)), Math.sin(t * 14) * 0.06);
  }, { note: 'big vanara laughing down at the tiny squirrel', zoom: 0.08 });
  add(c5, (lt, d, t) => {
    beach(t, 1150, { lanka: false }); const b = Math.abs(Math.sin(t * 9)) * 16;
    hero(V1, { x: 440, y: 1500 - b, s: 1.45, t, armR: [0.9, 1.9], eyes: 'n', mouth: 'shout', look: 0.5, headTilt: Math.sin(t * 9) * 0.05 });
    squirrel(900, 1310, 0.5, t, { pose: 'look', flip: true, sand: 0.5 });
    for (let i = 0; i < 14; i++) { const u = (t * 1.1 + rnd(i)) % 1; ell(860 + rnd(i + 2) * 60, 900 + u * 320, 9, 9, i % 2 ? '#E9B960' : '#FFF0BE'); }
  }, { note: 'close-up: laughing vanara; a pinch of sand falls' });
  // line 6: the squirrel answers
  const c6 = Wd('will', 6) - 0.08;
  add(cut(6), (lt, d, t) => {
    beach(t, 1060); FX.glow(560, 850, 560, '#FFF3B0', 0.5);
    squirrel(560, 1250, 1.85, t, { pose: 'look', mouth: (t * 6) % 2 < 1.2 ? 'open' : 'smile', sand: 0.35, wide: true });
  }, { note: 'squirrel stands tall and answers', zoom: 0.12, cam: [540, 850] });
  add(c6, (lt, d, t) => {
    beach(t, 1130); bridge(760, { x0: 900, x1: 780, y0: 1250, w0: 170 });
    hero(V1, { x: 230, y: feet(0.85, 1300), s: 0.85, t, mouth: 'o', eyes: 'wide', look: 0.7 });
    const x = lerp(520, 800, seg(lt, 0, d));
    sandSpray(x - 130, 1330, t, 22, -1, 0.6);
    squirrel(x, 1330, 0.85, t, { sand: 1, mouth: 'grin' });
  }, { note: 'squirrel runs back to work, vanara watching quietly' });
  // line 7: Ram lifts it
  const c7 = Wd('and', 7) - 0.08;
  add(cut(7), (lt, d, t) => {
    beach(t, 1150); FX.glow(520, 760, 560, '#FFF3B0', 0.45);
    hero(K.RAM, { x: 480, y: 1540, s: 1.6, t, mouth: 'smile', eyes: 'n', look: 0.6 });
    squirrel(880, 1270, 0.6, t, { pose: 'look', flip: true });
  }, { note: 'Ram close-up, hears and smiles' });
  add(c7, (lt, d, t) => {
    beach(t, 1200); FX.glow(560, 900, 600, '#FFF3B0', 0.5);
    hero(K.RAM, { x: 300, y: 1500, s: 1.4, t, armR: [-0.12, 1.0], mouth: 'smile', eyes: 'n', look: 0.8 });
    const y = lerp(1420, 1220, eio(seg(lt, 0.1, Math.max(0.9, Wd('lifted', 7) - c7 + 0.3))));
    palm(700, y, 0.95, [429, 1052]);
    squirrel(700, y + 10, 0.82, t, { pose: 'look', flip: true, shadow: false, mouth: 'smile' });
    FX.sparkles(700, y - 160, 260, t, 10, '#FFF2A8', 0.8);
  }, { note: "Ram's palm lifts the squirrel; Ram smiles", zoom: 0.08 });
  // line 8: three fingers, three stripes
  const c8 = L(9) - 1.5;
  const u8 = (tt) => eio(seg(tt, Wd('stroked', 8) - 0.1, c8 + 0.1));
  add(cut(8), (lt, d, t) => {
    const u = u8(t), x = 610, y = 1180, s = 1.52;
    beach(t, 1150, { lanka: false }); FX.flash('#06505C', 0.3); FX.glow(520, 850, 620, '#FFF0A0', 0.6);
    palm(x, y, 1.35);
    squirrel(x, y, s, t, { gait: false, stripes: u, shine: 1, closed: true, shadow: false });
    fingers([0, 1, 2].map((k) => { const [px, py] = stripePt('run', k, clamp(u * 0.7 + 0.03 + k * 0.13)); return [x + px * s, y + py * s]; }));
    FX.sparkles(480, 850, 340, t, 14, '#FFF2A8', u);
  }, { note: "three fingers stroke the back; stripes appear in light", punch: 0.06, zoom: 0.05, cam: [540, 900] });
  const cut8b = L(9) - 1.35;
  add(cut8b, (lt, d, t) => {
    beach(t, 1200); FX.glow(620, 950, 560, '#FFF3B0', 0.6);
    hero(K.RAM, { x: 300, y: 1500, s: 1.4, t, armR: [-0.12, 1.0], mouth: 'smile', eyes: 'closed', look: 0.8 });
    palm(700, 1220, 0.95, [429, 1052]);
    squirrel(700, 1230, 0.85, t, { gait: false, stripes: 1, shine: 0.8, mouth: 'grin', flip: true, shadow: false });
    FX.sparkles(700, 1070, 300, t, 14, '#FFF2A8', 0.9);
  }, { note: 'Ram smiling, striped squirrel glowing on his palm' });
  // line 9: today
  const c9 = Wd('still', 9) - 0.08;
  const branch = (t, y) => {
    seaScene(t, 1000, { lanka: false });
    ctx.fillStyle = '#BCE8F5'; ctx.fillRect(-400, -400, 1900, 2800);
    for (let i = 0; i < 46; i++) ell(rnd(i) * 1200 - 60, (i % 2 ? 150 + rnd(i + 3) * 360 : 1380 + rnd(i + 3) * 500), 120 + rnd(i + 5) * 70, 80 + rnd(i + 8) * 40, ['#3E8E5A', '#57A862', '#7CC05E'][i % 3], Math.sin(t + i) * 0.1);
    stroke([[-200, y + 130], [400, y + 36], [1300, y + 6]], 96, INK); stroke([[-200, y + 130], [400, y + 36], [1300, y + 6]], 84, '#8A5A34'); stroke([[-100, y + 100], [400, y + 24], [1100, y - 2]], 14, '#A8744A');
    stroke([[260, y + 90], [150, y - 80]], 26, '#8A5A34'); for (let i = 0; i < 6; i++) ell(130 + (i % 3) * 60, y - 100 + i * 22, 56, 24, i % 2 ? '#57A862' : '#7CC05E', i * 0.9 + Math.sin(t * 2 + i) * 0.15, true, 4);
  };
  add(cut(9), (lt, d, t) => {
    branch(t, 1100);
    const u = eo(seg(lt, 0, d * 0.85)), x = lerp(330, 600, u);
    squirrel(x, lerp(1145, 1114, u), 1.2, t, { gait: u < 0.97 ? undefined : false, stripes: 1, shadow: false, mouth: 'smile' });
  }, { note: 'present day: striped squirrel runs on a tree branch', zoom: 0.08 });
  add(c9, (lt, d, t) => {
    branch(t, 1150); FX.glow(500, 850, 500, '#FFF3B0', 0.45);
    squirrel(610, 1150, 1.52, t, { gait: false, stripes: 1, shine: 0.3 + 0.7 * Math.abs(Math.sin(lt * 3)), shadow: false, mouth: 'smile' });
  }, { note: 'close-up: the three marks on its back today', zoom: 0.06, cam: [540, 850] });
  // line 10: moral + end card
  const c10 = Wd('secret', 10) - 0.08;
  add(cut(10), (lt, d, t) => {
    beach(t, 1180); bridge(760, { y0: 1500 });
    const x = lerp(330, 560, seg(lt, 0, d));
    sandSpray(x - 180, 1280, t, 22, -1, 0.7);
    squirrel(x, 1280, 1.2, t, { stripes: 1, sand: 0.6, mouth: 'grin' });
    FX.glowText('No help is', 540, 420, 120, '#FFC21A', pop(lt, Wd('for', 10) - cut(10)));
    FX.glowText('too small', 540, 560, 120, '#FFC21A', pop(lt, Wd('the', 10) - cut(10)));
  }, { note: 'squirrel brings more sand to the bridge: no help is small' });
  add(c10, (lt, d, t) => {
    seaScene(t, 760); bridge(760, { x0: 540, y0: 1550, w0: 380 });
    FX.glow(540, 850, 520, '#FFE9A0', 0.45);
    squirrel(550, 1130, 1.25, t * 0.7, { pose: 'stand', stripes: 1, mouth: 'smile' });
    FX.pill('Follow for the next secret', 540, 330, 56, '#8E3B1E', '#FFFFFF', eo(seg(lt, 0.3, 0.9)));
    endFade(lt, d);
  }, { note: 'calm end card: squirrel on the finished bridge', punch: 0, zoom: 0.06 });
  // ---- sample SFX (the rest are in script.json "sfx"; ambience there too)
  const sfx = (t, file, o = {}) => cue(t, 'sfx', { file, ...o });
  sfx(0.05, 'leaves_rustle', { db: -26, dur: 1.4 });
  sfx(c2 + 0.35, 'sa3_leap_land', { db: -24 });
  sfx(c4 + 0.1, 'leaves_rustle', { db: -30, dur: 1.2 });
  return { shots: S, cues: CUES };
}
