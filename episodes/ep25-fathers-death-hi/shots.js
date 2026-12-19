// HINDI copy of ../ep25-fathers-death/shots.js (anchors + on-screen text in Hindi). EP 25: THE KING WHO DIED OF A PROMISE. One shot per cut, placed on the narration words.
// Look: deep indigo night + lamp gold. Signature visual: Ram's tears at a dark river with floating lamps.
// Local: riverNight, lamp, offering, fall, GLOW.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const mid = (i) => (L(i) + Le(i)) / 2;
const EXILE = { ...K.RAM };                 // Ram with the hermit's matted hair
const night = (a = 0.4) => FX.flash('#14185A', a);
const gold = '#FFC95A';

function lamp(x, y, s, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a; FX.glow(x, y - 10 * s, 70 * s, gold, 0.55);
  ctx.beginPath(); ctx.ellipse(x, y, 30 * s, 12 * s, 0, 0, Math.PI); ctx.fillStyle = '#B8742F'; ctx.fill();
  const f = 1 + Math.sin(t * 9 + x) * 0.12; ctx.beginPath(); ctx.ellipse(x, y - 16 * s, 8 * s, 18 * s * f, 0, 0, TAU); ctx.fillStyle = '#FFE08A'; ctx.fill();
  ctx.restore();
}
function riverNight(t, o = {}) {   // dark indigo sky, stars, far bank, river with drifting lamps; ground line 1180
  const g = ctx.createLinearGradient(0, -300, 0, 1180); g.addColorStop(0, '#0B0E3A'); g.addColorStop(0.7, '#262E78'); g.addColorStop(1, '#4A4C98');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1650);
  for (let i = 0; i < 40; i++) { const tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,240,200,${0.25 + 0.5 * tw})`; ctx.fillRect(rnd(i) * 1300 - 100, rnd(i + 50) * 800, 4, 4); }
  ctx.beginPath(); ctx.arc(o.moonX ?? 860, 300, 80, 0, TAU); ctx.fillStyle = '#F4EEDC'; ctx.fill(); FX.glow(o.moonX ?? 860, 300, 260, '#CFD8FF', 0.3);
  ctx.fillStyle = '#10143F'; ctx.beginPath(); ctx.moveTo(-100, 900); for (let i = 0; i <= 8; i++) ctx.lineTo(-100 + i * 200, 880 - (i % 2) * 70 - rnd(i) * 30); ctx.lineTo(1300, 940); ctx.lineTo(-100, 940); ctx.fill();
  const w = ctx.createLinearGradient(0, 940, 0, 1250); w.addColorStop(0, '#1C2468'); w.addColorStop(1, '#0E1244'); ctx.fillStyle = w; ctx.fillRect(-400, 940, 1900, 320);
  ctx.fillStyle = 'rgba(255,201,90,0.28)'; for (let i = 0; i < 14; i++) ctx.fillRect(((i * 170 + t * 25) % 1500) - 200, 980 + (i % 5) * 52, 90 + (i % 3) * 40, 5);
  const n = o.lamps ?? 9;
  for (let i = 0; i < n; i++) { const x = ((i * 150 + t * 28 + 60) % 1400) - 150, y = 990 + (i * 37) % 200; lamp(x, y, 0.8 + (y - 990) / 400, t + i); }
  ctx.fillStyle = '#0D1030'; ctx.fillRect(-400, 1240, 1900, 1300);
}
function offering(x, y, s, t, k = 1) {   // a leaf with three round balls of forest fruit pulp, a small lamp beside
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 150, 38, 0, 0, TAU); ctx.fillStyle = '#3E8E5A'; ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-70 + i * 70, -26 - Math.sin(k * 3 + i) * 2, 34, 0, TAU); ctx.fillStyle = i % 2 ? '#E8C27A' : '#D9A441'; ctx.fill(); }
  ctx.restore(); lamp(x + 200 * s, y - 6 * s, 1.1 * s, t);
}
function person(c, x, g, s, t, o = {}) { K.hero(c, { x, y: g - K.FEET * s, s, t, noQuiver: true, ...o }); }
function fall(c, x, g, s, k, t, o = {}) {   // topples sideways about the feet (k 0..1)
  ctx.save(); ctx.translate(x, g); ctx.rotate(-k * 1.0);
  K.hero(c, { x: 0, y: -K.FEET * s, s, t, noQuiver: true, ...o }); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const sh = (at, o, draw) => { const st = at, id = '\x53' + String(S.length + 1).padStart(2, '0'); S.push({ id, at: st, ...o, draw: (lt, d, t) => draw(lt, d, t, st) }); if (st > 0) cue(st, 'whoosh', { gain: 0.35 }); };

  // 1 · HOOK: Ram's tearful face
  sh(0, { punch: 0, zoom: 0.18, cam: [540, 780], note: 'HOOK: Ram close-up crying at the dark river, lamps behind, big text' }, (lt, d, t) => {
    riverNight(t, { lamps: 6 }); night(0.15); FX.vignette(0.5);
    person(EXILE, 540, 1530 + 470 * 1.65 - 470 * 1.65, 1.65, t, { y: 1520, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.1, armR: ARM.down });
    FX.sparkles(500, 880, 80, t, 6, '#CFE8FF', eo(seg(lt, 0.4, 0.9)));
    FX.glowText('एक टूटा वचन', 540, 300, 76, gold, eob(seg(lt, 0.1, 0.4)), 0);
  });
  cue(0.1, 'whoosh', { gain: 0.4 });
  // 2 · the king
  sh(Wd('यहाँ', 0) - 0.1, { punch: 0.12, zoom: 0.14, cam: [540, 800], note: 'King Dasharatha in a golden glow, eyes closed' }, (lt, d, t) => {
    riverNight(t, { lamps: 4 }); night(0.25); FX.glow(540, 800, 620, gold, 0.4); FX.vignette(0.45);
    person(K.DASHARATHA, 540, 1370, 1.2, t, { y: 1560 - 80, eyes: 'closed', mouth: 'flat', look: 0, armR: ARM.down });
    FX.pill('राजा दशरथ', 540, 330, 54, '#3A3F9A', '#FFFFFF', eob(seg(lt, 0.15, 0.4)));
  });
  // 3 · Ram in the hut
  sh(L(1), { punch: 0.12, pan: [-25, 0, 25, 0], zoom: 0.1, cam: [540, 840], note: 'Ram and Sita before a forest hut at night' }, (lt, d, t) => {
    PL.forest(t, { dark: 1 }); night(0.3); FX.vignette(0.45);
    person(EXILE, 400, 1400, 1.05, t, { y: 1400 - 470 * 1.05, eyes: 'sad', mouth: 'flat', look: 0.2, armR: ARM.down });
    person(K.SITA, 760, 1400, 0.98, t, { y: 1400 - 470 * 0.98, flip: true, eyes: 'sad', mouth: 'flat', look: -0.3, armR: ARM.down });
    FX.pill('राम, वनवासी राजकुमार', 540, 380, 48, '#3A3F9A', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
  });
  // 4 · Bharat in the dust
  sh(L(2), { punch: 0.15, pan: [-40, 0, 40, 0], zoom: 0.1, cam: [540, 840], note: 'Bharat walks in covered in dust, dust clouds' }, (lt, d, t) => {
    PL.forest(t, { dark: 1, scroll: t * 60 }); night(0.3); FX.vignette(0.45);
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(((i * 230 + t * 80) % 1500) - 200, 1320 - (i % 3) * 40, 200, 60, 0, 0, TAU); ctx.fillStyle = 'rgba(190,160,120,0.25)'; ctx.fill(); }
    person(K.BHARAT, lerp(260, 640, eo(lt / d)), 1420, 1.15, t, { y: 1420 - 470 * 1.15, walk: lt * 6, armR: ARM.down, eyes: 'sad', mouth: 'flat', brow: 0.7, look: 0.4 });
    FX.pill('भरत, उनके भाई', 540, 380, 48, '#2F8A5A', '#FFFFFF', eob(seg(lt, Wd('भरत', 2) - L(2), Wd('भरत', 2) - L(2) + 0.2)));
  });
  // 5 · Bharat can barely breathe
  sh(L(3), { punch: 0.15, zoom: 0.24, cam: [540, 760], shake: () => 4, note: 'Bharat extreme close-up, trembling, tears' }, (lt, d, t) => {
    riverNight(t, { lamps: 3 }); night(0.3); FX.vignette(0.55);
    person(K.BHARAT, 540, 1600, 1.85, t, { y: 1590, eyes: 'sad', mouth: '\x6f', brow: 0.9, look: 0.1, armR: ARM.chest });
    FX.sparkles(430, 900, 80, t, 6, '#CFE8FF', 0.9);
  });
  // 6 · our father is gone
  sh(L(4), { punch: 0.18, zoom: 0.14, cam: [540, 820], shake: (lt) => (lt > 1.9 ? 6 : 0), note: 'Bharat tells Ram; Ram frozen' }, (lt, d, t, st) => {
    PL.forest(t, { dark: 1 }); night(0.3); FX.vignette(0.45);
    person(K.BHARAT, 280, 1400, 1.05, t, { y: 1400 - 470 * 1.05, armR: ARM.beg, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.7 });
    person(EXILE, 800, 1400, 1.05, t, { y: 1400 - 470 * 1.05, flip: true, armR: ARM.down, eyes: 'wide', mouth: '\x6f', brow: 0.7, look: -0.4 });
    const k = eob(seg(lt, Wd('नहीं', 4) - st - 0.1, Wd('नहीं', 4) - st + 0.2));
    FX.pill('राजा नहीं रहे', 540, 360, 52, '#8E1E2E', '#FFFFFF', k);
  });
  cue(Wd('नहीं', 4), 'slam', { gain: 0.8 });
  // 7 · Ram falls
  sh(L(5), { punch: 0.1, zoom: 0.12, cam: [540, 860], shake: (lt) => (lt > 1.0 && lt < 1.4 ? 12 : 0), note: 'Ram collapses to the ground in grief' }, (lt, d, t) => {
    PL.forest(t, { dark: 1 }); night(0.35); FX.vignette(0.5);
    const k = eio(seg(lt, 0.8, 1.5));
    fall(EXILE, 820, 1420, 1.15, k, t, { eyes: k > 0.3 ? 'closed' : 'wide', mouth: k > 0.3 ? 'frown' : '\x6f', brow: 0.9, armR: armMixSafe(k) });
    FX.flash('#FFFFFF', 0.35 * clamp(1 - Math.abs(lt - 1.0) * 5));
  });
  cue(L(5) + 1.0, 'thud', { gain: 0.8 });
  // 8 · Sita and Lakshman run to him
  sh(L(6), { punch: 0.15, zoom: 0.1, cam: [540, 860], note: 'Sita and Lakshman run to Ram lying on the ground' }, (lt, d, t) => {
    PL.forest(t, { dark: 1 }); night(0.35); FX.vignette(0.5);
    const k = eo(seg(lt, 0, 1.6));
    fall(EXILE, 820, 1430, 1.0, 1, t, { eyes: 'closed', mouth: 'frown', brow: 0.9 });
    person(K.SITA, lerp(-80, 130, k), 1400, 0.95, t, { y: 1400 - 470 * 0.95, run: lt * 9, walk: lt * 9, armR: ARM.reach, eyes: 'sad', mouth: '\x6f', brow: 0.8, look: 0.6 });
    person(K.LAKSHMAN, lerp(1160, 960, k), 1400, 0.95, t, { y: 1400 - 470 * 0.95, flip: true, run: lt * 9, walk: lt * 9, armR: ARM.reach, eyes: 'sad', mouth: '\x6f', brow: 0.8, look: -0.6 });
  });
  // 9 · he died calling his son's name
  sh(L(7), { punch: 0.1, zoom: 0.12, cam: [540, 800], note: 'The old king remembered in a glow, calling Ram, sound rings' }, (lt, d, t) => {
    riverNight(t, { lamps: 3 }); night(0.3); FX.glow(540, 780, 560, gold, 0.35); FX.vignette(0.45);
    person(K.DASHARATHA, 540, 1380, 1.15, t, { y: 1380 - 470 * 1.15, eyes: 'sad', mouth: '\x6f', brow: 0.9, look: 0, armR: ARM.reach });
    FX.rings(540, 640, t, gold, 3, 0);
    FX.glowText('राम...', 540, 330, 120, gold, eob(seg(lt, Wd('पुकारते', 7) - L(7) - 0.1, Wd('पुकारते', 7) - L(7) + 0.3)), 0);
  });
  // 10 · never saw him again
  sh(L(8), { punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Ram close-up, hand over heart, tears' }, (lt, d, t, st) => {
    riverNight(t, { lamps: 4 }); night(0.3); FX.vignette(0.5);
    person(EXILE, 540, 1560, 1.6, t, { y: 1520, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.1 });
    FX.sparkles(500, 880, 80, t, 6, '#CFE8FF', 0.9);
    FX.pill('फिर कभी नहीं मिले', 540, 330, 50, '#3A3F9A', '#FFFFFF', eob(seg(lt, Wd('कभी', 8) - st, Wd('कभी', 8) - st + 0.25)));
  });
  // 11 · nobody spoke
  sh(L(9), { punch: 0.08, pan: [30, 0, -30, 0], zoom: 0.1, cam: [540, 860], note: 'Four silhouettes with bowed heads in the dim forest' }, (lt, d, t) => {
    PL.forest(t, { dark: 1 }); night(0.45); FX.vignette(0.55);
    [[230, K.BHARAT, 0], [450, EXILE, 1], [660, K.SITA, 0], [860, K.LAKSHMAN, 1]].forEach(([x, c, f], i) => person(c, x, 1420, 0.9, t, { y: 1420 - 470 * 0.9, flip: !!f, armR: ARM.down, headTilt: 0.2, eyes: 'closed', mouth: 'flat', look: 0 }));
  });
  // 12 · to the river
  sh(L(10), { punch: 0.12, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 830], note: 'Ram walks slowly to the river Mandakini, lamps drift' }, (lt, d, t, st) => {
    riverNight(t); FX.vignette(0.4);
    person(EXILE, lerp(200, 620, eo(lt / d)), 1420, 1.0, t, { y: 1420 - 470, walk: lt * 4, armR: ARM.down, eyes: 'sad', mouth: 'flat', brow: 0.6, look: 0.6 });
    FX.pill('मंदाकिनी नदी', 540, 330, 50, '#3A3F9A', '#FFFFFF', eob(seg(lt, Wd('नदी', 10) - st, Wd('नदी', 10) - st + 0.25)));
  });
  // 13 · pours water
  sh(L(11), { punch: 0.12, zoom: 0.16, cam: [540, 840], note: 'Ram pours water from his cupped hands, drops falling into the river' }, (lt, d, t) => {
    riverNight(t, { lamps: 7 }); FX.vignette(0.4);
    person(EXILE, 540, 1400, 1.2, t, { y: 1400 - 470 * 1.2, armR: ARM.reach, armL: [-1.2, -0.3], eyes: 'closed', mouth: 'flat', brow: 0.6, look: 0 });
    for (let i = 0; i < 8; i++) { const u = ((t * 1.6 + i / 8) % 1); ctx.beginPath(); ctx.ellipse(700 + Math.sin(i) * 12, 1010 + u * 330, 6, 10, 0, 0, TAU); ctx.fillStyle = `rgba(190,220,255,${1 - u})`; ctx.fill(); }
    FX.rings(700, 1360, t, '#CFE8FF', 2, 0);
  });
  // 14 · fruit offering
  sh(L(12), { punch: 0.1, zoom: 0.2, cam: [540, 960], note: 'Offering on a leaf: three balls of forest fruit pulp, lamp beside, Ram behind' }, (lt, d, t, st) => {
    riverNight(t, { lamps: 5 }); FX.vignette(0.45);
    person(EXILE, 540, 1500, 1.5, t, { y: 1460 - 470 * 1.5 + 300, armR: ARM.reach, eyes: 'closed', mouth: 'flat', brow: 0.6, look: 0 });
    offering(540, 1250, 1.3, t, lt);
    FX.pill('वन के फल, चावल नहीं', 540, 330, 48, '#B8742F', '#FFFFFF', eob(seg(lt, Wd('फल', 12) - st - 0.2, Wd('फल', 12) - st + 0.1)));
  });
  // 15 · river carries prayers
  sh(L(13), { punch: 0.05, zoom: 0.1, pan: [-20, 0, 20, 0], cam: [540, 800], note: 'Wide river full of drifting lamps, two tiny figures on the bank' }, (lt, d, t) => {
    riverNight(t, { lamps: 14 }); FX.sparkles(540, 1000, 480, t, 18, gold, 0.8); FX.vignette(0.4);
    person(EXILE, 330, 1330, 0.6, t, { y: 1330 - 470 * 0.6, armR: ARM.bless, eyes: 'closed', mouth: 'flat', look: 0.5 });
    person(K.BHARAT, 480, 1330, 0.58, t, { y: 1330 - 470 * 0.58, armR: ARM.chest, eyes: 'closed', mouth: 'flat', look: 0.5, headTilt: 0.15 });
  });
  // 16 · Bharat shaking
  sh(L(14), { punch: 0.12, zoom: 0.22, cam: [540, 770], shake: () => 5, note: 'Bharat close-up, trembling beside Ram' }, (lt, d, t) => {
    riverNight(t, { lamps: 4 }); night(0.2); FX.vignette(0.5);
    person(K.BHARAT, 540, 1580, 1.7, t, { y: 1540, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.9, look: -0.2, headTilt: 0.08 });
  });
  // 17 · he begged
  sh(L(15), { punch: 0.15, zoom: 0.12, cam: [540, 840], note: 'Bharat kneels and begs Ram, hands joined' }, (lt, d, t, st) => {
    riverNight(t, { lamps: 6 }); FX.vignette(0.4);
    const k = eo(seg(lt, 0.4, 1.2));
    person(EXILE, 770, 1400, 1.0, t, { y: 1400 - 470, flip: true, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: -0.4 });
    person(K.BHARAT, 280, lerp(1400, 1440, k), lerp(1.0, 0.82, k), t, { y: lerp(1400, 1440, k) - 470 * lerp(1.0, 0.82, k), armR: ARM.beg, armL: [-0.65, -1.25], headTilt: 0.35 * k, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.6 });
    FX.pill('घर चलिए, राजा बनिए', 540, 330, 48, '#2F8A5A', '#FFFFFF', eob(seg(lt, Wd('घर', 15) - st, Wd('घर', 15) - st + 0.25)));
  });
  // 18 · Ram looks long
  sh(L(16), { punch: 0.05, zoom: 0.18, cam: [540, 790], note: 'Ram close-up, silent, looking down at Bharat, golden lamp glow' }, (lt, d, t) => {
    riverNight(t, { lamps: 5 }); FX.glow(540, 800, 520, gold, 0.25); night(0.15); FX.vignette(0.5);
    person(EXILE, 540, 1540, 1.55, t, { y: 1500, armR: ARM.down, eyes: 'sad', mouth: 'flat', brow: 0.6, look: -0.2, headTilt: 0.06 });
  });
  // 19 · his answer broke his heart
  sh(L(17), { punch: 0.05, zoom: 0.22, cam: [540, 770], note: 'Bharat close-up, eyes closed, hand on chest, grey flash' }, (lt, d, t, st) => {
    riverNight(t, { lamps: 3 }); FX.flash('#5A6270', 0.15); night(0.2); FX.vignette(0.6);
    person(K.BHARAT, 540, 1600, 1.8, t, { y: 1580, armR: ARM.chest, eyes: 'closed', mouth: 'frown', brow: 0.9, look: 0, headTilt: 0.12 });
    FX.glowText('उनका जवाब...', 540, 330, 96, gold, eob(seg(lt, 0.3, 0.7)), 0);
  });
  // 20 · calm end card
  sh(L(18), { punch: 0, zoom: 0.08, cam: [540, 840], note: 'END CARD: calm river of lamps, two small figures, slow fade, follow pill' }, (lt, d, t) => {
    riverNight(t, { lamps: 12 }); FX.sparkles(540, 1000, 480, t, 14, gold, 0.6); FX.vignette(0.4);
    person(EXILE, 400, 1330, 0.55, t, { y: 1330 - 470 * 0.55, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.5 });
    person(K.BHARAT, 560, 1330, 0.53, t, { y: 1330 - 470 * 0.53, flip: true, armR: ARM.chest, eyes: 'sad', mouth: 'flat', look: -0.5 });
    const a = eo(seg(lt, 0.5, 1.5));
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1150, 40, '#B8742F', '#FFFFFF', a);
    FX.flash('#0B0E3A', 0.5 * (1 - eo(seg(lt, 0, 1.6))));
  });
  return { shots: S, cues: CUES };
}
function armMixSafe(k) { return K.armMix(ARM.down, [1.3, 0.8], k); }
