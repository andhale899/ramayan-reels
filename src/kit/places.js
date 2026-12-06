// Reusable places, flat 2D, drawn past the frame edges (the camera zooms). Pure functions of time t.
//   panchavati(t, o)  forest hut by the river (o.hutX, o.mood: 'day'|'dusk'|'dark', o.rekha: 0..1 line drawn, o.rekhaRed)
//   forest(t, o)      deep woods, layered trees (o.scroll px for running shots, o.dark 0..1)
//   sky(t, o)         open sky above the land, clouds drift (o.scroll, o.mood: 'sunset'|'storm')
//   lanka(t, o)       golden city across the sea at dusk
//   redSky(t)         the villain's reveal backdrop (rays)
import { ctx, W, H, TAU, lerp, clamp, rnd } from '../core/lib.js';

const X0 = -320, X1 = W + 320, Y0 = -320, Y1 = H + 320;
function band(y0, y1, c) { ctx.fillStyle = c; ctx.fillRect(X0, y0, X1 - X0, y1 - y0); }
function poly(pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
function circ(x, y, r, fill) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }
function ellp(x, y, rx, ry, fill) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, TAU); ctx.fillStyle = fill; ctx.fill(); }

const MOODS = {
  day: { sky: ['#9ED8F0', '#BCE5F2', '#DCF1EC'], hill: '#7FBF8A', hill2: '#5FA672', ground: '#6DB36A', ground2: '#5A9E58', river: '#4FA9D9', tree: ['#3E8E5A', '#2F7A4B', '#4FA36A'], trunk: '#7A4E2C', sun: '#FFE08A' },
  dusk: { sky: ['#F49A62', '#F7B877', '#FAD7A0'], hill: '#9A7FA6', hill2: '#7A6290', ground: '#6E8F55', ground2: '#5B7A46', river: '#D98A6A', tree: ['#3D6B4A', '#2E5A3E', '#4A7A55'], trunk: '#5E3A22', sun: '#FFD36B' },
  dark: { sky: ['#2A1B3D', '#3D2450', '#5A2E5A'], hill: '#3A2A4A', hill2: '#2E2140', ground: '#2F3B33', ground2: '#26302A', river: '#3A4C78', tree: ['#1F3A2C', '#183024', '#264634'], trunk: '#2E1F18', sun: '#E64F6A' },
};

function skyBands(m, horizon) {
  band(Y0, horizon * 0.45, m.sky[0]); band(horizon * 0.45, horizon * 0.78, m.sky[1]); band(horizon * 0.78, horizon + 2, m.sky[2]);
}
function clouds(t, y, scroll = 0, col = '#FFFFFF', a = 0.9, n = 5) {
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) {
    const w = 1600, x = ((rnd(i) * w + t * 18 * (0.6 + rnd(i + 9)) - scroll * (0.3 + rnd(i + 3) * 0.4)) % w + w) % w - 260, yy = y + rnd(i + 5) * 380, s = 0.7 + rnd(i + 7) * 0.8;
    ellp(x, yy, 120 * s, 46 * s, col); ellp(x + 70 * s, yy - 28 * s, 80 * s, 52 * s, col); ellp(x - 80 * s, yy - 10 * s, 70 * s, 38 * s, col);
  }
  ctx.restore();
}
export function tree(x, y, s, cols, trunk, kind = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-22, 0], [22, 0], [14, -260], [-14, -260]], trunk);
  if (kind === 1) {   // palm-ish / banana leaves
    for (let k = 0; k < 6; k++) { ctx.save(); ctx.translate(0, -260); ctx.rotate(-1.6 + k * 0.62); poly([[0, 0], [60, -30], [190, -10], [60, 20]], cols[k % 2]); ctx.restore(); }
  } else {
    circ(0, -320, 130, cols[1]); circ(-90, -260, 100, cols[0]); circ(95, -270, 105, cols[0]); circ(0, -400, 100, cols[0]); circ(-30, -350, 50, cols[2]);
  }
  ctx.restore();
}
function hut(x, y, s, m) {   // thatched parnashala
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-230, 0], [230, 0], [210, -230], [-210, -230]], '#C99A62');           // mud wall
  poly([[-230, 0], [-180, 0], [-170, -230], [-210, -230]], '#B5874F');
  for (let k = -3; k <= 3; k++) ctx.fillStyle = '#B5874F', ctx.fillRect(k * 60 - 3, -225, 6, 225);
  poly([[-70, 0], [70, 0], [70, -170], [0, -200], [-70, -170]], '#4A2E1C');      // door
  poly([[-320, -200], [0, -440], [320, -200], [280, -180], [0, -390], [-280, -180]], '#D8B36A');   // thatch
  poly([[-300, -190], [0, -420], [300, -190], [0, -330]], '#E6C77E');
  for (let k = 0; k < 9; k++) { const u = k / 8; ctx.strokeStyle = '#B8924E'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(lerp(-300, 0, u), lerp(-190, -420, u)); ctx.lineTo(lerp(-300, 0, u) + 40, lerp(-190, -420, u) + 30); ctx.stroke(); ctx.beginPath(); ctx.moveTo(lerp(300, 0, u), lerp(-190, -420, u)); ctx.lineTo(lerp(300, 0, u) - 40, lerp(-190, -420, u) + 30); ctx.stroke(); }
  // flower pots
  for (const sd of [-1, 1]) { poly([[sd * 150 - 30, 0], [sd * 150 + 30, 0], [sd * 150 + 22, -50], [sd * 150 - 22, -50]], '#B8642F'); circ(sd * 150, -70, 30, '#3E8E5A'); circ(sd * 150 - 10, -80, 10, '#F7C531'); circ(sd * 150 + 12, -66, 9, '#E64F6A'); }
  ctx.restore();
}

/** Panchavati: the forest hut by the Godavari. Ground line at y 1230. */
export function panchavati(t, o = {}) {
  const m = MOODS[o.mood || 'day'], hz = 980, gy = 1230;
  skyBands(m, hz);
  circ(820, 330, 90, m.sun);
  clouds(t, 160, 0, '#FFFFFF', o.mood === 'dark' ? 0.15 : 0.85, 4);
  poly([[X0, hz], [100, 760], [380, 860], [640, 720], [980, 880], [X1, 800], [X1, hz + 40], [X0, hz + 40]], m.hill);
  poly([[X0, hz + 40], [200, 880], [520, 950], [860, 870], [X1, 940], [X1, hz + 80], [X0, hz + 80]], m.hill2);
  band(hz + 60, hz + 140, m.river);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 6; i++) { const x = ((i * 260 + t * 40) % 1500) - 200; ctx.fillRect(x, hz + 85 + (i % 3) * 18, 90, 6); }
  band(hz + 140, Y1, m.ground); band(gy + 160, Y1, m.ground2);
  tree(-60, hz + 180, 1.1, m.tree, m.trunk); tree(1080, hz + 170, 1.25, m.tree, m.trunk, 1); tree(960, hz + 140, 0.7, m.tree, m.trunk);
  hut(o.hutX ?? 330, gy, o.hutS ?? 1, m);
  // grass tufts + flowers
  for (let i = 0; i < 14; i++) { const x = rnd(i) * 1300 - 100, y = gy + 40 + rnd(i + 2) * 600; poly([[x - 20, y], [x - 6, y - 40], [x, y], [x + 8, y - 46], [x + 20, y]], m.ground2); if (i % 3 === 0) circ(x, y - 46, 8, '#F7C531'); }
  // Lakshman's line, drawn in an arc in front of the hut
  if (o.rekha > 0) rekha(o.hutX ?? 330, gy + 10, o.rekha, o.rekhaRed || 0, t);
}

export function rekha(cx, cy, u, red = 0, t = 0) {   // u 0..1 how much is drawn (left to right, round the front)
  const col = red > 0.5 ? '#FF3B3B' : '#FFD43B';
  ctx.save(); ctx.lineCap = 'round';
  for (const [w, al] of [[44, 0.2], [24, 0.4], [10, 1]]) {
    ctx.beginPath(); ctx.ellipse(cx, cy, 360, 85, 0, Math.PI, Math.PI - Math.max(0.001, u) * Math.PI, true);
    ctx.strokeStyle = col; ctx.lineWidth = w * (1 + Math.sin(t * 10) * 0.08); ctx.globalAlpha = al; ctx.stroke();
  }
  ctx.restore();
}

/** Forest: dark layered woods. o.scroll moves the layers (parallax) for chases. Ground at y 1260. */
export function forest(t, o = {}) {
  const sc = o.scroll || 0, d = o.dark || 0;
  const sky = d > 0.5 ? '#1E3528' : '#9FD6B0';
  band(Y0, Y1, sky);
  ctx.save(); ctx.globalAlpha = 0.18; for (let i = 0; i < 4; i++) poly([[200 + i * 260, -300], [300 + i * 260, -300], [80 + i * 260 + 200, 1300], [i * 260 - 40, 1300]], '#FFFDE8'); ctx.restore();
  const layers = [[0.25, d > 0.5 ? '#264634' : '#5FA672', 0.75, 980], [0.55, d > 0.5 ? '#1F3A2C' : '#3E8E5A', 1.0, 1130], [1.0, d > 0.5 ? '#183024' : '#2F7A4B', 1.35, 1330]];
  layers.forEach(([pf, col, s, gy], li) => {
    const shade = [col, col, col];
    const span = 420 * s;
    for (let i = -2; i < 8; i++) {
      const x = ((i * span - sc * pf) % (span * 8) + span * 8) % (span * 8) - span;
      tree(x + rnd(i + li * 10) * 80, gy, s * (0.85 + rnd(i * 3 + li) * 0.3), shade, d > 0.5 ? '#2E1F18' : '#5E3A22', (i + li) % 4 === 0 ? 1 : 0);
    }
    if (li === 1) band(gy - 10, Y1, d > 0.5 ? '#22382A' : '#4F8F52');
  });
  band(1300, Y1, d > 0.5 ? '#1A2A20' : '#3F7A45');
  for (let i = 0; i < 12; i++) { const x = ((i * 170 - sc) % 2040 + 2040) % 2040 - 300, y = 1320 + rnd(i) * 500; poly([[x - 40, y], [x - 10, y - 70], [x, y], [x + 16, y - 80], [x + 40, y]], d > 0.5 ? '#2E4A38' : '#5FA672'); }
}

/** Open sky for flying shots. Land far below. o.mood 'sunset'|'storm'. */
export function sky(t, o = {}) {
  const sc = o.scroll || 0, storm = o.mood === 'storm';
  band(Y0, 500, storm ? '#3B2448' : '#F08A5D'); band(500, 900, storm ? '#56305A' : '#F6A96B'); band(900, 1300, storm ? '#7A3E5E' : '#F9C98A'); band(1300, Y1, storm ? '#8E4A5E' : '#FBE0A8');
  circ(780, 1120, 150, storm ? '#C24A5A' : '#FFE8A0');
  for (let i = 0; i < 3; i++) { const x = ((i * 700 - sc * 0.2) % 2100 + 2100) % 2100 - 400; poly([[x, 1700], [x + 260, 1420], [x + 520, 1700]], storm ? '#4A2E4E' : '#C98A7A'); }
  clouds(t, 250, sc, storm ? '#6A4A6E' : '#FFF1DE', 0.9, 6);
  clouds(t * 1.6, 1250, sc * 1.8, storm ? '#7E5878' : '#FFFFFF', 0.85, 5);
}

/** Lanka: golden city on an island, sea in front, dusk. */
export function lanka(t, o = {}) {
  band(Y0, 700, '#3D2450'); band(700, 1000, '#6A3360'); band(1000, 1150, '#B04E5E');
  circ(240, 380, 70, '#FFE8A0');
  for (let i = 0; i < 30; i++) circ(rnd(i) * 1080, rnd(i + 4) * 600, 3 + rnd(i + 8) * 3, '#FFF1DE');
  poly([[-100, 1150], [80, 1010], [260, 1060], [540, 940], [820, 1050], [1000, 990], [1200, 1150]], '#4A2A3E');
  // golden towers
  const towers = [[180, 220], [320, 330], [460, 260], [560, 420], [680, 300], [820, 360], [940, 230]];
  towers.forEach(([x, h], i) => { poly([[x - 50, 1080], [x + 50, 1080], [x + 40, 1080 - h], [x, 1080 - h - 90], [x - 40, 1080 - h]], i % 2 ? '#F2B632' : '#E0A12A'); circ(x, 1080 - h - 95, 12, '#FFE08A'); for (let k = 0; k < 3; k++) ctx.fillStyle = '#FFE8A0', ctx.fillRect(x - 10, 1080 - h + 30 + k * 70, 20, 30); });
  band(1100, Y1, '#2A3C6E'); band(1300, Y1, '#22305A');
  ctx.fillStyle = 'rgba(255,224,138,0.4)'; for (let i = 0; i < 10; i++) { const x = ((i * 140 + t * 30) % 1300) - 100; ctx.fillRect(x, 1130 + (i % 4) * 60, 80, 6); }
}

/** the villain reveal backdrop: dark red with turning rays */
export function redSky(t) {
  band(Y0, Y1, '#3A0E1E');
  ctx.save(); ctx.translate(540, 760); ctx.rotate(t * 0.25);
  for (let i = 0; i < 16; i++) { ctx.rotate(TAU / 16); poly([[0, 0], [-90, -1600], [90, -1600]], i % 2 ? '#5A1428' : '#4A1022'); }
  ctx.restore();
}

/** Ayodhya: royal palace courtyard with domes, pillars and banners (day). Floor line at y 1250. */
export function ayodhya(t, o = {}) {
  band(Y0, 600, '#8FD0EE'); band(600, 900, '#B5E0F0'); clouds(t, 120, 0, '#FFFFFF', 0.9, 4);
  const domes = [[180, 640, 120], [540, 520, 190], [900, 640, 120]];
  domes.forEach(([x, y, r]) => { poly([[x - r * 1.1, y + 260], [x + r * 1.1, y + 260], [x + r, y + 40], [x - r, y + 40]], '#F4E3C3'); ctx.beginPath(); ctx.arc(x, y + 40, r, Math.PI, 0); ctx.fillStyle = '#F2B632'; ctx.fill(); poly([[x - 10, y - r + 40], [x + 10, y - r + 40], [x, y - r - 40]], '#C98E1B'); });
  band(880, 1250, '#F4E3C3'); band(880, 920, '#E2C48E');
  for (let k = 0; k < 7; k++) { const x = 60 + k * 160; ctx.fillStyle = '#E8D1A6'; ctx.fillRect(x - 22, 920, 44, 330); ctx.fillStyle = '#C98E1B'; ctx.fillRect(x - 32, 905, 64, 22); ctx.fillRect(x - 32, 1230, 64, 22); }
  for (let k = 0; k < 6; k++) { const x = 140 + k * 160, sw = Math.sin(t * 2 + k) * 10; poly([[x - 40, 930], [x + 40, 930], [x + 40 + sw, 1080], [x + sw, 1050], [x - 40 + sw, 1080]], k % 2 ? '#C8283C' : '#E8742C'); }
  band(1250, Y1, '#D9B98A'); for (let k = 0; k < 8; k++) { ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.fillRect(k * 160 - 60, 1250, 80, 900); }
}

/** Ashoka Vatika: Ravan's garden in Lanka where Sita is held. Night, ashoka tree, lamps. Ground at y 1260. */
export function ashokVatika(t, o = {}) {
  band(Y0, 700, '#1E1838'); band(700, 1050, '#2E2450'); circ(820, 300, 80, '#FFF1C8');
  for (let i = 0; i < 25; i++) circ(rnd(i) * 1080, rnd(i + 3) * 650, 2 + rnd(i + 6) * 3, '#FFF1DE');
  poly([[X0, 1050], [200, 900], [420, 980], [700, 860], [X1, 980], [X1, 1260], [X0, 1260]], '#2A3A3A');
  ctx.save(); ctx.translate(540, 1260);   // big ashoka tree
  poly([[-50, 0], [50, 0], [30, -420], [-30, -420]], '#4A2E22');
  [[-160, -480, 170], [150, -500, 180], [0, -640, 200], [-60, -560, 120]].forEach(([x, y, r], i) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = i % 2 ? '#2F5A3A' : '#264A30'; ctx.fill(); });
  for (let i = 0; i < 26; i++) circ(rnd(i) * 520 - 260, -420 - rnd(i + 2) * 380, 10, '#E8742C');
  ctx.restore();
  band(1260, Y1, '#1F2C26');
  for (const x of [140, 940]) { ctx.fillStyle = '#6B4A2A'; ctx.fillRect(x - 8, 1000, 16, 260); const f = 1 + Math.sin(t * 9 + x) * 0.12; ctx.save(); ctx.globalAlpha = 0.3; circ(x, 990, 70 * f, '#FFB84D'); ctx.restore(); poly([[x - 12, 1000], [x + 12, 1000], [x, 960 - 10 * f]], '#FFD36B', false); }
}
