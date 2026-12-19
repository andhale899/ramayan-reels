// HINDI copy of ../ep27-sandals/shots.js (anchors + on-screen text in Hindi). EP 27: THE SANDALS THAT RULED A KINGDOM. One shot per cut, placed on the narration's words.
// Look: gold + forest brown. Signature visual: golden sandals glowing on an empty golden throne, Bharat bowing.
// Local: den, throne, umbrella, sandals, BARK (Bharat in bark clothes).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const EXILE = { ...K.RAM };
const person = (c, x, g, s, t, o = {}) => K.hero(c, { x, y: g - K.FEET * s, s, t, noQuiver: true, ...o });
function lie(c, x, g, s, k, t, o = {}) { ctx.save(); ctx.translate(x, g); ctx.rotate(-k * 1.5); K.hero(c, { x: 0, y: -K.FEET * s, s, t, noQuiver: true, ...o }); ctx.restore(); }
function sandals(x, y, s, t, glow = 1) {   // golden padukas side by side, glowing
  ctx.save(); FX.glow(x, y - 20 * s, 260 * s, '#FFD36A', 0.55 * glow);
  ctx.translate(x, y); ctx.scale(s, s);
  for (const dx of [-90, 90]) {
    ctx.beginPath(); ctx.ellipse(dx, 0, 62, 128, 0, 0, TAU); ctx.fillStyle = '#E3AE2E'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#8A5A12'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(dx, -4, 44, 100, 0, 0, TAU); ctx.fillStyle = '#F6D36A'; ctx.fill();
    ctx.beginPath(); ctx.arc(dx, -70, 14, 0, TAU); ctx.fillStyle = '#B8323E'; ctx.fill();
  }
  ctx.restore();
}
const BARK = { ...K.BHARAT, lower: '#7A5A32', lowerDark: '#5A4020', border: '#4E3420', stole: '#6B4A2A', stoleDark: '#4E3420', hair: 'jata', necklace: false, armband: false, bangles: false, anklet: false, earring: false };
function den(t, o = {}) {   // warm forest-brown glade, soft golden light
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#3A2A1C'); g.addColorStop(0.6, '#7A5A34'); g.addColorStop(1, '#C8923E');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750); FX.glow(540, 700, 700, '#FFD36A', 0.25);
  for (let i = 0; i < 6; i++) PL.tree(-80 + i * 240, 1280, 1.2, ['#3E3A22', '#3E3A22', '#3E3A22'], '#2A1C10', i % 2);
  ctx.fillStyle = '#4A3420'; ctx.fillRect(-400, 1280, 1900, 1300);
}
function throne(x, y, s, t) {   // golden throne, empty, base at y
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  FX.glow(0, -200, 420, '#FFD36A', 0.4);
  ctx.fillStyle = '#B8861E'; ctx.beginPath(); ctx.roundRect(-190, -420, 380, 330, [150, 150, 0, 0]); ctx.fill();
  ctx.fillStyle = '#E3AE2E'; ctx.beginPath(); ctx.roundRect(-160, -390, 320, 300, [130, 130, 0, 0]); ctx.fill();
  ctx.fillStyle = '#8E1E2E'; ctx.fillRect(-150, -150, 300, 70);
  ctx.fillStyle = '#E3AE2E'; ctx.fillRect(-210, -90, 420, 90); ctx.fillStyle = '#8A5A12'; ctx.fillRect(-210, -14, 420, 14);
  ctx.beginPath(); ctx.arc(0, -400, 22, 0, TAU); ctx.fillStyle = '#B8323E'; ctx.fill();
  ctx.restore();
}
function umbrella(x, y, s) {   // royal white umbrella held above x, y (top of canopy)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#F4EDE0'; ctx.beginPath(); ctx.ellipse(0, 0, 200, 80, 0, Math.PI, TAU); ctx.fill();
  ctx.strokeStyle = '#B8861E'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 200, 80, 0, Math.PI, TAU); ctx.stroke();
  ctx.fillStyle = '#6A4A2A'; ctx.fillRect(-5, 0, 10, 260); ctx.restore();
}
function ayodhyaFar(t) { ctx.fillStyle = 'rgba(255,220,150,0.5)'; for (let i = 0; i < 6; i++) { ctx.fillRect(100 + i * 150, 900 - (i % 3) * 50, 80, 200); ctx.beginPath(); ctx.moveTo(100 + i * 150, 900 - (i % 3) * 50); ctx.lineTo(140 + i * 150, 840 - (i % 3) * 50); ctx.lineTo(180 + i * 150, 900 - (i % 3) * 50); ctx.fill(); } }

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const sh = (at, o, draw) => { const id = 'S' + String(S.length + 1).padStart(2, '0'); S.push({ id, at, ...o, draw: (lt, d, t) => draw(lt, d, t, at) }); if (at > 0) cue(at, 'whoosh', { gain: 0.35 }); };
  const pill = (lt, text, y, bg = '#7A5A32', size = 48, a = 0.2) => FX.pill(text, 540, y, size, bg, '#FFFFFF', eob(seg(lt, a, a + 0.25)));

  sh(0, { punch: 0, zoom: 0.18, cam: [540, 780], note: 'HOOK: Bharat close-up, eyes closed with reverence, glowing sandals on his head' }, (lt, d, t) => {
    den(t); FX.vignette(0.5);
    person(BARK, 540, 1990, 1.65, t, { y: 1530, eyes: 'closed', mouth: 'flat', brow: 0.3, look: 0, armR: ARM.chest, headTilt: 0.08 });
    sandals(540, 590, 0.42, t);
    FX.glowText('खड़ाऊँ ने राज किया', 540, 280, 54, '#FFD36A', eob(seg(lt, 0.1, 0.4)), 0);
  });
  cue(0.1, 'whoosh', { gain: 0.4 });
  sh(L(1), { punch: 0.15, zoom: 0.14, cam: [540, 830], note: 'Ram hands over golden sandals, Bharat receives' }, (lt, d, t) => {
    den(t); FX.vignette(0.4);
    person(EXILE, 760, 1400, 1.0, t, { flip: true, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: -0.4 });
    person(K.BHARAT, 320, 1400, 0.9, t, { armR: ARM.beg, eyes: 'sad', mouth: 'flat', look: 0.5 });
    sandals(540, 1120, 0.45 * eob(seg(lt, 0.3, 0.7)), t);
    pill(lt, 'निर्वासित राजकुमार राम', 360);
  });
  sh(L(2), { punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Ram close-up, gentle' }, (lt, d, t) => {
    den(t); FX.glow(540, 760, 520, '#FFE08A', 0.3); FX.vignette(0.45);
    person(EXILE, 540, 1990, 1.6, t, { y: 1520, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
    FX.glowText('मेरी जगह राज करेंगी', 540, 300, 72, '#FFE08A', eob(seg(lt, 0.2, 0.5)), 0);
  });
  sh(L(3), { punch: 0.12, zoom: 0.18, cam: [540, 800], note: 'Bharat lifts the sandals onto his head, in tears' }, (lt, d, t) => {
    den(t); FX.vignette(0.45); const k = eo(seg(lt, 0.2, 1.4));
    person(K.BHARAT, 540, 1990, 1.5, t, { y: 1540, armR: ARM.up, armL: [-2.75, -0.15], eyes: 'closed', mouth: 'frown', brow: 0.9, look: 0 });
    sandals(540, lerp(1000, 520, k), 0.45, t); FX.sparkles(540, 520, 220, t, 10, '#FFE08A', k);
  });
  sh(L(4), { punch: 0.1, pan: [-40, 0, 40, 0], zoom: 0.1, cam: [540, 840], note: 'Bharat walks toward Ayodhya on a road, city far away, stops short' }, (lt, d, t) => {
    den(t); ayodhyaFar(t); FX.vignette(0.4);
    person(BARK, lerp(200, 560, eo(lt / d)), 1420, 0.95, t, { walk: lt * 5, armR: ARM.chest, eyes: 'sad', mouth: 'flat', look: 0.6 });
    pill(lt, 'महल में कभी नहीं गए', 380);
  });
  sh(L(5), { punch: 0.1, zoom: 0.12, cam: [540, 840], note: 'Small village of Nandigram: simple huts, Bharat arrives' }, (lt, d, t, st) => {
    den(t); for (const x of [200, 560, 900]) { ctx.fillStyle = '#6A4A2A'; ctx.fillRect(x - 90, 1160, 180, 120); ctx.beginPath(); ctx.moveTo(x - 130, 1170); ctx.lineTo(x, 1060); ctx.lineTo(x + 130, 1170); ctx.fillStyle = '#9A7A3A'; ctx.fill(); }
    person(K.BHARAT, 560, 1450, 1.0, t, { armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.3 });
    FX.vignette(0.4); pill(lt, 'नंदिग्राम', 360, '#7A5A32', 56, Wd('नंदिग्राम', 5) - st);
  });
  sh(L(6), { punch: 0.12, zoom: 0.2, cam: [540, 790], note: 'Bharat close-up, takes off his golden crown and jewels' }, (lt, d, t) => {
    den(t); FX.vignette(0.45); const k = eo(seg(lt, 0.4, 1.4));
    person(k < 0.5 ? K.BHARAT : BARK, 540, 1990, 1.6, t, { y: 1530, armR: ARM.chest, eyes: 'closed', mouth: 'flat', brow: 0.4, look: 0 });
    FX.sparkles(540, 760, 260, t, 12, '#FFE08A', clamp(1 - Math.abs(k - 0.5) * 3));
  });
  sh(L(7), { punch: 0.08, zoom: 0.14, cam: [540, 820], note: 'Bharat in bark clothes, hermit hair, full figure' }, (lt, d, t) => {
    den(t); FX.glow(540, 800, 500, '#FFE08A', 0.25); FX.vignette(0.4);
    person(BARK, 540, 1430, 1.25, t, { armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.1 });
    pill(lt, 'छाल के वस्त्र', 400);
  });
  sh(L(8), { punch: 0.2, zoom: 0.18, cam: [540, 960], note: 'SIGNATURE: sandals glowing on an empty golden throne' }, (lt, d, t) => {
    den(t); FX.vignette(0.5); const k = eob(seg(lt, 0.1, 0.6));
    throne(540, 1450, 1.3, t); sandals(540, 1160, 0.5 * k, t); FX.sparkles(540, 1000, 340, t, 16, '#FFE08A', 0.9);
  });
  cue(L(8) + 0.2, 'slam', { gain: 0.5 });
  sh(L(9), { punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'Bharat bows to the throne and sandals, writing orders in their name' }, (lt, d, t) => {
    den(t); FX.vignette(0.45);
    throne(700, 1400, 1.0, t); sandals(700, 1150, 0.4, t);
    person(BARK, 280, 1430, 0.95, t, { armR: ARM.beg, headTilt: 0.35, eyes: 'closed', mouth: 'flat', look: 0.6 });
    pill(lt, 'हर आज्ञा उनके नाम', 340);
  });
  sh(L(10), { punch: 0.08, zoom: 0.14, cam: [540, 880], note: 'Bharat holds the royal umbrella over the empty seat' }, (lt, d, t) => {
    den(t); FX.vignette(0.45); throne(700, 1420, 1.0, t); sandals(700, 1170, 0.4, t); umbrella(700, 760, 1.2);
    person(BARK, 280, 1440, 0.95, t, { armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.6 });
  });
  sh(L(11), { punch: 0.1, pan: [20, 0, -20, 0], zoom: 0.12, cam: [540, 830], note: 'Bharat gazing down the long road at dusk, waiting' }, (lt, d, t) => {
    den(t); ctx.fillStyle = 'rgba(255,200,120,0.35)'; ctx.beginPath(); ctx.moveTo(420, 1280); ctx.lineTo(660, 1280); ctx.lineTo(560, 900); ctx.lineTo(520, 900); ctx.fill();
    person(BARK, 540, 1450, 1.1, t, { flip: false, armR: ARM.hip, eyes: 'n', mouth: 'flat', look: 0.8 }); FX.vignette(0.45);
    pill(lt, 'एक की राह देखते', 340);
  });
  sh(L(12), { punch: 0.08, zoom: 0.14, cam: [540, 840], note: 'Day marks scratched on a post, many of them' }, (lt, d, t) => {
    den(t); FX.vignette(0.45); ctx.fillStyle = '#5A3A20'; ctx.fillRect(660, 780, 150, 560);
    ctx.fillStyle = '#E8D4A0'; const n = Math.floor(eo(seg(lt, 0, 1.8)) * 28); for (let i = 0; i < n; i++) ctx.fillRect(680 + (i % 7) * 18, 810 + Math.floor(i / 7) * 60, 6, 40);
    person(BARK, 330, 1450, 1.05, t, { flip: false, armR: ARM.point, eyes: 'n', mouth: 'flat', look: 0.7 });
  });
  sh(L(13), { punch: 0.15, zoom: 0.22, cam: [540, 770], shake: () => 3, note: 'Bharat close-up, grave, firelight rising' }, (lt, d, t) => {
    den(t); FX.flash('#5A1A08', 0.25); FX.vignette(0.6);
    FX.flames(540, 1500, 700, 500 * eo(seg(lt, 0.2, 1.2)), t, 0.8);
    person(BARK, 540, 1990, 1.7, t, { y: 1540, armR: ARM.chest, eyes: 'n', mouth: 'flat', brow: -0.6, look: 0 });
    FX.glowText('भयानक प्रण', 540, 300, 84, '#FFB347', eob(seg(lt, 0.2, 0.5)), 0);
  });
  sh(L(14), { punch: 0.15, zoom: 0.16, cam: [540, 860], shake: (lt) => (lt > 1.8 ? 5 : 0), note: 'Bharat swears before a ring of fire, hand raised' }, (lt, d, t) => {
    den(t); FX.flash('#5A1A08', 0.2); FX.vignette(0.5);
    FX.flames(300, 1400, 300, 360, t, 0.9); FX.flames(780, 1400, 300, 360, t + 1, 0.9);
    person(BARK, 540, 1430, 1.15, t, { armR: ARM.up, eyes: 'n', mouth: 'grin', brow: -0.4, look: 0 });
    pill(lt, 'एक दिन देर = आग', 330, '#8E1E2E');
  });
  sh(L(15), { punch: 0.1, pan: [-25, 0, 25, 0], zoom: 0.1, cam: [540, 830], note: 'Chitrakoot: Ram, Sita, Lakshman at their hut as city visitors approach on the path' }, (lt, d, t) => {
    PL.forest(t, {}); FX.flash('#C8923E', 0.2); FX.vignette(0.4);
    person(EXILE, 640, 1400, 0.95, t, { flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.4 });
    person(K.SITA, 820, 1400, 0.9, t, { flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.4 });
    for (let i = 0; i < 5; i++) { const x = ((i * 120 + t * 25) % 600) - 60, s = 0.35 + (x / 600) * 0.1; person(i % 2 ? K.KAUSALYA : K.BHARAT, x, 1360, s, t, { walk: t * 4 + i, armR: ARM.down, eyes: 'n', mouth: 'flat' }); }
    pill(lt, 'नगर से आए लोग', 360);
  });
  sh(L(16), { punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 830], note: 'Ram, Sita, Lakshman walk into the deep dark forest' }, (lt, d, t) => {
    PL.forest(t, { dark: 1, scroll: t * 70 }); FX.flash('#3A2A10', 0.25); FX.vignette(0.5);
    person(K.LAKSHMAN, 280, 1420, 0.9, t, { walk: t * 5, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    person(K.SITA, 540, 1420, 0.88, t, { walk: t * 5 + 1, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    person(EXILE, 800, 1420, 0.95, t, { walk: t * 5 + 2, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    pill(lt, 'घने जंगल की ओर', 340, '#2F6A4A');
  });
  sh(L(17), { punch: 0.1, zoom: 0.16, cam: [540, 820], note: 'A glowing garland drifts above a hermitage in the moonlight, a sage\'s wife\'s gift' }, (lt, d, t) => {
    PL.hermitage(t, { mood: 'dusk', hut: true }); FX.flash('#3A2A5A', 0.25); FX.vignette(0.45);
    FX.glow(540, 860, 300, '#FFC0D8', 0.5); FX.sparkles(540, 860, 260, t, 14, '#FFD0E0', 0.9);
    ctx.save(); ctx.translate(540, 860); ctx.strokeStyle = '#E8508A'; ctx.lineWidth = 16; ctx.setLineDash([2, 26]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 90, 0, TAU); ctx.stroke(); ctx.restore();
    FX.glowText('सीता के लिए उपहार', 540, 330, 80, '#FFD0E0', eob(seg(lt, 0.2, 0.5)), 0);
  });
  sh(L(18), { punch: 0, zoom: 0.08, cam: [540, 880], note: 'END CARD: empty golden throne, sandals glowing, slow fade, follow pill' }, (lt, d, t) => {
    den(t); FX.vignette(0.5); throne(540, 1400, 1.1, t); sandals(540, 1150, 0.45, t); FX.sparkles(540, 1000, 340, t, 12, '#FFE08A', 0.7);
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1150, 40, '#B8861E', '#FFFFFF', eo(seg(lt, 0.5, 1.5)));
    FX.flash('#2A1C10', 0.5 * (1 - eo(seg(lt, 0, 1.6))));
  });
  return { shots: S, cues: CUES };
}
