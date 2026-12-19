// HINDI copy of ../ep39-akampana/shots.js (anchors + on-screen text in Hindi). EP 39: the dangerous advice of Akampana. One shot per line, placed on the narration words.
// Look: black + gold. Signature visual: Lanka's gold palace, ten-headed Ravan on his throne.
// Local: throneHall, throne, AKAMPANA, MARICHA_HERMIT.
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

const AKAMPANA = { ...K.MARICHA, skin: '#4A5A4A', shade: '#364436', lower: '#2A3A2A', lowerDark: '#1A261A', mustache: '#140A10' };
const MARICHA_H = { ...K.MARICHA, lower: '#8A6A3A', lowerDark: '#6A4A2A', hairCol: '#8A8A8A' };
function throneHall(t, o = {}) {   // black hall, gold pillars and arches, warm glow
  vgrad([[0, '#06040A'], [0.55, '#14100A'], [1, '#2A1E0A']]);
  FX.glow(540, 700, 700, '#F2B632', o.glow ?? 0.3);
  for (const x of [70, 270, 810, 1010]) {
    ctx.fillStyle = '#C98E1B'; ctx.fillRect(x - 36, 120, 72, 1180); ctx.fillStyle = '#F2B632'; ctx.fillRect(x - 36, 120, 20, 1180);
    ctx.fillStyle = '#E8B84A'; ctx.fillRect(x - 56, 100, 112, 34); ctx.fillRect(x - 56, 1270, 112, 34);
  }
  ctx.strokeStyle = '#C98E1B'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(540, 560, 300, Math.PI, 0); ctx.stroke();
  ctx.lineWidth = 8; ctx.strokeStyle = '#F2B632'; ctx.beginPath(); ctx.arc(540, 560, 270, Math.PI, 0); ctx.stroke();
  for (let i = 0; i < 16; i++) { const x = rnd(i) * 1100, y = 150 + rnd(i + 9) * 900; ctx.fillStyle = `rgba(255,224,138,${0.25 + 0.3 * Math.sin(t * 2 + i)})`; ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#1A1208'; ctx.fillRect(-400, 1300, 1900, 700); ctx.fillStyle = '#C98E1B'; ctx.fillRect(-400, 1296, 1900, 10);
}
function throne(x, y, s = 1) {   // y = seat level on the floor line
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#7A1E1E'; ctx.fillRect(-250, -560, 500, 560); ctx.fillStyle = '#C98E1B'; ctx.fillRect(-270, -590, 540, 40); ctx.fillRect(-270, -20, 540, 40);
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(sd * 250, -600, 36, 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill(); }
  ctx.restore();
}
const ravan = (t, x, s, o = {}) => hero(K.RAVAN, { x, y: feet(s, o.ground ?? 1430), s, t, eyes: 'angry', mouth: 'grin', look: 0.1, ...o });
export function buildShots() {
  shot(0, 'जासूस', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'HOOK: Ravan ten-headed face close-up, gold hall, big text' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.5 }); FX.vignette(0.45);
    ravan(t, 540, 1.1, { ground: 1790, armR: ARM.chest });
    FX.glowText('राम को हराओ', 540, 250, 118, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
    FX.glowText('बिना लड़े', 540, 370, 70, '#FFFFFF', eob(seg(lt, 0.3, 0.6)), 0);
  });
  shot(1, 'बच', { pan: [-20, 0, 20, 0], zoom: 0.14, hit: 'pop', note: 'Akampana slipping away from the field, looking back' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1, scroll: lt * 120 }); FX.vignette(0.45);
    hero(AKAMPANA, { x: 540, y: feet(1.0, 1440), s: 1.0, t, walk: lt * 5, run: true, armR: ARM.back, eyes: 'wide', mouth: 'o', look: -0.8 });
    nm(lt, w, 'अकंपन बच निकला', 540, 330, '#364436', 50);
  });
  shot(2, 'लंका', { pan: [-30, 0, 30, 0], zoom: 0.1, hit: 'pop', note: 'Lanka golden island' }, (lt, d, t, w) => {
    PL.lanka(t, {}); FX.vignette(0.3);
    nm(lt, w, 'लंका', 540, 330, '#C98E1B', 70);
  });
  shot(3, 'सिर', { zoom: 0.14, cam: [540, 800], hit: 'slam', note: 'Ravan on his throne, ten heads' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.45 }); throne(540, 1290, 1.2);
    ravan(t, 540, 0.95, { ground: 1500, armR: ARM.bowHold, heads: eo(seg(lt, 0, 0.6)) });
    nm(lt, w, 'राजा रावण', 540, 330, '#7A1E1E', 56);
  });
  shot(4, 'पैरों', { zoom: 0.16, cam: [540, 820], hit: 'pop', note: 'Akampana kneels shaking before the throne' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.35 }); throne(540, 1100, 0.8); FX.vignette(0.4);
    ravan(t, 540, 0.7, { ground: 1180, armR: ARM.bowHold });
    hero(AKAMPANA, { x: 540, y: feet(0.95, 1560), s: 0.95, t, armR: ARM.beg, headTilt: 0.2, eyes: 'wide', mouth: 'o', look: 0, brow: 0.6, shake: 1 });
  });
  shot(5, 'मारा', { zoom: 0.2, cam: [540, 790], shake: (lt) => (lt > 0.3 ? 3 : 0), hit: 'slam', note: 'Akampana close-up, terrified, delivering the news' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.3 }); FX.vignette(0.5);
    hero(AKAMPANA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.beg, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0 });
    FX.glowText('चौदह हज़ार ख़त्म', 540, 290, 90, '#FF6A3A', eob(seg(lt, 0.2, 0.5)), 0);
  });
  shot(6, 'क्रोध', { zoom: 0.18, cam: [540, 800], shake: (lt) => 6 * Math.max(0, 1.2 - lt), hit: 'slam', note: 'Ravan ten faces turning red with rage' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.3 }); FX.glow(540, 800, 600, '#FF2A2A', 0.35 * eo(seg(lt, 0, 0.8))); FX.vignette(0.4);
    ravan(t, 540, 1.1, { ground: 1760, armR: ARM.up, heads: 1 });
  });
  shot(7, 'कुचलना', { pan: [20, 0, -20, 0], zoom: 0.12, hit: 'pop', note: 'Ravan rises from the throne, fist up' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.4 }); throne(540, 1290, 1.2);
    ravan(t, 540, 0.95, { ground: lerp(1500, 1440, eo(seg(lt, 0, 0.6))), armR: ARM.up, armL: [-2.6, -0.1] });
  });
  shot(8, 'चेताया', { cam: [540, 820], hit: 'pop', note: 'Akampana raises a hand to warn Ravan' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.35 });
    hero(AKAMPANA, { x: 270, y: feet(1.0, 1440), s: 1.0, t, armR: ARM.up, eyes: 'n', mouth: 'o', look: 0.7 });
    ravan(t, 770, 0.85, { ground: 1440, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat' });
    nm(lt, w, 'राम अजेय हैं', 540, 330, '#364436', 44);
  });
  shot(9, 'फुसफुसाया', { zoom: 0.22, cam: [540, 790], hit: 'pop', note: 'Akampana close-up whispering, sly' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.2 }); FX.vignette(0.55);
    hero(AKAMPANA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', brow: -0.3, look: 0.4 });
    nm(lt, w, 'एक और रास्ता', 540, 290, '#364436', 54);
  });
  shot(10, 'सुंदर', { zoom: 0.16, cam: [540, 810], hit: 'pop', note: 'Sita glowing in the dark hall as a vision' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.25 }); FX.glow(540, 800, 520, '#FFE6B0', 0.5 * eo(seg(lt, 0, 0.6))); FX.vignette(0.4);
    hero(K.SITA, { x: 540, y: feet(1.2, 1540), s: 1.2, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1 });
    FX.sparkles(540, 800, 400, t, 14, '#FFE08A', 0.9);
  });
  shot(11, 'चुरा', { zoom: 0.2, cam: [540, 800], shake: () => 3, hit: 'slam', note: 'Ravan eyes narrowing, a dark idea' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.3 }); FX.vignette(0.5);
    ravan(t, 540, 1.1, { ground: 1760, armR: ARM.chest, brow: -1 });
  });
  shot(12, 'मुस्कुराया', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Ravan slow smile, close-up' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.4 }); FX.glow(540, 700, 500, '#FF4A2A', 0.25); FX.vignette(0.5);
    ravan(t, 540, 1.1, { ground: 1760, armR: ARM.down, mouth: 'smile' });
  });
  shot(13, 'मारीच', { pan: [-40, 0, 40, 0], zoom: 0.1, hit: 'pop', note: 'Ravan flies in his chariot across the dawn sky' }, (lt, d, t, w) => {
    PL.sky(t, { scroll: lt * 160 }); FX.streaks(t, 1, 0.2, '#FFFFFF', 4);
    const cy = 1000 + 12 * Math.sin(t * 2);
    ctx.save(); ctx.translate(540, cy); ctx.fillStyle = '#C98E1B'; ctx.beginPath(); ctx.roundRect(-260, 0, 520, 150, 20); ctx.fill(); ctx.fillStyle = '#7A1E1E'; ctx.fillRect(-260, 0, 520, 30); ctx.fillStyle = '#F2B632'; ctx.fillRect(-260, 120, 520, 30);
    for (const wx of [-150, 150]) { ctx.fillStyle = '#FFF1B8'; ctx.beginPath(); ctx.arc(wx, 170, 55, 0, TAU); ctx.fill(); ctx.strokeStyle = '#7A5A10'; ctx.lineWidth = 10; ctx.stroke(); }
    ctx.restore(); FX.glow(540, cy + 100, 400, '#FFE08A', 0.35);
    ravan(t, 540, 0.62, { ground: cy + 8, armR: ARM.bowHold });
    nm(lt, w, 'मारीच के पास', 540, 330, '#7A1E1E', 56);
  });
  shot(14, 'गिड़गिड़ाकर', { zoom: 0.16, cam: [540, 810], hit: 'pop', note: 'Maricha in bark clothes pleads, hands pressed together' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'dusk' }); FX.vignette(0.35);
    hero(MARICHA_H, { x: 300, y: feet(1.1, 1480), s: 1.1, t, armR: ARM.beg, eyes: 'sad', mouth: 'o', brow: 0.6, look: 0.7 });
    ravan(t, 770, 0.9, { ground: 1480, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat' });
  });
  shot(15, 'भूला', { zoom: 0.14, pan: [-20, 0, 20, 0], hit: 'pop', note: 'Ravan back in his hall, thinking, golden glow' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.4 }); throne(540, 1290, 1.2);
    ravan(t, 540, 0.95, { ground: 1500, armR: ARM.chest, eyes: 'n', mouth: 'flat', look: 0.4 });
  });
  shot(16, 'बहन', { zoom: 0.18, cam: [540, 800], hit: 'slam', shake: () => 4, note: 'court doors flung open, a shadow rushes in with fury' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.3 }); FX.glow(540, 900, 500, '#FF4A2A', 0.4); FX.vignette(0.4);
    K.demonShadow(lerp(540, 540, 1), 1000, 0.9 + 0.3 * eo(seg(lt, 0, 1.6)), 0.85, t);
    FX.shockLines(540, 880, 300, eo(seg(lt, 0.2, 0.8)) * (1 - eo(seg(lt, 0.8, 1.6))), '#FF4A2A');
  });
  shot(17, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: Ravan on the gold throne, slow fade' }, (lt, d, t, w) => {
    throneHall(t, { glow: 0.4 }); throne(540, 1290, 1.2); FX.vignette(0.4);
    ravan(t, 540, 0.95, { ground: 1500, armR: ARM.bowHold, eyes: 'n', mouth: 'flat' });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#7A1E1E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
