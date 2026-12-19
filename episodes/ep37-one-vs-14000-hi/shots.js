// HINDI copy of ../ep37-one-vs-14000/shots.js (anchors + on-screen text in Hindi). EP 37: ONE MAN vs FOURTEEN THOUSAND. One shot per line, placed on the narration's words.
// Look: storm purple + fire. Signature visual: Ram alone against a sea of torches, gods watching from the clouds.
// Local: stormField, caveMouth, demonSil/horde/torch, KHARA, DUSHANA.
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

function stormField(t, o = {}) {
  vgrad([[0, '#150A30'], [0.45, '#3A1A5E'], [0.8, '#6A2E6A'], [1, '#8A3A5A']]);
  if (o.moon !== false) moon(o.moonX ?? 820, o.moonY ?? 300, 80);
  cloudBank(260, 250, 700, '#2A1450', 0.9); cloudBank(820, 520, 800, '#3A1A60', 0.8);
  const fl = o.flash ?? Math.max(0, Math.sin(t * 2.3) * Math.sin(t * 7.1) - 0.8) * 4; if (fl > 0) FX.flash('#C9B8FF', 0.35 * fl);
  mound('#1E0E2C', o.gy ?? 1150, 80, 2);
}
function caveMouth(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#3E2E4A'; ctx.beginPath(); ctx.moveTo(-420, 300); ctx.lineTo(-300, -120); ctx.lineTo(-110, -330); ctx.lineTo(120, -340); ctx.lineTo(320, -150); ctx.lineTo(430, 300); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#0E0818'; ctx.beginPath(); ctx.moveTo(-190, 300); ctx.lineTo(-170, -20); ctx.quadraticCurveTo(0, -200, 170, -20); ctx.lineTo(190, 300); ctx.closePath(); ctx.fill();
  ctx.restore();
}
export function buildShots() {
  shot(0, 'हज़ार', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'HOOK: Ram face close-up, torch sea behind, big text' }, (lt, d, t, w) => {
    stormField(t, { gy: 1000 }); horde(t, { gy: 760, rows: 5, per: 10, s0: 0.6, depth: 300, col: '#0E0620' }); FX.vignette(0.45);
    hero(K.RAM, { x: 540, y: 1530, s: 1.65, t, armR: ARM.chest, eyes: 'n', mouth: lt > w ? 'flat' : 'smile', brow: 0.3, look: 0.1 });
    FX.glowText('एक बनाम चौदह हज़ार', 540, 280, 74, '#FFB040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'राजकुमार', { pan: [-20, 0, 20, 0], note: 'Ram standing in the forest after the first fight' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 0 }); FX.vignette(0.35);
    hero(K.RAM, { x: 540, y: feet(1.0, 1420), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'flat', look: 0.3, noQuiver: false });
    nm(lt, w, 'निर्वासित राजकुमार राम', 540, 330, '#B8602A', 44);
  });
  shot(2, 'आग', { zoom: 0.2, cam: [540, 790], hit: 'slam', shake: (lt) => (lt > 0.4 ? 5 : 0), note: 'Khara close-up, furious' }, (lt, d, t, w) => {
    stormField(t, { flash: 0 }); FX.glow(540, 800, 520, '#FF4A2A', 0.35); FX.vignette(0.4);
    hero(KHARA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1 });
    nm(lt, w, 'खर', 540, 290, '#8A1E1E', 60);
  });
  shot(3, 'दूषण', { cam: [540, 820], hit: 'pop', note: 'Khara and Dushana commanding, army behind' }, (lt, d, t, w) => {
    stormField(t, { flash: 0 }); horde(t, { gy: 1010, rows: 4, per: 11, s0: 0.5, depth: 220 });
    hero(KHARA, { x: 330, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.point, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.4 });
    hero(DUSHANA, { x: 760, y: feet(0.95, 1400), s: 0.95, t, flip: true, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.4 });
    nm(lt, w, 'चौदह हज़ार की सेना', 540, 380, '#5A2A8A', 48);
  });
  shot(4, 'विरुद्ध', { zoom: 0.22, cam: [540, 900], hit: 'slam', note: 'huge horde vs one tiny Ram, counter' }, (lt, d, t, w) => {
    stormField(t, { gy: 900, flash: 0 });
    horde(t, { gy: 780, rows: 8, per: 12, s0: 0.62, depth: 560, adv: eo(seg(lt, 0, 1.2)) * 0.6 });
    hero(K.RAM, { x: 540, y: feet(0.55, 1520), s: 0.55, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.8, 0), eyes: 'n', mouth: 'flat', look: 0, noQuiver: false });
    FX.glowText('चौदह हज़ार', 280, 330, 56, '#FF6A3A', eob(seg(lt, 0, 0.3)), 0); FX.glowText('एक', 830, 330, 110, '#FFE08A', eob(seg(lt, w, w + 0.25)), 0);
  });
  shot(5, 'अपशकुन', { zoom: 0.16, shake: (lt) => 6 * Math.max(0, 1 - lt), hit: 'slam', note: 'dark omens: red moon, lightning, Ram looking up' }, (lt, d, t, w) => {
    stormField(t, { flash: Math.max(0, Math.sin(t * 9) - 0.5) * 1.2, moonX: 540, moonY: 560 });
    for (let i = 0; i < 5; i++) { const x = 140 + i * 200 + Math.sin(t * 2 + i) * 20, y = 330 + (i % 2) * 120 + Math.sin(t * 3 + i) * 24; ctx.fillStyle = '#0A0414'; ctx.beginPath(); ctx.moveTo(x - 50, y); ctx.quadraticCurveTo(x, y - 40, x + 50, y); ctx.quadraticCurveTo(x, y - 12, x - 50, y); ctx.fill(); }
    hero(K.RAM, { x: 540, y: feet(0.85, 1500), s: 0.85, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0, brow: 0.5 });
    nm(lt, w, 'काले अपशकुन', 540, 1000, '#8A1E1E', 54);
  });
  shot(6, 'गुफ़ा', { pan: [-20, 0, 20, 0], hit: 'pop', note: 'Ram points; Lakshman and Sita go toward a mountain cave' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); caveMouth(780, 1030, 1.0); FX.vignette(0.4);
    hero(K.RAM, { x: 230, y: feet(1.0, 1420), s: 1.0, t, armR: ARM.point, eyes: 'n', mouth: 'flat', look: 0.9 });
    hero(K.LAKSHMAN, { x: 470, y: feet(0.85, 1420), s: 0.85, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    hero(K.SITA, { x: 630, y: feet(0.8, 1420), s: 0.8, t, walk: lt * 4 + 1, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.6 });
    nm(lt, w, 'पर्वत की गुफ़ा', 560, 380, '#5A2A8A', 52);
  });
  shot(7, 'रक्षा', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Ram close-up, firm and gentle' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.glow(540, 800, 480, '#FFD890', 0.3); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: lt > 0.2 ? 'o' : 'flat', brow: 0.3, look: 0.1 });
    nm(lt, w, 'रक्षा करना', 540, 300, '#B8602A', 50);
  });
  shot(8, 'अकेले', { zoom: 0.16, cam: [540, 830], hit: 'slam', note: 'brothers walk away small; Ram stands alone' }, (lt, d, t, w) => {
    stormField(t, { flash: 0, gy: 1050 }); FX.vignette(0.4);
    const k = eio(seg(lt, 0, 1.4));
    hero(K.LAKSHMAN, { x: lerp(300, 120, k), y: feet(0.6, 1280), s: 0.6, t, walk: lt * 4, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.3 });
    hero(K.SITA, { x: lerp(420, 240, k), y: feet(0.56, 1280), s: 0.56, t, walk: lt * 4 + 1, flip: true, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: -0.3 });
    hero(K.RAM, { x: 650, y: feet(1.05, 1500), s: 1.05, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.1 });
    nm(lt, w, 'अकेले', 540, 330, '#5A2A8A', 64);
  });
  shot(9, 'कवच', { zoom: 0.18, cam: [540, 810], hit: 'pop', note: 'Ram arms up: bow raised, golden flash' }, (lt, d, t, w) => {
    stormField(t, { flash: 0, gy: 1100 }); FX.glow(540, 860, 520, '#FFD070', 0.45); FX.vignette(0.35);
    hero(K.RAM, { x: 540, y: feet(1.25, 1560), s: 1.25, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y - 20, 0, 1.6, 0.4), eyes: 'angry', mouth: 'flat', brow: -0.5, look: 0.1, noQuiver: false });
    FX.sparkles(540, 900, 420, t, 14, '#FFE08A', eo(seg(lt, w, w + 0.4)));
  });
  shot(10, 'बादलों', { pan: [-20, 0, 20, 0], zoom: 0.12, note: 'gods and sages in the clouds, looking down' }, (lt, d, t, w) => {
    stormField(t, { flash: 0, moon: false }); FX.glow(540, 520, 700, '#FFE0A0', 0.3);
    cloudBank(540, 760, 1000, '#E8D8F0', 0.95); cloudBank(300, 900, 700, '#D8C8EA', 0.9);
    K.devaRow(540, 850, 0.62, t, { n: 5, gap: 190 });
    hero(K.RAM, { x: 540, y: feet(0.5, 1560), s: 0.5, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.7, 0), eyes: 'n', mouth: 'flat', look: 0, noQuiver: false });
  });
  shot(11, 'प्रार्थना', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'gods with hands folded, glowing blessings' }, (lt, d, t, w) => {
    PL.heaven(t, {}); FX.vignette(0.3);
    K.devaRow(540, 1360, 1.0, t, { n: 3, gap: 330, eyes: 'closed', mouth: 'smile', brow: 0 });
    FX.sparkles(540, 800, 460, t, 16, '#FFE08A', eo(seg(lt, 0, 0.5)));
  });
  shot(12, 'सागर', { zoom: 0.18, cam: [540, 880], shake: () => 4, hit: 'slam', note: 'the demon army surging in like a dark sea' }, (lt, d, t, w) => {
    stormField(t, { gy: 900, flash: 0 }); FX.glow(540, 1000, 700, '#FF4A2A', 0.3);
    horde(t, { gy: 760, rows: 8, per: 13, s0: 0.62, depth: 620, adv: eo(seg(lt, 0, 2.2)) }); FX.streaks(t, -1, 0.2, '#FF8A5A', 5);
    nm(lt, w, 'काला सागर', 540, 330, '#8A1E1E', 56);
  });
  shot(13, 'मशालों', { pan: [20, 0, -20, 0], zoom: 0.12, note: 'rows of torches lighting the whole forest' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.flash('#1A0A24', 0.4);
    horde(t, { gy: 1000, rows: 5, per: 9, s0: 0.62, depth: 380, col: '#0E0618' });
    for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) torch(80 + k * 180 + (r % 2) * 90 + rnd(r * 9 + k) * 30, 800 + r * 160, 0.6 + r * 0.22, t);
    FX.vignette(0.4);
  });
  shot(14, 'हिले', { zoom: 0.22, cam: [540, 790], hit: 'pop', note: 'Ram close-up, steady, torches glowing behind' }, (lt, d, t, w) => {
    stormField(t, { flash: 0, moon: false }); FX.glow(300, 800, 300, '#FF8A2A', 0.5); FX.glow(800, 780, 300, '#FF8A2A', 0.5);
    torch(180, 900, 1.3, t); torch(900, 900, 1.3, t); FX.vignette(0.45);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.down, eyes: 'angry', mouth: 'flat', brow: -0.4, look: 0 });
  });
  shot(15, 'बिजली', { zoom: 0.2, cam: [540, 820], shake: (lt) => (lt > 0.8 ? 10 * Math.max(0, 1.6 - lt) : 0), hit: 'slam', note: 'Ram draws the bow, sound rings' }, (lt, d, t, w) => {
    stormField(t, { flash: lt > 0.8 ? 1.5 * Math.max(0, 1.3 - lt) : 0, moon: false }); FX.glow(540, 860, 520, '#FFD070', 0.4);
    hero(K.RAM, { x: 420, y: feet(1.15, 1520), s: 1.15, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.6, 0.5 + 0.5 * eo(seg(lt, 0, 0.8))), eyes: 'angry', mouth: 'flat', brow: -0.6, look: 0.9, noQuiver: false });
    FX.rings(800, 780, t, '#FFE08A', 3, 0);
  });
  shot(16, 'चुप', { zoom: 0.1, cam: [540, 880], note: 'frozen army, tiny Ram, silence' }, (lt, d, t, w) => {
    stormField(t, { flash: 0, gy: 900 }); horde(t, { gy: 780, rows: 7, per: 12, s0: 0.62, depth: 520, adv: 0.9 });
    hero(K.RAM, { x: 540, y: feet(0.5, 1540), s: 0.5, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.7, 0.2), eyes: 'n', mouth: 'flat', look: 0, noQuiver: false });
    FX.vignette(0.6);
  });
  shot(17, 'घंटे', { zoom: 0.14, pan: [-30, 0, 30, 0], shake: () => 3, hit: 'slam', note: 'battle begins: arrows streaking, Ram firing' }, (lt, d, t, w) => {
    stormField(t, { flash: 0.3, gy: 1100 }); arrowStream(t, 10, 0.95, 600, 1); FX.streaks(t, 1, 0.3, '#FFE08A', 7);
    hero(K.RAM, { x: 300, y: feet(1.05, 1440), s: 1.05, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.4, 0.8), eyes: 'angry', mouth: 'flat', brow: -0.6, look: 0.9, noQuiver: false });
    FX.glowText('दो घंटे से कम', 640, 360, 80, '#FFE08A', eob(seg(lt, w, w + 0.3)), 0);
  });
  shot(18, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: Ram under a quiet purple sky, slow fade' }, (lt, d, t, w) => {
    stormField(t, { flash: 0, gy: 1180 }); FX.glow(540, 800, 520, '#FFD890', 0.25); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: feet(1.0, 1380), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: false });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#5A2A8A', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
