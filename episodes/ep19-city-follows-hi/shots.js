// HINDI copy of ../ep19-city-follows/shots.js (anchors + on-screen text in Hindi). EP 19: THE CITY FOLLOWS. One shot per cut, placed on the narration's words.
// Look: dusty ochre road + night-blue river; crowd of tiny figures. Local props: chariot, horse, fig/crowd, sleeper, riverBand, SUMANTRA, GUHA.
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

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const road = (t, o = {}) => { grad([[0, '#8A5A3A'], [0.5, '#D9A15A'], [1, '#EBC27A']]); FX.glow(800, 620, 420, '#FFE08A', 0.4); hills(1000, '#9A6A44', 3, 300); ground(1180, '#B88A52'); ctx.fillStyle = '#D6AE72'; ctx.beginPath(); ctx.moveTo(-400, 1260); ctx.lineTo(1500, 1260); ctx.lineTo(1500, 1800); ctx.lineTo(-400, 1800); ctx.fill(); if (o.dust !== false) dust(t, o.dust ?? 0.5); };
  const night = (t) => { grad([[0, '#0B1230'], [0.6, '#1E2E5A'], [1, '#2E4A7A']]); stars(t); moon(840, 300); hills(1050, '#14203F', 8, 240); };

  // 1 · HOOK: Ram's face, looking back
  {
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.16, cam: [540, 760], shake: () => 4, note: 'HOOK: Ram close-up looking back, dust behind, hook text',
      draw(lt, d, t) { road(t, { dust: 0.7 }); FX.vignette(0.4); K.hero(K.PRINCE_RAM, { x: 540, y: 1520, s: 1.6, kid: 0.1, t, armR: ARM.down, eyes: 'sad', mouth: 'frown', look: -0.7, noQuiver: true }); hookText('पूरा शहर', 'एक रथ के पीछे दौड़ा', eob(seg(lt, 0.05, 0.3)), 250); FX.streaks(t, -1, 0.25); } });
    cue(0.05, 'whoosh', { gain: 0.5 }); cue(Wd('रथ', 0) - 0.05, 'thud');
  }
  // 2 · Ram left: chariot crossing
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.1, pan: [-60, 0, 60, 0], zoom: 0.08, cam: [540, 880], shake: () => 3, note: 'chariot with Ram, Seeta, Lakshman rides across the dusty road',
      draw(lt, d, t) { road(t); const x = lerp(-300, 520, eio(seg(lt, 0, d))); chariot(x, 1330, 0.78, t);
        K.hero(K.PRINCE_RAM, { x: x - 90, y: feet(0.42, 1230), s: 0.42, kid: 0.1, t, armR: ARM.down, noQuiver: true, mouth: 'flat' }); K.hero(K.BRIDE_SITA, { x: x - 30, y: feet(0.4, 1230), s: 0.4, t, armR: ARM.down }); K.hero(K.PRINCE_LAKSHMAN, { x: x - 150, y: feet(0.4, 1230), s: 0.4, t, armR: ARM.down, noQuiver: true });
        FX.pill('वनवास', 540, 380, 48, '#8A3A1C', '#FFFFFF', eob(seg(lt, 0.4, 0.6))); } });
    cue(st, 'whoosh', { dur: 2, gain: 0.6 });
  }
  // 3 · Sumantra drives hard
  {
    const st = cut(2);
    add({ id: 'S03', at: st, punch: 0.2, zoom: 0.2, cam: [540, 780], shake: () => 7, note: 'Sumantra close-up gripping reins, speed streaks, name pill',
      draw(lt, d, t) { road(t, { dust: 0.6 }); FX.vignette(0.35); K.hero(SUMANTRA, { x: 540, y: 1520, s: 1.5, t, armR: ARM.hip, eyes: 'wide', mouth: 'shout', brow: -0.5, look: 0.4 }); FX.streaks(t, 1, 0.45); FX.pill('सुमंत्र', 540, 340, 56, '#2B7BA8', '#FFFFFF', eob(seg(lt, Wd('सुमंत्र', 2) - st, Wd('सुमंत्र', 2) - st + 0.2))); } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.5, 'thud');
  }
  // 4 · Dasharatha runs
  {
    const st = cut(3), du = Wd('धूल', 3) - st;
    add({ id: 'S04', at: st, punch: 0.1, pan: [30, 0, -30, 0], zoom: 0.1, cam: [540, 840], shake: () => 3, note: 'old Dasharatha running in dust, chariot far ahead',
      draw(lt, d, t) { road(t, { dust: 0.8 }); chariot(lerp(500, 1000, eio(seg(lt, 0, d))), 1180, 0.34, t, 14);
        K.hero(K.KING_DASHARATHA_OLD, { x: 360, y: feet(0.85, 1330), s: 0.85, t, run: true, walk: lt * 11, armR: ARM.reach, armL: [1.2, 0.3], eyes: 'sad', mouth: 'shout', brow: 0.8, look: 0.8 });
        dust(t * 1.5, 0.5 * seg(lt, du - 0.3, du), '#C9A064', 1320); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.5, 'heartbeat', { dur: 2, gain: 0.5 });
  }
  // 5 · Kausalya runs, calling
  {
    const st = cut(4);
    add({ id: 'S05', at: st, punch: 0.15, zoom: 0.18, cam: [540, 800], shake: () => 3, note: 'Kausalya running toward camera-left, arm stretched out, calling',
      draw(lt, d, t) { road(t, { dust: 0.7 }); FX.vignette(0.3); K.hero(K.KAUSALYA, { x: 480, y: feet(1.1, 1360), s: 1.1, t, run: true, walk: lt * 10, armR: ARM.reach, armL: [1.2, 0.3], eyes: 'sad', mouth: 'shout', brow: 0.9, look: 0.9 });
        FX.pill('कौशल्या', 540, 330, 54, '#E8A12E', '#3A2A1C', eob(seg(lt, 0.1, 0.3))); FX.rings(300, 760, lt, '#FFFFFF', 3, 0); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.6, 'pop');
  }
  // 6 · Ram looked back
  {
    const st = cut(5), nb = Wd('देखा', 5) - st;
    add({ id: 'S06', at: st, punch: 0.25, zoom: 0.26, cam: [540, 760], shake: (lt) => (lt > nb ? 6 : 2), note: 'Ram extreme close-up, tearful, looking back over shoulder',
      draw(lt, d, t) { road(t, { dust: 0.5 }); FX.vignette(0.55); FX.glow(540, 760, 520, '#FFE08A', 0.25); K.hero(K.PRINCE_RAM, { x: 540, y: 1560, s: 1.8, kid: 0.1, t, armR: ARM.down, eyes: 'sad', mouth: 'frown', brow: 0.9, look: -0.9, noQuiver: true }); } });
    cue(st, 'slam', { gain: 0.5 }); cue(st + nb, 'heartbeat', { gain: 0.8 });
  }
  // 7 · Faster
  {
    const st = cut(6), fa = Wd('तेज़', 6) - st;
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.14, cam: [540, 840], shake: () => 8, note: 'chariot at full speed toward the left-to-right, speed streaks, FASTER glow text',
      draw(lt, d, t) { road(t, { dust: 0.9 }); const x = lerp(-100, 700, eo(seg(lt, 0, d))); chariot(x, 1330, 0.8, t, 20);
        K.hero(SUMANTRA, { x: x - 120, y: feet(0.42, 1230), s: 0.42, t, armR: ARM.hip, mouth: 'shout' }); K.hero(K.PRINCE_RAM, { x: x - 40, y: feet(0.42, 1230), s: 0.42, kid: 0.1, t, armR: ARM.down, noQuiver: true, mouth: 'flat', look: -0.8 });
        FX.streaks(t, 1, 0.5); FX.glowText('और तेज़!', 540, 440, 150, '#FFD43B', eob(seg(lt, fa, fa + 0.2)), -0.05); } });
    cue(st, 'whoosh', { dur: 2, gain: 0.7 }); cue(st + fa, 'slam', { gain: 0.6 });
  }
  // 8 · people would not turn back: big crowd
  {
    const st = cut(7);
    add({ id: 'S08', at: st, punch: 0.15, pan: [50, 0, -50, 0], zoom: 0.1, cam: [540, 840], note: 'a huge crowd of small figures runs through the dust, faces to the chariot',
      draw(lt, d, t) { road(t, { dust: 0.7 }); for (let r = 0; r < 3; r++) crowd(-60 + r * 40, 1270 + r * 34, 14, 0.7 + r * 0.12, t + r, 76, true); } });
    cue(st, 'whoosh', { dur: 2, gain: 0.5 }); cue(st + 0.9, 'thud');
  }
  // 9 · Tamasa river at dusk
  {
    const st = cut(8), th = Wd('हज़ारों', 8) - st;
    add({ id: 'S09', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.08, cam: [540, 840], note: 'dusk river, a long line of people walks to the bank; TAMASA pill',
      draw(lt, d, t) { grad([[0, '#3A2A5A'], [0.5, '#C9644A'], [1, '#F2B27A']]); hills(900, '#4A3050', 4, 220); riverBand(900, 1180, t, ['#5A4A7A', '#E8A07A']); ground(1180, '#7A5A3A'); for (let i = 0; i < 20; i++) fig(((i * 80 + lt * 60) % 1300) - 100, 1230 + (i % 3) * 36, 0.8, CROWD[i % CROWD.length], t * 6 + i, true);
        FX.pill('तमसा नदी', 540, 380, 50, '#2F4E8A', '#FFFFFF', eob(seg(lt, Wd('तमसा', 8) - st, Wd('तमसा', 8) - st + 0.2))); } });
    cue(st, 'plop', { gain: 0.4 }); cue(st + 1.2, 'pop');
  }
  // 10 · asleep on the banks
  {
    const st = cut(9);
    add({ id: 'S10', at: st, punch: 0.1, zoom: 0.14, cam: [540, 880], note: 'night, moon, many people sleeping along the bank',
      draw(lt, d, t) { night(t); riverBand(980, 1160, t, ['#14305A', '#2E5A8A']); ground(1160, '#1E2A3A'); for (let i = 0; i < 14; i++) sleeper(60 + (i % 7) * 150 + (i > 6 ? 60 : 0), 1270 + Math.floor(i / 7) * 120, 1.0, CROWD[i % CROWD.length]); FX.vignette(0.4);
        for (let i = 0; i < 3; i++) FX.glowText('z', 280 + i * 260, 1100 - ((lt * 60 + i * 40) % 120), 70, '#DCE8FF', 0.7, 0); } });
    cue(st, 'sparkle', { dur: 1.5, gain: 0.4 });
  }
  // 11 · Ram whispers
  {
    const st = cut(10), wk = Wd('जाग', 10) - st;
    add({ id: 'S11', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Ram close-up in moonlight, whispering, glance back; the words NOW',
      draw(lt, d, t) { night(t); FX.vignette(0.5); FX.glow(540, 760, 500, '#9FB4FF', 0.25); K.hero(K.PRINCE_RAM, { x: 540, y: 1520, s: 1.55, kid: 0.1, t, armR: ARM.down, eyes: 'norm', mouth: "o", look: -0.6, noQuiver: true }); FX.glowText('अभी', 540, 380, 150, '#FFFFFF', eob(seg(lt, Wd('अभी', 10) - st, Wd('अभी', 10) - st + 0.2)), 0); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + wk, 'heartbeat', { gain: 0.5 });
  }
  // 12 · chariot slips away
  {
    const st = cut(11);
    add({ id: 'S12', at: st, punch: 0.1, pan: [40, 0, -40, 0], zoom: 0.06, cam: [540, 900], note: 'chariot slips along the night river road, small, left to right; sleepers in front',
      draw(lt, d, t) { night(t); riverBand(980, 1100, t, ['#14305A', '#2E5A8A']); ground(1100, '#1E2A3A'); const x = lerp(-300, 1100, eio(seg(lt, 0, d))); FX.flash('#0A1230', 0.15); chariot(x, 1230, 0.46, t, 8); for (let i = 0; i < 6; i++) sleeper(80 + i * 190, 1380 + (i % 2) * 70, 1.1, CROWD[i % CROWD.length]); FX.vignette(0.4); } });
    cue(st, 'slide', { dur: 2.5, gain: 0.4 });
  }
  // 13 · turning the wheels, hiding tracks
  {
    const st = cut(12), tr = Wd('निशान', 12) - st;
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.12, cam: [540, 860], note: 'top view feel: two wheel tracks on the sand go one way then loop off; Sumantra turns the chariot',
      draw(lt, d, t) { night(t); ground(1000, '#6A5A4A'); ctx.save(); ctx.strokeStyle = '#4A3A2E'; ctx.lineWidth = 14; const u = eo(seg(lt, 0, tr + 0.4)); for (const o of [-26, 26]) { ctx.beginPath(); ctx.moveTo(-100, 1300 + o); ctx.bezierCurveTo(300, 1300 + o, 500, 1240 + o, 640 * u + 100, 1100 + o * 0.4 - 160 * u); ctx.stroke(); } ctx.restore();
        K.hero(SUMANTRA, { x: 300, y: feet(0.85, 1330), s: 0.85, t, armR: ARM.hip, eyes: 'norm', mouth: 'flat', look: 0.7 }); chariot(lerp(580, 760, eo(seg(lt, 0.2, 1.4))), 1380, 0.4, t, 6);
        FX.pill('निशान मिटाए', 540, 400, 48, '#6A4A2A', '#FFFFFF', eob(seg(lt, tr, tr + 0.2))); FX.vignette(0.35); } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + tr, 'tock');
  }
  // 14 · dawn, empty road
  {
    const st = cut(13), em = Wd('सूनी', 13) - st;
    add({ id: 'S14', at: st, punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'dawn, the crowd waking and staring at an empty road; one points; EMPTY glow text',
      draw(lt, d, t) { grad([[0, '#E8A07A'], [0.5, '#F6C990'], [1, '#FBE0A8']]); FX.glow(540, 900, 600, '#FFE8B0', 0.5); hills(1000, '#B88A6A', 2, 260); ground(1180, '#D6AE72'); ctx.fillStyle = '#EBC27A'; ctx.fillRect(-400, 1260, 1900, 700); crowd(60, 1300, 6, 1.1, t, 150, false); FX.glowText('सूनी सड़क', 540, 520, 150, '#8A3A1C', eob(seg(lt, em, em + 0.25)), 0); } });
    cue(st, 'sparkle', { dur: 1.5, gain: 0.5 }); cue(st + em, 'thud', { gain: 0.6 });
  }
  // 15 · Ganga, hunter king waiting
  {
    const st = cut(14), hk = Wd('निषाद', 14) - st, fo = Wd('दोस्त', 14) - st;
    add({ id: 'S15', at: st, punch: 0.15, zoom: 0.2, cam: [540, 800], note: 'the wide Ganga at dawn, Guha stands on the bank with arms folded, bow on shoulder; FRIEND OR ENEMY? pill',
      draw(lt, d, t) { grad([[0, '#6A8AB8'], [0.5, '#F6B88A'], [1, '#FBE0A8']]); hills(900, '#7A8A9A', 6, 200); riverBand(900, 1180, t, ['#4A7AA8', '#B8D8EA']); ground(1180, '#8A6A44');
        const k = eo(seg(lt, hk - 0.2, hk + 0.4)); K.hero(GUHA, { x: 540, y: lerp(1700, 1520, k), s: 1.45, t, armR: ARM.hip, armL: [0.6, -2.0], eyes: 'norm', mouth: 'flat', brow: -0.3, look: -0.2 });
        FX.pill('दोस्त या दुश्मन?', 540, 330, 54, '#C8202E', '#FFFFFF', eob(seg(lt, fo, fo + 0.2))); FX.vignette(0.3); } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hk, 'thud'); cue(st + fo, 'heartbeat');
  }
  // 16 · PART 20
  {
    const st = at('फ़ॉलो', 14), pr = 0, fr = 0.3;
    add({ id: 'S16', at: st, punch: 0.2, zoom: 0.16, cam: [540, 780], note: 'Guha silhouette at dawn; question pill, PART 20, FOLLOW pill',
      draw(lt, d, t) { grad([[0, '#2E3A5A'], [0.5, '#C9744A'], [1, '#F2B27A']]); riverBand(960, 1200, t, ['#3A5A8A', '#B87A6A']); ground(1200, '#4A3A2E'); FX.silhouette(() => K.hero(GUHA, { x: 540, y: 1560, s: 1.4, t, armR: ARM.hip, armL: [0.6, -2.0] }), '#0B0612', 0.85); FX.vignette(0.4);
        endCard(lt, st, 0.0, fr, 'बीस', 'रुकें या चलें?'); } });
    cue(st, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
