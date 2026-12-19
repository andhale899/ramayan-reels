// HINDI copy of ../ep10-shiva-bow/shots.js (anchors + on-screen text in Hindi). EP 10: SHIVA BOW AND THE GIRL IN THE FURROW. One shot per cut, placed on the narration words.
// Look: earth brown + iron grey, a ploughed field with a glowing baby in the furrow, a giant iron chest on eight wheels. Gold only for Sita and the bow's glint.
// Shot: { id, at, cam, zoom, pan, shake, punch, note, draw(lt, d, t) }. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// ---- local props / backdrops (build thread may promote these into the kit) ----
const KINGS = [
  { ...K.DASHARATHA, lower: '#2B5A8A', lowerDark: '#1E4064', stole: '#C9862A', stoleDark: '#9A6418', hairCol: '#1E1416', beard: '#2A2020', mustache: '#2A2020', brow: '#1E1416' },
  { ...K.DASHARATHA, skin: '#B88660', shade: '#9A6E4C', lower: '#6A2A7A', lowerDark: '#4C1E58', stole: '#E8A12E', stoleDark: '#B87A1C', hairCol: '#1E1416', beard: '#1E1416', mustache: '#1E1416', brow: '#1E1416' },
  { ...K.DASHARATHA, skin: '#E0B088', shade: '#C0926C', lower: '#2F7A6A', lowerDark: '#1F5A4C', stole: '#C8202E', stoleDark: '#961620', hairCol: '#4A3A2A', beard: '#4A3A2A', mustache: '#4A3A2A', brow: '#4A3A2A' },
  { ...K.DASHARATHA, skin: '#C4946C', shade: '#A67A56', lower: '#B8323E', lowerDark: '#8A2430', stole: '#F2B632', stoleDark: '#C9961A', hairCol: '#2A2020', beard: '#2A2020', mustache: '#2A2020', brow: '#2A2020' },
];
// ploughed field at dusk-gold dawn: furrow rows converge toward a horizon. ground line y 1000
function field(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1000); g.addColorStop(0, o.top || '#F2B07A'); g.addColorStop(1, o.bot || '#F8D9A8'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1400);
  ctx.fillStyle = '#E8C48A'; ctx.beginPath(); ctx.arc(780, 780, 90, 0, TAU); ctx.fill();
  ctx.fillStyle = '#8A6A4A'; ctx.beginPath(); ctx.moveTo(-400, 1000); for (let x = -400; x <= 1500; x += 100) ctx.lineTo(x, 920 - 50 * Math.sin(x * 0.006 + 1) - 30 * Math.sin(x * 0.015)); ctx.lineTo(1500, 1000); ctx.fill();
  ctx.fillStyle = '#6A4A2E'; ctx.fillRect(-400, 1000, 1900, 1400);
  for (let i = 0; i < 9; i++) { const y = 1010 + i * i * 9 + i * 14, h = 8 + i * 5; ctx.fillStyle = i % 2 ? '#573C25' : '#7E5A38'; ctx.fillRect(-400, y, 1900, h); ctx.fillStyle = '#3E2A1A'; ctx.fillRect(-400, y + h, 1900, 3 + i); }
  // distant trees
  for (const x of [120, 300, 940]) { ctx.fillStyle = '#4A3A24'; ctx.fillRect(x - 6, 840, 12, 90); ctx.fillStyle = '#5E7A3E'; ctx.beginPath(); ctx.arc(x, 820, 50, 0, TAU); ctx.fill(); }
}
// a wooden plough with a pointed iron blade; (x, y) = blade tip on the ground
function plough(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = '#6A4424'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(-60, -170); ctx.lineTo(-60, -330); ctx.stroke();
  ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-60, -240); ctx.lineTo(-480, -330); ctx.stroke();
  ctx.fillStyle = '#7C828A'; ctx.beginPath(); ctx.moveTo(24, 6); ctx.lineTo(-34, -52); ctx.lineTo(-6, -64); ctx.closePath(); ctx.fill();
  ctx.restore();
}
// the great iron chest on eight wheels. (x, y) = ground under the middle; lid 0..1 opens it; four wheels visible per side, "x8" shown by the caller.
function bowChest(x, y, s = 1, lid = 0, t = 0, roll = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const W2 = 760, H2 = 230, wy = -70;
  ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.ellipse(0, 0, W2 / 2 + 40, 26, 0, 0, TAU); ctx.fill();
  const wheelR = 64;
  for (let i = 0; i < 4; i++) {
    const wx = -W2 / 2 + 90 + i * ((W2 - 180) / 3);
    ctx.save(); ctx.translate(wx, wy); ctx.rotate(roll);
    ctx.fillStyle = '#2A2C30'; ctx.beginPath(); ctx.arc(0, 0, wheelR, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A5E66'; ctx.beginPath(); ctx.arc(0, 0, wheelR - 14, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#2A2C30'; ctx.lineWidth = 9; for (let k = 0; k < 4; k++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(-wheelR + 14, 0); ctx.lineTo(wheelR - 14, 0); ctx.stroke(); }
    ctx.fillStyle = '#B0B4BC'; ctx.beginPath(); ctx.arc(0, 0, 13, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.fillStyle = '#3A3D44'; ctx.fillRect(-W2 / 2 - 10, wy - 20, W2 + 20, 34);   // axle bed
  // body
  const bx = -W2 / 2, by = wy - 20 - H2;
  ctx.fillStyle = '#6E737C'; ctx.fillRect(bx, by, W2, H2); ctx.fillStyle = '#585D66'; ctx.fillRect(bx, by + H2 - 50, W2, 50);
  ctx.fillStyle = '#42464E'; for (const f of [0.1, 0.5, 0.9]) ctx.fillRect(bx + W2 * f - 22, by, 44, H2);
  for (let i = 0; i < 18; i++) { ctx.fillStyle = '#A9AEB6'; ctx.beginPath(); ctx.arc(bx + 22 + i * 42, by + 20, 7, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(bx + 22 + i * 42, by + H2 - 20, 7, 0, TAU); ctx.fill(); }
  // lid hinged at the back (top edge), lifts by rotating up
  ctx.save(); ctx.translate(bx + W2, by); ctx.rotate(-lid * 1.1); ctx.translate(-W2, 0);
  ctx.fillStyle = '#7E838C'; ctx.fillRect(-6, -52, W2 + 12, 52); ctx.fillStyle = '#42464E'; ctx.fillRect(-6, -52, W2 + 12, 10);
  ctx.fillStyle = '#A9AEB6'; ctx.beginPath(); ctx.arc(W2 / 2, -26, 14, 0, TAU); ctx.fill();
  ctx.restore();
  if (lid > 0.05) { ctx.globalAlpha = lid * 0.9; FX.glow(0, by - 10, 330, '#FFE08A', 0.7); ctx.globalAlpha = 1; }
  ctx.restore();
}
// a rope from the chest's front to a puller; pullers are small kit figures leaning forward
function pullers(x0, y, s, n, t, step = 120) {
  for (let i = 0; i < n; i++) {
    const c = KINGS[i % 4], x = x0 - i * step;
    K.hero({ ...c, hair: 'jata', hairCol: '#1E1416', lower: i % 2 ? '#B8A07A' : '#8A6A4A', lowerDark: '#6A4E34', stole: '#6A4E34', stoleDark: '#4E3822', border: '#6A4E34', necklace: false, earring: false, armband: false, bangles: false, anklet: false, tilak: false, beard: null, mustache: null },
      { x, y: feet(s, y), s, t, walk: t * 4 + i, armR: [-1.2, -0.2], armL: [-1.2, -0.2], mouth: 'flat', eyes: 'n', flip: true, noQuiver: true });
  }
}
const pill = (text, x, y, col, k, size = 52) => FX.pill(text, x, y, size, col, '#FFFFFF', k);

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: the iron chest rolls in huge, "5,000" slams on "thousand"
  {
    const th = Wd('हज़ार', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 780], shake: (lt) => 6 + (lt > th ? 10 * Math.max(0, 1 - (lt - th) * 3) : 0), note: 'HOOK: giant iron chest on wheels rolls toward us in a stone hall, huge 5,000 on "thousand"',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#202228', 0.55);
        const u = eo(clamp(lt / 2.4));
        bowChest(lerp(900, 540, u), 1230, lerp(0.9, 1.15, u), 0, t, lt * 4);
        FX.sparkles(540, 800, 300, lt, 6, '#FFFFFF', 0.4);
        FX.glowText('पाँच हज़ार', 540, 470, 120, '#FFFFFF', eob(seg(lt, th, th + 0.22)), 0.05);
        FX.flash('#FFFFFF', 0.4 * clamp(1 - Math.abs(lt - th) * 5));
      } });
    cue(0.1, 'thud', { gain: 0.8 }); cue(0.7, 'thud', { gain: 0.7 }); cue(th, 'slam', { gain: 0.8 });
  }
  // 2 · line of men dragging it, ropes taut (shows the number)
  {
    const st = at('अंदर', 0);
    add({ id: 'S02', at: st, punch: 0.1, pan: [-60, 0, 60, 0], zoom: 0.12, cam: [540, 840], shake: () => 3, note: 'side view: a long row of men leaning on ropes drag the chest, dust, rows going off the frame',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#202228', 0.45);
        bowChest(820, 1250, 0.7, 0, t, -lt * 5);
        pullers(380, 1260, 0.5, 5, t, 110); FX.streaks(t, -1, 0.15, '#D9C7A0', 6);
        ctx.strokeStyle = '#8A6A44'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(560, 1100); ctx.lineTo(80, 1060); ctx.stroke();
        pill('पाँच हज़ार लोग', 540, 480, '#6E737C', eob(seg(lt, 0.2, 0.45)), 64);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.5, 'thud', { gain: 0.5 });
  }
  // 3 · Shiva's own bow (glowing bow lifts from the chest in a pale blue aura, small Shiva figure)
  {
    const st = cut(1);
    add({ id: 'S03', at: st, punch: 0.12, zoom: 0.2, cam: [540, 780], note: 'Shiva rises in a pale blue aura, the great bow glints gold behind him',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 2000); g.addColorStop(0, '#1A1A30'); g.addColorStop(1, '#4A4650'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        FX.glow(540, 780, 760, '#9FB8E0', 0.4); FX.sparkles(540, 780, 500, lt, 14, '#BFD4F2');
        K.bow(820, 760, 0, 2.2, 0);
        K.hero(K.SHIVA, { x: 420, y: feet(1.05, 1300), s: 1.05, t, armR: ARM.bless, armL: [-0.1, -0.1], mouth: 'flat', eyes: 'n', look: 0.2 });
        pill('शिव का धनुष', 540, 330, '#3F5A8A', eob(seg(lt, 0.3, 0.55)), 62);
      } });
    cue(st, 'sparkle', { dur: 1.6 }); cue(st + 0.3, 'pop');
  }
  // 4 · Janaka guarded it
  {
    const st = cut(2);
    add({ id: 'S04', at: st, punch: 0.08, pan: [30, 0, -30, 0], zoom: 0.14, cam: [540, 800], note: 'King Janaka stands beside the iron chest in his hall, hand resting on the lid',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#202228', 0.3);
        bowChest(720, 1260, 0.62, 0, t);
        K.hero(K.JANAKA, { x: 260, y: feet(0.95, 1300), s: 0.95, t, armR: ARM.bless, mouth: 'flat', eyes: 'n', look: 0.5 });
        pill('राजा जनक', 260, 400, '#2F8A5A', eob(seg(lt, 0.4, 0.65)), 52);
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 5 · ploughing a sacred field
  {
    const st = cut(3);
    add({ id: 'S05', at: st, punch: 0.06, pan: [-60, 0, 60, 0], zoom: 0.12, cam: [540, 880], note: 'dawn field: Janaka ploughs along a furrow, soil turning, sun low',
      draw(lt, d, t) {
        field(t); const x = lerp(240, 800, eio(seg(lt, 0, d)));
        FX.glow(780, 780, 500, '#FFD08A', 0.4);
        plough(x + 60, 1255, 0.9, -0.05 * Math.sin(t * 6));
        K.hero(K.JANAKA, { x: x - 150, y: feet(0.82, 1290), s: 0.82, t, walk: lt * 6, armR: [0.9, 0.4], armL: [0.8, 0.5], mouth: 'smile', eyes: 'n', look: 0.7, noQuiver: true });
        for (let i = 0; i < 8; i++) { ctx.fillStyle = '#6A4A2E'; ctx.beginPath(); ctx.arc(x + 40 + i * 14 + lt * 20, 1230 - Math.abs(Math.sin(t * 5 + i)) * 40, 7, 0, TAU); ctx.fill(); }
        pill('पवित्र खेत', 540, 400, '#8A5A2B', eob(seg(lt, 0.3, 0.55)), 52);
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 6 · the plough stops, something in the furrow (jolt, light seeps up)
  {
    const st = cut(4), sp = Wd('रुक', 4) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.2, cam: [540, 950], shake: (lt) => (lt > sp ? 14 * Math.max(0, 1 - (lt - sp) * 3) : 0), note: 'close on the plough blade jolting to a halt in the soil, a golden glow seeping up from the furrow',
      draw(lt, d, t) {
        field(t, { top: '#D89A6A' });
        const k = eo(seg(lt, sp, sp + 1.2));
        FX.glow(560, 1250, 160 + 420 * k, '#FFE08A', 0.2 + 0.6 * k);
        plough(520, 1250, 1.3, lt > sp ? -0.18 : -0.05);
        K.hero(K.JANAKA, { x: 210, y: feet(0.95, 1300), s: 0.95, t, armR: [0.9, 0.4], armL: [0.8, 0.5], mouth: 'o', eyes: 'wide', look: 0.7, brow: 0.8, noQuiver: true });
        FX.sparkles(560, 1200, 260 * k, lt, 14);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sp, 'thud', { gain: 0.8 }); cue(st + sp + 0.5, 'sparkle', { dur: 1.6 });
  }
  // 7 · a glowing baby girl
  {
    const st = cut(5);
    add({ id: 'S07', at: st, punch: 0.16, zoom: 0.26, cam: [540, 960], note: 'baby Sita glowing in the open furrow, soil around, golden sparkles and rays',
      draw(lt, d, t) {
        field(t, { top: '#E8B07A' }); FX.glow(540, 1150, 700, '#FFE08A', 0.55);
        ctx.fillStyle = '#3E2A1A'; ctx.beginPath(); ctx.ellipse(540, 1260, 440, 100, 0, 0, TAU); ctx.fill(); ctx.fillStyle = '#5A3F26'; ctx.beginPath(); ctx.ellipse(540, 1240, 380, 70, 0, 0, TAU); ctx.fill();
        K.baby(540, 1060 - 20 * Math.sin(lt * 2), 1.45, '#C8202E', '#E6B48A', t);
        FX.sparkles(540, 1050, 380, lt, 22);
      } });
    cue(st, 'sparkle', { dur: 2 }); cue(st + 0.1, 'pop');
  }
  // 8 · named her Sita = furrow
  {
    const st = cut(6), fu = Wd('रेखा', 6) - st;
    add({ id: 'S08', at: st, punch: 0.1, zoom: 0.18, cam: [540, 800], note: 'Janaka lifts baby Sita, tender; name pill SITA then "= FURROW" with a furrow line drawn beneath',
      draw(lt, d, t) {
        field(t, { top: '#F4C08A' }); FX.glow(540, 860, 600, '#FFE08A', 0.4);
        K.hero(K.JANAKA, { x: 540, y: 1500, s: 1.4, t, armR: ARM.chest, holdR: (x, y) => K.baby(x - 10, y + 90, 0.85, '#C8202E', '#E6B48A', t), mouth: 'smile', eyes: 'closed', look: 0.2 });
        pill('सीता', 540, 330, '#C8202E', eob(seg(lt, Wd('सीता', 6) - st, Wd('सीता', 6) - st + 0.2)), 74);
        const k = eob(seg(lt, fu, fu + 0.25)); if (k > 0) pill('= हल की रेखा', 540, 450, '#8A5A2B', k, 54);
        FX.sparkles(540, 860, 300, lt, 12);
      } });
    cue(st, 'pop'); cue(st + fu, 'pop', { gain: 0.7 });
  }
  // 9 · kings came to ask for her hand
  {
    const st = cut(7);
    add({ id: 'S09', at: st, punch: 0.06, pan: [-50, 0, 50, 0], zoom: 0.1, cam: [540, 820], note: 'Mithila hall: four kings in rich colours arrive, crowns glinting, eyeing the chest',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#4A3A2A', 0.25);
        KINGS.forEach((c, i) => { const u = eo(seg(lt, i * 0.25, i * 0.25 + 0.6)); K.hero(c, { x: lerp(-100 + i * 100, 140 + i * 260, u), y: feet(0.78, 1300), s: 0.78, t, walk: lt * 8 + i, armR: ARM.down, mouth: 'smile', eyes: 'n', look: 0.5, flip: i > 1, noQuiver: true }); });
        pill('राजा', 540, 400, '#B8323E', eob(seg(lt, 0.2, 0.45)), 60);
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 10 · "string Shiva's bow and she is yours" (Janaka declares, bow glints, Sita pill)
  {
    const st = cut(8), st2 = Wd('चढ़ाओ', 8) - st;
    add({ id: 'S10', at: st, punch: 0.14, zoom: 0.2, cam: [540, 790], note: 'Janaka bust, hand raised in decree; bow icon and a small Sita portrait glow beside him as the prize',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.vignette(0.35); FX.glow(540, 760, 560, '#FFE08A', 0.3);
        K.hero(K.JANAKA, { x: 430, y: 1500, s: 1.45, t, armR: ARM.up, armL: [-0.2, -0.3], mouth: 'flat', eyes: 'n', brow: -0.3, look: 0.2 });
        const k = eob(seg(lt, st2, st2 + 0.25)); ctx.save(); ctx.translate(850, 640); ctx.scale(k, k); K.bow(0, 0, 0, 1.2, 0.6); ctx.restore();
        const k2 = eob(seg(lt, Wd('तुम्हारी', 8) - st - 0.1, Wd('तुम्हारी', 8) - st + 0.15)); if (k2 > 0) { FX.glow(850, 1000, 200, '#FFE08A', 0.6 * k2); pill('सीता का हाथ', 850, 960, '#C8202E', k2, 44); }
      } });
    cue(st, 'whoosh'); cue(st + st2, 'pop'); cue(st + 1.9, 'sparkle', { dur: 1 });
  }
  // 11 · not one king could even lift it (strain, chest stays)
  {
    const st = cut(9);
    add({ id: 'S11', at: st, punch: 0.1, zoom: 0.16, cam: [540, 880], shake: (lt) => 7 * Math.abs(Math.sin(lt * 14)), note: 'a king strains and pulls at the iron lid with both hands, face red, chest does not budge; "X"',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#202228', 0.4);
        bowChest(560, 1260, 0.85, 0, t);
        K.hero(KINGS[0], { x: 240, y: feet(0.95, 1300), s: 0.95, t, armR: [0.95, 0.6], armL: [0.95, 0.6], mouth: 'o', eyes: 'closed', brow: -0.8, headTilt: -0.1, look: 0.7, noQuiver: true });
        const k = eob(seg(lt, 1.0, 1.25)); if (k > 0) { FX.glowText('X', 800, 480, 220, '#E24A3A', k, 0.08); }
        for (let i = 0; i < 3; i++) FX.shockLines(560, 1040, 200 + i * 30, 0.0, '#FFFFFF');
      } });
    cue(st, 'tock'); cue(st + 0.5, 'tock', { gain: 0.6 }); cue(st + 1.0, 'thud', { gain: 0.7 });
  }
  // 12 · furious, besieged Mithila a year (angry kings outside walls, torches, calendar)
  {
    const st = cut(10), ye = Wd('साल', 10) - st;
    add({ id: 'S12', at: st, punch: 0.14, pan: [-40, 0, 40, 0], zoom: 0.12, cam: [540, 820], shake: () => 3, note: 'dusk outside Mithila walls: angry kings with raised fists and a wall of banners, sky going red; "1 YEAR" pill',
      draw(lt, d, t) {
        PL.sky(t, { mood: 'storm' }); ctx.fillStyle = '#4A3A30'; ctx.fillRect(-400, 1080, 1900, 1400);
        ctx.fillStyle = '#8A7A6A'; ctx.fillRect(-400, 700, 1900, 400); ctx.fillStyle = '#6E6252'; for (let i = -1; i < 9; i++) ctx.fillRect(i * 150, 640, 90, 70);
        ctx.fillStyle = '#4A4036'; ctx.fillRect(420, 760, 240, 340); ctx.beginPath(); ctx.arc(540, 760, 120, Math.PI, 0); ctx.fill();
        KINGS.forEach((c, i) => K.hero(c, { x: 120 + i * 280, y: feet(0.72, 1330), s: 0.72, t, armR: [2.6 + Math.sin(t * 8 + i) * 0.25, 0.3], mouth: 'grin', eyes: 'angry', brow: -1, look: 0.4, flip: i > 1, noQuiver: true }));
        for (let i = 0; i < 7; i++) { const x = 60 + i * 160; ctx.strokeStyle = '#2A2018'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, 1330); ctx.lineTo(x, 1010); ctx.stroke(); ctx.fillStyle = i % 2 ? '#B8323E' : '#E8A12E'; ctx.beginPath(); ctx.moveTo(x, 1010); ctx.lineTo(x + 70, 1040 + Math.sin(t * 5 + i) * 8); ctx.lineTo(x, 1075); ctx.fill(); }
        const k = eob(seg(lt, ye - 0.1, ye + 0.15)); if (k > 0) pill('पूरा एक साल', 540, 400, '#B8323E', k, 66);
        FX.flash('#4A0A1A', 0.2);
      } });
    cue(st, 'alarm', { dur: 1.5, gain: 0.5 }); cue(st + ye, 'slam', { gain: 0.7 });
  }
  // 13 · the gods saved Janaka
  {
    const st = cut(11);
    add({ id: 'S13', at: st, punch: 0.12, zoom: 0.2, cam: [540, 780], note: 'golden clouds part, Indra and Agni appear in light above a relieved Janaka with folded hands; fleeing small kings',
      draw(lt, d, t) {
        PL.heaven(t, {}); FX.glow(540, 600, 800, '#FFE08A', 0.5);
        K.devaRow && K.devaRow(540, 700, 0.5, t);
        K.hero(K.JANAKA, { x: 540, y: feet(0.95, 1300), s: 0.95, t, armR: ARM.chest, armL: [-0.35, -2.5], mouth: 'smile', eyes: 'closed', look: 0.1 });
        FX.sparkles(540, 800, 520, lt, 20);
      } });
    cue(st, 'sparkle', { dur: 2 }); cue(st + 0.2, 'pop');
  }
  // 14 · the bow sat in an iron chest on eight wheels (labelled wheels)
  {
    const st = cut(12), ew = Wd('आठ', 12) - st;
    add({ id: 'S14', at: st, punch: 0.1, pan: [-40, 0, 40, 0], zoom: 0.16, cam: [540, 860], note: 'the iron chest in full view in the hall, glowing wheel rings counted up to "8 WHEELS"',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#202228', 0.45); FX.vignette(0.4);
        bowChest(540, 1250, 1.2, 0, t);
        pill('लोहे का संदूक', 540, 420, '#6E737C', eob(seg(lt, 0.15, 0.4)), 60);
        const k = eob(seg(lt, ew, ew + 0.22)); if (k > 0) { FX.glowText('आठ', 540, 560, 200, '#FFFFFF', k, -0.05); pill('पहिये', 540, 700, '#3A3D44', k, 48); }
      } });
    cue(st, 'thud', { gain: 0.7 }); cue(st + ew, 'slam', { gain: 0.7 });
  }
  // 15 · five thousand men dragged it in
  {
    const st = cut(13);
    add({ id: 'S15', at: st, punch: 0.08, pan: [60, 0, -60, 0], zoom: 0.1, cam: [540, 860], shake: () => 4, note: 'wide: the chest crawls through the hall gate pulled by a long line of men on ropes, dust, heavy thuds',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#202228', 0.35);
        const x = lerp(1000, 640, eo(seg(lt, 0, d)));
        bowChest(x, 1240, 0.78, 0, t, -lt * 3);
        pullers(x - 330, 1270, 0.52, 6, t, 90);
        ctx.strokeStyle = '#8A6A44'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x - 320, 1090); ctx.lineTo(-100, 1060); ctx.stroke();
        FX.streaks(t, -1, 0.12, '#D9C7A0', 6);
      } });
    cue(st, 'thud', { gain: 0.7 }); cue(st + 0.6, 'thud', { gain: 0.7 }); cue(st + 1.2, 'thud', { gain: 0.7 });
  }
  // 16 · every king went silent (kings frozen, wide eyes)
  {
    const st = cut(14);
    add({ id: 'S16', at: st, punch: 0.08, zoom: 0.14, cam: [540, 800], note: 'four kings in a row, wide-eyed and silent, staring up at the chest, hold a beat',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#202228', 0.4); FX.vignette(0.5);
        KINGS.forEach((c, i) => K.hero(c, { x: 150 + i * 260, y: feet(0.78, 1300), s: 0.78, t, armR: ARM.chest, armL: [-0.35, -0.35], mouth: 'flat', eyes: 'wide', brow: 0.6, look: 0.2 * (i < 2 ? 1 : -1), flip: i > 1, noQuiver: true }));
        const k = eob(seg(lt, 0.3, 0.55)); if (k > 0) pill('सन्नाटा', 540, 400, '#3A3D44', k, 56);
      } });
    cue(st, 'heartbeat');
  }
  // 17 · Ram steps forward and lifts it with one hand
  {
    const st = cut(15), rm = Wd('राम', 15) - st, ln = Wd('उठा', 15) - st;
    add({ id: 'S17', at: st, punch: 0.18, zoom: 0.18, cam: [540, 820], shake: (lt) => (lt > ln ? 10 * Math.max(0, 1 - (lt - ln) * 2) : 0), note: 'Ram steps up to the chest, opens the lid and lifts the great bow with one hand; light pours from the chest',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#202228', 0.35);
        const u = eo(seg(lt, ln, ln + 0.7)), x = lerp(120, 320, eo(seg(lt, rm - 0.2, rm + 0.5)));
        bowChest(700, 1250, 0.9, eo(seg(lt, rm + 0.3, ln)), t);
        FX.glow(700, 900, 400 * u, '#FFE08A', 0.7 * u);
        K.hero(K.PRINCE_RAM, { x, y: feet(0.9, 1300), s: 0.9, kid: 0.2, t, walk: lt < rm + 0.5 ? lt * 8 : 0, armR: lt > ln ? ARM.up : ARM.reach, armL: ARM.down, holdR: lt > ln ? (hx, hy) => K.bow(hx, hy - 60, Math.PI / 2, 1.3, 0) : null, mouth: 'flat', eyes: 'n', brow: -0.4, look: 0.8, noQuiver: true });
        pill('राम', x, 400, '#2F6EC4', eob(seg(lt, rm, rm + 0.2)), 60);
        FX.sparkles(700, 900, 380 * u, lt, 18);
      } });
    cue(st, 'whoosh'); cue(st + rm, 'pop'); cue(st + ln, 'slam', { gain: 0.8 });
  }
  // 18 · PART 11 card
  {
    const st = at('आगे', 16), pr = Wd('आगे', 16) - st, fr = Wd('फ़ॉलो', 16) - st;
    add({ id: 'S18', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Ram close-up gripping the bowstring, tense; PART 11 card + FOLLOW pill',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 2000); g.addColorStop(0, '#1A1C22'); g.addColorStop(1, '#5A4A3A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        FX.glow(540, 800, 700, '#FFE08A', 0.35); FX.vignette(0.5);
        K.hero(K.PRINCE_RAM, { x: 380, y: 1500, s: 1.4, kid: 0.2, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 30, y, 0, 1.6, 0.35 + 0.1 * Math.sin(lt * 8)), mouth: 'flat', eyes: 'n', brow: -0.7, look: 0.8, noQuiver: true });
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('भाग ग्यारह', 540, 330, 120, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
