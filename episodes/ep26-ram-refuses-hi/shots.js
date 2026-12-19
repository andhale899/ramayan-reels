// HINDI copy of ../ep26-ram-refuses/shots.js (anchors + on-screen text in Hindi). EP 26: RAM REFUSES THE THRONE. One shot per cut, placed on the narration's words.
// Look: dusk saffron + grey. Signature visual: Bharat lying on a mat before Ram's hut, a silent crowd behind.
// Local: duskScene, crowd, mat, sandals.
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
const grey = (a = 0.25) => FX.flash('#5A6270', a);
function duskScene(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#5A6270'); g.addColorStop(0.55, '#A88A80'); g.addColorStop(0.9, '#F09A48'); g.addColorStop(1, '#F6B25E');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  FX.glow(o.sunX ?? 840, 1010, 380, '#FFC070', 0.5);
  ctx.fillStyle = '#6A6F7C'; ctx.beginPath(); ctx.moveTo(-100, 1250); ctx.lineTo(240, 940); ctx.lineTo(560, 1130); ctx.lineTo(860, 880); ctx.lineTo(1200, 1250); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3A3A44'; ctx.fillRect(-400, 1260, 1900, 1300);
  PL.tree(60, 1260, 1.1, ['#2E3A34', '#2E3A34', '#2E3A34'], '#2A2018'); PL.tree(1040, 1250, 1.0, ['#2E3A34', '#2E3A34', '#2E3A34'], '#2A2018', 1);
}
function crowd(y, s, t, n = 16, x0 = -60, x1 = 1140) {
  for (let i = 0; i < n; i++) {
    const x = x0 + (x1 - x0) * i / (n - 1) + (i % 2) * 18, hh = 150 * s * (0.9 + rnd(i) * 0.2), yy = y + (i % 3) * 26;
    const cols = ['#4A3A40', '#5A4A3A', '#3A4658', '#6A4A38'];
    ctx.fillStyle = cols[i % 4]; ctx.beginPath(); ctx.roundRect(x - 26 * s, yy - hh, 52 * s, hh, 18 * s); ctx.fill();
    ctx.beginPath(); ctx.arc(x, yy - hh - 20 * s, 22 * s, 0, TAU); ctx.fillStyle = '#B98A66'; ctx.fill();
  }
}
function hut(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6A4A2A'; ctx.fillRect(-150, -170, 300, 170);
  ctx.beginPath(); ctx.moveTo(-210, -160); ctx.lineTo(0, -330); ctx.lineTo(210, -160); ctx.closePath(); ctx.fillStyle = '#8A6A34'; ctx.fill();
  ctx.fillStyle = '#2A1A10'; ctx.fillRect(-36, -120, 72, 120); ctx.restore();
}
function mat(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#B8944A'; ctx.beginPath(); ctx.roundRect(-300, -14, 600, 46, 8); ctx.fill(); ctx.fillStyle = '#8A6A2E'; for (let i = -280; i < 300; i += 40) ctx.fillRect(i, -14, 6, 46); ctx.restore(); }

export function buildShots() {
  const S = [], CUES = [];
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const sh = (at, o, draw) => { const id = 'S' + String(S.length + 1).padStart(2, '0'); S.push({ id, at, ...o, draw: (lt, d, t) => draw(lt, d, t, at) }); if (at > 0) cue(at, 'whoosh', { gain: 0.35 }); };
  const pill = (lt, text, y, bg = '#6A727E', size = 48, a = 0.2) => FX.pill(text, 540, y, size, bg, '#FFFFFF', eob(seg(lt, a, a + 0.25)));

  sh(0, { punch: 0, zoom: 0.18, cam: [540, 780], note: 'HOOK: Ram stern close-up, dusk, big text' }, (lt, d, t) => {
    duskScene(t); grey(0.12); FX.vignette(0.5);
    person(EXILE, 540, 1990, 1.65, t, { y: 1520, eyes: 'n', mouth: 'flat', brow: 0.2, look: 0.1, armR: ARM.down });
    FX.glowText('पिता का वचन', 540, 300, 80, '#FFB347', eob(seg(lt, 0.1, 0.4)), 0);
  });
  cue(0.1, 'whoosh', { gain: 0.4 });
  sh(L(1), { punch: 0.15, zoom: 0.12, cam: [540, 840], note: 'Bharat begs Ram, hands joined' }, (lt, d, t) => {
    duskScene(t); FX.vignette(0.4); const k = eo(seg(lt, 0.4, 1.4));
    person(EXILE, 780, 1400, 1.0, t, { flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.4 });
    person(K.BHARAT, 280, 1400 + 30 * k, lerp(1.0, 0.85, k), t, { armR: ARM.beg, armL: [-0.65, -1.25], headTilt: 0.3 * k, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.6 });
    pill(lt, 'घर लौट आओ, भैया', 340, '#2F8A5A');
  });
  sh(L(2), { punch: 0.1, pan: [-25, 0, 25, 0], zoom: 0.1, cam: [540, 840], note: 'Ram before his forest hut' }, (lt, d, t) => {
    duskScene(t); hut(780, 1290, 1.3); FX.vignette(0.4);
    person(EXILE, 400, 1400, 1.1, t, { armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
    pill(lt, 'राम, पिता के भेजे हुए', 380);
  });
  sh(L(3), { punch: 0.1, zoom: 0.1, cam: [540, 850], note: 'Bharat with the queens and the royal priest behind him' }, (lt, d, t) => {
    duskScene(t); grey(0.1); FX.vignette(0.4);
    person(K.KAIKEYI, 160, 1380, 0.85, t, { armR: ARM.chest, eyes: 'sad', mouth: 'flat', look: 0.4 });
    person(K.KAUSALYA, 360, 1380, 0.88, t, { armR: ARM.chest, eyes: 'sad', mouth: 'flat', look: 0.4 });
    person(K.VASHISHTHA, 930, 1380, 0.95, t, { flip: true, armR: ARM.bless, eyes: 'n', mouth: 'flat', look: -0.4 });
    person(K.BHARAT, 640, 1440, 1.05, t, { armR: ARM.beg, eyes: 'sad', mouth: 'frown', brow: 0.8, look: 0.3 });
  });
  sh(L(4), { punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Sage Vashishtha close-up, hand raised' }, (lt, d, t) => {
    duskScene(t); FX.vignette(0.5);
    person(K.VASHISHTHA, 540, 1990, 1.6, t, { y: 1530, armR: ARM.bless, eyes: 'n', mouth: 'flat', look: 0.1 });
    pill(lt, 'बड़ा बेटा ही राजा', 330, '#E8742C');
  });
  sh(L(5), { punch: 0.12, zoom: 0.22, cam: [540, 780], note: 'Queen Kausalya close-up, crying' }, (lt, d, t) => {
    duskScene(t); grey(0.15); FX.vignette(0.55);
    person(K.KAUSALYA, 540, 1990, 1.6, t, { y: 1530, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.1 });
    FX.sparkles(470, 880, 80, t, 6, '#CFE8FF', 0.9);
    pill(lt, 'हमें छोड़कर मत जाओ', 330, '#8E1E2E');
  });
  sh(L(6), { punch: 0.18, zoom: 0.12, cam: [540, 860], shake: (lt) => (lt > 1.2 && lt < 1.5 ? 8 : 0), note: 'Bharat falls to the ground before Ram' }, (lt, d, t) => {
    duskScene(t); FX.vignette(0.45); const k = eo(seg(lt, 0.3, 1.3));
    person(EXILE, 800, 1400, 1.0, t, { flip: true, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: -0.4 });
    lie(K.BHARAT, 560, 1440, 1.0, k * 0.8, t, { armR: ARM.beg, eyes: 'closed', mouth: 'frown', brow: 0.9 });
  });
  cue(L(6) + 1.1, 'thud', { gain: 0.6 });
  sh(L(7), { punch: 0.1, zoom: 0.16, cam: [540, 820], note: 'Ram gently lifts Bharat by the shoulders' }, (lt, d, t) => {
    duskScene(t); FX.glow(540, 800, 600, '#FFD890', 0.3); FX.vignette(0.4); const k = eo(seg(lt, 0, 1));
    person(EXILE, 700, 1400, 0.95, t, { flip: true, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: -0.4 });
    person(K.BHARAT, 340, 1400 + 30 * (1 - k), lerp(0.75, 0.9, k), t, { armR: ARM.chest, headTilt: 0.3 * (1 - k), eyes: 'sad', mouth: 'flat', brow: 0.7, look: 0.6 });
  });
  sh(L(8), { punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Ram close-up speaking calmly' }, (lt, d, t) => {
    duskScene(t); FX.glow(540, 760, 520, '#FFD890', 0.3); FX.vignette(0.45);
    person(EXILE, 540, 1990, 1.6, t, { y: 1520, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
    pill(lt, 'पिताजी का वचन', 330, '#E8742C');
  });
  sh(L(9), { punch: 0.08, zoom: 0.12, cam: [540, 820], note: 'King Dasharatha glowing faintly in the sky behind Ram: a promise does not end' }, (lt, d, t) => {
    duskScene(t); const a = eo(seg(lt, 0.2, 1.2)); ctx.save(); ctx.globalAlpha = 0.5 * a; FX.glow(540, 560, 520, '#FFD890', 0.5); person(K.DASHARATHA, 540, 1100, 1.0, t, { eyes: 'closed', mouth: 'smile', armR: ARM.bless }); ctx.restore();
    person(EXILE, 540, 1420, 0.95, t, { armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0 });
    FX.vignette(0.4);
  });
  sh(L(10), { punch: 0.15, zoom: 0.22, cam: [540, 770], shake: () => 3, note: 'Bharat close-up, determined' }, (lt, d, t) => {
    duskScene(t); FX.vignette(0.55);
    person(K.BHARAT, 540, 1990, 1.75, t, { y: 1550, armR: ARM.chest, eyes: 'n', mouth: 'flat', brow: -0.5, look: 0.1 });
  });
  sh(L(11), { punch: 0.1, pan: [-20, 0, 20, 0], zoom: 0.1, cam: [540, 880], note: 'SIGNATURE: Bharat lies on a mat before Ram\'s hut, crowd behind' }, (lt, d, t) => {
    duskScene(t, { sunX: 300 }); crowd(1230, 0.9, t); hut(760, 1330, 1.1); FX.vignette(0.4);
    mat(480, 1470, 1.0); lie(K.BHARAT, 760, 1470, 0.85, 1.5, t, { armR: ARM.down, eyes: 'closed', mouth: 'flat', brow: 0.5 });
    pill(lt, 'अन्न छोड़ दिया', 360, '#8E1E2E');
  });
  sh(L(12), { punch: 0.05, pan: [30, 0, -30, 0], zoom: 0.14, cam: [540, 840], note: 'Wide: the silent crowd watches, Bharat on the mat' }, (lt, d, t) => {
    duskScene(t, { sunX: 600 }); grey(0.15); crowd(1180, 0.75, t, 18); crowd(1290, 1.0, t, 12); mat(540, 1500, 1.0); FX.vignette(0.5);
    lie(K.BHARAT, 760, 1500, 0.7, 1.5, t, { armR: ARM.down, eyes: 'closed', mouth: 'flat' });
  });
  sh(L(13), { punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Ram close-up, gentle and firm' }, (lt, d, t) => {
    duskScene(t); FX.glow(540, 760, 520, '#FFD890', 0.3); FX.vignette(0.5);
    person(EXILE, 540, 1990, 1.6, t, { y: 1520, armR: ARM.down, eyes: 'n', mouth: 'flat', brow: 0.2, look: -0.1 });
  });
  sh(L(14), { punch: 0.15, zoom: 0.14, cam: [540, 800], shake: (lt) => (lt > 0.3 && lt < 0.6 ? 6 : 0), note: 'Ram speaks with hand raised, golden words' }, (lt, d, t) => {
    duskScene(t); FX.glow(540, 760, 600, '#FFD890', 0.35); FX.vignette(0.45);
    person(EXILE, 540, 1420, 1.2, t, { armR: ARM.up, eyes: 'n', mouth: 'grin', look: 0 });
    FX.glowText('वचन नहीं तोड़ूँगा', 540, 330, 76, '#FFD890', eob(seg(lt, 0.2, 0.5)), 0);
  });
  sh(L(15), { punch: 0.1, zoom: 0.22, cam: [540, 770], note: 'Bharat close-up, tears, then still' }, (lt, d, t) => {
    duskScene(t); grey(0.15); FX.vignette(0.55);
    person(K.BHARAT, 540, 1990, 1.75, t, { y: 1550, armR: ARM.chest, eyes: lt > 1.4 ? 'n' : 'sad', mouth: lt > 1.4 ? 'flat' : 'frown', brow: 0.8, look: 0 });
    FX.sparkles(440, 900, 80, t, 6, '#CFE8FF', 1 - eo(seg(lt, 1.2, 1.6)));
  });
  sh(L(16), { punch: 0.1, zoom: 0.14, cam: [540, 820], note: 'Bharat thinking, looking up, a question' }, (lt, d, t) => {
    duskScene(t); FX.vignette(0.45);
    person(K.BHARAT, 540, 1420, 1.2, t, { armR: ARM.hip, eyes: 'wide', mouth: 'flat', brow: 0.6, look: 0.6 });
    FX.glowText('राज कौन करेगा?', 540, 330, 84, '#FFB347', eob(seg(lt, 0.2, 0.5)), 0);
  });
  sh(L(17), { punch: 0.08, zoom: 0.18, cam: [540, 800], note: 'Bharat with joined hands, a small request' }, (lt, d, t) => {
    duskScene(t); FX.glow(540, 800, 500, '#FFD890', 0.25); FX.vignette(0.5);
    person(K.BHARAT, 540, 1990, 1.5, t, { y: 1520, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'sad', mouth: 'flat', brow: 0.6, look: 0 });
    pill(lt, 'एक छोटी सी चीज़', 330, '#E8742C');
  });
  sh(L(18), { punch: 0.2, zoom: 0.18, cam: [540, 900], note: 'Golden sandals glow on the ground, Bharat bows over them' }, (lt, d, t) => {
    duskScene(t); FX.vignette(0.5); const k = eob(seg(lt, 0.1, 0.6));
    sandals(540, 1330, 1.5 * k, t); FX.sparkles(540, 1200, 300, t, 14, '#FFE08A', 0.8);
    FX.glowText('राम की खड़ाऊँ', 540, 380, 90, '#FFD890', eob(seg(lt, Wd('खड़ाऊँ', 18) - L(18) - 0.1, Wd('खड़ाऊँ', 18) - L(18) + 0.3)), 0);
  });
  cue(L(18) + 0.2, 'slam', { gain: 0.6 });
  sh(L(19), { punch: 0, zoom: 0.08, cam: [540, 860], note: 'END CARD: sandals glowing at dusk, slow fade, follow pill' }, (lt, d, t) => {
    duskScene(t); FX.vignette(0.5); sandals(540, 1300, 1.3, t); FX.sparkles(540, 1200, 300, t, 12, '#FFE08A', 0.7);
    person(K.BHARAT, 220, 1420, 0.6, t, { armR: ARM.chest, headTilt: 0.2, eyes: 'closed', mouth: 'flat', look: 0.5 });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eo(seg(lt, 0.5, 1.5)));
    FX.flash('#2A2A34', 0.5 * (1 - eo(seg(lt, 0, 1.6))));
  });
  return { shots: S, cues: CUES };
}
