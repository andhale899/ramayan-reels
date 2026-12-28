// Reusable Ramayan cast in a classic Indian comic style: realistic proportions (~7.5 heads tall), ink outlines,
// period clothes (dhoti, angavastram, saree, crowns, jata), jewellery. Identical in every episode.
//
// person(o, c): the shared body. Local units: origin = hips, feet on y +470 (FEET), top of head ~ -500.
//   o = { x, y, s, flip, look(-1..1 turns the face), eyes:'n'|'wide'|'closed'|'angry'|'sad', mouth:'smile'|'flat'|'o'|'grin'|'frown'|'shout',
//         brow(-1 angry .. 1 raised), armL/armR: [shoulderAngle, elbowBend] (rad, 0 = hanging, + = towards screen right),
//         walk: phase (rad) or null, run: bool (lean + longer stride), holdR/holdL: (x, y, angle) => prop at the hand,
//         back: () => drawn behind the body, wind: 0..1 cloth flutter, t: time (cloth sway) }
// Named characters: RAM, LAKSHMAN, SITA, RAVAN (ten heads), SAGE (Ravan disguised), HANUMAN -> hero(K.RAM, {...})
import { ctx, clamp, lerp, TAU, addFace } from '../core/lib.js';
import { flames, glow } from './fx.js';

export const FEET = 470;   // local y of the soles: a person stands on ground line g at y = g - FEET * s
export const P = {
  ink: '#1E1416', gold: '#F2B632', goldDark: '#B98316', goldLight: '#FFE08A', white: '#FFFFFF', red: '#C8283C',
  saffron: '#E8742C', saffronDark: '#BF5A1C', yellow: '#F2BE2E', yellowDark: '#C9961A', hair: '#1E1416', hairHi: '#3A2A2C',
  ramSkin: '#4E7FC0', ramShade: '#3B66A2', lakSkin: '#E6B48A', lakShade: '#C9946A', sitaSkin: '#EEC39C', sitaShade: '#D3A47C',
  sitaSaree: '#B8323E', sitaSareeDark: '#8E2230', sitaBlouse: '#2F6E5A', ravSkin: '#A8714C', ravShade: '#875538', ravRobe: '#4A1A3E', ravRobeDark: '#33102A',
  hanSkin: '#D9692F', hanShade: '#B65424', hanFace: '#F2C08A', mouth: '#7A2830', lip: '#9A3A3A', eyeRed: '#FF3B3B', bark: '#9C6B3C', barkDark: '#7A5028',
};
const OL = 5;   // ink outline width (local units)

// ---------- helpers (outlined unless noted) ----------
function trace(pts) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); }
function ink(w = OL) { ctx.lineWidth = w; ctx.strokeStyle = P.ink; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.stroke(); }
function poly(pts, fill, ol = true) { trace(pts); ctx.fillStyle = fill; ctx.fill(); if (ol) ink(); }
function circ(x, y, r, fill, ol = false) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); if (ol) ink(); }
function ellp(x, y, rx, ry, fill, rot = 0, ol = false) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); if (ol) ink(); }
function seg2(x1, y1, x2, y2, w, col) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
function path3(a, b, c, w, col) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
function arcS(x, y, r, a0, a1, w, col) { ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
function curve(pts, w, col) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length - 1; i++) { const mx = (pts[i][0] + pts[i + 1][0]) / 2, my = (pts[i][1] + pts[i + 1][1]) / 2; ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my); } const l = pts[pts.length - 1]; ctx.lineTo(l[0], l[1]); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
const limb = (x, y, a1, a2, l1, l2) => { const ex = x + Math.sin(a1) * l1, ey = y + Math.cos(a1) * l1; return [[x, y], [ex, ey], [ex + Math.sin(a1 + a2) * l2, ey + Math.cos(a1 + a2) * l2]]; };
/** tapered limb segment a->b, widths wa->wb, outlined, round joints */
function taper(a, b, wa, wb, fill) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  trace([[a[0] + nx * wa / 2, a[1] + ny * wa / 2], [b[0] + nx * wb / 2, b[1] + ny * wb / 2], [b[0] - nx * wb / 2, b[1] - ny * wb / 2], [a[0] - nx * wa / 2, a[1] - ny * wa / 2]]);
  ctx.fillStyle = fill; ctx.fill(); ink();
  circ(a[0], a[1], wa / 2 - OL / 2, fill); circ(b[0], b[1], wb / 2, fill, true);
}
function band(a, b, w, col) { seg2(a[0], a[1], b[0], b[1], w, col); }

// arm poses [shoulder, elbow] for the screen-right arm (mirror the signs for the left)
export const ARM = {
  down: [0.1, 0.12], hip: [0.6, -2.0], point: [1.45, 0.05], up: [2.75, 0.15], bless: [0.3, 2.2], reach: [1.2, 0.3],
  bowHold: [1.4, 0.0], draw: [1.5, 2.6], chest: [0.35, 2.55], beg: [0.65, 1.25], back: [-0.4, -0.3], wave: [2.3, 0.6],
};
export const armMix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const mirror = (a) => [-a[0], -a[1]];

// ---------- crowns & hair ----------
export function crown(x, y, r, gold = P.gold) {   // tall kirita mukuta, base at y, r = half width
  poly([[x - r, y], [x - r * 0.9, y - r * 0.9], [x - r * 0.5, y - r * 1.2], [x - r * 0.3, y - r * 2.1], [x, y - r * 2.6], [x + r * 0.3, y - r * 2.1], [x + r * 0.5, y - r * 1.2], [x + r * 0.9, y - r * 0.9], [x + r, y]], gold);
  poly([[x - r * 1.05, y + r * 0.05], [x + r * 1.05, y + r * 0.05], [x + r, y - r * 0.32], [x - r, y - r * 0.32]], P.goldDark);
  for (let k = -2; k <= 2; k++) circ(x + k * r * 0.4, y - r * 0.14, r * 0.08, k % 2 ? '#2F8FC0' : P.red);
  circ(x, y - r * 1.25, r * 0.22, P.red, true); circ(x, y - r * 2.15, r * 0.12, P.goldLight);
  poly([[x - r * 0.3, y - r * 2.1], [x, y - r * 2.6], [x + r * 0.3, y - r * 2.1], [x, y - r * 1.9]], P.goldLight, false);
  for (const sd of [-1, 1]) poly([[x + sd * r * 0.95, y - r * 0.6], [x + sd * r * 1.55, y - r * 1.05], [x + sd * r * 1.3, y - r * 0.4]], gold);   // side flares
}
function jata(x, y, r, col = P.hair, beads = '#7A3A22') {   // matted-hair crown of an ascetic prince
  poly([[x - r * 0.55, y], [x - r * 0.45, y - r * 1.25], [x - r * 0.2, y - r * 1.5], [x + r * 0.2, y - r * 1.5], [x + r * 0.45, y - r * 1.25], [x + r * 0.55, y]], col);
  for (let k = 0; k < 3; k++) arcS(x, y - r * (0.35 + k * 0.38), r * 0.5, Math.PI * 0.15, Math.PI * 0.85, r * 0.08, beads);
  for (let k = -1; k <= 1; k++) seg2(x + k * r * 0.18, y - r * 0.2, x + k * r * 0.22, y - r * 1.35, r * 0.04, P.hairHi);
}

// ---------- faces (3/4 view: features shift towards `look`) ----------
function face(o, c, hx, hy, r) {
  const lk = 0.25 + (o.look || 0) * 0.3, fx = hx + lk * r * 0.4, ey = hy - r * 0.08, eyes = o.eyes || 'n', br = o.brow ?? 0;
  for (const sd of [-1, 1]) {
    const x = fx + sd * r * 0.38, w = r * 0.24 * (sd > 0 ? 0.9 : 1);
    if (eyes === 'closed') { arcS(x, ey, w * 0.8, 0.1 * Math.PI, 0.9 * Math.PI, r * 0.06, P.ink); }
    else {
      const big = eyes === 'wide' ? 1.25 : 1, h = w * 0.55 * big;
      ctx.beginPath(); ctx.moveTo(x - w, ey); ctx.quadraticCurveTo(x, ey - h * 1.6, x + w, ey); ctx.quadraticCurveTo(x, ey + h * 1.2, x - w, ey); ctx.closePath();
      ctx.fillStyle = P.white; ctx.fill();
      ctx.save(); ctx.clip(); circ(x + (o.look || 0) * w * 0.35 + w * 0.12, ey, h * 0.95, c.eyeCol || '#3A2216'); circ(x + (o.look || 0) * w * 0.35 + w * 0.12, ey, h * 0.45, P.ink); ctx.restore();
      ctx.beginPath(); ctx.moveTo(x - w * 1.05, ey + r * 0.01); ctx.quadraticCurveTo(x, ey - h * 1.7, x + w * 1.15, ey - r * 0.03); ctx.lineWidth = r * 0.075; ctx.strokeStyle = P.ink; ctx.stroke();   // kohl lid
      if (eyes === 'angry') poly([[x - w * 1.2, ey - h * 1.6 - (sd < 0 ? r * 0.02 : r * 0.1)], [x + w * 1.2, ey - h * 1.6 - (sd > 0 ? r * 0.02 : r * 0.1)], [x + w * 1.2, ey - h * 0.35], [x - w * 1.2, ey - h * 0.35]].map(([px, py], i) => [px, i < 2 ? py : py]), c.skin, false);
    }
    // brow: angry tilts inward-down, raised lifts, sad tilts up in the middle
    const by = ey - r * 0.28 - Math.max(0, br) * r * 0.1, tilt = br < 0 ? -br * r * 0.12 : eyes === 'sad' ? -r * 0.08 : 0;
    ctx.beginPath(); ctx.moveTo(x - sd * w * 1.1, by + (sd > 0 ? -tilt : -tilt) * 0 + (sd < 0 ? tilt : tilt) * -0.3);
    ctx.quadraticCurveTo(x, by - r * 0.07, x + sd * w * 1.1, by + tilt * (sd > 0 ? 1 : 1) * 0);
    ctx.lineWidth = r * 0.085; ctx.strokeStyle = c.brow || P.hair; ctx.stroke();
    if (br < 0) seg2(x - sd * w * 1.0, by + tilt, x + sd * w * 0.2, by + tilt * 0.2, r * 0.07, c.brow || P.hair);
  }
  // nose: side line + nostril
  ctx.beginPath(); ctx.moveTo(fx + r * 0.08, ey + r * 0.02); ctx.lineTo(fx + r * 0.16, hy + r * 0.3); ctx.lineTo(fx + r * 0.02, hy + r * 0.34); ctx.lineWidth = r * 0.055; ctx.strokeStyle = c.shade; ctx.lineCap = 'round'; ctx.stroke();
  // mustache
  if (c.mustache) { ctx.save(); ctx.translate(fx + r * 0.02, hy + r * 0.45); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -r * 0.04); ctx.quadraticCurveTo(sd * r * 0.3, -r * 0.12, sd * r * 0.42, -r * 0.3); ctx.quadraticCurveTo(sd * r * 0.38, r * 0.02, 0, r * 0.04); ctx.fillStyle = c.mustache; ctx.fill(); } ctx.restore(); }
  // mouth
  const mx = fx + r * 0.02, my = hy + r * 0.56, m = o.mouth || 'smile';
  if (m === 'smile') { ctx.beginPath(); ctx.moveTo(mx - r * 0.18, my - r * 0.03); ctx.quadraticCurveTo(mx, my + r * 0.1, mx + r * 0.18, my - r * 0.03); ctx.lineWidth = r * 0.06; ctx.strokeStyle = P.lip; ctx.stroke(); }
  else if (m === 'grin') { ctx.beginPath(); ctx.moveTo(mx - r * 0.24, my - r * 0.06); ctx.quadraticCurveTo(mx, my + r * 0.24, mx + r * 0.24, my - r * 0.06); ctx.closePath(); ctx.fillStyle = P.mouth; ctx.fill(); ctx.fillStyle = P.white; ctx.fillRect(mx - r * 0.18, my - r * 0.05, r * 0.36, r * 0.06); }
  else if (m === 'flat') seg2(mx - r * 0.15, my, mx + r * 0.15, my, r * 0.06, P.lip);
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(mx - r * 0.16, my + r * 0.05); ctx.quadraticCurveTo(mx, my - r * 0.08, mx + r * 0.16, my + r * 0.05); ctx.lineWidth = r * 0.06; ctx.strokeStyle = P.lip; ctx.stroke(); }
  else if (m === 'o') ellp(mx, my, r * 0.09, r * 0.12, P.mouth);
  else if (m === 'shout') { ellp(mx, my + r * 0.03, r * 0.17, r * 0.15, P.mouth); ctx.fillStyle = P.white; ctx.fillRect(mx - r * 0.12, my - r * 0.1, r * 0.24, r * 0.05); }
  if (c.beard) poly([[hx - r * 0.82, hy + r * 0.1], [hx - r * 0.7, hy + r * 0.9], [hx - r * 0.2, hy + r * 1.9], [hx + r * 0.15, hy + r * 2.1], [hx + r * 0.55, hy + r * 1.4], [hx + r * 0.85, hy + r * 0.1], [mx + r * 0.3, my - r * 0.05], [mx, my + r * 0.12], [mx - r * 0.3, my - r * 0.05]], c.beard);
  // forehead marks
  if (c.tilak) { const tx = fx, ty = hy - r * 0.55; path3([tx - r * 0.1, ty - r * 0.2], [tx, ty + r * 0.06], [tx + r * 0.1, ty - r * 0.2], r * 0.05, P.white); seg2(tx, ty - r * 0.22, tx, ty + r * 0.0, r * 0.06, P.red); }
  if (c.bindi) circ(fx, hy - r * 0.45, r * 0.07, P.red);
  if (c.tripundra) for (let k = 0; k < 3; k++) seg2(fx - r * 0.32, hy - r * 0.68 + k * r * 0.09, fx + r * 0.32, hy - r * 0.68 + k * r * 0.09, r * 0.04, '#F4EDE0');
}

function head(o, c, hx, hy, r) {
  addFace(hx, hy + r * 0.1, r * 1.05);
  // hair falling behind the head
  if (c.hair === 'braid' || c.hair === 'tiara') poly([[hx - r * 0.95, hy - r * 0.3], [hx - r * 1.0, hy + r * 1.0], [hx + r * 0.9, hy + r * 1.0], [hx + r * 0.95, hy - r * 0.3]], P.hair);
  if (c.hair === 'jata' || c.hair === 'crown') poly([[hx - r * 0.95, hy - r * 0.3], [hx - r * 1.15, hy + r * 1.35], [hx - r * 0.3, hy + r * 1.1], [hx + r * 0.6, hy + r * 1.3], [hx + r * 0.95, hy - r * 0.3]], c.hairCol || P.hair);
  // ear + kundala earring
  const ex = hx - r * 0.78 + (o.look || 0) * r * 0.1;
  ellp(ex, hy + r * 0.05, r * 0.16, r * 0.26, c.shade, 0, true);
  if (c.earring) { circ(ex, hy + r * 0.42, r * 0.17, P.gold, true); circ(ex, hy + r * 0.42, r * 0.07, P.red); }
  // face shape: oval with a jaw
  ctx.beginPath(); ctx.moveTo(hx - r * 0.82, hy - r * 0.2); ctx.quadraticCurveTo(hx - r * 0.88, hy + r * 0.55, hx - r * 0.25, hy + r * 0.9); ctx.quadraticCurveTo(hx + r * 0.15, hy + r * 1.05, hx + r * 0.55, hy + r * 0.75);
  ctx.quadraticCurveTo(hx + r * 0.92, hy + r * 0.35, hx + r * 0.85, hy - r * 0.2); ctx.quadraticCurveTo(hx + r * 0.8, hy - r * 1.0, hx, hy - r * 1.0); ctx.quadraticCurveTo(hx - r * 0.85, hy - r * 1.0, hx - r * 0.82, hy - r * 0.2); ctx.closePath();
  ctx.fillStyle = c.skin; ctx.fill(); ink();
  if (c.muzzle) { ellp(hx + r * 0.15 + (o.look || 0) * r * 0.15, hy + r * 0.42, r * 0.62, r * 0.48, c.muzzle, 0, true); }
  // hair on top (hairline)
  const hc = c.hairCol || P.hair;
  if (c.hair !== 'bald') { ctx.beginPath(); ctx.moveTo(hx - r * 0.86, hy - r * 0.05); ctx.quadraticCurveTo(hx - r * 0.9, hy - r * 1.08, hx, hy - r * 1.08); ctx.quadraticCurveTo(hx + r * 0.9, hy - r * 1.08, hx + r * 0.88, hy - r * 0.15); ctx.quadraticCurveTo(hx + r * 0.4, hy - r * 0.62, hx - r * 0.1, hy - r * 0.62); ctx.quadraticCurveTo(hx - r * 0.6, hy - r * 0.55, hx - r * 0.86, hy - r * 0.05); ctx.closePath(); ctx.fillStyle = hc; ctx.fill(); ink(); }
  if (c.hair === 'jata') jata(hx, hy - r * 0.9, r, hc, c.beads);
  if (c.hair === 'crown') crown(hx, hy - r * 0.78, r * 0.72);
  if (c.hair === 'hcrown') crown(hx, hy - r * 0.85, r * 0.55);
  if (c.hair === 'tiara') { crown(hx, hy - r * 0.8, r * 0.5); circ(hx - r * 0.7, hy - r * 0.5, r * 0.1, P.gold, true); }
  if (c.horn) { poly([[hx - r * 0.1, hy - r * 1.0], [hx - r * 0.02, hy - r * 1.7], [hx + r * 0.2, hy - r * 2.05], [hx + r * 0.12, hy - r * 1.55], [hx + r * 0.16, hy - r * 1.0]], '#E8D8B0'); }
  if (c.band) { poly([[hx - r * 0.86, hy - r * 0.58], [hx + r * 0.88, hy - r * 0.62], [hx + r * 0.88, hy - r * 0.45], [hx - r * 0.86, hy - r * 0.42]], c.band); poly([[hx - r * 0.45, hy - r * 0.6], [hx - r * 0.7, hy - r * 1.5], [hx - r * 0.35, hy - r * 1.25]], '#E8742C'); }
  if (c.hair === 'braid') { seg2(hx, hy - r * 1.06, hx + r * 0.05, hy - r * 0.62, r * 0.06, P.red); poly([[hx - r * 0.08, hy - r * 0.62], [hx + r * 0.12, hy - r * 0.62], [hx + r * 0.02, hy - r * 0.45]], P.gold); circ(hx - r * 0.7, hy - r * 0.55, r * 0.14, '#F4EDE0'); circ(hx - r * 0.78, hy - r * 0.38, r * 0.11, '#F4EDE0'); }
  face(o, c, hx, hy, r);
}

// ---------- the body ----------
export function person(o, c) {
  const s = o.s ?? 1, t = o.t || 0;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.flip ? -s : s, s);
  const ph = o.walk, walking = ph != null, run = !!o.run;
  // body bob: lowest when both feet are down, twice per stride
  ctx.translate(0, walking ? -Math.abs(Math.cos(ph)) * (run ? 26 : 12) + (run ? 12 : 4) : 0);
  if (run) ctx.rotate(0.1);
  const sway = Math.sin(t * 2.2) * 6 + (walking ? Math.sin(ph) * 10 : 0) + (o.wind || 0) * 30;
  // legs: thigh swings with the phase, knee bends only while the leg swings forward
  const legs = [];
  for (const sd of [-1, 1]) {
    const p = walking ? ph + (sd > 0 ? Math.PI : 0) : 0;
    const amp = run ? 0.75 : 0.42;
    const a1 = walking ? Math.sin(p) * amp : sd * 0.05;
    const a2 = walking ? -Math.max(0, Math.cos(p)) * (run ? 1.5 : 0.85) : 0;
    legs.push({ j: limb(sd * 40, 10, a1, a2, 235, 228), sd, front: walking ? Math.sin(p) > 0 : sd > 0 });
  }
  legs.sort((a, b) => a.front - b.front);
  if (o.back) o.back();
  if (c.cape) { poly([[-95, -330], [95, -330], [150 + sway, 380], [-150 + sway, 400]], c.cape); }
  if (c.tail) { curve([[-30, 40], [-220, 80], [-300, -150], [-200 + Math.sin(t * 2) * 30, -360]], 34, P.ink); curve([[-30, 40], [-220, 80], [-300, -150], [-200 + Math.sin(t * 2) * 30, -360]], 24, c.skin); }
  if (c.fourArms) for (const sd of [-1, 1]) {   // Vishnu's second pair of arms, raised, holding conch (left) and discus (right)
    const e = limb(sd * 88, -318, sd * (2.4 + Math.sin(t * 2) * 0.05), -sd * 0.7, 130, 115);
    taper(e[0], e[1], 44, 36, c.skin); taper(e[1], e[2], 36, 28, c.skin); circ(e[2][0], e[2][1], 22, c.skin, true);
    if (c.bangles) seg2(lerp(e[1][0], e[2][0], 0.8) - 12, lerp(e[1][1], e[2][1], 0.8), lerp(e[1][0], e[2][0], 0.8) + 12, lerp(e[1][1], e[2][1], 0.8), 10, P.gold);
    if (sd < 0) conch(e[2][0] - 10, e[2][1] - 30, -0.5, 0.75); else discus(e[2][0] + 6, e[2][1] - 70, 0.7, t);
  }
  // walking arm swing (opposite to legs) unless a pose is given
  const swing = walking ? Math.sin(ph) * (run ? 0.8 : 0.4) : 0;
  const armR = o.armR || [ARM.down[0] - swing, ARM.down[1] + (walking ? 0.3 : 0)], armL = o.armL || [-ARM.down[0] + swing, -ARM.down[1] - (walking ? 0.3 : 0)];
  const shR = [92, -322], shL = [-92, -322];
  const ar = limb(shR[0], shR[1], armR[0], armR[1], 158, 148), al = limb(shL[0], shL[1], armL[0], armL[1], 158, 148);
  // flowing angavastram ends behind the shoulders
  if (c.stole) { poly([[-80, -330], [-40, -330], [-90 - sway * 1.5, -40], [-150 - sway * 2, 40]], c.stoleDark || c.stole); }
  // back arm
  taper(al[0], al[1], 50, 40, c.shade); taper(al[1], al[2], 40, 30, c.shade);
  if (c.armband) circ(lerp(al[0][0], al[1][0], 0.4), lerp(al[0][1], al[1][1], 0.4), 22, P.goldDark, true);
  if (c.bangles) seg2(lerp(al[1][0], al[2][0], 0.82) - 14, lerp(al[1][1], al[2][1], 0.82), lerp(al[1][0], al[2][0], 0.82) + 14, lerp(al[1][1], al[2][1], 0.82), 12, P.goldDark);
  circ(al[2][0], al[2][1], 22, c.shade, true);
  if (o.holdL) o.holdL(al[2][0], al[2][1], -armL[0] - armL[1]);
  // legs + lower garment
  for (const { j, sd } of legs) {
    const knee = j[1], ank = j[2];
    if (!c.saree && !c.robe) { taper(j[0], knee, 74, 54, c.skin); taper(knee, ank, 54, 34, c.skin); }
    else if (c.robe) { taper(knee, ank, 50, 34, c.skin); }
    // foot pointing forward (screen right), anklet
    poly([[ank[0] - 22, ank[1] - 6], [ank[0] + 50, ank[1] + 10], [ank[0] + 52, ank[1] + 26], [ank[0] - 24, ank[1] + 26]], c.shade);
    if (c.anklet) seg2(ank[0] - 18, ank[1] - 12, ank[0] + 18, ank[1] - 12, 8, P.gold);
  }
  if (c.saree) {
    const sw = walking ? Math.sin(ph) * 30 : 0, hem = FEET - 10;
    poly([[-80, -50], [80, -50], [130 + sw, hem], [-125 + sw, hem]], c.saree);
    poly([[-125 + sw, hem - 30], [130 + sw, hem - 30], [130 + sw, hem], [-125 + sw, hem]], P.gold);
    for (let k = 0; k < 5; k++) seg2(-10 + k * 16, -10, -10 + k * 22 + sw * 0.8, hem - 34, 4, c.sareeDark);   // front pleats
  } else if (c.robe) {
    poly([[-85, -60], [85, -60], [150 + sway * 0.5, 330], [-150 + sway * 0.5, 330]], c.lower);
    poly([[-150 + sway * 0.5, 300], [150 + sway * 0.5, 300], [150 + sway * 0.5, 330], [-150 + sway * 0.5, 330]], c.lowerDark);
  } else {
    // dhoti: one draped cloth, full over the thighs, wrapped to mid-calf, pleated fold in front, gold border
    const bySd = (sd) => legs.find((l) => l.sd === sd).j, R = bySd(1), Lg = bySd(-1);
    const mid = (j) => [lerp(j[1][0], j[2][0], 0.45), lerp(j[1][1], j[2][1], 0.45)], mR = mid(R), mL = mid(Lg);
    const crotch = [(R[1][0] + Lg[1][0]) / 2, 230];
    poly([[-88, -60], [88, -60], [Math.max(R[1][0], Lg[1][0]) + 58, Math.min(R[1][1], Lg[1][1]) - 20], [mR[0] + 42, mR[1]], [mR[0] - 38, mR[1]], crotch, [mL[0] + 38, mL[1]], [mL[0] - 42, mL[1]], [Math.min(R[1][0], Lg[1][0]) - 58, Math.min(R[1][1], Lg[1][1]) - 20]], c.lower);
    band([mR[0] - 40, mR[1] - 4], [mR[0] + 40, mR[1] - 4], 10, c.border || P.gold); band([mL[0] - 40, mL[1] - 4], [mL[0] + 40, mL[1] - 4], 10, c.border || P.gold);
    poly([[-18, -40], [22, -40], [crotch[0] + 30 + sway * 0.4, 330], [crotch[0] - 24 + sway * 0.4, 340]], c.lowerDark);
    for (let k = 0; k < 3; k++) seg2(-6 + k * 10, -30, crotch[0] - 12 + k * 14 + sway * 0.4, 326, 3, c.lower);
    band([crotch[0] - 24 + sway * 0.4, 336], [crotch[0] + 30 + sway * 0.4, 326], 8, c.border || P.gold);
  }
  // torso: broad shoulders, tapering waist (bare chest for princes, blouse/robe otherwise)
  const torso = [[-100, -335], [100, -335], [92, -250], [62, -70], [-62, -70], [-92, -250]];
  poly(torso, c.top || c.skin);
  if (!c.top) { curve([[-60, -260], [-22, -230], [-4, -248]], 4, c.shade); curve([[60, -260], [22, -230], [4, -248]], 4, c.shade); seg2(0, -200, 0, -100, 3, c.shade); }
  if (c.saree) { poly([[-62, -150], [62, -150], [62, -70], [-62, -70]], c.skin); poly([[-100, -335], [100, -335], [92, -250], [70, -150], [-70, -150], [-92, -250]], c.blouse); poly([[20, -335], [100, -335], [96, -60], [40, -40], [-30, -60]], c.saree); seg2(30, -335, -32, -60, 10, P.gold); }
  if (c.armor) { poly([[-96, -330], [96, -330], [74, -170], [-74, -170]], P.gold); poly([[-74, -170], [74, -170], [66, -140], [-66, -140]], P.goldDark); circ(0, -250, 22, P.red, true); for (const sd of [-1, 1]) circ(sd * 50, -290, 10, '#2F8FC0'); }
  if (c.bark) { poly([[-62, -110], [62, -110], [64, -60], [-64, -60]], P.bark); }
  if (c.stole) { poly([[-100, -335], [-50, -338], [70, -90], [30, -70]], c.stole); seg2(-75, -336, 50, -80, 6, P.gold); }
  if (c.rudraksha) { arcS(0, -330, 80, 0.18 * Math.PI, 0.82 * Math.PI, 10, '#5A2A18'); arcS(0, -330, 95, 0.2 * Math.PI, 0.8 * Math.PI, 10, '#5A2A18'); }
  poly([[-66, -80], [66, -80], [70, -50], [-70, -50]], c.belt || P.gold);   // kamarband
  if (c.belt !== false && !c.plainBelt) for (let k = -2; k <= 2; k++) circ(k * 26, -65, 6, k % 2 ? P.red : '#2F8FC0');
  if (c.necklace) { arcS(0, -350, 62, 0.15 * Math.PI, 0.85 * Math.PI, 10, P.gold); arcS(0, -350, 84, 0.2 * Math.PI, 0.8 * Math.PI, 8, P.goldDark); circ(0, -268, 12, P.red, true); }
  if (c.hair === 'braid') for (let k = 0; k < 9; k++) { ellp(48 + k * 3, -350 + k * 24, 15 - k * 0.6, 15, k % 2 ? P.hairHi : P.hair, 0.3, true); }
  // neck + head
  poly([[-26, -380], [26, -380], [30, -330], [-30, -330]], c.shade);
  const kid = o.kid || 0;
  if (o.headTilt) { ctx.save(); ctx.translate(0, -340); ctx.rotate(o.headTilt); ctx.translate(0, 340); }
  head(o, c, 0, -428 - 22 * kid, 64 * (1 + 0.3 * kid));
  if (o.headTilt) ctx.restore();
  if (o.extraHeads) o.extraHeads();
  // front arm
  taper(ar[0], ar[1], 54, 42, c.skin); taper(ar[1], ar[2], 42, 31, c.skin);
  if (c.armband) circ(lerp(ar[0][0], ar[1][0], 0.4), lerp(ar[0][1], ar[1][1], 0.4), 24, P.gold, true);
  if (c.bangles) seg2(lerp(ar[1][0], ar[2][0], 0.82) - 15, lerp(ar[1][1], ar[2][1], 0.82), lerp(ar[1][0], ar[2][0], 0.82) + 15, lerp(ar[1][1], ar[2][1], 0.82), 12, P.gold);
  circ(ar[2][0], ar[2][1], 23, c.skin, true);
  if (o.holdR) o.holdR(ar[2][0], ar[2][1], armR[0] + armR[1]);
  ctx.restore();
}

// ---------- the cast ----------
// Exile years: Ram and Lakshman wear jata (matted-hair crowns) with rudraksha, dhoti and angavastram; Sita a saree.
export const RAM = { skin: P.ramSkin, shade: P.ramShade, lower: P.yellow, lowerDark: P.yellowDark, border: P.saffron, stole: P.saffron, stoleDark: P.saffronDark, hair: 'jata', tilak: true, earring: true, necklace: true, armband: true, bangles: true, anklet: true, quiver: true };
export const LAKSHMAN = { skin: P.lakSkin, shade: P.lakShade, lower: P.saffron, lowerDark: P.saffronDark, border: P.yellow, stole: P.yellow, stoleDark: P.yellowDark, hair: 'jata', tilak: true, earring: true, necklace: true, armband: true, bangles: true, anklet: true, quiver: true };
export const SITA = { skin: P.sitaSkin, shade: P.sitaShade, saree: P.sitaSaree, sareeDark: P.sitaSareeDark, blouse: P.sitaBlouse, hair: 'braid', bindi: true, earring: true, necklace: true, bangles: true, anklet: true, belt: false };
export const RAVAN = { skin: P.ravSkin, shade: P.ravShade, lower: P.ravRobe, lowerDark: P.ravRobeDark, border: P.gold, cape: '#8E1E2E', armor: true, hair: 'crown', mustache: P.hair, earring: true, armband: true, bangles: true, brow: -1, tenHeads: true };
export const KUMBHAKARNA = { ...RAVAN, skin: '#6F8F6A', shade: '#547252', lower: '#7A2F6A', lowerDark: '#551F4A', cape: null, armor: false, tenHeads: false, brow: 0, necklace: true };   // Ravan's giant brother (fm05); one head
export const SAGE = { skin: '#D2A07A', shade: '#B5845F', lower: P.saffron, lowerDark: P.saffronDark, robe: true, top: P.saffron, stole: P.saffronDark, hair: 'jata', hairCol: '#E8E4DC', beads: '#5A2A18', beard: '#EDEAE4', brow: '#EDEAE4', tripundra: true, rudraksha: true, belt: P.saffronDark };
export const HANUMAN = { skin: P.hanSkin, shade: P.hanShade, muzzle: P.hanFace, lower: P.red, lowerDark: '#931E2C', border: P.gold, stole: P.yellow, stoleDark: P.yellowDark, hair: 'hcrown', earring: true, necklace: true, armband: true, bangles: true, tail: true };

/** draw a named character, adding their own props (quiver, ten heads) automatically */
export function hero(c, o) {
  const opts = { brow: c.brow === -1 ? -1 : 0, ...o };
  if (c.quiver && !o.noQuiver) { const prev = o.back; opts.back = () => { quiver(-70, -320, -0.35); prev && prev(); }; }
  if (c.faces3) opts.extraHeads = () => sideFaces(o.t || 0, o.heads ?? 1, opts, c);
  if (c.tenHeads) opts.extraHeads = () => tenHeads(o.t || 0, o.heads ?? 1, opts);
  person(opts, c);
}

function tenHeads(t, k, o) {   // 9 extra crowned heads (4 left, 5 right) fanning out behind the main head
  const order = [-4, 5, -3, 4, -2, 3, -1, 2, 1];
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5);
  for (const i of o.nHeads ? order.slice(10 - o.nHeads) : order) {   // nHeads 1..10: how many heads show (Ravan's offering)
    const d = Math.abs(i), sd = Math.sign(i), r = 60 * (1 - d * 0.05);
    head({ eyes: 'angry', mouth: i % 2 ? 'frown' : 'grin', brow: -1, look: sd * 0.6 }, RAVAN, sd * (d * 92 - (sd > 0 ? 46 : 0)) * k, -428 + d * 12 + Math.sin(t * 3 + i) * 3, r);
  }
  ctx.restore();
  head({ eyes: o.eyes || 'angry', mouth: o.mouth || 'grin', brow: -1, look: o.look || 0 }, RAVAN, 0, -428, 64);
}

// ---------- props ----------
export function quiver(x, y, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  for (let k = 0; k < 3; k++) { seg2(-14 + k * 14, 0, -14 + k * 14, -70, 6, '#8A5A2B'); poly([[-24 + k * 14, -70], [-4 + k * 14, -70], [-14 + k * 14, -95]], P.red); }
  poly([[-34, -10], [34, -10], [26, 200], [-26, 200]], '#8A5A2B'); poly([[-34, -10], [34, -10], [32, 14], [-32, 14]], P.gold);
  ctx.restore();
}
export function bow(x, y, rot = 0, s = 1, pull = 0) {   // centre grip at x, y; pull 0..1 draws the string back
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(0, -230); ctx.quadraticCurveTo(110, 0, 0, 230); ctx.lineWidth = 18; ctx.strokeStyle = '#8A5A2B'; ctx.lineCap = 'round'; ctx.stroke();
  for (const e of [-1, 1]) circ(0, e * 230, 12, P.gold);
  rect(-8, -26, 30, 52, P.gold);
  path3([0, -230], [-pull * 120, 0], [0, 230], 4, '#F4EDE0');
  ctx.restore();
}
function rect(x, y, w, h, fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
export function arrow(x, y, rot = 0, s = 1, glow = 0) {   // tip at x, y pointing along rot
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (glow) { ctx.globalAlpha = glow * 0.5; seg2(-260, 0, 0, 0, 34, P.goldLight); ctx.globalAlpha = 1; }
  seg2(-260, 0, -20, 0, 9, '#8A5A2B'); poly([[0, 0], [-46, -18], [-38, 0], [-46, 18]], P.gold);
  poly([[-260, 0], [-225, -22], [-205, -22], [-238, 0], [-205, 22], [-225, 22]], P.red);
  ctx.restore();
}
export function bowl(x, y, s = 1, food = true) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (food) { circ(-14, -18, 20, '#F4EDE0'); circ(12, -20, 18, '#F7C531'); circ(0, -30, 16, '#E8742C'); }
  ctx.beginPath(); ctx.arc(0, -8, 52, 0, Math.PI); ctx.closePath(); ctx.fillStyle = '#B8742F'; ctx.fill(); seg2(-52, -8, 52, -8, 8, '#D9934A');
  ctx.restore();
}
export function staff(x, y, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); seg2(0, -330, 0, 320, 16, '#8A5A2B'); circ(0, -330, 18, P.goldDark); ctx.restore(); }
export function kamandal(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ellp(0, 40, 50, 44, '#B8742F'); rect(-14, -10, 28, 20, '#B8742F'); arcS(0, 0, 40, Math.PI, 2 * Math.PI, 7, '#8A5A2B'); ctx.restore(); }
export function mace(x, y, rot = 0, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); seg2(0, 40, 0, -200, 20, P.goldDark); circ(0, -260, 80, P.gold); circ(-24, -284, 22, P.goldLight); poly([[-12, -340], [12, -340], [0, -372]], P.goldDark); ctx.restore(); }

// ---------- creatures ----------
/** the golden deer (Maricha in disguise), side view facing right; gallop = phase or null; evil 0..1 turns the eyes red */
export function deer(x, y, s = 1, gallop = null, t = 0, evil = 0, flip = false) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const g = gallop ?? 0, run = gallop != null;
  const gold = '#F0B53A', goldD = '#CF9024', goldL = '#FFD978';
  const leg = (bx, by, ph, back) => {
    const front = bx > 0, a1 = run ? Math.sin(ph) * 0.7 : (front ? -0.08 : 0.22), a2 = run ? (back ? 1 : -1) * Math.max(0, Math.sin(ph + 1)) * 0.9 : (front ? 0.05 : -0.42);
    const p = limb(bx, by, a1, a2, 120, 115); path3(p[0], p[1], p[2], 20, back ? goldD : gold); ellp(p[2][0] + 6, p[2][1] + 4, 13, 8, '#3A2A20');
  };
  const by = run ? Math.sin(g * 2) * 10 : 0;
  ctx.translate(0, by);
  leg(-95, 20, g + 2.2, true); leg(80, 20, g + 0.6, true);
  // tail
  poly([[-150, -40], [-200, -75], [-178, -20]], goldL);
  ellp(0, 0, 160, 70, gold);
  ellp(20, 34, 105, 26, goldL);
  // gem spots
  const spots = [[-70, -30], [-20, -40], [30, -25], [80, -38], [-100, 0], [50, 5], [-40, 5]];
  spots.forEach(([sx, sy], i) => { circ(sx, sy, 11, i % 3 === 0 ? '#E64F6A' : i % 3 === 1 ? '#4FD1E8' : '#FFFFFF'); });
  leg(-75, 30, g + 3.6, false); leg(100, 30, g + 1.8, false);
  // neck + head
  poly([[90, -30], [140, -60], [190, -170], [150, -190], [100, -90], [60, -50]], gold);
  ctx.save(); ctx.translate(178, -190); ctx.rotate(0.25);
  ellp(0, 0, 58, 38, gold); ellp(48, 12, 26, 20, goldL); circ(66, 8, 8, '#3A2A20');
  for (const sd of [-1, 1]) { ellp(-26, -36 + sd * 4, 12, 30, goldD, -0.6 + sd * 0.25); }
  // antlers
  for (const sd of [0, 1]) { const ox = -6 + sd * 18; path3([ox, -30], [ox - 10, -120], [ox - 40, -170], 9, goldL); seg2(ox - 8, -85, ox + 30, -125, 8, goldL); seg2(ox - 22, -140, ox - 56, -150, 7, goldL); }
  // eye
  circ(10, -6, 11, evil > 0.5 ? P.eyeRed : '#2A1A14'); circ(14, -10, 4, P.white);
  if (evil > 0) { ctx.globalAlpha = evil * 0.6; circ(10, -6, 26 * evil, P.eyeRed); ctx.globalAlpha = 1; }
  ctx.restore();
  ctx.restore();
}

/** Maricha's true shadow form rising behind the deer: horned silhouette with red eyes */
export function demonShadow(x, y, s = 1, a = 1, t = 0) {
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = a;
  const col = '#2B1238', wob = Math.sin(t * 4) * 6;
  poly([[-260, 400], [-230, 40], [-150, -120], [-100, -260], [-150, -420], [-60, -320], [0, -340], [60, -320], [150, -420], [100, -260], [150, -120], [230, 40], [260, 400]].map(([px, py]) => [px + (py < 0 ? wob : 0), py]), col);
  for (const sd of [-1, 1]) { ellp(sd * 42, -230, 26, 12, P.eyeRed, sd * 0.3); }
  poly([[-50, -150], [50, -150], [30, -130], [16, -142], [0, -128], [-16, -142], [-30, -130]], P.eyeRed);
  ctx.restore();
}

/** Jatayu, the old king of vultures. Facing right. flap 0..1 wing angle; crown on his head. */
export function jatayu(x, y, s = 1, flap = 0.5, t = 0, flip = false, eyes = 'n') {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const brown = '#7A4A2A', brownD = '#5E3820', brownL = '#9C6638', cream = '#F1E6D2';
  const wing = (sd) => {   // sd -1 back wing, 1 front wing
    const up = lerp(-1.1, 0.5, flap);
    ctx.save(); ctx.translate(-10, -40); ctx.rotate(up * (sd > 0 ? 1 : 0.85));
    const c1 = sd > 0 ? brown : brownD;
    poly([[0, 0], [-90, -60], [-330, -40], [-430, 10], [-330, 30], [-360, 60], [-250, 60], [-260, 90], [-150, 70], [-40, 50]], c1);
    for (let k = 0; k < 5; k++) poly([[-200 - k * 45, 20], [-240 - k * 45, 90 + (k % 2) * 10], [-210 - k * 45, 40]], sd > 0 ? brownD : '#4A2C18');
    ctx.restore();
  };
  wing(-1);
  ellp(0, 0, 150, 85, brown); ellp(30, 30, 100, 45, brownL);
  poly([[-130, -10], [-250, 40], [-240, 70], [-130, 40]], brownD);   // tail
  // legs
  for (const sd of [-1, 1]) { seg2(20 + sd * 30, 70, 20 + sd * 38, 150, 14, '#E2B33C'); for (let k = -1; k <= 1; k++) seg2(20 + sd * 38, 150, 20 + sd * 38 + k * 20 + 14, 170, 8, '#E2B33C'); }
  wing(1);
  // ruff + neck + head
  ellp(110, -40, 60, 52, cream);
  ellp(165, -100, 52, 46, cream);
  poly([[205, -112], [262, -96], [250, -60], [228, -76], [205, -80]], '#E2B33C');
  poly([[250, -60], [262, -96], [268, -66]], '#B8862A');
  crown(160, -128, 28);
  if (eyes === 'angry') { circ(190, -110, 11, '#2A1A14'); poly([[168, -132], [210, -122], [208, -112], [168, -120]], brownD); }
  else { circ(190, -110, 11, '#2A1A14'); circ(193, -113, 4, P.white); }
  ctx.restore();
}

/** Pushpak, Ravan's flying chariot. Draw chariotBack, then riders (standing at y - 40), then chariotFront. */
export function chariotBack(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sd of [-1, 1]) { seg2(sd * 230, -40, sd * 230, -470, 18, P.goldDark); }
  poly([[-280, -470], [280, -470], [200, -590], [0, -660], [-200, -590]], P.red);
  poly([[-280, -470], [280, -470], [270, -440], [-270, -440]], P.gold);
  circ(0, -670, 22, P.gold);
  ctx.restore();
}
export function chariotFront(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const fl = Math.sin(t * 9) * 0.25;
  for (const sd of [-1, 1]) {   // wings
    ctx.save(); ctx.translate(sd * 300, 60); ctx.scale(sd, 1); ctx.rotate(-0.25 + fl);
    poly([[0, 0], [160, -110], [320, -120], [250, -60], [330, -40], [220, 0], [270, 40], [120, 40]], '#F4EDE0');
    ctx.restore();
  }
  poly([[-330, -40], [330, -40], [270, 160], [-270, 160]], P.gold);
  poly([[-330, -40], [330, -40], [320, -10], [-320, -10]], P.goldDark);
  for (let k = -2; k <= 2; k++) circ(k * 110, 60, 26, k % 2 ? P.red : '#3FA7D6');
  poly([[330, -40], [420, -110], [440, -80], [360, 20]], P.goldDark);   // swan prow
  circ(430, -120, 30, P.gold); poly([[455, -125], [500, -112], [455, -105]], P.red);
  ctx.restore();
}

// =====================================================================================================
// EPISODES 1-3 CAST: sages, gods, kings, queens, princes, devas, fire being (all via hero(K.X, {...}))
// =====================================================================================================
const WHITE = '#F1EADB', WHITE_D = '#D6CBB2';
// Elderly sage of the first poem: white robe, ochre stole, long white beard (SAGE is saffron and dark-skinned)
export const VALMIKI = { skin: '#C98F66', shade: '#AB7350', lower: WHITE, lowerDark: WHITE_D, robe: true, top: WHITE, stole: '#D9A441', stoleDark: '#B3802A', hair: 'jata', hairCol: '#D8D3C8', beads: '#8A5A2B', beard: '#F2EFE8', brow: '#F2EFE8', tilak: true, rudraksha: true, belt: '#B3802A', plainBelt: true };
// Narada: pale blue-white robe, yellow stole, black jata and short dark beard, white tilak; carries a veena
export const NARADA = { skin: '#E2B48C', shade: '#C5946B', lower: '#E4EEF4', lowerDark: '#B3C4D0', robe: true, top: '#E4EEF4', stole: P.yellow, stoleDark: P.yellowDark, hair: 'jata', hairCol: '#2A1E1C', beads: '#8A5A2B', beard: '#3A2E2A', brow: '#2A1E1C', tilak: true, rudraksha: true, belt: P.yellowDark, plainBelt: true, bangles: true };
// Hunter (nishada): bare chest, brown dhoti, red head-band with feather, quiver, thick moustache
export const HUNTER = { skin: '#8A5A3C', shade: '#6E4630', lower: '#6B4A2A', lowerDark: '#4E3420', border: '#3A2A1C', hair: 'short', hairCol: '#1E1416', mustache: '#1E1416', band: '#B8323E', belt: '#4A3220', plainBelt: true, armband: true, quiver: true };
// Brahma the creator: red-gold skin, white beard, small crown, three extra faces fanned out (not four), rudraksha
export const BRAHMA = { skin: '#E0894A', shade: '#C26F36', lower: WHITE, lowerDark: WHITE_D, border: P.gold, stole: '#E8742C', stoleDark: '#BF5A1C', hair: 'hcrown', hairCol: '#EDEAE4', beard: '#F2EFE8', brow: '#EDEAE4', earring: true, necklace: true, armband: true, bangles: true, rudraksha: true, faces3: true };
// Vishnu: deep blue, tall crown, yellow lower cloth, vaishnava tilak, four arms (conch + discus raised)
export const VISHNU = { skin: '#3567C9', shade: '#2A52A4', lower: '#F2C230', lowerDark: '#C9961A', border: P.red, stole: '#F2C230', stoleDark: '#C9961A', hair: 'crown', tilak: true, earring: true, necklace: true, armband: true, bangles: true, anklet: true, fourArms: true };
// King Dasharatha: older, crown, grey beard and moustache, deep red dhoti with gold border, gold stole
export const DASHARATHA = { skin: '#D49C74', shade: '#B8805C', lower: '#9E2A2B', lowerDark: '#751C1F', border: P.gold, stole: P.gold, stoleDark: P.goldDark, hair: 'crown', hairCol: '#B8B4AC', beard: '#CFCBC3', mustache: '#CFCBC3', brow: '#CFCBC3', tilak: true, earring: true, necklace: true, armband: true, bangles: true, anklet: true };
// Three queens (SITA body, tiara, own saree colours)
const QUEEN = { ...SITA, hair: 'tiara', tilak: false, bindi: true };
export const KAUSALYA = { ...QUEEN, skin: '#EBBE96', shade: '#D0A07A', saree: '#E8A12E', sareeDark: '#B87A1C', blouse: '#8E2230' };
export const SUMITRA = { ...QUEEN, skin: '#E6B48A', shade: '#C99670', saree: '#2B7BA8', sareeDark: '#1E5A80', blouse: '#F2D28A' };
export const KAIKEYI = { ...QUEEN, skin: '#E9BB92', shade: '#CD9C74', saree: '#9B2C6E', sareeDark: '#701E50', blouse: '#2F6E5A' };
// Vishwamitra: fierce sage, dark beard and brows, burnt-saffron robe
export const VISHWAMITRA = { skin: '#A9744C', shade: '#8C5D3B', lower: '#C9561C', lowerDark: '#9C3E10', robe: true, top: '#C9561C', stole: '#7A2A10', stoleDark: '#5A1E0C', hair: 'jata', hairCol: '#1E1416', beads: '#5A2A18', beard: '#2A2020', brow: '#1E1416', tripundra: true, rudraksha: true, belt: '#5A1E0C', plainBelt: true };
// Rishyashringa: young sage, no beard, cream robe, green stole, small deer-horn on his head
export const RISHYASHRINGA = { skin: '#E4B48C', shade: '#C99870', lower: '#F1E6C8', lowerDark: '#D2C49A', robe: true, top: '#F1E6C8', stole: '#4E9A6A', stoleDark: '#35774E', hair: 'jata', hairCol: '#1E1416', beads: '#5A2A18', horn: true, tripundra: true, rudraksha: true, bangles: true, belt: '#35774E', plainBelt: true };
// The four princes (drawn with {kid: 1} at s ~0.55): small crowns instead of exile jata
export const PRINCE_RAM = { ...RAM, hair: 'hcrown', quiver: false };
export const PRINCE_LAKSHMAN = { ...LAKSHMAN, hair: 'hcrown', quiver: false };
export const BHARAT = { skin: '#DCA97E', shade: '#BF8C62', lower: '#2F8A5A', lowerDark: '#1F6A42', border: P.gold, stole: P.red, stoleDark: '#931E2C', hair: 'hcrown', tilak: true, earring: true, necklace: true, armband: true, bangles: true, anklet: true };
export const SHATRUGHNA = { skin: '#E8BC92', shade: '#CB9E74', lower: '#7A3A9A', lowerDark: '#582A70', border: P.gold, stole: P.yellow, stoleDark: P.yellowDark, hair: 'hcrown', tilak: true, earring: true, necklace: true, armband: true, bangles: true, anklet: true };
// Devas: generic crowned gods in varied colours (Indra, Agni, Varuna, Vayu, Kubera)
const DEVA = { hair: 'crown', earring: true, necklace: true, armband: true, bangles: true, border: P.gold, tilak: true };
export const INDRA = { ...DEVA, skin: '#E3B08A', shade: '#C7926C', lower: '#7A3A9A', lowerDark: '#582A70', stole: '#2F8FC0', stoleDark: '#206890' };
export const AGNI = { ...DEVA, skin: '#E4663A', shade: '#C24A22', lower: '#F2B632', lowerDark: '#C9961A', stole: P.red, stoleDark: '#931E2C' };
export const VARUNA = { ...DEVA, skin: '#4FA8B8', shade: '#3A8898', lower: '#2B6A9A', lowerDark: '#1E4E74', stole: '#F4EDE0', stoleDark: '#C9C2B5' };
export const VAYU = { ...DEVA, skin: '#9FB4C8', shade: '#8097AE', lower: '#E9F0F4', lowerDark: '#B3C4D0', stole: '#6FBF9A', stoleDark: '#4A9A78' };
export const KUBERA = { ...DEVA, skin: '#D8B060', shade: '#BA9244', lower: '#2F8A5A', lowerDark: '#1F6A42', stole: P.gold, stoleDark: P.goldDark };
export const DEVAS = [INDRA, AGNI, VARUNA, VAYU, KUBERA];
// Fire being (Agni's blazing messenger from the sacrificial fire): glowing orange body, flame crown; use fireBeing()
export const FIRE_BEING = { skin: '#FF9A2E', shade: '#E8691A', lower: '#FF6A22', lowerDark: '#D9480F', border: '#FFE08A', stole: '#FFD43B', stoleDark: '#FF9A2E', hair: 'crown', earring: true, necklace: true, armband: true, bangles: true, anklet: true, mustache: '#B83A10' };

/** Brahma's three extra faces: two on the left, one on the right, slightly smaller, behind the main face */
function sideFaces(t, k, o, c) {
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5);
  // Brahma: four faces, three seen from the front; side faces turn outward and overlap the main head (shared neck)
  poly([[-70, -380], [70, -380], [56, -330], [-56, -330]], c.shade);
  const spec = [[-1, 74, 0.9], [1, 74, 0.9]];
  for (const [sd, dx, sc] of spec) {
    const r = 62 * sc;
    head({ eyes: 'n', mouth: 'flat', brow: 0, look: sd * 0.9 }, c, sd * dx * k, -428 + 8 + Math.sin(t * 2 + dx) * 2, r);
  }
  ctx.restore();
  head({ eyes: o.eyes || 'n', mouth: o.mouth || 'smile', brow: o.brow || 0, look: o.look || 0 }, c, 0, -428, 64);
}

/** Group of devas (gods) in a row, hands folded or raised; k scales the gaps. x = centre, y = ground line. */
export function devaRow(x, y, s, t, o = {}) {
  const n = o.n ?? 5, gap = o.gap ?? 210 * s;
  for (let i = 0; i < n; i++) {
    const c = DEVAS[i % DEVAS.length], dx = (i - (n - 1) / 2) * gap, up = o.raise ? armMix(ARM.up, [2.1, 0.7], 0.5 + 0.5 * Math.sin(t * 3 + i)) : ARM.chest;
    hero(c, { x: x + dx, y: y - FEET * s - (i % 2 ? 24 : 0), s: s * (i % 2 ? 0.94 : 1), t: t + i, armR: up, armL: mirror(up), eyes: o.eyes || 'sad', mouth: o.mouth || 'frown', look: o.look ?? (dx < 0 ? 0.5 : -0.5), brow: o.brow ?? 0.6 });
  }
}

// ---------- new props ----------
export function veena(x, y, rot = 0, s = 1) {   // x, y = where the left hand grips the neck; held upright
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  seg2(0, -300, 0, 230, 22, P.ink); seg2(0, -300, 0, 230, 14, '#8A5A2B');
  ellp(0, 230, 78, 64, '#B8742F', 0, true); ellp(0, 230, 30, 24, '#6B3E1A'); ellp(0, -250, 56, 46, '#B8742F', 0, true);
  poly([[-16, -300], [16, -300], [10, -350], [-16, -370], [-34, -350], [-18, -330]], P.goldDark);   // scroll end
  for (const px of [-10, 10]) seg2(px, -230, px, 150, 2.5, '#F4EDE0');
  seg2(0, -230, 0, 150, 2.5, '#F4EDE0');
  for (let k = 0; k < 5; k++) seg2(-14, -230 + k * 60, 14, -230 + k * 60, 5, P.gold);   // frets
  circ(0, 150, 10, P.gold);
  ctx.restore();
}
export function lotus(x, y, s = 1, rot = 0, open = 1) {   // base of the flower at x, y
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  const petal = (a, len, col) => { ctx.save(); ctx.rotate(a * open); poly([[0, 0], [-30, -len * 0.45], [0, -len], [30, -len * 0.45]], col); seg2(0, -8, 0, -len * 0.7, 3, '#F9B5C8'); ctx.restore(); };
  for (const a of [-1.15, 1.15]) petal(a, 120, '#E8789C');
  for (const a of [-0.7, 0.7]) petal(a, 140, '#F08FAE');
  for (const a of [-0.3, 0.3]) petal(a, 150, '#F6A6BF');
  petal(0, 160, '#FBC3D3');
  poly([[-26, 4], [26, 4], [14, 22], [-14, 22]], '#4E9A6A');
  ctx.restore();
}
export function conch(x, y, rot = 0, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  poly([[-70, 20], [-30, -50], [40, -70], [90, -20], [60, 50], [-10, 62]], '#F7EFE0');
  poly([[40, -70], [100, -110], [92, -40], [90, -20]], '#EBDDC4');   // spire
  poly([[-70, 20], [-100, 36], [-92, 8]], '#EBDDC4');
  ctx.beginPath(); ctx.moveTo(-20, 52); ctx.quadraticCurveTo(10, 10, -30, -34); ctx.moveTo(10, 48); ctx.quadraticCurveTo(40, 0, 10, -52); ctx.moveTo(44, 38); ctx.quadraticCurveTo(66, -4, 52, -44); ctx.lineWidth = 4; ctx.strokeStyle = '#C9B48A'; ctx.stroke();
  ellp(-76, 16, 14, 22, '#E8789C', -0.3, true);
  ctx.restore();
}
export function discus(x, y, s = 1, t = 0, aura = 1) {   // Sudarshana chakra, spinning
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (aura) glow(0, 0, 150, '#FFE08A', 0.45 * aura);
  ctx.rotate(t * 5);
  circ(0, 0, 92, P.gold, true); circ(0, 0, 70, P.goldDark); circ(0, 0, 58, '#FFF1B8');
  for (let k = 0; k < 12; k++) { ctx.save(); ctx.rotate(k * TAU / 12); poly([[-9, -88], [9, -88], [0, -122]], P.gold); ctx.restore(); }
  for (let k = 0; k < 6; k++) { ctx.save(); ctx.rotate(k * TAU / 6); seg2(0, 0, 0, -58, 5, P.goldDark); ctx.restore(); }
  circ(0, 0, 16, P.red, true);
  ctx.restore();
}
/** golden pot of payasam (sacred sweet rice), with a lid; glow 0..1 adds a halo and steam */
export function pot(x, y, s = 1, glowA = 0, t = 0) {   // base centre at x, y
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (glowA > 0) glow(0, -90, 230, '#FFE08A', 0.55 * glowA);
  ellp(0, -92, 98, 90, P.gold, 0, true);
  ellp(-34, -118, 22, 44, P.goldLight, 0.3);
  poly([[-58, -2], [58, -2], [46, 12], [-46, 12]], P.goldDark);
  poly([[-48, -168], [48, -168], [40, -196], [-40, -196]], P.goldDark);
  ellp(0, -204, 62, 18, P.gold, 0, true);
  circ(0, -232, 16, P.goldLight, true);
  seg2(-70, -120, 70, -120, 6, P.goldDark);
  for (let k = -2; k <= 2; k++) circ(k * 28, -120, 7, k % 2 ? P.red : '#2F8FC0');
  if (glowA > 0.2) for (let k = 0; k < 3; k++) { const ph = (t * 0.7 + k / 3) % 1; ctx.globalAlpha = (1 - ph) * 0.5 * glowA; ellp((k - 1) * 40 + Math.sin(t * 3 + k) * 10, -250 - ph * 180, 20 + ph * 24, 28 + ph * 20, '#FFF8E0'); ctx.globalAlpha = 1; }
  ctx.restore();
}
/** one swaddled baby: bundle (cloth colour col) with a small face and tuft; base centre at x, y */
export function baby(x, y, s = 1, col = '#E8742C', skin = '#E8BC92', t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2) * 0.02);
  ellp(0, -50, 62, 84, col, 0, true);
  poly([[-58, -70], [58, -70], [54, -50], [-54, -50]], P.gold);
  for (let k = 0; k < 3; k++) seg2(-40, -30 + k * 18, 40, -42 + k * 18, 4, 'rgba(0,0,0,0.18)');
  circ(0, -150, 44, skin, true);
  ctx.beginPath(); ctx.arc(0, -158, 44, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 12; ctx.strokeStyle = P.hair; ctx.stroke();
  arcS(-16, -148, 8, 0.15 * Math.PI, 0.85 * Math.PI, 4, P.ink); arcS(16, -148, 8, 0.15 * Math.PI, 0.85 * Math.PI, 4, P.ink);
  arcS(0, -128, 9, 0.2 * Math.PI, 0.8 * Math.PI, 3, P.lip);
  circ(-26, -134, 7, 'rgba(229,90,110,0.35)'); circ(26, -134, 7, 'rgba(229,90,110,0.35)');
  ctx.restore();
}
/** wooden cradle (palna) with up to four swaddled babies; rock = angle (rad) */
export function cradle(x, y, s = 1, t = 0, kids = null) {   // base centre at x, y
  const babies = kids || [['#2F6EC4', '#4E7FC0'], ['#E8742C', '#E6B48A'], ['#2F8A5A', '#DCA97E'], ['#7A3A9A', '#E8BC92']];
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(Math.sin(t * 2.2) * 0.04);
  for (const sd of [-1, 1]) { poly([[sd * 330 - 14, -300], [sd * 330 + 14, -300], [sd * 370 + 10, 0], [sd * 370 - 10, 0]], '#8A5A2B'); circ(sd * 330, -310, 16, P.gold, true); }
  seg2(-330, -304, 330, -304, 16, '#8A5A2B');
  babies.forEach(([col, skin], i) => baby(-225 + i * 150, -100, 0.82, col, skin, t + i));
  poly([[-340, -170], [340, -170], [290, -40], [-290, -40]], '#B8742F');
  poly([[-340, -170], [340, -170], [336, -140], [-336, -140]], P.goldDark);
  for (let k = -5; k <= 5; k++) circ(k * 58, -155, 8, k % 2 ? P.red : P.goldLight);
  poly([[-290, -40], [290, -40], [260, 24], [-260, 24]], '#8A5A2B');
  ctx.restore();
}

// ---------- new creatures ----------
/** krauncha (crane) in side view facing right. o: { flip, pose:'stand'|'fly', flap:0..1, fall:0..1, t, call } */
export function crane(x, y, s = 1, o = {}) {   // x, y = centre of the body
  const { flip = false, pose = 'stand', flap = 0, fall = 0, t = 0 } = o;
  const white = '#FBF8F2', shade = '#DAD4C8', dark = '#2A2A30';
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s); ctx.rotate(fall * 1.35);
  const fly = pose === 'fly', bob = pose === 'stand' ? Math.sin(t * 5) * 4 * (flap + 0.2) : 0;
  ctx.translate(0, bob);
  // legs
  if (fly) { seg2(-20, 50, -150, 80, 9, dark); seg2(-30, 56, -165, 100, 9, dark); }
  else for (const [lx, d] of [[-14, 0], [22, 1]]) { const kx = lx + (d ? 12 : -8), spread = fall * 90; path3([lx, 50], [kx, 120], [lx + (d ? 20 + spread : -18 - spread), 190 - fall * 40], 9, dark); seg2(lx + (d ? 20 + spread : -18 - spread), 190 - fall * 40, lx + (d ? 42 + spread : -40 - spread), 194 - fall * 40, 8, dark); }
  // far wing
  const wing = (a, col) => {   // curved leading edge, layered coverts, separated black primaries that spread with the flap
    ctx.save(); ctx.translate(-8, -26); ctx.rotate(a);
    const fan = 0.06 + Math.abs(Math.sin(a)) * 0.08;
    for (let k = 0; k < 5; k++) { ctx.save(); ctx.translate(-215 - k * 14, 6 + k * 6); ctx.rotate(-0.25 + k * fan); ctx.beginPath(); ctx.ellipse(-60, 0, 70, 13, 0, 0, TAU); ctx.fillStyle = dark; ctx.fill(); ink(3); ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-60, -60, -170, -70, -250, -30); ctx.bezierCurveTo(-230, 10, -200, 34, -150, 40); ctx.bezierCurveTo(-100, 44, -40, 34, 0, 20); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ink();
    for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-40 - k * 50, 26 - k * 2); ctx.quadraticCurveTo(-70 - k * 50, 10, -60 - k * 50, -20 - k * 6); ctx.lineWidth = 3; ctx.strokeStyle = shade; ctx.stroke(); }
    ctx.restore();
  };
  const spread = fly ? 1 : flap;
  const wa = fall > 0 ? lerp(-0.6, 1.5, fall) : lerp(-1.35, 0.55, flap) * (fly ? 1 : 1);
  if (spread > 0.04 || fall > 0) wing(wa * 0.9, shade);
  // tail + body
  poly([[-100, -10], [-190, 10], [-176, 46], [-90, 40]], dark);
  ellp(0, 6, 112, 58, white, 0, true);
  if (spread <= 0.04 && fall === 0) { poly([[-70, -4], [40, -8], [-10, 30], [-110, 24]], shade); poly([[-110, 24], [-170, 14], [-80, 40]], dark, false); }
  // neck + head
  ctx.beginPath(); ctx.moveTo(70, -20); ctx.bezierCurveTo(130, -60, 70, -130, 96, -190); ctx.lineWidth = 34; ctx.strokeStyle = P.ink; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(70, -20); ctx.bezierCurveTo(130, -60, 70, -130, 96, -190); ctx.lineWidth = 26; ctx.strokeStyle = white; ctx.stroke();
  ellp(104, -204, 34, 27, white, 0, true); ellp(96, -226, 22, 9, P.red, 0.1);
  poly([[128, -214], [232, -196], [128, -190]], '#E8A33A');
  circ(112, -208, 6, P.ink); circ(114, -210, 2, P.white);
  if (o.call) { seg2(128, -200, 232, -196, 3, '#B8742F'); }
  if (spread > 0.04 || fall > 0) wing(wa, white);
  ctx.restore();
}

/** Shesha, the serpent bed: stacked silver coils with a five-hooded cobra rising on the left. width ~940 at s=1, base at y */
export function shesha(x, y, s = 1, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const cols = ['#E8EEF4', '#C8D4E4'];
  for (let i = 0; i < 3; i++) { const w = 960 - i * 60, yy = -i * 62; rrp(-w / 2, yy - 70, w, 70, 35, cols[i % 2]); for (let k = 0; k < 14; k++) arcS(-w / 2 + 50 + k * ((w - 100) / 13), yy - 35, 20, 0.1 * Math.PI, 0.9 * Math.PI, 3, '#9FB0C8'); }
  // five cobra hoods fanned out on the left: flared hood, spectacle mark, small face with red eyes
  const hx = -420, hy = -150;
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.46, sw = Math.sin(t * 1.6 + i) * 0.03, col = i % 2 ? '#C8D4E4' : '#E8EEF4';
    ctx.save(); ctx.translate(hx, hy); ctx.rotate(a + sw);
    poly([[-22, 40], [22, 40], [18, -120], [-18, -120]], col);
    ctx.beginPath(); ctx.moveTo(0, -110); ctx.bezierCurveTo(-110, -150, -90, -300, 0, -300); ctx.bezierCurveTo(90, -300, 110, -150, 0, -110); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ink();
    arcS(-20, -215, 20, Math.PI * 0.9, Math.PI * 2.1, 5, '#7F93B3'); arcS(20, -215, 20, Math.PI * 0.9, Math.PI * 2.1, 5, '#7F93B3');
    ellp(0, -150, 32, 38, col, 0, true); circ(-13, -156, 6, P.red); circ(13, -156, 6, P.red); circ(-13, -156, 2.4, P.ink); circ(13, -156, 2.4, P.ink);
    ctx.restore();
  }
  ctx.restore();
}
function rrp(x, y, w, h, r, fill) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); ink(); }

/** Vishnu reclining on Shesha in the milky ocean (composite). x, y = middle of the coil's base. */
export function vishnuOnShesha(x, y, s = 1, t = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  shesha(0, 0, 1, t);
  ctx.save(); ctx.translate(40, -215 + Math.sin(t * 1.4) * 4); ctx.rotate(-Math.PI / 2);
  hero({ ...VISHNU, fourArms: false }, { x: 0, y: 0, s: 0.82, t, headTilt: Math.PI / 2 * 0.92, armR: [0.15, 0.1], armL: [-0.2, -0.1], eyes: o.eyes || 'closed', mouth: o.mouth || 'smile', look: 0, noQuiver: true });
  ctx.restore();
  conch(-300, -150, 0.3, 0.55); discus(-120, -135, 0.35, t);   // his conch and discus resting on the coil
  ctx.restore();
}

/** a fiery messenger rising from the sacrificial fire: glow + flame tongues around a body (hero FIRE_BEING). */
export function fireBeing(x, y, s = 1, t = 0, o = {}) {   // y = feet ground line
  const k = o.k ?? 1;
  glow(x, y - 260 * s, 420 * s * k, '#FF9A2E', 0.55);
  glow(x, y - 300 * s, 240 * s * k, '#FFE08A', 0.5);
  flames(x, y - 40 * s, 360 * s, 520 * s * k, t, 0.8);
  hero(FIRE_BEING, { x, y: y - FEET * s, s, t, armR: o.armR || [1.2, 0.5], armL: o.armL || [-0.4, -0.3], holdR: o.pot === false ? null : (hx, hy) => pot(hx, hy + 90, 0.55, 1, t), eyes: 'n', mouth: 'smile', look: 0.2, ...(o.hero || {}) });
  flames(x, y - 30 * s, 300 * s, 240 * s * k, t + 1.3, 0.55);
}
/** havan kund: stepped brick fire altar with logs and roaring flames. k 0..1 = fire strength. Base centre at x, y. */
export function havan(x, y, s = 1, t = 0, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  glow(0, -150, 420 * (0.5 + k * 0.6), '#FF8A2A', 0.4 * k);
  poly([[-300, 0], [300, 0], [250, -70], [-250, -70]], '#B5553A');
  poly([[-250, -70], [250, -70], [210, -130], [-210, -130]], '#C9694A');
  for (let i = 0; i < 6; i++) seg2(-270 + i * 108, -2, -222 + i * 90, -68, 3, '#8E3E28');
  poly([[-210, -130], [210, -130], [190, -150], [-190, -150]], '#3A1E14');
  for (const a of [-0.35, 0.35, 0]) { ctx.save(); ctx.translate(0, -146); ctx.rotate(a); seg2(-150, 0, 150, 0, 26, '#4A2A18'); seg2(-150, 0, 150, 0, 14, '#6B4226'); ctx.restore(); }
  if (k > 0) { flames(0, -140, 330, 520 * k, t, 1); flames(-60, -140, 200, 300 * k, t + 2, 0.8); flames(70, -140, 200, 340 * k, t + 4, 0.8); }
  ctx.restore();
}

// ── Episodes 4 to 14 cast (colour configs only; drawn by person()/hero(). Kit gaps are listed in episodes/NEW_ASSETS.md) ──
// Vashishtha: royal guru, white robe, long white beard
export const VASHISHTHA = { ...VALMIKI, skin: '#D7A47C', shade: '#BA8862', stole: '#E8742C', stoleDark: '#BF5A1C', belt: '#BF5A1C' };
// Demons (rakshasas): dark skin, horns, red eyes, fierce brows
const RAKSHASA = { lower: '#3A1E2E', lowerDark: '#26121E', border: '#B8323E', hair: 'short', hairCol: '#140A10', horn: true, armband: true, bangles: true, earring: true, brow: -1, eyeCol: '#E0302A', belt: '#26121E', plainBelt: true };
export const TATAKA = { ...RAKSHASA, skin: '#4A3A5A', shade: '#352844', lower: '#5A1A2A', lowerDark: '#3E1020', hairCol: '#2A1A20', necklace: true, anklet: true };   // giant demoness: draw at s 1.6-2.2 next to the princes
export const MARICHA = { ...RAKSHASA, skin: '#5A4A3A', shade: '#43352A', lower: '#7A5A1A', lowerDark: '#5A4010', mustache: '#140A10' };   // later the golden deer
export const SUBAHU = { ...RAKSHASA, skin: '#3A4A5A', shade: '#2A3644', lower: '#1E3A4A', lowerDark: '#122A36', mustache: '#140A10', armor: true };
// Shiva: blue-grey ash skin, matted hair holding the river, tiger-skin lower, snake necklace (drawn), third-eye tilak
export const SHIVA = { skin: '#8FA8C0', shade: '#7088A2', lower: '#C9862A', lowerDark: '#9A6418', border: '#3A2A1C', hair: 'jata', hairCol: '#2A1E1C', tripundra: true, rudraksha: true, armband: true, earring: true, beads: '#5A2A18', plainBelt: true, belt: '#3A2A1C' };
export const GANGA = { ...SITA, skin: '#E8D4C0', shade: '#CBB6A2', saree: '#E8F4FA', sareeDark: '#A8CCE0', blouse: '#2F8FC0', hair: 'tiara' };
export const BHAGIRATHA = { ...DASHARATHA, hairCol: '#1E1416', beard: '#2A2020', mustache: '#2A2020', brow: '#1E1416', lower: '#F1EADB', lowerDark: '#D6CBB2', stole: '#E8742C', stoleDark: '#BF5A1C' };   // king turned ascetic
export const GAUTAMA = { ...SAGE, skin: '#C8966E', shade: '#AA7A54', lower: WHITE, lowerDark: WHITE_D, top: WHITE, stole: '#6A8A4A', stoleDark: '#4E6A34' };
export const AHALYA = { ...SITA, skin: '#EAC6A2', shade: '#CDA884', saree: '#F1EADB', sareeDark: '#D6CBB2', blouse: '#6A8A4A', bindi: false, necklace: false };   // ascetic white saree
export const JANAKA = { ...DASHARATHA, skin: '#DCA680', shade: '#BF8A64', lower: '#F1EADB', lowerDark: '#D6CBB2', stole: '#2F8A5A', stoleDark: '#1F6A42', hairCol: '#2A2020', beard: '#3A2E2A', mustache: '#3A2E2A', brow: '#2A2020' };   // philosopher king, white and green
export const BRIDE_SITA = { ...SITA, saree: '#C8202E', sareeDark: '#961620', blouse: '#F2B632', hair: 'tiara' };
export const URMILA = { ...QUEEN, skin: '#E8BC92', shade: '#CB9E74', saree: '#E8742C', sareeDark: '#BF5A1C', blouse: '#2F6E5A' };
export const MANDAVI = { ...QUEEN, skin: '#E4B48C', shade: '#C79870', saree: '#2F8A5A', sareeDark: '#1F6A42', blouse: '#F2B632' };
export const SHRUTAKIRTI = { ...QUEEN, skin: '#EBC09A', shade: '#CEA27C', saree: '#7A3A9A', sareeDark: '#582A70', blouse: '#F2D28A' };
// Parashurama: towering warrior-sage, axe (parashu, drawn), saffron, fierce
export const PARASHURAMA = { ...SAGE, skin: '#C8865A', shade: '#AA6A40', lower: '#C9561C', lowerDark: '#9C3E10', top: '#C9561C', stole: '#7A2A10', stoleDark: '#5A1E0C', hairCol: '#1E1416', beard: '#2A2020', brow: '#1E1416', armband: true, bangles: true, quiver: true };
// Manthara: Kaikeyi's old maid, hunched (draw with headTilt and a bent pose), plain brown saree
export const MANTHARA = { ...SITA, skin: '#C9966E', shade: '#AC7A54', saree: '#6B4A2A', sareeDark: '#4E3420', blouse: '#3A2A1C', hair: 'braid', hairCol: '#9A948A', bindi: false, necklace: false, anklet: false };
// The princes as young men (ep10 onward): Ram/Lakshman keep their configs; brides above
export const KING_DASHARATHA_OLD = { ...DASHARATHA, skin: '#D0A07C', shade: '#B48462' };
