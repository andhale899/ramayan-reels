// Reusable Ramayan cast: flat 2D, code-drawn, identical in every episode.
// Every character is a pure function of its options; draw it again each frame.
//
// person(o): the shared body. Local units: origin = hips, feet at y +430, head centre at y -390 (~950 tall at s 1).
//   o = { x, y, s, flip, look(-1..1 turns the face), eyes:'n'|'wide'|'closed'|'angry'|'sad', mouth:'smile'|'flat'|'o'|'grin'|'frown'|'shout',
//         brow(-1 angry .. 1 raised), armL/armR: [shoulderAngle, elbowBend] (rad, 0 = hanging down, + = towards screen right),
//         walk: phase (rad) or null, holdR/holdL: (x, y, angle) => draw a prop at the hand, back: () => draw behind the body }
// Named characters: RAM, LAKSHMAN, SITA, RAVAN (ten heads), SAGE (Ravan disguised), HANUMAN  ->  hero(K.RAM, o)
// Creatures & props: deer(), demonShadow(), jatayu(), chariotBack()/chariotFront(), bow(), arrow(), bowl(), mace(), staff().
import { ctx, clamp, lerp, TAU } from '../core/lib.js';

export const P = {
  ink: '#22171A', gold: '#F2B632', goldDark: '#C98E1B', goldLight: '#FFE08A', white: '#FFFFFF', red: '#D62839',
  saffron: '#E8742C', saffronDark: '#C95E1E', yellow: '#F7C531', yellowDark: '#D9A520', hair: '#21181A', hairHi: '#3A2A2C',
  ramSkin: '#5B8FD0', ramShade: '#4676B5', lakSkin: '#E9B98F', lakShade: '#D29E74', sitaSkin: '#EFC5A0', sitaShade: '#D8A880',
  sitaSaree: '#C8283C', sitaSareeDark: '#A11E31', ravSkin: '#B07A55', ravShade: '#93613F', ravRobe: '#5B1E46', ravRobeDark: '#45153A',
  hanSkin: '#E0743A', hanShade: '#C25F2A', hanFace: '#F4C48E', green: '#3E8E5A', mouth: '#7A2830', eyeRed: '#FF3B3B',
};

// ---------- tiny helpers ----------
function poly(pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
function circ(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
function ellp(x, y, rx, ry, fill, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
function seg2(x1, y1, x2, y2, w, col) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
function path3(a, b, c, w, col) { ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); }
function arcS(x, y, r, a0, a1, w, col) { ctx.beginPath(); ctx.arc(x, y, r, a0, a1); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.stroke(); }
const limb = (x, y, a1, a2, l1, l2) => { const ex = x + Math.sin(a1) * l1, ey = y + Math.cos(a1) * l1; return [[x, y], [ex, ey], [ex + Math.sin(a1 + a2) * l2, ey + Math.cos(a1 + a2) * l2]]; };

// common arm poses [shoulder, elbow]  (R = screen-right arm; mirror the sign for L)
export const ARM = {
  down: [0.12, 0.05], hip: [0.55, -1.9], point: [1.45, 0.05], up: [2.7, 0.1], bless: [0.35, 2.1], reach: [1.2, 0.3],
  bowHold: [1.35, 0.0], draw: [1.5, 2.6], chest: [0.4, 2.5], beg: [0.6, 1.3], back: [-0.4, -0.3], wave: [2.3, 0.6],
};
export const armMix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const L_ = (a) => [-a[0], -a[1]];   // mirror a right-arm pose for the left arm

// ---------- faces ----------
function face(o, c, hx, hy, r) {
  const lk = (o.look || 0) * r * 0.22, ex = 0.36 * r, ey = hy - 0.05 * r;
  // eyes
  const eyes = o.eyes || 'n';
  for (const sd of [-1, 1]) {
    const x = hx + lk + sd * ex;
    if (eyes === 'closed') { arcS(x, ey, r * 0.1, 0.15 * Math.PI, 0.85 * Math.PI, r * 0.05, P.ink); continue; }
    const big = eyes === 'wide' ? 1.3 : 1;
    ellp(x, ey, r * 0.15 * big, r * 0.105 * big, P.white);
    circ(x + lk * 0.25, ey, r * 0.085 * big, c.eyeCol || P.ink);
    circ(x + lk * 0.25 + r * 0.03, ey - r * 0.03, r * 0.025 * big, P.white);
    if (eyes === 'angry') poly([[x - r * 0.2, ey - r * 0.18 - (sd < 0 ? r * 0.08 : 0)], [x + r * 0.2, ey - r * 0.18 - (sd > 0 ? r * 0.08 : 0)], [x + r * 0.2, ey - r * 0.03], [x - r * 0.2, ey - r * 0.03]], c.skin);
  }
  // brows
  const br = o.brow ?? 0, bw = r * 0.055;
  for (const sd of [-1, 1]) {
    const x = hx + lk + sd * ex, y = ey - r * 0.22 - Math.max(0, br) * r * 0.1;
    const tilt = br < 0 ? -br * 0.5 : (o.eyes === 'sad' ? -0.35 : 0);
    seg2(x - sd * r * 0.14, y - (br < 0 ? 0 : 0) + sd * 0 + (tilt * r * 0.12) * -1, x + sd * r * 0.14, y + 0, bw, c.brow || P.hair);
    if (br < 0) seg2(x - sd * r * 0.14, y + br * -r * 0.1 * 0, x + sd * r * 0.14, y - br * r * 0.0, 0.1, c.skin);
  }
  // nose
  path3([hx + lk * 1.3, hy + r * 0.06], [hx + lk * 1.3 + r * 0.06, hy + r * 0.2], [hx + lk * 1.3 - r * 0.02, hy + r * 0.22], r * 0.04, c.shade);
  // mustache (behind mouth)
  if (c.mustache) { ctx.save(); ctx.translate(hx + lk * 1.2, hy + r * 0.33); for (const sd of [-1, 1]) poly([[0, -r * 0.03], [sd * r * 0.32, -r * 0.08], [sd * r * 0.42, -r * 0.2], [sd * r * 0.3, r * 0.04], [0, r * 0.05]], c.mustache); ctx.restore(); }
  // mouth
  const mx = hx + lk * 1.2, my = hy + r * 0.42, m = o.mouth || 'smile';
  if (m === 'smile') arcS(mx, my - r * 0.1, r * 0.17, 0.2 * Math.PI, 0.8 * Math.PI, r * 0.05, P.mouth);
  else if (m === 'grin') { ctx.beginPath(); ctx.arc(mx, my - r * 0.08, r * 0.2, 0.05 * Math.PI, 0.95 * Math.PI); ctx.closePath(); ctx.fillStyle = P.mouth; ctx.fill(); }
  else if (m === 'flat') seg2(mx - r * 0.13, my, mx + r * 0.13, my, r * 0.05, P.mouth);
  else if (m === 'frown') arcS(mx, my + r * 0.12, r * 0.15, 1.2 * Math.PI, 1.8 * Math.PI, r * 0.05, P.mouth);
  else if (m === 'o') ellp(mx, my, r * 0.09, r * 0.12, P.mouth);
  else if (m === 'shout') { ellp(mx, my + r * 0.02, r * 0.2, r * 0.16, P.mouth); poly([[mx - r * 0.14, my - r * 0.08], [mx + r * 0.14, my - r * 0.08], [mx + r * 0.1, my - r * 0.02], [mx - r * 0.1, my - r * 0.02]], P.white); }
  // beard (sage)
  if (c.beard) { poly([[hx - r * 0.75, hy + r * 0.05], [hx - r * 0.55, hy + r * 0.9], [hx, hy + r * 1.5], [hx + r * 0.55, hy + r * 0.9], [hx + r * 0.75, hy + r * 0.05], [hx + r * 0.3, hy + r * 0.32], [hx, hy + r * 0.62], [hx - r * 0.3, hy + r * 0.32]], c.beard); }
  // forehead mark
  if (c.tilak) { const tx = hx + lk, ty = hy - r * 0.52; path3([tx - r * 0.09, ty - r * 0.18], [tx, ty + r * 0.08], [tx + r * 0.09, ty - r * 0.18], r * 0.045, P.white); seg2(tx, ty - r * 0.2, tx, ty + r * 0.02, r * 0.05, P.red); }
  if (c.bindi) circ(hx + lk, hy - r * 0.4, r * 0.06, P.red);
  if (c.tripundra) for (let k = 0; k < 3; k++) seg2(hx + lk - r * 0.3, hy - r * 0.62 + k * r * 0.08, hx + lk + r * 0.3, hy - r * 0.62 + k * r * 0.08, r * 0.035, '#F4EDE0');
}

function crown(x, y, r, gold = P.gold) {   // tall temple crown (mukut), base at y
  poly([[x - r * 0.8, y], [x - r * 0.72, y - r * 0.55], [x - r * 0.35, y - r * 0.75], [x, y - r * 1.35], [x + r * 0.35, y - r * 0.75], [x + r * 0.72, y - r * 0.55], [x + r * 0.8, y]], gold);
  poly([[x - r * 0.8, y], [x + r * 0.8, y], [x + r * 0.75, y - r * 0.2], [x - r * 0.75, y - r * 0.2]], P.goldDark);
  circ(x, y - r * 0.6, r * 0.14, P.red); circ(x, y - r * 1.25, r * 0.08, P.goldLight);
  for (const sd of [-1, 1]) circ(x + sd * r * 0.45, y - r * 0.38, r * 0.08, '#3FA7D6');
}

function head(o, c, hx, hy, r) {
  // hair behind
  if (c.hair === 'braid') { poly([[hx - r * 0.95, hy - r * 0.2], [hx - r * 1.0, hy + r * 1.1], [hx + r * 1.0, hy + r * 1.1], [hx + r * 0.95, hy - r * 0.2]], P.hair); }
  if (c.hair === 'long') poly([[hx - r * 0.98, hy - r * 0.3], [hx - r * 1.05, hy + r * 0.85], [hx + r * 1.05, hy + r * 0.85], [hx + r * 0.98, hy - r * 0.3]], P.hair);
  // ears + earrings
  for (const sd of [-1, 1]) { ellp(hx + sd * r * 0.95, hy + r * 0.05, r * 0.16, r * 0.22, c.shade); if (c.earring) circ(hx + sd * r * 0.98, hy + r * 0.38, r * 0.13, P.gold); }
  if (c.muzzle) { ellp(hx, hy, r * 1.0, r * 1.0, c.skin); ellp(hx + (o.look || 0) * r * 0.2, hy + r * 0.35, r * 0.62, r * 0.48, c.muzzle); }
  else ellp(hx, hy, r * 0.98, r * 1.04, c.skin);
  // hair on top
  if (c.hair === 'bun' || c.hair === 'long') {
    ctx.beginPath(); ctx.ellipse(hx, hy - r * 0.18, r * 1.02, r * 0.95, 0, Math.PI * 1.02, Math.PI * 1.98); ctx.closePath(); ctx.fillStyle = P.hair; ctx.fill();
    if (c.hair === 'bun') { circ(hx, hy - r * 1.18, r * 0.42, P.hair); circ(hx - r * 0.1, hy - r * 1.28, r * 0.14, P.hairHi); poly([[hx - r * 0.42, hy - r * 0.9], [hx + r * 0.42, hy - r * 0.9], [hx + r * 0.36, hy - r * 1.05], [hx - r * 0.36, hy - r * 1.05]], P.gold); }
  }
  if (c.hair === 'braid') { ctx.beginPath(); ctx.ellipse(hx, hy - r * 0.15, r * 1.03, r * 0.98, 0, Math.PI * 1.0, Math.PI * 2.0); ctx.closePath(); ctx.fillStyle = P.hair; ctx.fill(); seg2(hx, hy - r * 1.05, hx, hy - r * 0.5, r * 0.05, P.red); circ(hx, hy - r * 0.75, r * 0.07, P.gold); }
  if (c.hair === 'topknot') { circ(hx, hy - r * 1.05, r * 0.3, c.hairCol || '#EDEAE4'); ctx.beginPath(); ctx.ellipse(hx, hy - r * 0.15, r * 1.0, r * 0.95, 0, Math.PI * 1.15, Math.PI * 1.85); ctx.lineWidth = r * 0.12; ctx.strokeStyle = c.hairCol || '#EDEAE4'; ctx.stroke(); }
  if (c.hair === 'crown') { ctx.beginPath(); ctx.ellipse(hx, hy - r * 0.15, r * 1.02, r * 0.95, 0, Math.PI * 1.0, Math.PI * 2.0); ctx.closePath(); ctx.fillStyle = P.hair; ctx.fill(); crown(hx, hy - r * 0.62, r * 0.85); }
  if (c.hair === 'hcrown') crown(hx, hy - r * 0.72, r * 0.62);
  face(o, c, hx, hy, r);
}

// ---------- the body ----------
export function person(o, c) {
  const s = o.s ?? 1;
  ctx.save(); ctx.translate(o.x, o.y); ctx.scale(o.flip ? -s : s, s);
  const ph = o.walk, walking = ph != null, bob = walking ? -Math.abs(Math.sin(ph)) * 14 : 0;
  ctx.translate(0, bob);
  const lw = c.slim ? 40 : 46;
  // legs
  const legs = [];
  for (const sd of [-1, 1]) {
    const p = walking ? ph + (sd > 0 ? Math.PI : 0) : 0;
    const a1 = walking ? Math.sin(p) * 0.55 * (o.run ? 1.4 : 1) : sd * 0.06;
    const a2 = walking ? -Math.max(0, Math.cos(p)) * 0.9 * (o.run ? 1.3 : 1) : 0;
    legs.push(limb(sd * 36, 10, a1, a2, 215, 205));
  }
  if (o.back) o.back();
  if (c.tail) { ctx.beginPath(); ctx.moveTo(-40, 40); ctx.bezierCurveTo(-260, 60, -300, -260, -200, -330); ctx.lineWidth = 34; ctx.strokeStyle = c.skin; ctx.lineCap = 'round'; ctx.stroke(); circ(-200, -330, 26, c.shade); }
  const armR = o.armR || ARM.down, armL = o.armL || L_(ARM.down);
  const sh = [[-82, -255], [82, -255]];
  const ar = limb(sh[1][0], sh[1][1], armR[0], armR[1], 140, 130), al = limb(sh[0][0], sh[0][1], armL[0], armL[1], 140, 130);
  if (c.saree) {   // long skirt to the ankles; feet peek out
    for (const lg of legs) ellp(lg[2][0] + 18, lg[2][1] + 6, 34, 15, c.shade);
    const sw = walking ? Math.sin(ph) * 22 : 0;
    poly([[-70, -20], [70, -20], [120 + sw, 410], [-120 + sw, 410]], c.saree);
    poly([[-120 + sw, 380], [120 + sw, 380], [120 + sw, 412], [-120 + sw, 412]], P.gold);
    poly([[10, -20], [70, -20], [110 + sw, 380], [40 + sw, 380]], c.sareeDark);
  } else {
    for (const lg of legs) {
      path3(lg[0], lg[1], lg[2], lw, c.skin);
      ellp(lg[2][0] + 20, lg[2][1] + 6, 36, 16, c.shade);
      if (c.anklet) seg2(lg[2][0] - 18, lg[2][1] - 18, lg[2][0] + 18, lg[2][1] - 18, 9, P.gold);
    }
    if (c.robe) poly([[-78, -20], [78, -20], [120, 400], [-120, 400]], c.lower);   // full robe (sage, Ravan)
    else for (const lg of legs) { const k = [lerp(lg[0][0], lg[1][0], 1.1), lerp(lg[0][1], lg[1][1], 1.1)]; path3([lg[0][0] * 0.5, -10], lg[0], k, 92, c.lower); }
    if (!c.robe) { poly([[-80, -30], [80, -30], [70, 60], [-70, 60]], c.lower); poly([[-14, -20], [14, -20], [24, 200], [-24, 200]], c.lowerDark); }
  }
  // back arm
  path3(al[0], al[1], al[2], 38, c.shade); circ(al[2][0], al[2][1], 24, c.shade);
  if (o.holdL) o.holdL(al[2][0], al[2][1], -armL[0] - armL[1]);
  // torso
  poly([[-88, -275], [88, -275], [66, 0], [-66, 0]], c.top || c.skin);
  if (!c.top) { poly([[-30, -150], [30, -150], [22, -70], [-22, -70]], c.shade); }   // simple chest/belly shade
  if (c.sash) poly([[-90, -270], [-40, -275], [70, -10], [20, 0]], c.sash);
  if (c.saree) poly([[30, -275], [90, -275], [95, -60], [60, 0], [-20, 0]], c.saree), poly([[78, -275], [92, -275], [96, -60], [84, -40]], P.gold);
  if (c.armor) { poly([[-80, -270], [80, -270], [60, -130], [-60, -130]], P.gold); poly([[-60, -130], [60, -130], [55, -110], [-55, -110]], P.goldDark); circ(0, -200, 18, P.red); }
  if (c.rudraksha) arcS(0, -300, 70, 0.2 * Math.PI, 0.8 * Math.PI, 12, '#6B3A22');
  poly([[-70, -20], [70, -20], [72, 10], [-72, 10]], c.belt || P.gold);
  if (c.necklace) { arcS(0, -300, 58, 0.18 * Math.PI, 0.82 * Math.PI, 14, P.gold); circ(0, -238, 12, P.red); }
  // neck + head
  poly([[-26, -300], [26, -300], [30, -265], [-30, -265]], c.shade);
  if (c.hair === 'braid') for (let k = 0; k < 7; k++) ellp(72 + k * 2, -300 + k * 30, 20 - k, 22, k % 2 ? P.hairHi : P.hair);
  head(o, c, 0, -415, 118);
  if (o.extraHeads) o.extraHeads();
  if (c.hair === 'braid') for (let k = 0; k < 6; k++) ellp(88 + k * 3, -270 + k * 30, 19 - k, 21, k % 2 ? P.hairHi : P.hair);
  // front arm
  path3(ar[0], ar[1], ar[2], 40, c.skin);
  if (c.armband) { const m = [lerp(ar[0][0], ar[1][0], 0.45), lerp(ar[0][1], ar[1][1], 0.45)]; circ(m[0], m[1], 23, P.gold); }
  circ(ar[2][0], ar[2][1], 25, c.skin);
  if (c.bangles) circ(lerp(ar[1][0], ar[2][0], 0.82), lerp(ar[1][1], ar[2][1], 0.82), 21, P.gold), circ(ar[2][0], ar[2][1], 25, c.skin);
  if (o.holdR) o.holdR(ar[2][0], ar[2][1], armR[0] + armR[1]);
  ctx.restore();
}

// ---------- the cast (colours + traits); draw with hero(K.RAM, {...}) ----------
export const RAM = { skin: P.ramSkin, shade: P.ramShade, lower: P.yellow, lowerDark: P.yellowDark, sash: P.saffron, hair: 'bun', tilak: true, earring: true, necklace: true, armband: true, anklet: false, quiver: true };
export const LAKSHMAN = { skin: P.lakSkin, shade: P.lakShade, lower: P.saffron, lowerDark: P.saffronDark, sash: P.yellow, hair: 'bun', tilak: true, earring: true, necklace: true, armband: true, quiver: true };
export const SITA = { skin: P.sitaSkin, shade: P.sitaShade, top: '#E8A23A', saree: P.sitaSaree, sareeDark: P.sitaSareeDark, hair: 'braid', bindi: true, earring: true, necklace: true, bangles: true, slim: true };
export const RAVAN = { skin: P.ravSkin, shade: P.ravShade, lower: P.ravRobe, lowerDark: P.ravRobeDark, robe: true, top: P.ravRobe, armor: true, hair: 'crown', mustache: P.hair, earring: true, armband: true, brow: -1, tenHeads: true };
export const SAGE = { skin: '#D9A77E', shade: '#C08D64', lower: P.saffron, lowerDark: P.saffronDark, robe: true, top: P.saffron, sash: P.saffronDark, hair: 'topknot', beard: '#EDEAE4', brow: '#EDEAE4', tripundra: true, rudraksha: true, belt: P.saffronDark };
export const HANUMAN = { skin: P.hanSkin, shade: P.hanShade, muzzle: P.hanFace, lower: P.red, lowerDark: '#A81E2E', sash: P.yellow, hair: 'hcrown', earring: true, necklace: true, armband: true, tail: true };

/** draw a named character. Adds each one's own props (quiver, ten heads) automatically. */
export function hero(c, o) {
  const opts = { brow: c.brow === -1 ? -1 : 0, ...o };
  if (c.quiver && !o.noQuiver) { const prev = o.back; opts.back = () => { quiver(-60, -270, -0.35); prev && prev(); }; }
  if (c.tenHeads) opts.extraHeads = () => tenHeads(o.t || 0, o.heads ?? 1);
  person(opts, c);
}

function tenHeads(t, k) {   // 9 extra heads, 4 left + 5 right, behind-to-front order
  const slots = [-4, 5, -3, 4, -2, 3, -1, 2, 1].map((i) => i);
  ctx.save();
  for (const i of slots) {
    const d = Math.abs(i), sd = Math.sign(i), r = 104 * (1 - d * 0.07);
    const x = sd * (d * 128 - (sd > 0 ? 54 : 0)) * k, y = -430 + d * 16 + Math.sin(t * 3 + i) * 4;
    ctx.globalAlpha = k;
    const cc = { ...RAVAN, hair: 'crown' };
    // draw the head behind the main one
    head({ eyes: 'angry', mouth: (i % 2 ? 'frown' : 'flat'), brow: -1, look: sd * 0.4 }, cc, x, y, r);
  }
  ctx.restore();
  head({ eyes: 'angry', mouth: 'grin', brow: -1 }, RAVAN, 0, -415, 118);   // main head stays in front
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
  crown(160, -138, 44);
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
