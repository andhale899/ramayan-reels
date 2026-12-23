// HINDI copy of ../ep38-khara-falls/shots.js (anchors + on-screen text in Hindi). EP 38: KHARA FALLS. One shot per line, placed on the narration's words.
// Look: arrow storm, gold dawn. Signature visual: Ram's arrow storm, Khara's chariot breaking, sunrise over the field.
// Local: dawnField, chariotSide, demonSil/horde, KHARA, DUSHANA, TRISHIRA.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
// one shot per line i; key = a word in that line; draw(lt, d, t, w) with w = key word time inside the shot
function shot(i, key, o, draw) {
  const st = cut(i), w = Wd(key, i) - st;
  S.push({ id: 'S' + String(i + 1).padStart(2, '0'), at: st, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.14, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(st + (i ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(st + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#5A2A8A', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
function vgrad(stops, y0 = -400, y1 = 1350) {
  const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([p, c]) => g.addColorStop(p, c));
  ctx.fillStyle = g; ctx.fillRect(-400, y0, 1900, y1 - y0);
}
function demonSil(x, y, s, i, col = '#12081C', eyes = '#FF4A2A') {   // flat demon soldier with horns and a raised spear; y = feet
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = col;
  ctx.beginPath(); ctx.moveTo(-32, 0); ctx.lineTo(-26, -118); ctx.lineTo(26, -118); ctx.lineTo(32, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -146, 26, 0, TAU); ctx.fill();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 14, -164); ctx.lineTo(sd * 36, -204); ctx.lineTo(sd * 26, -150); ctx.closePath(); ctx.fill(); }
  ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(50, 10); ctx.lineTo(50 + (i % 3 - 1) * 14, -250); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(50 + (i % 3 - 1) * 14, -250); ctx.lineTo(40 + (i % 3 - 1) * 14, -220); ctx.lineTo(60 + (i % 3 - 1) * 14, -220); ctx.closePath(); ctx.fill();
  ctx.fillStyle = eyes; ctx.fillRect(-14, -152, 9, 6); ctx.fillRect(5, -152, 9, 6);
  ctx.restore();
}
// rows of soldiers from far (small, high) to near; adv 0..1 pushes the whole mass toward the camera
function horde(t, o = {}) {
  const rows = o.rows ?? 6, per = o.per ?? 9, gy = o.gy ?? 1000, depth = o.depth ?? 420, s0 = o.s0 ?? 0.5, adv = o.adv ?? 0, cx = o.cx ?? 540, wid = o.wid ?? 1300;
  for (let r = 0; r < rows; r++) {
    const u = r / Math.max(1, rows - 1), s = s0 * (0.45 + 0.75 * u) * (1 + adv * 0.25), y = gy + u * depth + adv * 90;
    for (let k = 0; k < per; k++) {
      const x = cx + ((k + 0.5 * (r % 2)) / per - 0.5) * wid * (0.7 + 0.5 * u) + (rnd(r * 17 + k) - 0.5) * 50;
      const bob = Math.sin(t * 6 + k * 1.3 + r) * 6 * s;
      demonSil(x, y + bob, s, k + r, o.col || '#12081C');
    }
  }
}
function torch(x, y, s, t, a = 1) {   // y = hand height; flame above
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#4A2A14'; ctx.fillRect(-6, -10, 12, 150);
  FX.glow(0, -50, 120, '#FF9A2A', 0.55 * a); FX.flames(0, -6, 50, 100, t + x * 0.01, a); ctx.restore();
}
function arrowStream(t, n = 9, a = 0.9, y0 = 600, dir = 1) {
  for (let i = 0; i < n; i++) { const u = ((t * 1.8 + i / n) % 1), y = y0 + (i % 5) * 110 + (i % 2) * 40; K.arrow(dir > 0 ? -100 + u * 1300 : 1200 - u * 1300, y, dir > 0 ? 0 : Math.PI, 0.8, a); }
}
function moon(x, y, r, col = '#D8403A') { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); FX.glow(x, y, r * 2.4, col, 0.35); }
function mound(col, y, amp = 90, seed = 1) {   // low rolling ground in front
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-400, 1900); ctx.lineTo(-400, y);
  for (let x = -400; x <= 1500; x += 100) ctx.lineTo(x, y + Math.sin(x * 0.006 + seed) * amp * 0.5 + rnd(x / 100 + seed) * amp * 0.4);
  ctx.lineTo(1500, 1900); ctx.closePath(); ctx.fill();
}
function cloudBank(x, y, w, col, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col;
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(x + (i - 3) * w / 6, y + (i % 2 ? -26 : 8), w * 0.22, w * 0.11, 0, 0, TAU); ctx.fill(); }
  ctx.restore();
}
const KHARA = { ...K.MARICHA, skin: '#6E2E2E', shade: '#521F1F', lower: '#8A1E1E', lowerDark: '#5A1010', armor: true, mustache: '#140A10' };
const DUSHANA = { ...K.SUBAHU, skin: '#2E5A4A', shade: '#1F4034', lower: '#3A1E4A', lowerDark: '#24122E' };
const TRISHIRA = { ...K.SUBAHU, skin: '#5A3A6A', shade: '#42284F', lower: '#2A2A5A', lowerDark: '#1A1A3A' };

function dawnField(t, u = 0.5, o = {}) {   // u 0 = dark rose, 1 = full gold dawn
  const m = (a, b) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], u))).join(',')})`;
  vgrad([[0, m([40, 20, 60], [250, 190, 110])], [0.5, m([120, 50, 70], [255, 214, 140])], [0.85, m([170, 70, 60], [255, 236, 180])], [1, m([200, 90, 60], [255, 240, 200])]]);
  FX.glow(540, 1000, 600 + 300 * u, '#FFE08A', 0.3 + 0.5 * u);
  ctx.fillStyle = '#FFF2B8'; ctx.beginPath(); ctx.arc(540, lerp(1150, 900, u), 120, 0, TAU); ctx.fill();
  mound(o.ground || m([60, 30, 50], [120, 90, 50]), o.gy ?? 1150, 70, 4);
}
function chariotSide(x, y, s, t, broken = 0, flip = false) {   // y = ground
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const wob = broken * Math.sin(t * 14) * 4;
  ctx.fillStyle = '#6A1E1E'; ctx.beginPath(); ctx.roundRect(-200, -300 + wob, 400, 190, 14); ctx.fill();
  ctx.fillStyle = '#E8B84A'; ctx.fillRect(-200, -300 + wob, 400, 22); ctx.fillRect(-200, -130 + wob, 400, 20);
  ctx.strokeStyle = '#3A2A14'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(190, -230); ctx.lineTo(420, -200); ctx.stroke();
  ctx.strokeStyle = '#3A2A14'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-120, -300); ctx.lineTo(-120 + broken * 60, -480 + broken * 60); ctx.stroke();
  ctx.fillStyle = '#C83A2A'; ctx.beginPath(); ctx.moveTo(-120 + broken * 60, -480 + broken * 60); ctx.lineTo(-30 + broken * 60, -450 + broken * 80); ctx.lineTo(-120 + broken * 60, -410 + broken * 70); ctx.closePath(); ctx.fill();
  for (const [wx, k] of [[-110, 0], [110, 1]]) {
    ctx.save(); ctx.translate(wx + (broken && k ? 90 * broken : 0), -70 + (broken && k ? 20 * broken : 0)); ctx.rotate(broken && k ? broken * 0.5 + t * 0 : t * 2);
    ctx.strokeStyle = '#2A1A10'; ctx.lineWidth = 16; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.stroke();
    ctx.lineWidth = 8; for (let a = 0; a < 6; a++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a * 1.047) * 70, Math.sin(a * 1.047) * 70); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}
const ramShoot = (t, x, s, lt, pull = 0.8, ground = 1440, o = {}) => hero(K.RAM, { x, y: feet(s, ground), s, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (hx, hy) => K.bow(hx + 10, hy, 0, 1.4 * s, pull), eyes: 'angry', mouth: 'flat', brow: -0.6, look: 0.9, noQuiver: false, ...o });
export function buildShots() {
  shot(0, 'दोपहर', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'HOOK: Ram face close-up, gold dawn, arrows streaking behind, big text' }, (lt, d, t, w) => {
    dawnField(t, 0.6); arrowStream(t, 8, 0.8, 560, -1); FX.vignette(0.35);
    hero(K.RAM, { x: 540, y: 1530, s: 1.65, t, armR: ARM.chest, eyes: 'angry', mouth: 'flat', brow: -0.3, look: 0.1 });
    FX.glowText('दोपहर से पहले', 540, 280, 112, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'अकेले', { pan: [-20, 0, 20, 0], note: 'Ram alone in a wide dark field, army far away' }, (lt, d, t, w) => {
    dawnField(t, 0.15); horde(t, { gy: 760, rows: 4, per: 12, s0: 0.4, depth: 160, col: '#1A0C24' }); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: feet(1.0, 1440), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'flat', look: 0.3, noQuiver: false });
    nm(lt, w, 'निर्वासित राजकुमार राम', 540, 330, '#B8602A', 44);
  });
  shot(2, 'तूफ़ान', { zoom: 0.14, pan: [-30, 0, 30, 0], shake: () => 3, hit: 'slam', note: 'arrow storm filling the sky' }, (lt, d, t, w) => {
    dawnField(t, 0.3); arrowStream(t, 12, 0.95, 420, 1); arrowStream(t + 0.4, 10, 0.8, 520, 1); FX.streaks(t, 1, 0.35, '#FFE08A', 8);
    ramShoot(t, 300, 1.0, lt, 0.9);
    FX.glowText('बाणों का तूफ़ान', 620, 330, 84, '#FFE08A', eob(seg(lt, w, w + 0.3)), 0);
  });
  shot(3, 'घंटे', { zoom: 0.16, cam: [540, 900], hit: 'pop', note: 'army scattering and shrinking, clock text' }, (lt, d, t, w) => {
    dawnField(t, 0.4, { gy: 950 }); horde(t, { gy: 760, rows: 6, per: 11, s0: 0.55, depth: 380, adv: 1 - eo(seg(lt, 0, 2)) }); arrowStream(t, 8, 0.6, 600, 1);
    ctx.save(); ctx.globalAlpha = 1 - 0.7 * eo(seg(lt, 1, 2.4)); ctx.restore();
    FX.glowText('दो घंटे से कम', 540, 330, 88, '#FFE08A', eob(seg(lt, w, w + 0.3)), 0);
  });
  shot(4, 'दहाड़ा', { pan: [30, 0, -30, 0], zoom: 0.14, shake: () => 4, hit: 'slam', note: 'Khara charging in his chariot' }, (lt, d, t, w) => {
    dawnField(t, 0.3); FX.streaks(t, -1, 0.3, '#FFD6A0', 6); const k = eo(seg(lt, 0, 1.2));
    chariotSide(lerp(1000, 640, k), 1360, 1.0, t, 0, true);
    hero(KHARA, { x: lerp(1000, 640, k), y: feet(0.85, 1100), s: 0.85, t, flip: true, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.5 });
  });
  shot(5, 'ध्वजा', { zoom: 0.16, hit: 'slam', note: 'Ram cuts Khara\'s flag and bow: shards' }, (lt, d, t, w) => {
    dawnField(t, 0.35); ramShoot(t, 280, 1.0, lt, 0.9);
    chariotSide(780, 1360, 0.8, t, eo(seg(lt, w, w + 0.8)) * 0.4, true);
    K.arrow(lerp(300, 780, eo(seg(lt, w - 0.3, w + 0.1))), 1000, 0, 0.9, 0.9);
    FX.shards(760, 920, eo(seg(lt, w + 0.1, w + 1.2)), '#FFE08A', 12, 340);
  });
  shot(6, 'झपटकर', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Dushana rushes in with a mace' }, (lt, d, t, w) => {
    dawnField(t, 0.4); FX.vignette(0.3);
    hero(DUSHANA, { x: lerp(850, 560, eo(seg(lt, 0, 1.2))), y: feet(1.2, 1520), s: 1.2, t, flip: true, armR: ARM.up, holdR: (x, y) => K.mace(x, y, -0.3, 1.2), eyes: 'angry', mouth: 'grin', brow: -1, look: -0.4 });
  });
  shot(7, 'डर', { zoom: 0.18, hit: 'pop', shake: (lt) => 6 * Math.max(0, 1 - lt * 1.5), note: 'Dushana staggers back, soldiers flee' }, (lt, d, t, w) => {
    dawnField(t, 0.4); ramShoot(t, 260, 1.0, lt, 0.9);
    const k = eo(seg(lt, 0, 1));
    hero(DUSHANA, { x: lerp(700, 860, k), y: feet(1.0, 1440), s: 1.0, t, flip: true, armR: ARM.back, eyes: 'wide', mouth: 'o', look: -0.3, headTilt: -0.2 * k });
    for (let i = 0; i < 4; i++) demonSil(lerp(1000, 1250, k) + i * 70, 1450 - (i % 2) * 40, 0.5, i);
    FX.shockLines(560, 900, 120 + 200 * k, 1 - k, '#FFE08A');
  });
  shot(8, 'सिरों', { zoom: 0.18, cam: [540, 800], hit: 'slam', note: 'Trishira, three-headed, roaring in' }, (lt, d, t, w) => {
    dawnField(t, 0.45); FX.vignette(0.35);
    const x = lerp(900, 540, eo(seg(lt, 0, 1.2)));
    hero(TRISHIRA, { x, y: feet(1.3, 1540), s: 1.3, t, flip: true, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.3 });
    for (const sd of [-1, 1]) { ctx.save(); ctx.translate(x + sd * 100, 840); ctx.scale(0.7, 0.7); ctx.fillStyle = '#5A3A6A'; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#FF4A2A'; ctx.fillRect(-30, -10, 16, 10); ctx.fillRect(14, -10, 16, 10); ctx.restore(); }
  });
  shot(9, 'बाण', { zoom: 0.2, hit: 'slam', note: 'three arrows fly, Trishira falls back' }, (lt, d, t, w) => {
    dawnField(t, 0.45); ramShoot(t, 250, 1.0, lt, 0.9);
    for (let i = 0; i < 3; i++) K.arrow(lerp(300, 820, eo(seg(lt, i * 0.2, 0.7 + i * 0.2))), 880 + i * 90, 0, 0.9, 0.9);
    const k = eio(seg(lt, 0.9, 2));
    hero(TRISHIRA, { x: 800 + 40 * k, y: feet(1.0, 1440) + 40 * k, s: 1.0, t, flip: true, armR: ARM.back, eyes: k > 0.1 ? 'closed' : 'wide', mouth: 'o', look: -0.3, headTilt: -0.5 * k });
    FX.glowText('३', 540, 380, 160, '#FFE08A', eob(seg(lt, w, w + 0.25)), 0);
  });
  shot(10, 'सिर्फ़', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'only Khara left, face to face, scorched field' }, (lt, d, t, w) => {
    dawnField(t, 0.5); FX.vignette(0.35);
    hero(K.RAM, { x: 260, y: feet(1.0, 1440), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'angry', mouth: 'flat', brow: -0.5, look: 0.8, noQuiver: false });
    hero(KHARA, { x: 800, y: feet(1.05, 1440), s: 1.05, t, flip: true, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.5 });
    nm(lt, w, 'बस खर बचा', 540, 340, '#8A1E1E', 50);
  });
  shot(11, 'टूटा', { zoom: 0.16, shake: (lt) => 10 * Math.max(0, 1.2 - lt), hit: 'slam', note: 'Khara chariot breaking apart, wheel rolling off; Khara with mace' }, (lt, d, t, w) => {
    dawnField(t, 0.5); const k = eo(seg(lt, w - 0.2, w + 0.9));
    chariotSide(660, 1360, 1.0, t, k, true);
    FX.smoke(660, 1150, 300 * k, k, '#7A5A3A', 0.5); FX.shards(660, 1150, eo(seg(lt, w, w + 1.2)), '#E8B84A', 14, 420);
    hero(KHARA, { x: 260, y: feet(0.95, 1440), s: 0.95, t, armR: ARM.up, holdR: (x, y) => K.mace(x, y, 0.2, 1.1), eyes: 'angry', mouth: 'grin', brow: -1, look: 0.6 });
  });
  shot(12, 'दहकता', { zoom: 0.2, cam: [540, 810], hit: 'pop', note: 'Ram nocks a blazing arrow of Indra' }, (lt, d, t, w) => {
    dawnField(t, 0.5); FX.glow(540, 860, 520, '#FFB040', 0.5); FX.vignette(0.3);
    ramShoot(t, 360, 1.15, lt, 0.7 + 0.3 * eo(seg(lt, 0, 1.2)), 1520);
    FX.sparkles(760, 880, 300, t, 12, '#FFD070', eo(seg(lt, w, w + 0.4)));
    nm(lt, w, 'इंद्र का बाण', 540, 320, '#B8602A', 50);
  });
  shot(13, 'छोड़ा', { zoom: 0.2, shake: (lt) => 12 * Math.max(0, 1 - lt), hit: 'slam', note: 'arrow of light streaks across, white flash, Khara falls' }, (lt, d, t, w) => {
    dawnField(t, 0.55); ramShoot(t, 260, 1.0, lt, 0.1);
    const f = eo(seg(lt, 0.1, 0.8)); K.arrow(lerp(300, 880, f), 940, 0, 1.4, 1);
    const k = eio(seg(lt, 0.8, 2));
    hero(KHARA, { x: 800 + 60 * k, y: feet(1.0, 1440) + 40 * k, s: 1.0, t, flip: true, armR: ARM.back, eyes: k > 0.1 ? 'closed' : 'wide', mouth: 'o', look: -0.3, headTilt: -0.6 * k });
    FX.flash('#FFFFFF', 0.7 * Math.max(0, 1 - Math.abs(lt - 0.8) * 4)); FX.shockLines(820, 940, 160, 1 - clamp((lt - 0.8) * 3), '#FFE08A');
  });
  shot(14, 'सूरज', { pan: [-20, 0, 20, 0], zoom: 0.1, note: 'sun rising over a silent field, Ram a small figure' }, (lt, d, t, w) => {
    dawnField(t, 0.9, { gy: 1100 }); FX.sparkles(540, 800, 500, t, 14, '#FFF1B8', 0.8);
    hero(K.RAM, { x: 540, y: feet(0.7, 1450), s: 0.7, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.0, 0), eyes: 'n', mouth: 'smile', look: 0.2, noQuiver: false });
  });
  shot(15, 'ऋषि', { zoom: 0.14, cam: [540, 820], hit: 'pop', note: 'sages bless Ram with raised hands' }, (lt, d, t, w) => {
    dawnField(t, 1); FX.vignette(0.2);
    hero(K.RAM, { x: 540, y: feet(1.0, 1440), s: 1.0, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1 });
    hero(K.SAGE, { x: 200, y: feet(0.8, 1440), s: 0.8, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.6 });
    hero(K.VASHISHTHA, { x: 880, y: feet(0.8, 1440), s: 0.8, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.6 });
    FX.sparkles(540, 800, 420, t, 14, '#FFE08A', 0.9);
  });
  shot(16, 'लिपट', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Sita embraces Ram' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.glow(540, 800, 500, '#FFE6A0', 0.35); FX.vignette(0.25);
    const k = eio(seg(lt, 0, 1));
    hero(K.RAM, { x: 640, y: feet(1.2, 1560), s: 1.2, t, flip: true, armR: ARM.chest, eyes: 'closed', mouth: 'smile', look: -0.2 });
    hero(K.SITA, { x: lerp(180, 400, k), y: feet(1.15, 1560), s: 1.15, t, armR: ARM.reach, eyes: 'closed', mouth: 'smile', look: 0.2 });
    FX.sparkles(520, 820, 360, t, 10, '#FFE08A', 0.8);
  });
  shot(17, 'बच', { zoom: 0.2, cam: [540, 800], hit: 'slam', note: 'dark shadow of Akampana slipping away through the trees' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.vignette(0.5);
    K.demonShadow(lerp(300, 780, eo(seg(lt, 0, 2))), 900, 0.8, 0.9, t);
    nm(lt, w, 'अकंपन बच निकला', 540, 330, '#42284F', 50);
  });
  shot(18, 'लंका', { pan: [-30, 0, 30, 0], zoom: 0.1, note: 'flying demon silhouette toward golden Lanka' }, (lt, d, t, w) => {
    PL.lanka(t, {}); FX.vignette(0.35);
    ctx.save(); ctx.fillStyle = '#0A0414'; const x = lerp(1000, 420, eo(seg(lt, 0, 2.2))), y = 520 + Math.sin(t * 3) * 14;
    ctx.beginPath(); ctx.ellipse(x, y, 50, 24, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x + 40, y - 70 - 20 * Math.sin(t * 9)); ctx.lineTo(x + 40, y); ctx.fill(); ctx.beginPath(); ctx.moveTo(x - 20, y); ctx.lineTo(x - 90, y - 60 - 20 * Math.sin(t * 9)); ctx.lineTo(x - 40, y); ctx.fill(); ctx.restore();
    nm(lt, w, 'दस सिरों वाला राजा', 540, 330, '#8A1E1E', 46);
  });
  shot(19, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: Ram and Sita at gold dawn, slow fade' }, (lt, d, t, w) => {
    dawnField(t, 1); FX.vignette(0.3);
    hero(K.RAM, { x: 380, y: feet(1.0, 1380), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'smile', look: 0.3, noQuiver: false });
    hero(K.SITA, { x: 720, y: feet(0.95, 1380), s: 0.95, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: -0.3 });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#B8602A', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
