// HINDI copy of ../ep20-guha/shots.js (anchors + on-screen text in Hindi). EP 20: GUHA. One shot per cut, placed on the narration's words.
// Look: firelight orange night, dawn river blue. Local props: boat, mat, campfire, GUHA, SUMANTRA, crowd helpers.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// ---- local helpers (not in the kit) ----
function grad(stops, y0 = -400, y1 = 1400) { const g = ctx.createLinearGradient(0, y0, 0, y1); stops.forEach(([p, c]) => g.addColorStop(p, c)); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); }
function ground(y, col) { ctx.fillStyle = col; ctx.fillRect(-400, y, 1900, 1400); }
function hills(y, col, seed = 1, h = 260) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-400, y); for (let x = -400; x <= 1500; x += 100) ctx.lineTo(x, y - h * (0.4 + rnd(seed + x / 100) * 0.6)); ctx.lineTo(1500, y); ctx.closePath(); ctx.fill(); }
function stars(t, n = 40, a = 0.8) { ctx.save(); for (let i = 0; i < n; i++) { ctx.globalAlpha = a * (0.5 + 0.5 * Math.sin(t * 2 + i)); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(rnd(i) * 1080, rnd(i + 99) * 900, 2 + rnd(i + 5) * 3, 0, TAU); ctx.fill(); } ctx.restore(); }
function moon(x, y, r = 80) { FX.glow(x, y, r * 3, '#DCE8FF', 0.35); ctx.fillStyle = '#F4F7FF'; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
function dust(t, a = 0.5, col = '#C9A064', y = 1230) { ctx.save(); ctx.fillStyle = col; for (let i = 0; i < 12; i++) { const u = ((t * 0.5 + i / 12) % 1); ctx.globalAlpha = a * (1 - u); ctx.beginPath(); ctx.arc(80 + i * 90 + u * 120, y - u * 260 + rnd(i) * 80, 50 + u * 90, 0, TAU); ctx.fill(); } ctx.restore(); }
function riverBand(y0, y1, t, cols = ['#2F6E9A', '#6FB2D6']) { const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, cols[0]); g.addColorStop(1, cols[1]); ctx.fillStyle = g; ctx.fillRect(-400, y0, 1900, y1 - y0); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 16; i++) { const y = y0 + 30 + ((i * 53) % (y1 - y0 - 40)), x = ((i * 211 + t * 40 * (1 + (i % 3))) % 1500) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 40, y - 14, x + 90, y); ctx.stroke(); } ctx.restore(); }
function fig(x, y, s, col, ph = 0, run = true) {   // tiny townsperson, feet at y
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const b = run ? Math.abs(Math.sin(ph)) * 8 : 0;
  ctx.strokeStyle = '#3A2A1C'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-8, -50); ctx.lineTo(-8 + (run ? Math.sin(ph) * 14 : 0), 0); ctx.moveTo(8, -50); ctx.lineTo(8 - (run ? Math.sin(ph) * 14 : 0), 0); ctx.stroke();
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-18, -50 - b); ctx.lineTo(18, -50 - b); ctx.lineTo(14, -125 - b); ctx.lineTo(-14, -125 - b); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#B98560'; ctx.beginPath(); ctx.arc(0, -146 - b, 17, 0, TAU); ctx.fill(); ctx.fillStyle = '#1E1416'; ctx.beginPath(); ctx.arc(0, -154 - b, 17, Math.PI, TAU); ctx.fill(); ctx.restore();
}
const CROWD = ['#C8202E', '#2F8A5A', '#E8A12E', '#F1EADB', '#7A3A9A', '#2B7BA8', '#E8742C'];
function crowd(x0, y, n, s, t, spread = 70, run = true, dim = 0) { for (let i = n - 1; i >= 0; i--) { const r = rnd(i * 7 + 3); fig(x0 + i * spread * 0.6 + (r - 0.5) * 60, y - (i % 3) * 22 * s, s * (0.85 + r * 0.3), CROWD[i % CROWD.length], t * 9 + i, run); } if (dim > 0) FX.flash('#0A1230', dim); }
function sleeper(x, y, s, col, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate(rot); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, -22, 62, 24, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#B98560'; ctx.beginPath(); ctx.arc(-70, -26, 20, 0, TAU); ctx.fill(); ctx.restore(); }
function horse(x, y, s, t, spin = 12) {   // faces right, feet ground y
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const col = '#6B4226';
  ctx.strokeStyle = col; ctx.lineWidth = 20; ctx.lineCap = 'round';
  for (const [lx, ph] of [[-70, 0], [-40, 2], [70, 1], [100, 3]]) { const a = Math.sin(t * spin + ph) * 0.6; ctx.beginPath(); ctx.moveTo(lx, -150); ctx.lineTo(lx + Math.sin(a) * 90, -10 - Math.max(0, -Math.cos(a)) * 30); ctx.stroke(); }
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(10, -200, 130, 58, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(100, -230); ctx.lineTo(170, -340); ctx.lineTo(215, -310); ctx.lineTo(140, -170); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(205, -318, 48, 24, 0.55, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#2A1810'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-120, -220); ctx.quadraticCurveTo(-190, -180, -170, -90); ctx.stroke();
  ctx.fillStyle = '#C8202E'; ctx.fillRect(60, -250, 40, 28); ctx.restore();
}
function chariot(x, y, s, t, spin = 12, dark = false) {   // facing right; ground y; car body x-250..70
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  horse(330, 0, 0.8, t, spin); horse(440, 0, 0.8, t, spin + 0.7);
  ctx.strokeStyle = '#8A5A2B'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(60, -120); ctx.lineTo(300, -190); ctx.stroke();
  ctx.fillStyle = '#C98E1B'; ctx.beginPath(); ctx.moveTo(-260, -80); ctx.lineTo(80, -80); ctx.lineTo(60, -170); ctx.lineTo(-250, -170); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#B01E32'; ctx.fillRect(-250, -170, 310, 26); ctx.strokeStyle = '#8A5A2B'; ctx.lineWidth = 8; ctx.strokeRect(-250, -300, 4, 130);
  ctx.save(); ctx.translate(-100, -62); ctx.rotate(t * spin * 0.5); ctx.strokeStyle = '#6A4220'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 0, 62, 0, TAU); ctx.stroke(); ctx.lineWidth = 7; for (let k = 0; k < 6; k++) { ctx.rotate(TAU / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(62, 0); ctx.stroke(); } ctx.restore();
  ctx.restore();
}
function hookText(l1, l2, a = 1, y = 300) { ctx.save(); ctx.globalAlpha = a; bigText(l1, 540, y, 70, '#FFFFFF', 0, 1); if (l2) bigText(l2, 540, y + 90, 58, '#FFD43B', 0, 1); ctx.restore(); }
function endCard(lt, st, pr, fr, num, question, qCol = '#E8742C') {   // question pill above PART N+1 above FOLLOW FOR MORE
  const k = eob(seg(lt, pr, pr + 0.2));
  if (k > 0) { FX.pill(question, 540, 300, 38, qCol, '#FFFFFF', eob(seg(lt, fr, fr + 0.25))); bigText('भाग ' + num, 540, 470, 120, '#FFD43B', -0.04, k); FX.pill('आगे के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
}
const SUMANTRA = { ...K.HUNTER, skin: '#C99870', shade: '#AA7C54', lower: '#F1EADB', lowerDark: '#D6CBB2', border: '#C98E1B', band: '#2B7BA8', mustache: '#3A2E2A', hairCol: '#3A2E2A', quiver: false, armband: false };
const GUHA = { ...K.HUNTER, skin: '#7A4E32', shade: '#5E3A24', lower: '#2F6A5A', lowerDark: '#1F4A3E', band: '#E8A12E', necklace: true, bangles: true, earring: true };

function boat(x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 2) * 6); ctx.scale(s, s); ctx.fillStyle = '#7A4A26'; ctx.beginPath(); ctx.moveTo(-280, -70); ctx.lineTo(280, -70); ctx.lineTo(210, 30); ctx.lineTo(-210, 30); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#5A3418'; ctx.fillRect(-280, -80, 560, 16); ctx.restore(); }
function mat(x, y, col) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, 150, 18, 0, 0, TAU); ctx.fill(); ctx.restore(); }
export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const dawn = (t) => { grad([[0, '#5A7AB0'], [0.5, '#F2A878'], [1, '#FBD9A0']]); FX.glow(540, 880, 500, '#FFE8B0', 0.5); hills(920, '#6A7A8A', 5, 200); riverBand(920, 1180, t, ['#4A7AA8', '#C0DCEA']); ground(1180, '#7A5A38'); };
  const camp = (t) => { grad([[0, '#0A0A1E'], [0.6, '#241A2E'], [1, '#3A2A2A']]); stars(t, 30, 0.6); hills(1000, '#120E1A', 9, 260); ground(1160, '#1E1A14'); ctx.fillStyle = '#0E1A12'; for (const x of [80, 980]) { ctx.fillRect(x - 24, 500, 48, 700); ctx.beginPath(); ctx.arc(x, 500, 170, 0, TAU); ctx.fill(); } };
  const fire = (x, y, t, k = 1) => { FX.glow(x, y - 80, 520 * k, '#FF9A2E', 0.5); FX.flames(x, y, 150 * k, 220 * k, t, 1); };

  // 1 HOOK
  { add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.16, cam: [540, 760], note: 'HOOK: Guha face close-up, arms wide, offering, hook text',
      draw(lt, d, t) { dawn(t); FX.vignette(0.35); K.hero(GUHA, { x: 540, y: 1530, s: 1.6, t, armR: ARM.bless, armL: [0.3, 2.2], eyes: 'norm', mouth: 'smile', look: 0.1 }); hookText('निषाद राजा ने', 'राम को दिया पूरा राज्य', eob(seg(lt, 0.05, 0.3)), 345); } });
    cue(0.05, 'whoosh', { gain: 0.5 }); cue(Wd('राज्य', 0) - 0.05, 'sparkle', { dur: 1.2, gain: 0.6 }); }
  // 2 name
  { const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'Guha with bow on the Ganga bank, name pill',
      draw(lt, d, t) { dawn(t); K.hero(GUHA, { x: 540, y: feet(1.15, 1340), s: 1.15, t, armR: ARM.hip, eyes: 'norm', mouth: 'smile', look: 0.2 }); FX.pill('गुह', 540, 440, 62, '#2F6A5A', '#FFFFFF', eob(seg(lt, Wd('गुह', 1) - st, Wd('गुह', 1) - st + 0.2))); FX.pill('निषादों के राजा', 540, 550, 42, '#6A4A2A', '#FFFFFF', eob(seg(lt, Wd('निषाद', 1) - st, Wd('निषाद', 1) - st + 0.2))); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.6, 'pop'); }
  // 3 food
  { const st = cut(2);
    add({ id: 'S03', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 840], note: 'Guha runs with a bowl of food and honey toward Ram waiting on the bank',
      draw(lt, d, t) { dawn(t); const u = eo(seg(lt, 0, d * 0.8)); K.hero(K.PRINCE_RAM, { x: 820, y: feet(0.85, 1330), s: 0.85, kid: 0.1, t, flip: true, armR: ARM.down, noQuiver: true, mouth: 'smile', look: 0.6 });
        K.hero(GUHA, { x: lerp(-100, 380, u), y: feet(0.9, 1340), s: 0.9, t, run: u < 1, walk: u < 1 ? lt * 10 : null, armR: ARM.point, holdR: (x, y) => K.bowl(x, y, 0.9, true), mouth: 'smile', look: 0.8 }); FX.sparkles(480, 900, 200, lt, 8); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 1.5, 'pop'); }
  // 4 Ram smiles
  { const st = cut(3);
    add({ id: 'S04', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Ram close-up, gentle smile, dawn glow',
      draw(lt, d, t) { dawn(t); FX.vignette(0.3); K.hero(K.PRINCE_RAM, { x: 540, y: 1520, s: 1.5, kid: 0.1, t, armR: ARM.chest, eyes: 'norm', mouth: 'smile', look: 0.1, noQuiver: true }); FX.glow(540, 760, 500, '#FFE08A', 0.3); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + 0.5, 'pop'); }
  // 5 slept on grass
  { const st = cut(4);
    add({ id: 'S05', at: st, punch: 0.1, zoom: 0.12, cam: [540, 880], note: 'night under a tree, Ram asleep on a grass bed, Seeta beside him, fire glow',
      draw(lt, d, t) { camp(t); fire(880, 1300, t, 0.6); mat(400, 1290, '#6A8A3A'); sleeper(420, 1290, 1.7, '#E8A12E'); sleeper(250, 1295, 1.3, '#C8202E'); FX.vignette(0.4); for (let i = 0; i < 3; i++) FX.glowText('\x7a', 560 + i * 90, 1050 - ((lt * 50 + i * 40) % 120), 70, '#DCE8FF', 0.7, 0); FX.pill('सिर्फ़ घास पर', 540, 380, 48, '#3A5A2A', '#FFFFFF', eob(seg(lt, Wd('घास', 4) - st, Wd('घास', 4) - st + 0.2))); } });
    cue(st, 'sparkle', { dur: 1.5, gain: 0.4 }); }
  // 6 Lakshman awake
  { const st = cut(5);
    add({ id: 'S06', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Lakshman close-up by the fire, wide awake, bow in hand, orange light',
      draw(lt, d, t) { camp(t); fire(180, 1300, t, 0.9); FX.vignette(0.5); K.hero(K.PRINCE_LAKSHMAN, { x: 560, y: 1520, s: 1.55, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.2, 0), eyes: 'norm', mouth: 'flat', brow: -0.5, look: -0.4, noQuiver: true }); FX.flash('#FF9A2E', 0.06); FX.pill('लक्ष्मण', 560, 340, 56, '#E8742C', '#FFFFFF', eob(seg(lt, Wd('लक्ष्मण', 5) - st, Wd('लक्ष्मण', 5) - st + 0.2))); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + 0.5, 'heartbeat', { gain: 0.5 }); }
  // 7 Guha asks
  { const st = cut(6);
    add({ id: 'S07', at: st, punch: 0.1, zoom: 0.14, cam: [540, 820], note: 'Guha and Lakshman face each other at the fire, Guha asking',
      draw(lt, d, t) { camp(t); fire(540, 1320, t, 0.7); K.hero(GUHA, { x: 200, y: feet(1.0, 1340), s: 1.0, t, armR: ARM.reach, eyes: 'sad', mouth: '\x6f', look: 0.7, brow: 0.5 }); K.hero(K.PRINCE_LAKSHMAN, { x: 880, y: feet(1.0, 1340), s: 1.0, t, flip: true, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1, 0), noQuiver: true, mouth: 'flat', look: 0.6 }); FX.glowText('\x3f', 540, 520, 200, '#FFE08A', eob(seg(lt, 0.3, 0.55)), 0); FX.vignette(0.35); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + 0.5, 'pop'); }
  // 8 reply
  { const st = cut(7);
    add({ id: 'S08', at: st, punch: 0.2, zoom: 0.26, cam: [540, 760], shake: () => 2, note: 'Lakshman extreme close-up, tearful, looking toward sleeping Ram',
      draw(lt, d, t) { camp(t); fire(120, 1300, t, 1.0); FX.vignette(0.55); K.hero(K.PRINCE_LAKSHMAN, { x: 540, y: 1560, s: 1.8, t, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.8, noQuiver: true }); FX.glow(700, 760, 400, '#FF9A2E', 0.2); } });
    cue(st, 'slam', { gain: 0.4 }); cue(st + 1.5, 'heartbeat', { gain: 0.7 }); }
  // 9 Guha wept
  { const st = cut(8);
    add({ id: 'S09', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Guha close-up, eyes wet, folded hands, firelight',
      draw(lt, d, t) { camp(t); fire(900, 1300, t, 0.8); FX.vignette(0.5); K.hero(GUHA, { x: 540, y: 1530, s: 1.55, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.1 }); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + 0.6, 'plop', { gain: 0.4 }); }
  // 10 matting hair
  { const st = cut(9), sp = Wd('जटा', 9) - st;
    add({ id: 'S10', at: st, punch: 0.1, zoom: 0.14, cam: [540, 820], note: 'dawn: Ram and Lakshman with hair twisted into jata, a banyan tree behind; BANYAN SAP pill',
      draw(lt, d, t) { dawn(t); PL.tree(120, 1300, 1.8, ['#2F7A4B', '#3E8E5A', '#2F7A4B'], '#5E3A22', 1); K.hero(K.RAM, { x: 380, y: feet(1.0, 1340), s: 1.0, t, armR: ARM.chest, eyes: 'norm', mouth: 'flat', look: 0.6, noQuiver: true }); K.hero(K.LAKSHMAN, { x: 740, y: feet(1.0, 1340), s: 1.0, t, flip: true, armR: ARM.chest, eyes: 'norm', mouth: 'flat', look: 0.6, noQuiver: true }); FX.sparkles(560, 700, 300, lt, 10, '#FFE08A', clamp(1 - Math.abs(lt - sp - 0.3))); FX.pill('बरगद का रस', 540, 380, 50, '#5A7A3A', '#FFFFFF', eob(seg(lt, sp, sp + 0.2))); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + sp, 'pop'); }
  // 11 boat
  { const st = cut(10);
    add({ id: 'S11', at: st, punch: 0.1, pan: [-50, 0, 50, 0], zoom: 0.08, cam: [540, 880], note: 'boat with Ram, Seeta, Lakshman sails across the wide Ganga, Guha waves from the bank',
      draw(lt, d, t) { dawn(t); riverBand(920, 1500, t, ['#4A7AA8', '#9ACBE0']); const x = lerp(250, 780, eio(seg(lt, 0, d))); boat(x, 1290, 0.9, t); K.hero(K.RAM, { x: x - 130, y: feet(0.55, 1250), s: 0.55, t, armR: ARM.down, noQuiver: true, mouth: 'flat' }); K.hero(K.SITA, { x: x, y: feet(0.52, 1250), s: 0.52, t, armR: ARM.down }); K.hero(K.LAKSHMAN, { x: x + 130, y: feet(0.55, 1250), s: 0.55, t, armR: ARM.down, noQuiver: true }); FX.pill('गंगा', 540, 380, 50, '#2F6E9A', '#FFFFFF', eob(seg(lt, Wd('गंगा', 10) - st, Wd('गंगा', 10) - st + 0.2))); } });
    cue(st, 'plop', { gain: 0.5 }); cue(st + 1, 'slide', { dur: 2, gain: 0.3 }); }
  // 12 Send this
  { const st = cut(11);
    add({ id: 'S12', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Lakshman awake by the fire again, SEND THIS pill',
      draw(lt, d, t) { camp(t); fire(180, 1300, t, 0.9); FX.vignette(0.45); K.hero(K.PRINCE_LAKSHMAN, { x: 600, y: 1520, s: 1.5, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.2, 0), eyes: 'norm', mouth: 'smile', look: -0.3, noQuiver: true }); FX.pill('उसे भेजिए', 540, 330, 50, '#E8742C', '#FFFFFF', eob(seg(lt, Wd('भेजिए', 11) - st, Wd('भेजिए', 11) - st + 0.2))); FX.sparkles(600, 800, 420, lt, 14); } });
    cue(st, 'pop'); cue(st + 0.4, 'sparkle', { dur: 1.5, gain: 0.5 }); }
  // 13 Sumantra turned home
  { const st = cut(12);
    add({ id: 'S13', at: st, punch: 0.1, pan: [30, 0, -30, 0], zoom: 0.08, cam: [540, 880], note: 'Sumantra drives the empty chariot back along the bank, right to left; Ganga behind',
      draw(lt, d, t) { dawn(t); const x = lerp(1250, 300, eio(seg(lt, 0, d))); ctx.save(); ctx.translate(x, 0); ctx.scale(-1, 1); chariot(0, 1340, 0.8, t, 8); K.hero(SUMANTRA, { x: -80, y: feet(0.5, 1250), s: 0.5, t, flip: true, armR: ARM.hip, eyes: 'sad', mouth: 'frown' }); ctx.restore(); FX.pill('खाली रथ', 540, 380, 48, '#6A4A2A', '#FFFFFF', eob(seg(lt, Wd('खाली', 12) - st, Wd('खाली', 12) - st + 0.2))); } });
    cue(st, 'slide', { dur: 2.5, gain: 0.4 }); }
  // 14 how do I tell the king
  { const st = cut(13), pt = Wd('फ़ॉलो', 13) - st;
    add({ id: 'S14', at: st, punch: 0.2, zoom: 0.22, cam: [540, 780], note: 'Sumantra close-up, grief, how do I tell the king',
      draw(lt, d, t) { dawn(t); FX.flash('#0A1230', 0.25); FX.vignette(0.5); K.hero(SUMANTRA, { x: 540, y: 1530, s: 1.55, t, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.1 }); FX.glowText('\x3f', 860, 480, 200, '#FFE08A', eob(seg(lt, Wd('बताएँ', 13) - st, Wd('बताएँ', 13) - st + 0.2)), 0); } });
    cue(st, 'heartbeat', { gain: 0.7 }); }
  // 15 PART 21
  { const st = at('फ़ॉलो', 13), fr = 0.3;
    add({ id: 'S15', at: st, punch: 0.2, zoom: 0.16, cam: [540, 780], note: 'Sumantra in shadow; question pill, PART 21, FOLLOW pill',
      draw(lt, d, t) { dawn(t); FX.flash('#0A1230', 0.3); FX.vignette(0.5); K.hero(SUMANTRA, { x: 540, y: 1560, s: 1.4, t, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.9 }); endCard(lt, st, 0, fr, 'इक्कीस', 'सोएँ या जागें?', '#E8742C'); } });
    cue(st, 'slam'); cue(st + fr, 'thud'); }
  return { shots: S, cues: CUES };
}
