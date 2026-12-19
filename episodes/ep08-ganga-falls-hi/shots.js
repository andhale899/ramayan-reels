// HINDI copy of ../ep08-ganga-falls/shots.js (anchors + on-screen text in Hindi). EP 8: HOW GANGA CAME DOWN FROM HEAVEN. One shot per cut, placed on the narration's words.
// Frame: Vishwamitra tells it to Ram and Lakshman on the road to Mithila. Look: sky blue + white, a huge waterfall into Shiva's jata, then a winding river.
// The sons of Sagara are shown only as a flash of light and soft grey ash (no gore). Shiva is calm and dignified throughout.
// Shot: { id, at, cam, zoom, pan, shake, punch, note, draw(lt, d, t) }. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const KAPILA = { ...K.GAUTAMA, stole: '#E8A12E', stoleDark: '#B87A1C' };
const SON_A = { ...K.SHATRUGHNA, hair: 'crown' }, SON_B = { ...K.BHARAT, hair: 'crown' }, SON_C = { ...K.PRINCE_LAKSHMAN, hair: 'crown' };

// ---- local props / backdrops (build thread may promote these into the kit) ----
function blueSky(t, warm = 0) {
  const g = ctx.createLinearGradient(0, -300, 0, 1500); g.addColorStop(0, warm ? '#4A90D0' : '#5FB0F0'); g.addColorStop(0.6, '#BFE4FA'); g.addColorStop(1, '#F4FBFF');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
  ctx.save(); ctx.globalAlpha = 0.85;
  for (let i = 0; i < 7; i++) { const x = ((rnd(i) * 1700 + t * 14 * (0.6 + rnd(i + 3))) % 1700) - 300, y = 200 + rnd(i + 9) * 1000, s = 0.8 + rnd(i + 5); ctx.fillStyle = '#FFFFFF'; for (const [dx, dy, r] of [[0, 0, 70], [80, -20, 90], [170, 0, 70], [90, 30, 80]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
// column of falling white water from (x, y0) to (x, y1); k 0..1 how far it has fallen
function waterfall(x, y0, y1, w, t, k = 1) {
  const yy = lerp(y0, y1, k); if (yy <= y0) return;
  const g = ctx.createLinearGradient(0, y0, 0, yy); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#BFE6FA');
  ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w / 2, y0); ctx.lineTo(x + w / 2, y0); ctx.lineTo(x + w * 0.55, yy); ctx.lineTo(x - w * 0.55, yy); ctx.fill();
  ctx.strokeStyle = 'rgba(70,150,215,0.55)'; ctx.lineWidth = 7;
  for (let i = 0; i < 9; i++) { const sx = x + (i - 4) * w / 9.5; for (let j = 0; j < 6; j++) { const yb = y0 + ((t * 900 + j * 320 + i * 97) % 1900); if (yb > yy - 90) continue; ctx.beginPath(); ctx.moveTo(sx, yb); ctx.lineTo(sx, Math.min(yb + 130, yy)); ctx.stroke(); } }
  ctx.restore();
}
function splash(x, y, r, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 16; i++) { const an = -Math.PI * (0.05 + 0.9 * (i / 15)), rr = r * (0.5 + 0.5 * rnd(i)), px = x + Math.cos(an) * rr * (0.7 + 0.3 * Math.sin(t * 8 + i)), py = y + Math.sin(an) * rr * 0.8; ctx.fillStyle = i % 2 ? '#FFFFFF' : '#CFEFFF'; ctx.beginPath(); ctx.arc(px, py, 22 + 24 * rnd(i + 4), 0, TAU); ctx.fill(); }
  ctx.restore();
}
function peak(cx, base, h, w, snow = '#FFFFFF', col = '#7C94B4') {
  ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(cx - w, base); ctx.lineTo(cx - w * 0.12, base - h); ctx.lineTo(cx + w * 0.12, base - h); ctx.lineTo(cx + w, base); ctx.fill();
  ctx.fillStyle = snow; ctx.beginPath(); ctx.moveTo(cx - w * 0.3, base - h * 0.7); ctx.lineTo(cx - w * 0.12, base - h); ctx.lineTo(cx + w * 0.12, base - h); ctx.lineTo(cx + w * 0.3, base - h * 0.7); ctx.lineTo(cx + w * 0.1, base - h * 0.76); ctx.lineTo(cx, base - h * 0.68); ctx.lineTo(cx - w * 0.1, base - h * 0.78); ctx.fill();
}
function himalaya(t) {
  blueSky(t); FX.glow(860, 380, 360, '#FFFFFF', 0.6);
  peak(150, 1500, 700, 520, '#FFFFFF', '#9DB2CE'); peak(930, 1500, 800, 560, '#FFFFFF', '#8EA6C6'); peak(540, 1500, 560, 640, '#F4FBFF', '#7C94B4');
}
// Shiva: calm, eyes closed, hands folded, crescent moon in the jata, trident behind. y = head-centre reference via hero origin.
function shiva(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = '#B8C6D8'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(250, 520); ctx.lineTo(250, -360); ctx.stroke();
  ctx.fillStyle = '#B8C6D8'; for (const dx of [-40, 0, 40]) { ctx.beginPath(); ctx.moveTo(250 + dx - 8, -330); ctx.lineTo(250 + dx, -440); ctx.lineTo(250 + dx + 8, -330); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(210, -330); ctx.lineTo(290, -330); ctx.lineTo(250, -300); ctx.fill();
  ctx.restore();
  K.hero(K.SHIVA, { x, y, s, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'smile', look: 0, ...o });
  ctx.save(); ctx.translate(x, y - 560 * s); ctx.scale(s, s); ctx.fillStyle = '#F4EDE0'; ctx.beginPath(); ctx.arc(0, 0, 34, -2.2, 2.2); ctx.arc(14, -4, 28, 2.1, -2.1, true); ctx.fill(); ctx.restore();
}
// white streams of Ganga flowing out of the jata, k 0..1
function jataStreams(x, y, s, t, k) {
  ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const sd = i < 3 ? -1 : 1, j = i < 3 ? i : i - 3, len = 420 + 130 * j; ctx.lineWidth = 30 - j * 5; ctx.globalAlpha = 0.9;
    ctx.beginPath(); ctx.moveTo(x + sd * 50, y);
    const e = len * k; for (let u = 0; u <= 1.001; u += 0.1) ctx.lineTo(x + sd * (70 + u * (170 + j * 90) * s) + Math.sin(t * 4 + u * 5 + i) * 10, y + 20 + u * e * s);
    ctx.stroke();
  }
  ctx.restore();
}
function horse(x, y, s, t, gal = 1, flip = false) {   // y = ground line
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -s : s, s);
  const ph = t * 12 * gal, W = '#FBF6EA';
  ctx.strokeStyle = '#D8CFBE'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  for (const [lx, p] of [[-120, 0], [-90, 1.6], [110, 0.8], [140, 2.4]]) { ctx.beginPath(); ctx.moveTo(lx, -150); ctx.lineTo(lx + Math.sin(ph + p) * 70, -80 + Math.abs(Math.cos(ph + p)) * -20); ctx.lineTo(lx + Math.sin(ph + p) * 100, -4); ctx.stroke(); }
  ctx.fillStyle = W; ctx.beginPath(); ctx.ellipse(0, -200, 170, 76, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(110, -230); ctx.lineTo(190, -350); ctx.lineTo(250, -330); ctx.lineTo(180, -200); ctx.fill();
  ctx.beginPath(); ctx.ellipse(250, -330, 50, 30, 0.5, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F2B632'; ctx.beginPath(); ctx.moveTo(150, -270); ctx.lineTo(250, -330); ctx.lineTo(252, -310); ctx.lineTo(160, -250); ctx.fill();
  ctx.strokeStyle = '#E8D9B0'; ctx.lineWidth = 22; ctx.beginPath(); ctx.moveTo(-160, -220); ctx.quadraticCurveTo(-240, -190 + Math.sin(ph) * 20, -260, -120); ctx.stroke();
  ctx.fillStyle = '#E8A12E'; ctx.beginPath(); ctx.arc(252, -338, 7, 0, TAU); ctx.fill();
  ctx.restore();
}
function cave(t, glow = 0.5) {
  const g = ctx.createLinearGradient(0, -300, 0, 1500); g.addColorStop(0, '#1C1424'); g.addColorStop(1, '#3E2C3A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
  ctx.fillStyle = '#120C1A'; for (let i = 0; i < 9; i++) { const x = i * 150 - 40; ctx.beginPath(); ctx.moveTo(x, -300); ctx.lineTo(x + 70, 150 + rnd(i) * 300); ctx.lineTo(x + 150, -300); ctx.fill(); }
  FX.glow(540, 800, 900, '#FFB870', glow * 0.35);
  ctx.fillStyle = '#2A1E2C'; ctx.fillRect(-400, 1290, 1900, 700);
}
function ashMound(x, y, s, a = 1, glowA = 0) {
  ctx.save(); ctx.globalAlpha = a; if (glowA > 0) FX.glow(x, y - 40 * s, 150 * s, '#CFEFFF', glowA);
  ctx.fillStyle = '#9A9AA6'; ctx.beginPath(); ctx.moveTo(x - 130 * s, y); ctx.quadraticCurveTo(x - 60 * s, y - 120 * s, x, y - 100 * s); ctx.quadraticCurveTo(x + 70 * s, y - 130 * s, x + 130 * s, y); ctx.fill();
  ctx.fillStyle = '#B8B8C4'; ctx.beginPath(); ctx.moveTo(x - 70 * s, y - 20 * s); ctx.quadraticCurveTo(x, y - 110 * s, x + 60 * s, y - 20 * s); ctx.fill(); ctx.restore();
}
function ashDrift(t, k = 1, x0 = 540, y0 = 1200) {
  ctx.save(); for (let i = 0; i < 40; i++) { const u = ((t * 0.3 + rnd(i)) % 1), x = x0 + (rnd(i + 3) - 0.5) * 700 + Math.sin(t * 2 + i) * 30, y = y0 - u * 700; ctx.globalAlpha = k * (1 - u) * 0.7; ctx.fillStyle = '#C8C8D2'; ctx.beginPath(); ctx.arc(x, y, 5 + rnd(i + 7) * 7, 0, TAU); ctx.fill(); } ctx.restore();
}
function orbs(t, n, x0, y0, rise, col = '#FFF4C8', k = 1) {   // soul-lights rising
  ctx.save(); for (let i = 0; i < n; i++) { const x = x0 + (rnd(i) - 0.5) * 760 + Math.sin(t * 1.5 + i) * 24, y = y0 - rise * (0.2 + rnd(i + 4) * 0.8) - ((t * 60 + i * 40) % 160); FX.glow(x, y, 44, col, 0.7 * k); ctx.globalAlpha = k; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU); ctx.fill(); } ctx.restore();
}
function river(t, u, y0 = 640, y1 = 1260, w0 = 40, w1 = 300) {   // winding river drawn top to bottom, u 0..1 how far it has flowed
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts = []; for (let k = 0; k <= 40 * u; k++) { const v = k / 40, y = lerp(y0, y1, v); pts.push([540 + Math.sin(v * 6 + 0.6) * (150 + v * 150), y, lerp(w0, w1, v)]); }
  for (let k = 1; k < pts.length; k++) { ctx.strokeStyle = '#4FA9D9'; ctx.lineWidth = pts[k][2]; ctx.beginPath(); ctx.moveTo(pts[k - 1][0], pts[k - 1][1]); ctx.lineTo(pts[k][0], pts[k][1]); ctx.stroke(); }
  for (let k = 1; k < pts.length; k++) { ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = pts[k][2] * 0.25; ctx.beginPath(); ctx.moveTo(pts[k - 1][0] + Math.sin(t * 3 + k) * 6, pts[k - 1][1]); ctx.lineTo(pts[k][0] + Math.sin(t * 3 + k) * 6, pts[k][1]); ctx.stroke(); }
  ctx.restore(); return pts[pts.length - 1] || [540, y0, 0];
}
function rathaChariot(x, y, s, t) {   // simple golden chariot, y = ground line, facing right
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const wx of [-60, 90]) { ctx.save(); ctx.translate(wx, -70); ctx.rotate(t * 8); ctx.strokeStyle = '#8A5A1C'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.stroke(); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(i * TAU / 6) * 70, Math.sin(i * TAU / 6) * 70); ctx.stroke(); } ctx.restore(); }
  ctx.fillStyle = '#F2B632'; ctx.fillRect(-120, -250, 300, 130); ctx.fillStyle = '#C98E1B'; ctx.fillRect(-120, -250, 300, 18); ctx.fillStyle = '#C8202E'; ctx.fillRect(-120, -132, 300, 14);
  ctx.strokeStyle = '#C98E1B'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(180, -200); ctx.lineTo(330, -150); ctx.stroke();
  ctx.restore();
}
function ghostWoman(x, y, s, t, a = 0.22) {   // Ahalya, unseen: a shimmering see-through figure
  ctx.save(); ctx.globalAlpha = a * (0.7 + 0.3 * Math.sin(t * 3)); K.hero(K.AHALYA, { x, y, s, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'sad', mouth: 'flat', look: 0.5 }); ctx.restore();
  FX.sparkles(x, y + 100 * s, 260 * s, t, 14, '#E8F4FA', 0.7);
}
const footprint = (x, y, s, a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.ellipse(x, y, 60 * s, 120 * s, 0, 0, TAU); ctx.fill(); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(x - 44 * s + i * 22 * s, y - 138 * s - Math.abs(i - 2) * 6 * s, 14 * s, 0, TAU); ctx.fill(); } ctx.restore(); };

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const bowOf = (s) => (x, y) => K.bow(x + 10, y, 0, s * 1.0, 0);

  // 1 · HOOK: a huge white waterfall pours out of the sky
  {
    const fl = Wd('गिरी', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.2, cam: [540, 760], shake: (lt) => (lt > fl ? 9 * Math.max(0, 1 - (lt - fl) * 2) : 0), note: 'HOOK: a huge white river pours down out of the clouds, camera tilts down with it',
      draw(lt, d, t) {
        blueSky(t); FX.glow(540, 200, 700, '#FFFFFF', 0.7);
        ctx.fillStyle = '#FFFFFF'; for (const [x, y, r] of [[200, 120, 160], [420, 60, 190], [660, 90, 200], [880, 130, 170]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
        waterfall(540, 120, 1450, 360, t, eo(seg(lt, 0, 1.4))); splash(540, 1300, 360, t, seg(lt, 1.2, 1.7)); FX.sparkles(540, 800, 520, lt, 20, '#FFFFFF');
      } });
    cue(0.1, 'whoosh', { gain: 0.7 }); cue(fl, 'slam', { gain: 0.5 });
  }
  // 2 · ...and one god caught it in his hair
  {
    const st = at('थाम', 0);
    add({ id: 'S02', at: st, punch: 0.15, zoom: 0.16, cam: [540, 760], shake: (lt) => 6 * Math.max(0, 1 - lt * 2), note: 'Shiva on a Himalayan peak, calm, the waterfall lands in his jata and the streams spread out',
      draw(lt, d, t) {
        himalaya(t); FX.glow(540, 700, 560, '#FFFFFF', 0.5);
        shiva(540, feet(1.0, 1250), 1.0, t);
        waterfall(540, -300, 360, 300, t, 1); splash(540, 400, 220, t, 0.9); jataStreams(540, 500, 1.0, t, eo(seg(lt, 0.3, 1.4)));
      } });
    cue(st, 'slam', { gain: 0.6 }); cue(st + 0.2, 'sparkle', { dur: 1.6 });
  }
  // 3 · on the road: Vishwamitra, Ram and Lakshman walk to Mithila
  {
    const st = cut(1);
    add({ id: 'S03', at: st, punch: 0.03, zoom: 0.1, pan: [50, 0, -50, 0], cam: [540, 860], note: 'road to Mithila: Vishwamitra walks and talks, Ram and Lakshman a step behind, listening',
      draw(lt, d, t) {
        PL.forest(t, { scroll: lt * 140 });
        const w = lt * 8;
        K.hero(K.PRINCE_LAKSHMAN, { x: 190, y: feet(0.72, 1290), s: 0.72, t, walk: w + 1, armR: ARM.bowHold, holdR: bowOf(0.72), mouth: 'smile', look: 0.7, noQuiver: true });
        K.hero(K.PRINCE_RAM, { x: 410, y: feet(0.72, 1290), s: 0.72, t, walk: w + 0.5, armR: ARM.bowHold, holdR: bowOf(0.72), mouth: 'smile', look: 0.7, noQuiver: true });
        K.hero(K.VISHWAMITRA, { x: 740, y: feet(0.82, 1290), s: 0.82, t, flip: true, walk: w, armR: ARM.bless, armL: [-0.1, -0.1], holdL: (x, y) => K.staff(x, y, 0), mouth: 'smile', look: -0.6 });
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 4 · Sagara's 60,000 sons
  {
    const st = cut(2), sx = Wd('साठ', 2) - st;
    add({ id: 'S04', at: st, punch: 0.1, zoom: 0.14, pan: [-40, 0, 40, 0], cam: [540, 800], note: 'ranks upon ranks of princes marching in a dusty plain, huge 60,000 pops',
      draw(lt, d, t) {
        blueSky(t, 1); ctx.fillStyle = '#C9A66B'; ctx.fillRect(-400, 1000, 1900, 1000); FX.glow(540, 1000, 700, '#FFE9B0', 0.4);
        for (let r = 0; r < 4; r++) for (let i = 0; i < 7 + r; i++) { const s = 0.2 + r * 0.07, x = ((i * 520 / (7 + r) * 1.6 - 160 + r * 40 + lt * 60) % 1300) - 110, cfg = [SON_A, SON_B, SON_C][(i + r) % 3]; K.hero(cfg, { x, y: feet(s, 1000 + r * 95), s, t, walk: lt * 8 + i, armR: ARM.down, mouth: 'flat', noQuiver: true }); }
        FX.glowText('साठ हज़ार', 540, 480, 130, '#FFFFFF', eob(seg(lt, sx - 0.1, sx + 0.2)), -0.04);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sx, 'slam', { gain: 0.6 });
  }
  // 5 · chased the stolen horse
  {
    const st = at('चोरी', 2);
    add({ id: 'S05', at: st, punch: 0.1, zoom: 0.12, pan: [-60, 0, 60, 0], cam: [540, 860], shake: () => 3, note: 'a white sacrificial horse gallops across the plain, glowing, and vanishes into a crack in the earth',
      draw(lt, d, t) {
        blueSky(t, 1); ctx.fillStyle = '#C9A66B'; ctx.fillRect(-400, 1180, 1900, 800); FX.streaks(t, 1, 0.35, '#FFFFFF');
        const u = eio(seg(lt, 0, d)); FX.glow(lerp(-100, 900, u), 960, 380, '#FFE08A', 0.5);
        horse(lerp(-150, 900, u), 1230, 1.0, t, 1);
        ctx.fillStyle = '#2A1E2C'; ctx.beginPath(); ctx.ellipse(980, 1245, 140, 26, 0, 0, TAU); ctx.fill();
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'thud', { gain: 0.5, dur: 1 });
  }
  // 6 · they dig and find Kapila in prayer
  {
    const st = cut(3);
    add({ id: 'S06', at: st, punch: 0.06, zoom: 0.14, pan: [30, 0, -30, 0], cam: [540, 820], note: 'deep underground cave: sage Kapila in calm prayer, golden glow, the horse standing nearby',
      draw(lt, d, t) {
        cave(t, 0.9); FX.glow(540, 800, 600, '#FFE08A', 0.45); FX.sparkles(540, 800, 380, lt, 14);
        horse(850, 1270, 0.5, t, 0, true);
        K.hero(KAPILA, { x: 440, y: feet(0.95, 1290), s: 0.95, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'flat', look: 0 });
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.5 });
  }
  // 7 · they accuse him
  {
    const st = at('दोष', 3);
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.16, cam: [540, 820], shake: () => 4, note: 'three angry princes in the cave point at the sage, torchlight, he is in the glow behind them',
      draw(lt, d, t) {
        cave(t, 1); FX.glow(260, 900, 520, '#FFE08A', 0.35);
        K.hero(KAPILA, { x: 820, y: feet(0.7, 1290), s: 0.7, t, flip: true, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'flat' });
        FX.glow(820, 800, 360, '#FFE08A', 0.35);
        K.hero(SON_A, { x: 150, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.point, eyes: 'angry', mouth: 'frown', brow: -1, look: 0.6, noQuiver: true });
        K.hero(SON_B, { x: 430, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.point, eyes: 'angry', mouth: 'frown', brow: -1, look: 0.6, noQuiver: true });
      } });
    cue(st, 'thud', { gain: 0.6 });
  }
  // 8 · one burning glance: the sage's eyes open, a white flash
  {
    const st = cut(4), bu = Wd('जलती', 4) - st;
    add({ id: 'S08', at: st, punch: 0.25, zoom: 0.26, cam: [540, 740], shake: (lt) => (lt > bu ? 16 * Math.max(0, 1 - (lt - bu) * 2.5) : 2), note: 'close-up of Kapila: eyes snap open, a white-gold flash fills the frame',
      draw(lt, d, t) {
        cave(t, 1); const k = eo(seg(lt, bu, bu + 0.4)); FX.glow(540, 760, 900, '#FFE08A', 0.6 * k);
        K.hero(KAPILA, { x: 540, y: 1500, s: 1.7, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: lt > bu - 0.1 ? 'angry' : 'closed', mouth: 'flat', brow: lt > bu - 0.1 ? -1 : 0, look: 0 });
        FX.shockLines(540, 760, 520, clamp((lt - bu) * 4) * (1 - clamp((lt - bu - 0.5) * 2)), '#FFFFFF');
        FX.flash('#FFFFFF', 0.95 * clamp(1 - Math.abs(lt - bu - 0.2) * 3) * (lt > bu - 0.1 ? 1 : 0));
      } });
    cue(st + bu - 0.05, 'slam', { gain: 0.8 }); cue(st + bu, 'sparkle', { dur: 1.4 });
  }
  // 9 · they were ash: soft grey mounds, no figures left
  {
    const st = at('राख', 4);
    add({ id: 'S09', at: st, punch: 0.06, zoom: 0.12, cam: [540, 860], note: 'silent cave: soft grey ash mounds where the princes stood, ash drifting up in the light',
      draw(lt, d, t) {
        cave(t, 0.5); FX.vignette(0.5);
        ashMound(200, 1100, 1.1); ashMound(540, 1120, 1.5); ashMound(880, 1100, 1.0); ashDrift(t, 1, 540, 1250);
        FX.flash('#FFFFFF', 0.7 * clamp(1 - lt * 3));
      } });
    cue(st, 'thud', { gain: 0.5 });
  }
  // 10 · their souls waited for Ganga's touch
  {
    const st = cut(5), gg = Wd('गंगा', 5) - st;
    add({ id: 'S10', at: st, punch: 0.06, zoom: 0.14, cam: [540, 860], note: 'pale soul-lights hover over the ash, waiting; a ribbon of silver light appears far above at "Ganga"',
      draw(lt, d, t) {
        cave(t, 0.4); FX.vignette(0.5);
        ashMound(220, 1120, 1.1, 1, 0.3); ashMound(540, 1130, 1.5, 1, 0.3); ashMound(860, 1120, 1.0, 1, 0.3);
        orbs(t, 9, 540, 1150, 620, '#CFEFFF', 0.9);
        const k = eo(seg(lt, gg, gg + 0.6)); if (k > 0) { ctx.save(); ctx.globalAlpha = k * 0.8; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(300, -100); ctx.quadraticCurveTo(700, 150, 560, 420 * k); ctx.stroke(); ctx.restore(); FX.glow(560, 300, 260, '#CFEFFF', 0.5 * k); }
      } });
    cue(st, 'sparkle', { dur: 2.2, gain: 0.4 }); cue(st + gg, 'pop');
  }
  // 11 · Bhagiratha's thousand years of penance
  {
    const st = cut(6), th = Wd('हज़ार', 6) - st;
    add({ id: 'S11', at: st, punch: 0.08, zoom: 0.14, cam: [540, 800], note: 'time-lapse: Bhagiratha prays with raised arms on a mountain while sun, moon and snow cycle past',
      draw(lt, d, t) {
        const cyc = lt * 1.1, day = Math.sin(cyc * TAU / 2) > 0;
        const g = ctx.createLinearGradient(0, -300, 0, 1400); g.addColorStop(0, day ? '#5FB0F0' : '#101838'); g.addColorStop(1, day ? '#F4FBFF' : '#3A4A7A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        const a = cyc * Math.PI; FX.glow(540 + Math.cos(a) * 420, 700 - Math.sin(a) * 420, 200, day ? '#FFE9A0' : '#DCE6FF', 0.7);
        ctx.fillStyle = day ? '#FFE9A0' : '#EAF0FF'; ctx.beginPath(); ctx.arc(540 + Math.cos(a) * 420, 700 - Math.sin(a) * 420, 60, 0, TAU); ctx.fill();
        peak(540, 1500, 700, 780, '#FFFFFF', '#7C94B4'); ctx.fillStyle = '#E8F2FA'; ctx.fillRect(-400, 1260, 1900, 700);
        ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 40; i++) { const x = rnd(i) * 1100, y = ((t * 120 + rnd(i + 5) * 1900) % 1900) - 100; ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(x, y, 5 + rnd(i + 2) * 5, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1;
        K.hero(K.BHAGIRATHA, { x: 540, y: feet(1.0, 1260), s: 1.0, t, armR: ARM.up, armL: [-2.75, -0.15], eyes: 'closed', mouth: 'flat', look: 0 });
        FX.pill('हज़ार वर्ष', 540, 330, 66, '#2B7BA8', '#FFFFFF', eob(seg(lt, th - 0.1, th + 0.15)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + th, 'pop');
  }
  // 12 · Ganga agreed
  {
    const st = cut(7), ag = Wd('मान', 7) - st;
    add({ id: 'S12', at: st, punch: 0.1, zoom: 0.16, cam: [540, 760], note: 'the sky opens: Ganga in white and blue glows above the clouds, smiling, streams of light flowing from her hands',
      draw(lt, d, t) {
        blueSky(t); FX.glow(540, 700, 800, '#FFFFFF', 0.8);
        const k = eo(seg(lt, ag - 0.2, ag + 0.6)); ctx.save(); ctx.globalAlpha = 0.9 * k; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 22; ctx.lineCap = 'round';
        for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(540 + sd * 150, 820); ctx.quadraticCurveTo(540 + sd * 380, 1000, 540 + sd * 300 + Math.sin(t * 3) * 14, 1250); ctx.stroke(); } ctx.restore();
        K.hero(K.GANGA, { x: 540, y: feet(1.05, 1250), s: 1.05, t, armR: ARM.beg, armL: [-0.65, -1.25], mouth: 'smile', eyes: 'n', look: 0, wind: 0.2 });
        FX.sparkles(540, 760, 460, lt, 20, '#FFFFFF');
      } });
    cue(st + ag - 0.2, 'sparkle', { dur: 2, gain: 0.6 }); cue(st + ag, 'pop');
  }
  // 13 · but her fall would split the earth
  {
    const st = at('फट', 7), sp = Wd('फट', 7) - st;
    add({ id: 'S13', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], shake: (lt) => 14 * Math.max(0, 1 - lt * 0.7), note: 'the land cracks open: two halves of the mountain slide apart as a white torrent crashes down (warning vision)',
      draw(lt, d, t) {
        blueSky(t, 1); const o = eo(seg(lt, 0.1, 1.3)) * 200;
        ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 940 - o + 400 - 400, 2800); ctx.clip(); ctx.translate(-o, 0); peak(300, 1400, 640, 760, '#FFFFFF', '#8A7A6A'); ctx.fillStyle = '#6A5A4A'; ctx.fillRect(-400, 1250, 1500, 800); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(540 + o * 0, -400, 1000, 2800); ctx.clip(); ctx.translate(o, 0); peak(780, 1400, 640, 760, '#FFFFFF', '#8A7A6A'); ctx.fillStyle = '#6A5A4A'; ctx.fillRect(0, 1250, 1500, 800); ctx.restore();
        ctx.fillStyle = '#FFF4C8'; ctx.fillRect(540 - o, 900, 2 * o, 800); waterfall(540, -300, 1250, 150 + o, t, 1); splash(540, 1250, 300, t, 0.9);
        FX.shockLines(540, 1000, 440, clamp((lt) * 3) * (1 - clamp((lt - 0.5) * 2)), '#FFE08A');
      } });
    cue(st, 'slam', { gain: 0.8 }); cue(st + 0.1, 'thud');
  }
  // 14 · Shiva stood tall (respectful low-angle)
  {
    const st = cut(8), sh = Wd('शिव', 8) - st;
    add({ id: 'S14', at: st, punch: 0.1, zoom: 0.2, cam: [540, 740], note: 'low angle: Shiva stands tall and still on the peak, hands folded, calm, halo of white light',
      draw(lt, d, t) {
        himalaya(t); FX.glow(540, 760, 700, '#FFFFFF', 0.6);
        const u = eo(seg(lt, 0, 1.2)); shiva(540, lerp(feet(0.85, 1330), feet(1.0, 1260), u), lerp(0.85, 1.0, u), t);
        FX.sparkles(540, 760, 520, lt, 16, '#FFFFFF');
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sh, 'sparkle', { dur: 1.6, gain: 0.5 });
  }
  // 15 · Ganga crashed into his hair
  {
    const st = at('टकराईं', 8);
    add({ id: 'S15', at: st, punch: 0.3, zoom: 0.18, cam: [540, 700], shake: (lt) => 22 * Math.max(0, 1 - lt * 1.8), note: 'THE HIT: the full river slams into Shiva\'s jata in a burst of white spray; he stays serene, eyes closed',
      draw(lt, d, t) {
        himalaya(t); FX.glow(540, 520, 800, '#FFFFFF', 0.8);
        shiva(540, feet(1.0, 1270), 1.0, t);
        waterfall(540, -300, 290, 420, t, 1); splash(540, 330, 300, t, 1); jataStreams(540, 520, 1.0, t, eo(seg(lt, 0.2, 1.0)));
        FX.flash('#FFFFFF', 0.8 * clamp(1 - lt * 4));
      } });
    cue(st, 'slam', { gain: 0.9 }); cue(st + 0.05, 'whoosh');
  }
  // 16 · he let her go
  {
    const st = cut(9), lg = Wd('छोड़ा', 9) - st;
    add({ id: 'S16', at: st, punch: 0.1, zoom: 0.18, cam: [540, 760], note: 'close on Shiva: he opens one palm, thin silver streams unwind from his locks and flow free',
      draw(lt, d, t) {
        himalaya(t); FX.glow(540, 700, 600, '#FFFFFF', 0.5);
        const k = eo(seg(lt, lg - 0.2, lg + 0.9));
        shiva(540, feet(1.0, 1280), 1.0, t, { mouth: 'smile' });
        jataStreams(540, 470, 1.0, t, 0.4 + 0.6 * k); FX.sparkles(540, 760, 480, lt, 14, '#FFFFFF');
      } });
    cue(st + lg, 'whoosh'); cue(st + lg, 'sparkle', { dur: 1.6, gain: 0.5 });
  }
  // 17 · she follows Bhagiratha's chariot
  {
    const st = at('रथ', 9);
    add({ id: 'S17', at: st, punch: 0.06, zoom: 0.1, cam: [540, 860], note: 'Bhagiratha drives his golden chariot down the valley and a white river winds after it',
      draw(lt, d, t) {
        blueSky(t); ctx.fillStyle = '#7DBF7A'; ctx.fillRect(-400, 560, 1900, 1600); peak(250, 620, 300, 520, '#FFFFFF', '#9DB2CE'); peak(860, 620, 260, 480, '#FFFFFF', '#9DB2CE');
        const u = clamp(lt / (d - 0.2)), end = river(t, eo(u)); river(t, 0);
        const cx = lerp(120, 820, eio(seg(lt, 0, d))), cy = 1260;
        rathaChariot(cx, cy, 0.95, t * 1.5);
        K.hero(K.BHAGIRATHA, { x: cx + 20, y: cy - 190 - K.FEET * 0.6 + 40, s: 0.6, t, armR: ARM.point, mouth: 'smile', look: 0.9 });
        FX.sparkles(end[0], end[1], 220, lt, 10, '#FFFFFF');
      } });
    cue(st, 'whoosh', { gain: 0.6 });
  }
  // 18 · one touch: the water reaches the ashes
  {
    const st = cut(10), tc = Wd('स्पर्श', 10) - st;
    add({ id: 'S18', at: st, punch: 0.1, zoom: 0.14, cam: [540, 860], note: 'bright water spills into the dark cave and washes over the three ash mounds, they glow white-blue',
      draw(lt, d, t) {
        cave(t, 0.6); const k = eo(seg(lt, tc - 0.2, tc + 0.9));
        ashMound(220, 1100, 1.1, 1 - 0.4 * k, 0.6 * k); ashMound(540, 1120, 1.5, 1 - 0.4 * k, 0.6 * k); ashMound(860, 1100, 1.0, 1 - 0.4 * k, 0.6 * k);
        ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#9FD8F5'; ctx.beginPath(); ctx.moveTo(-100, 1280); for (let x = -100; x <= 1200; x += 60) ctx.lineTo(x, 1280 - 90 * k + Math.sin(x * 0.02 + t * 4) * 12); ctx.lineTo(1200, 1400); ctx.lineTo(-100, 1400); ctx.fill(); ctx.restore();
        FX.glow(540, 1100, 800 * k, '#FFFFFF', 0.5 * k);
      } });
    cue(st + tc, 'sparkle', { dur: 2, gain: 0.7 }); cue(st + tc, 'whoosh', { gain: 0.5 });
  }
  // 19 · sixty thousand souls were free
  {
    const st = at('मुक्त', 10);
    add({ id: 'S19', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'golden souls rise as lights into a gold-and-blue heaven, flash of release',
      draw(lt, d, t) {
        PL.heaven(t, {}); FX.glow(540, 500, 900, '#FFFFFF', 0.6);
        orbs(t * 2, 26, 540, 1250, 1000, '#FFF4C8', 1); FX.sparkles(540, 700, 520, lt, 24, '#FFFFFF');
        FX.flash('#FFFFFF', 0.7 * clamp(1 - lt * 4));
      } });
    cue(st, 'sparkle', { dur: 2.4 }); cue(st, 'pop');
  }
  // 20 · back to the road: Ram and Lakshman bow to the river
  {
    const st = cut(11), bw = Wd('प्रणाम', 11) - st;
    add({ id: 'S20', at: st, punch: 0.05, zoom: 0.12, pan: [20, 0, -20, 0], cam: [540, 820], note: 'dawn on the river bank: Vishwamitra smiles, Ram and Lakshman fold their hands to Ganga flowing before them',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dawn', hut: false }); FX.glow(240, 380, 520, '#FFFFFF', 0.4);
        const bow = 0.3 * eo(seg(lt, bw - 0.1, bw + 0.4));
        K.hero(K.PRINCE_LAKSHMAN, { x: 190, y: feet(0.82, 1290), s: 0.82, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: bow, eyes: 'closed', mouth: 'smile', noQuiver: true });
        K.hero(K.PRINCE_RAM, { x: 470, y: feet(0.82, 1290), s: 0.82, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: bow, eyes: 'closed', mouth: 'smile', noQuiver: true });
        K.hero(K.VISHWAMITRA, { x: 830, y: feet(0.82, 1290), s: 0.82, t, flip: true, armR: ARM.bless, armL: [-0.1, -0.1], holdL: (x, y) => K.staff(x, y, 0), mouth: 'smile', look: -0.5 });
        FX.sparkles(540, 1000, 300, lt, 12, '#FFFFFF');
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.4 });
  }
  // 21 · an empty hermitage
  {
    const st = cut(12), em = Wd('सूने', 12) - st;
    add({ id: 'S21', at: st, punch: 0.08, zoom: 0.12, pan: [-40, 0, 40, 0], cam: [540, 860], note: 'faded, silent hermitage at dusk, no one there; the three travellers walk in small against it',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hutX: 760, hutS: 0.8 }); FX.flash('#8A92A0', 0.32); FX.vignette(0.35);
        const w = lt * 7;
        K.hero(K.PRINCE_LAKSHMAN, { x: 80, y: feet(0.55, 1300), s: 0.55, t, walk: w + 1, armR: ARM.down, noQuiver: true, look: 0.8 });
        K.hero(K.PRINCE_RAM, { x: 250, y: feet(0.55, 1300), s: 0.55, t, walk: w + 0.5, armR: ARM.down, noQuiver: true, look: 0.8, eyes: 'n' });
        K.hero(K.VISHWAMITRA, { x: 430, y: feet(0.6, 1300), s: 0.6, t, walk: w, armR: ARM.down, armL: [-0.1, -0.1], holdL: (x, y) => K.staff(x, y, 0), look: 0.8 });
        FX.pill('सूना?', 600, 420, 60, '#6A7A8A', '#FFFFFF', eob(seg(lt, em, em + 0.2)));
      } });
    cue(st, 'heartbeat', { gain: 0.5 });
  }
  // 22 · a woman lived there, but nobody could see her
  {
    const st = cut(13), sw = Wd('स्त्री', 13) - st, se = Wd('देख', 13) - st;
    add({ id: 'S22', at: st, punch: 0.1, zoom: 0.14, cam: [540, 820], note: 'the hut door: a faint shimmer in the shape of a woman only the camera can see; Ram looks puzzled',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hutX: 700, hutS: 1.05 }); FX.flash('#8A92A0', 0.3);
        ghostWoman(720, feet(0.9, 1300), 0.9, t, 0.12 + 0.28 * eo(seg(lt, sw, sw + 0.8)));
        K.hero(K.PRINCE_RAM, { x: 230, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.down, mouth: 'flat', eyes: 'n', look: 0.9, brow: 0.4, noQuiver: true });
        FX.glowText('?', 480, 560, 130, '#FFFFFF', eob(seg(lt, se, se + 0.2)), 0.1);
      } });
    cue(st + sw, 'sparkle', { dur: 1.8, gain: 0.5 });
  }
  // 23 · waited thousands of years for one footstep
  {
    const st = cut(14), wt = Wd('राह', 14) - st, fs = Wd('कदम', 14) - st;
    add({ id: 'S23', at: st, punch: 0.1, zoom: 0.16, cam: [540, 820], note: 'dusty path: the faint woman waits, folded hands; at "footstep" a glowing footprint lands and light ripples out',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hutX: 880, hutS: 0.7 }); FX.flash('#8A92A0', 0.28);
        ghostWoman(300, feet(0.95, 1300), 0.95, t, 0.3);
        const k = eob(seg(lt, fs, fs + 0.25)); footprint(760, 1180, 0.8, clamp(k));
        if (lt > fs) FX.rings(760, 1180, lt - fs, '#FFE08A', 3, 0); FX.glow(760, 1180, 420 * k, '#FFE08A', 0.6 * clamp(k)); FX.sparkles(760, 1100, 260, lt, 14);
      } });
    cue(st + wt, 'heartbeat', { gain: 0.4 }); cue(st + fs, 'thud', { gain: 0.8 }); cue(st + fs, 'sparkle', { dur: 1.6 });
  }
  // 24 · PART 9
  {
    const st = at('आगे', 15), pr = Wd('आगे', 15) - st, fr = Wd('फ़ॉलो', 15) - st;
    add({ id: 'S24', at: st, punch: 0.2, zoom: 0.16, cam: [540, 760], note: 'dim hermitage glowing from one footprint, PART 9 card + FOLLOW pill',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hutX: 540, hutS: 0.9 }); FX.flash('#101828', 0.5); FX.vignette(0.55);
        footprint(540, 1190, 0.6, 0.9); FX.glow(540, 1190, 360, '#FFE08A', 0.5); FX.sparkles(540, 1000, 300, lt, 14);
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('भाग नौ', 540, 380, 120, '#FFFFFF', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#2B7BA8', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
