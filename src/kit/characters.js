// Reusable Ramayan cast in a classic Indian comic style: realistic proportions (~7.5 heads tall), ink outlines,
// period clothes (dhoti, angavastram, saree, crowns, jata), jewellery. Identical in every episode.
//
// person(o, c): the shared body. Local units: origin = hips, feet on y +470 (FEET), top of head ~ -500.
//   o = { x, y, s, flip, look(-1..1 turns the face), eyes:'n'|'wide'|'closed'|'angry'|'sad', mouth:'smile'|'flat'|'o'|'grin'|'frown'|'shout',
//         brow(-1 angry .. 1 raised), armL/armR: [shoulderAngle, elbowBend] (rad, 0 = hanging, + = towards screen right),
//         walk: phase (rad) or null, run: bool (lean + longer stride), holdR/holdL: (x, y, angle) => prop at the hand,
//         back: () => drawn behind the body, wind: 0..1 cloth flutter, t: time (cloth sway) }
// Named characters: RAM, LAKSHMAN, SITA, RAVAN (ten heads), SAGE (Ravan disguised), HANUMAN -> hero(K.RAM, {...})
import { ctx, clamp, lerp, TAU } from '../core/lib.js';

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
  // hair falling behind the head
  if (c.hair === 'braid') poly([[hx - r * 0.95, hy - r * 0.3], [hx - r * 1.0, hy + r * 1.0], [hx + r * 0.9, hy + r * 1.0], [hx + r * 0.95, hy - r * 0.3]], P.hair);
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
  if (c.belt !== false) for (let k = -2; k <= 2; k++) circ(k * 26, -65, 6, k % 2 ? P.red : '#2F8FC0');
  if (c.necklace) { arcS(0, -350, 62, 0.15 * Math.PI, 0.85 * Math.PI, 10, P.gold); arcS(0, -350, 84, 0.2 * Math.PI, 0.8 * Math.PI, 8, P.goldDark); circ(0, -268, 12, P.red, true); }
  if (c.hair === 'braid') for (let k = 0; k < 9; k++) { ellp(48 + k * 3, -350 + k * 24, 15 - k * 0.6, 15, k % 2 ? P.hairHi : P.hair, 0.3, true); }
  // neck + head
  poly([[-26, -380], [26, -380], [30, -330], [-30, -330]], c.shade);
  head(o, c, 0, -428, 64);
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
export const SAGE = { skin: '#D2A07A', shade: '#B5845F', lower: P.saffron, lowerDark: P.saffronDark, robe: true, top: P.saffron, stole: P.saffronDark, hair: 'jata', hairCol: '#E8E4DC', beads: '#5A2A18', beard: '#EDEAE4', brow: '#EDEAE4', tripundra: true, rudraksha: true, belt: P.saffronDark };
export const HANUMAN = { skin: P.hanSkin, shade: P.hanShade, muzzle: P.hanFace, lower: P.red, lowerDark: '#931E2C', border: P.gold, stole: P.yellow, stoleDark: P.yellowDark, hair: 'hcrown', earring: true, necklace: true, armband: true, bangles: true, tail: true };

/** draw a named character, adding their own props (quiver, ten heads) automatically */
export function hero(c, o) {
  const opts = { brow: c.brow === -1 ? -1 : 0, ...o };
  if (c.quiver && !o.noQuiver) { const prev = o.back; opts.back = () => { quiver(-70, -320, -0.35); prev && prev(); }; }
  if (c.tenHeads) opts.extraHeads = () => tenHeads(o.t || 0, o.heads ?? 1, opts);
  person(opts, c);
}

function tenHeads(t, k, o) {   // 9 extra crowned heads (4 left, 5 right) fanning out behind the main head
  const order = [-4, 5, -3, 4, -2, 3, -1, 2, 1];
  ctx.save(); ctx.globalAlpha = clamp(k * 1.5);
  for (const i of order) {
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
