// HINDI copy of ../ep21-chitrakoot/shots.js (anchors + on-screen text in Hindi). EP 21: CHITRAKOOT. One shot per cut, placed on the narration's words.
// Look: jade + white, river confluence, raft, leaf hut, peacocks. Local props: confluence, jade, raft, hut, peacock, BHARADVAJA.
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

const BHARADVAJA = { ...K.SAGE, skin: '#BC8A62', shade: '#9E6F4A', lower: '#F1EADB', lowerDark: '#D6CBB2', top: '#F1EADB', stole: '#4E9A6A', stoleDark: '#35774E', belt: '#35774E' };
function peacock(x, y, s, t, fan = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = -5; i <= 5; i++) { const a = i * 0.22 * fan - Math.PI / 2, r = 190 + Math.sin(t * 3 + i) * 6; ctx.strokeStyle = '#2F8A5A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -90); ctx.lineTo(Math.cos(a) * r, -90 + Math.sin(a) * r); ctx.stroke(); ctx.fillStyle = '#2B7BA8'; ctx.beginPath(); ctx.arc(Math.cos(a) * r, -90 + Math.sin(a) * r, 28, 0, TAU); ctx.fill(); ctx.fillStyle = '#F2B632'; ctx.beginPath(); ctx.arc(Math.cos(a) * r, -90 + Math.sin(a) * r, 11, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#1F6AA8'; ctx.beginPath(); ctx.ellipse(0, -80, 55, 40, 0, 0, TAU); ctx.fill(); ctx.strokeStyle = '#1F6AA8'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(30, -100); ctx.quadraticCurveTo(70, -150, 62, -190); ctx.stroke(); ctx.fillStyle = '#1F6AA8'; ctx.beginPath(); ctx.arc(66, -200, 18, 0, TAU); ctx.fill(); ctx.fillStyle = '#E8A12E'; ctx.beginPath(); ctx.moveTo(80, -202); ctx.lineTo(104, -196); ctx.lineTo(80, -192); ctx.fill(); ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-10, -45); ctx.lineTo(-10, 0); ctx.moveTo(14, -45); ctx.lineTo(14, 0); ctx.stroke(); ctx.restore(); }
function raft(x, y, s, t) { ctx.save(); ctx.translate(x, y + Math.sin(t * 2.5) * 8); ctx.rotate(Math.sin(t * 1.8) * 0.03); ctx.scale(s, s); for (let i = 0; i < 5; i++) { ctx.fillStyle = i % 2 ? '#B8A24A' : '#9A8A3A'; ctx.beginPath(); ctx.roundRect(-250, -20 + i * 18, 500, 18, 9); ctx.fill(); } ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 10; for (const bx of [-150, 150]) { ctx.beginPath(); ctx.moveTo(bx, -20); ctx.lineTo(bx, 80); ctx.stroke(); } ctx.restore(); }
function hut(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#8A6A3A'; ctx.fillRect(-170, -200, 340, 200); ctx.fillStyle = '#4E9A4A'; ctx.beginPath(); ctx.moveTo(-230, -190); ctx.lineTo(0, -400); ctx.lineTo(230, -190); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#2F7A3A'; ctx.lineWidth = 8; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 20, -380 + Math.abs(i) * 14); ctx.lineTo(i * 50, -195); ctx.stroke(); } ctx.fillStyle = '#3A2A1C'; ctx.fillRect(-45, -150, 90, 150); ctx.restore(); }
function confluence(t) { grad([[0, '#BFE8D8'], [0.6, '#E8F6EE'], [1, '#F6FBF4']]); hills(820, '#6FB89A', 3, 220); ground(1380, '#9AC4A0');
  for (const [pts, col] of [[[[-100, 820], [450, 980], [540, 1100]], '#2FA88A'], [[[1200, 820], [640, 980], [540, 1100]], '#DCEFF6']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(pts[0][0] - 120, pts[0][1]); ctx.lineTo(pts[0][0] + 120, pts[0][1]); ctx.lineTo(pts[2][0] + 160, 1400); ctx.lineTo(pts[2][0] - 160, 1400); ctx.closePath(); ctx.fill(); }
  ctx.fillStyle = '#6FC8D8'; ctx.beginPath(); ctx.moveTo(380, 1000); ctx.lineTo(700, 1000); ctx.lineTo(820, 1400); ctx.lineTo(260, 1400); ctx.closePath(); ctx.fill(); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const x = 160 + ((i * 131 + t * 60) % 800), y = 900 + (i * 47) % 460; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 30, y - 12, x + 70, y); ctx.stroke(); } ctx.restore(); }
function jade(t) { grad([[0, '#CFEFE0'], [0.5, '#8ACBAA'], [1, '#3F9A78']]); FX.glow(540, 800, 520, '#FFFFFF', 0.4); hills(950, '#4E9A78', 6, 260); riverBand(950, 1250, t, ['#2F8A7A', '#9ADCCB']); ground(1250, '#6AAE7A'); }
export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const pillAt = (txt, x, y, sz, col, w, i, st) => FX.pill(txt, x, y, sz, col, '#FFFFFF', eob(seg(S_LT, Wd(w, i) - st, Wd(w, i) - st + 0.2)));
  let S_LT = 0;

  // 1 HOOK
  { add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.16, cam: [540, 760], note: 'HOOK: Ram face close-up, determined, river behind, hook text',
      draw(lt, d, t) { jade(t); FX.vignette(0.3); K.hero(K.RAM, { x: 540, y: 1530, s: 1.6, t, armR: ARM.down, eyes: '\x6e', mouth: 'smile', brow: -0.3, look: 0.2, noQuiver: true }); hookText('बेड़ा बनाया', 'और नदी पार की', eob(seg(lt, 0.05, 0.3)), 250); } });
    cue(0.05, 'whoosh', { gain: 0.5 }); cue(Wd('बेड़े', 0) - 0.05, 'plop'); }
  // 2 confluence
  { const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.1, zoom: 0.12, cam: [540, 860], note: 'two rivers, jade and white, meet; Ganga and Yamuna pills',
      draw(lt, d, t) { confluence(t); S_LT = lt; FX.pill('गंगा', 220, 760, 44, '#8AB8CE', '#FFFFFF', eob(seg(lt, 0.3, 0.5))); FX.pill('यमुना', 860, 760, 44, '#2F8A7A', '#FFFFFF', eob(seg(lt, 0.5, 0.7))); FX.sparkles(540, 1050, 260, lt, 12); } });
    cue(st, 'plop', { gain: 0.5 }); cue(st + 0.5, 'sparkle', { dur: 1.5, gain: 0.5 }); }
  // 3 Bharadvaja
  { const st = cut(1) + (Wd('ऋषि', 1) - L(1));
    add({ id: 'S03', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'sage Bharadvaja close-up, blessing hand, name pill',
      draw(lt, d, t) { jade(t); FX.vignette(0.3); K.hero(BHARADVAJA, { x: 540, y: 1530, s: 1.5, t, armR: ARM.bless, eyes: '\x6e', mouth: 'smile', look: 0.1 }); FX.pill('ऋषि भरद्वाज', 540, 340, 50, '#35774E', '#FFFFFF', eob(seg(lt, 0.1, 0.3))); } });
    cue(st, 'pop'); }
  // 4 Go to Chitrakoot
  { const st = cut(2);
    add({ id: 'S04', at: st, punch: 0.1, zoom: 0.12, cam: [540, 840], note: 'Bharadvaja points at a distant green mountain; CHITRAKOOT pill',
      draw(lt, d, t) { grad([[0, '#CFEFE0'], [1, '#8ACBAA']]); FX.glow(800, 620, 420, '#FFFFFF', 0.5); ctx.fillStyle = '#5FA88A'; ctx.beginPath(); ctx.moveTo(520, 1000); ctx.lineTo(800, 560); ctx.lineTo(1100, 1000); ctx.fill(); hills(1000, '#4E9A78', 6, 180); ground(1180, '#6AAE7A'); K.hero(BHARADVAJA, { x: 300, y: feet(1.1, 1340), s: 1.1, t, armR: ARM.point, eyes: '\x6e', mouth: 'smile', look: 0.9 }); FX.pill('चित्रकूट', 800, 440, 54, '#2F8A5A', '#FFFFFF', eob(seg(lt, Wd('चित्रकूट', 2) - st, Wd('चित्रकूट', 2) - st + 0.2))); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.7, 'pop'); }
  // 5 no boat
  { const st = cut(3), nb = Wd('नाव', 3) - st;
    add({ id: 'S05', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.08, cam: [540, 860], note: 'Ram, Seeta, Lakshman on the bank of a very wide Yamuna, no boat; NO BOAT glow',
      draw(lt, d, t) { jade(t); riverBand(950, 1250, t, ['#2F8A7A', '#7ACBB8']); ctx.fillStyle = '#2F8A7A'; K.hero(K.RAM, { x: 230, y: feet(0.85, 1340), s: 0.85, t, armR: ARM.hip, noQuiver: true, mouth: 'flat', look: 0.8 }); K.hero(K.SITA, { x: 480, y: feet(0.8, 1340), s: 0.8, t, armR: ARM.down, look: 0.8 }); K.hero(K.LAKSHMAN, { x: 730, y: feet(0.85, 1340), s: 0.85, t, armR: ARM.hip, noQuiver: true, mouth: 'flat', look: 0.8 }); FX.glowText('नाव नहीं', 540, 470, 120, '#FFFFFF', eob(seg(lt, nb, nb + 0.2)), 0); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + nb, 'thud'); }
  // 6 bamboo
  { const st = cut(4), tl = Wd('बाँधे', 4) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'Lakshman chops bamboo, Ram ties logs into a raft on the sand',
      draw(lt, d, t) { jade(t); for (const x of [90, 160, 960]) { ctx.strokeStyle = '#8AB84A'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(x, 1240); ctx.lineTo(x + 10, 560); ctx.stroke(); }
        K.hero(K.LAKSHMAN, { x: 280, y: feet(1.0, 1340), s: 1.0, t, armR: [1.0 + Math.sin(lt * 9) * 0.6, 0.4], holdR: (x, y) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.4); ctx.fillStyle = '#9A9AA0'; ctx.fillRect(-10, -110, 20, 130); ctx.fillStyle = '#C9D0D8'; ctx.fillRect(10, -110, 60, 36); ctx.restore(); }, mouth: 'flat', look: 0.4, noQuiver: true });
        K.hero(K.RAM, { x: 820, y: feet(1.0, 1340), s: 1.0, t, flip: true, armR: ARM.reach, mouth: 'flat', look: 0.4, noQuiver: true }); raft(640, 1290, 0.55, t); FX.pill('राम ने लट्ठे बाँधे', 540, 400, 46, '#6A5A2A', '#FFFFFF', eob(seg(lt, tl, tl + 0.2))); } });
    cue(st, 'tock', { gain: 0.6 }); cue(st + 0.5, 'tock', { gain: 0.6 }); cue(st + 1.0, 'tock', { gain: 0.6 }); cue(st + tl, 'pop'); }
  // 7 Seeta prays
  { const st = cut(5);
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Seeta close-up, folded hands, river glow, gentle sparkles',
      draw(lt, d, t) { jade(t); FX.glow(540, 800, 600, '#FFFFFF', 0.35); FX.vignette(0.3); K.hero(K.SITA, { x: 540, y: 1520, s: 1.5, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'smile', look: 0.1 }); FX.sparkles(540, 800, 420, lt, 16, '#FFFFFF'); } });
    cue(st, 'sparkle', { dur: 2, gain: 0.6 }); }
  // 8 current pulled hard
  { const st = cut(6), cu = Wd('धारा', 6) - st;
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.12, cam: [540, 880], shake: (lt) => (lt > cu ? 5 : 2), note: 'raft with the three, pushed sideways by current, water streaks',
      draw(lt, d, t) { jade(t); riverBand(800, 1600, t * 2.2, ['#2F8A7A', '#7ACBB8']); const x = lerp(330, 640, eio(seg(lt, 0, d))); raft(x, 1290, 0.8, t); K.hero(K.RAM, { x: x - 130, y: feet(0.5, 1260), s: 0.5, t, armR: ARM.down, noQuiver: true, mouth: 'flat' }); K.hero(K.SITA, { x: x, y: feet(0.47, 1260), s: 0.47, t, armR: ARM.chest, armL: [-0.35, -2.55] }); K.hero(K.LAKSHMAN, { x: x + 130, y: feet(0.5, 1260), s: 0.5, t, armR: ARM.down, noQuiver: true }); FX.streaks(t, 1, 0.25, '#FFFFFF', 7); } });
    cue(st, 'plop', { gain: 0.5 }); cue(st + 0.6, 'whoosh', { dur: 2, gain: 0.4 }); }
  // 9 far bank
  { const st = cut(7);
    add({ id: 'S09', at: st, punch: 0.1, pan: [-40, 0, 40, 0], zoom: 0.1, cam: [540, 880], note: 'raft nears green far bank with trees; calm light',
      draw(lt, d, t) { jade(t); riverBand(950, 1600, t, ['#2F8A7A', '#9ADCCB']); for (const x of [120, 300, 960]) PL.tree(x, 1000, 0.9, ['#2F7A4B', '#3E8E5A', '#2F7A4B'], '#5E3A22', 0); const x = lerp(700, 360, eio(seg(lt, 0, d))); raft(x, 1330, 0.8, t); K.hero(K.RAM, { x: x - 130, y: feet(0.5, 1300), s: 0.5, t, armR: ARM.down, noQuiver: true, mouth: 'smile' }); K.hero(K.SITA, { x: x, y: feet(0.47, 1300), s: 0.47, t, armR: ARM.down, mouth: 'smile' }); K.hero(K.LAKSHMAN, { x: x + 130, y: feet(0.5, 1300), s: 0.5, t, armR: ARM.down, noQuiver: true, mouth: 'smile' }); } });
    cue(st, 'slide', { dur: 2, gain: 0.3 }); cue(st + 1.3, 'pop'); }
  // 10 peacocks
  { const st = cut(8);
    add({ id: 'S10', at: st, punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'Chitrakoot hills, two peacocks dancing with fanned tails; pill',
      draw(lt, d, t) { grad([[0, '#BFE8D8'], [0.6, '#8ACBAA'], [1, '#5FA88A']]); FX.glow(540, 620, 520, '#FFFFFF', 0.4); ctx.fillStyle = '#5FA88A'; ctx.beginPath(); ctx.moveTo(100, 1000); ctx.lineTo(420, 480); ctx.lineTo(760, 1000); ctx.fill(); hills(1000, '#4E9A78', 6, 200); ground(1180, '#6AAE7A'); peacock(300, 1330, 1.1, t, 0.6 + 0.4 * Math.sin(lt * 2)); peacock(790, 1340, 1.0, t + 1, 0.6 + 0.4 * Math.cos(lt * 2)); FX.pill('चित्रकूट', 540, 400, 54, '#2F8A5A', '#FFFFFF', eob(seg(lt, Wd('चित्रकूट', 8) - st, Wd('चित्रकूट', 8) - st + 0.2))); FX.sparkles(540, 800, 400, lt, 10); } });
    cue(st, 'sparkle', { dur: 2, gain: 0.5 }); cue(st + 0.7, 'pop'); }
  // 11 hut
  { const st = cut(9);
    add({ id: 'S11', at: st, punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'Lakshman ties leaf roof of a small hut; the hut grows',
      draw(lt, d, t) { jade(t); const u = eo(seg(lt, 0, d * 0.8)); ctx.save(); ctx.globalAlpha = clamp(u * 1.5); hut(700, lerp(1360, 1330, u), 0.9 + 0.2 * u); ctx.restore(); K.hero(K.LAKSHMAN, { x: 300, y: feet(1.05, 1340), s: 1.05, t, armR: [1.4 + Math.sin(lt * 7) * 0.3, 0.2], mouth: 'smile', look: 0.6, noQuiver: true }); FX.sparkles(700, 1000, 300, lt, 10, '#B8E88A'); } });
    cue(st, 'tock', { gain: 0.5 }); cue(st + 0.6, 'tock', { gain: 0.5 }); cue(st + 1.2, 'pop'); }
  // 12 peace
  { const st = cut(10);
    add({ id: 'S12', at: st, punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'the three sit calm before the hut, golden evening glow, peacock nearby',
      draw(lt, d, t) { grad([[0, '#8ACBAA'], [0.6, '#F6E4B0'], [1, '#F6C990']]); FX.glow(540, 860, 640, '#FFE8B0', 0.55); hills(980, '#5FA88A', 6, 220); ground(1180, '#6AAE7A'); hut(830, 1300, 0.9); K.hero(K.RAM, { x: 230, y: feet(0.9, 1340), s: 0.9, t, armR: ARM.chest, mouth: 'smile', look: 0.5, noQuiver: true }); K.hero(K.SITA, { x: 470, y: feet(0.85, 1340), s: 0.85, t, armR: ARM.down, mouth: 'smile', look: 0.5 }); peacock(670, 1360, 0.45, t, 0.8); FX.pill('शांति', 540, 400, 60, '#2F8A5A', '#FFFFFF', eob(seg(lt, Wd('शांति', 10) - st, Wd('शांति', 10) - st + 0.2))); FX.sparkles(540, 800, 460, lt, 14); } });
    cue(st, 'sparkle', { dur: 2, gain: 0.5 }); }
  // 13 king cannot sleep
  { const st = cut(11);
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Ayodhya night chamber, Dasharatha close-up, sleepless, sad; AYODHYA pill',
      draw(lt, d, t) { PL.palaceChamber(t, {}); FX.flash('#0A0A2A', 0.5); FX.vignette(0.6); K.hero(K.KING_DASHARATHA_OLD, { x: 540, y: 1540, s: 1.5, t, armR: ARM.down, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.2 }); FX.pill('अयोध्या', 540, 340, 52, '#7A1E2A', '#FFFFFF', eob(seg(lt, Wd('अयोध्या', 11) - st, Wd('अयोध्या', 11) - st + 0.2))); } });
    cue(st, 'heartbeat', { gain: 0.7 }); }
  // 14 asks Kausalya close
  { const st = cut(12);
    add({ id: 'S14', at: st, punch: 0.15, zoom: 0.14, cam: [540, 820], note: 'Dasharatha and Kausalya sit close in the dim chamber; I MUST CONFESS',
      draw(lt, d, t) { PL.palaceChamber(t, {}); FX.flash('#0A0A2A', 0.4); FX.vignette(0.5); K.hero(K.KING_DASHARATHA_OLD, { x: 300, y: feet(1.0, 1340), s: 1.0, t, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.6 }); K.hero(K.KAUSALYA, { x: 780, y: feet(1.0, 1340), s: 1.0, t, flip: true, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.6 }); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + 1.2, 'heartbeat', { gain: 0.8 }); }
  // 15 PART 22
  { const st = at('फ़ॉलो', 12), fr = 0.3;
    add({ id: 'S15', at: st, punch: 0.2, zoom: 0.16, cam: [540, 780], note: 'Dasharatha in shadow; question pill, PART 22, FOLLOW pill',
      draw(lt, d, t) { PL.palaceChamber(t, {}); FX.flash('#0A0A2A', 0.5); FX.vignette(0.55); K.hero(K.KING_DASHARATHA_OLD, { x: 540, y: 1560, s: 1.4, t, armR: ARM.down, eyes: 'sad', mouth: 'frown', brow: 0.9 }); endCard(lt, st, 0, fr, 'बाईस', 'क्या आप पार करते?', '#2F8A5A'); } });
    cue(st, 'slam'); cue(st + fr, 'thud'); }
  return { shots: S, cues: CUES };
}
