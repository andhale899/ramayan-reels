// HINDI copy of ../ep49-jatayu-funeral/shots.js (anchors + on-screen text in Hindi). EP 49: THE PRINCE WHO GAVE A BIRD A FUNERAL. One shot per line, placed on the narration's words.
// Look: saffron + gold. Signature visual: Ram lights the pyre, smoke into a golden sky, a bird of light ascends.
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
const nm = (lt, w, text, x, y, col = '#1E7F86', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
function heart(x, y, s, col = '#E0457B', a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-60, -10, -30, -50, 0, -20); ctx.bezierCurveTo(30, -50, 60, -10, 0, 30); ctx.fill(); ctx.restore(); }
const GS = (t, sc = 0) => PL.sky(t, { mood: 'sunset', scroll: sc });
const feathers = (t, u, n = 14) => { for (let i = 0; i < n; i++) { const x = 120 + rnd(i) * 840, y = lerp(300, 1250, (u * 0.8 + rnd(i + 5) * 0.6) % 1), r = t * 2 + i; ctx.save(); ctx.translate(x + Math.sin(r) * 40, y); ctx.rotate(Math.sin(r) * 0.8); ctx.fillStyle = i % 2 ? '#9C6638' : '#F1E6D2'; ctx.beginPath(); ctx.ellipse(0, 0, 11, 36, 0, 0, TAU); ctx.fill(); ctx.restore(); } };
const ground = (col = '#7A4A2A', y = 1250) => { ctx.fillStyle = col; ctx.fillRect(-100, y, 1300, 800); ctx.fillStyle = 'rgba(0,0,0,0.18)'; ctx.fillRect(-100, y, 1300, 14); };
// funeral pyre: stacked logs, u 0..1 how many are placed
function pyre(x, y, s, u = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const rows = [[5, 0], [4, 1], [3, 2], [2, 3]]; let n = 0; const tot = 14;
  rows.forEach(([cnt, r]) => { for (let k = 0; k < cnt; k++) { n++; if (n / tot > u + 0.001) continue; const lx = (k - (cnt - 1) / 2) * 64; ctx.fillStyle = r % 2 ? '#6B4226' : '#855A33'; ctx.beginPath(); ctx.roundRect(lx - 34, -r * 34 - 34, 68, 32, 8); ctx.fill(); ctx.fillStyle = '#C9A06A'; ctx.beginPath(); ctx.arc(lx + 30, -r * 34 - 18, 11, 0, TAU); ctx.fill(); } });
  ctx.restore();
}
function lightBird(x, y, s, t, a = 1) { FX.glow(x, y, 360 * s, '#FFE9A0', 0.55 * a); ctx.save(); ctx.globalAlpha = a; K.jatayu(x, y, s, 0.5 + 0.5 * Math.sin(t * 6), t, false, 'n'); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = 0.55 * a; K.jatayu(x, y, s, 0.5 + 0.5 * Math.sin(t * 6), t, false, 'n'); ctx.restore(); }
const grabbers = (lt, t, dark = 1) => { ctx.save(); ctx.strokeStyle = '#0E1A12'; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const sd = i % 2 ? 1 : -1, bx = sd < 0 ? -20 : 1100, by = 600 + i * 150, reach = eo(seg(lt, 0.1 + i * 0.1, 1.2 + i * 0.1)); ctx.lineWidth = 34 - i * 3; ctx.beginPath(); ctx.moveTo(bx, by); ctx.bezierCurveTo(bx - sd * 120 * reach, by - 60, bx - sd * 260 * reach, by + 40 + Math.sin(t * 3 + i) * 20, bx - sd * (200 + 160 * (i % 3)) * reach, by - 30); ctx.stroke(); } ctx.restore(); };
export function buildShots() {
  // OPENING TEST (EP3 style): two cuts in the hook, a concrete odd fact, big glowing words on the key words
  shot(0, 'पिता', { punch: 0, zoom: 0.14, cam: [540, 790], hit: 'slam', note: 'HOOK A: Ram in tears, his father is gone' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 160, dark: 1 }); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.6, look: 0.2 });
    for (let k = 0; k < 2; k++) { const u = (lt * 0.9 + k * 0.5) % 1; ctx.fillStyle = 'rgba(190,230,255,0.85)'; ctx.beginPath(); ctx.ellipse(500 + k * 80, 800 + u * 150, 7, 12, 0, 0, TAU); ctx.fill(); }
    FX.glowText('पिता की चिता नहीं', 540, 430, 100, '#FFFFFF', eob(seg(lt, w, w + 0.22)), 0);
  });
  {
    const st = Wd('पर', 0) - 0.08, w = Wd('जलाई', 0) - st;
    S.push({ id: 'S01b', at: st, punch: 0.1, zoom: 0.12, cam: [540, 810], shake: (lt) => (lt > w ? 7 * Math.max(0, 1 - (lt - w) * 3) : 0), note: 'HOOK B: the bird on the pyre, flames rise on "lit"', draw: (lt, d, t) => {
      GS(t); ground(); FX.vignette(0.4); pyre(540, 1250, 1.5); const f = eo(seg(lt, w - 0.1, w + 0.5));
      K.jatayu(540, 1010, 1.0, 0.05, t, false, 'n');
      if (f > 0) { FX.flames(540, 1230, 380 * f, 520 * f, t, 1); FX.sparkles(540, 800, 380, t, 12, '#FFD070', 0.8 * f); }
      hero(K.RAM, { x: 215, y: feet(0.8, 1330), s: 0.8, t, armR: ARM.bowHold, eyes: 'sad', mouth: 'flat', look: 0.6 });
      FX.glowText('इस पक्षी की चिता', 540, 430, 104, '#FFD040', eob(seg(lt, 0.25, 0.5)), 0); FX.flash('#FFE08A', 0.35 * clamp(1 - Math.abs(lt - w) * 5));
    } });
    cue(st + w, 'slam', { gain: 0.6 });
  }
  shot(1, 'राम', { pan: [40, 0, -40, 0], zoom: 0.12, note: 'Ram alone in dusk forest' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 200, dark: 1 }); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: feet(1.0, 1330), s: 1.0, t, armR: ARM.down, eyes: 'sad', mouth: 'frown', look: 0.3 });
    nm(lt, w, 'वनवासी राजकुमार', 540, 330, '#C9791B', 50);
  });
  shot(2, 'राक्षस', { zoom: 0.16, hit: 'thud', shake: () => 4, note: 'Ravan shadow over a red sky' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.55); K.demonShadow(540, 900, 1.5, 1, t);
    nm(lt, w, 'रावण ले गया सीता को', 540, 330, '#8E1E2E', 50);
  });
  shot(3, 'गिद्ध', { pan: [0, 0, 0, 20], zoom: 0.1, hit: 'tock', note: 'Jatayu lying still on the earth, feathers' }, (lt, d, t, w) => {
    GS(t); ground(); FX.vignette(0.45);
    K.jatayu(540, 1120, 1.5, 0.05, t, false, 'n'); feathers(t, lt * 0.4, 10);
  });
  shot(4, 'गले', { zoom: 0.14, cam: [540, 820], note: 'Ram kneels holding Jatayu, weeping' }, (lt, d, t, w) => {
    GS(t); ground('#7A4A2A', 1280); FX.vignette(0.5);
    K.jatayu(620, 1170, 1.15, 0.05, t, false, 'n');
    hero(K.RAM, { x: 330, y: feet(1.0, 1330) + 80, s: 1.0, t, armR: ARM.reach, armL: [0.9, 0.3], eyes: 'sad', mouth: 'frown', brow: 0.6, look: -0.3 });
  });
  shot(5, 'प्रिय', { zoom: 0.18, cam: [540, 790], hit: 'tock', note: 'Ram speaks, hand on heart, hearts rise' }, (lt, d, t, w) => {
    GS(t); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'sad', mouth: 'o', look: 0 });
    for (let i = 0; i < 3; i++) { const u = (lt * 0.5 + i / 3) % 1; heart(300 + i * 240, 1200 - u * 700, 0.9, '#E0457B', 1 - u); }
  });
  shot(6, 'चिता', { pan: [-60, 0, 60, 0], shake: () => 3, hit: 'thud', note: 'Ram builds the pyre, logs stacking' }, (lt, d, t, w) => {
    GS(t); ground(); pyre(640, 1250, 1.5, eio(seg(lt, 0.1, d - 0.2)));
    hero(K.RAM, { x: 280, y: feet(1.0, 1330), s: 1.0, t, walk: lt * 8, armR: ARM.reach, armL: [1.0, 0.2], eyes: 'n', mouth: 'flat', look: 0.5 });
  });
  shot(7, 'लिटाया', { zoom: 0.14, cam: [540, 820], hit: 'pop', note: 'Ram lifts Jatayu onto the pyre' }, (lt, d, t, w) => {
    GS(t); ground(); pyre(540, 1250, 1.6); const u = eio(seg(lt, 0.2, d - 0.2));
    K.jatayu(540, lerp(1170, 880, u), 1.15, 0.05, t, false, 'n');
    hero(K.RAM, { x: 190, y: feet(0.9, 1330), s: 0.9, t, armR: ARM.reach, armL: [1.2, 0.3], eyes: 'sad', mouth: 'flat', look: 0.6 });
  });
  shot(8, 'झुका', { zoom: 0.16, cam: [540, 800], note: 'Ram folded hands before the pyre' }, (lt, d, t, w) => {
    GS(t); ground(); FX.vignette(0.45); pyre(820, 1250, 1.0); K.jatayu(820, 1010, 0.8, 0.05, t, false, 'n');
    hero(K.RAM, { x: 380, y: feet(1.25, 1380), s: 1.25, t, armR: ARM.chest, armL: [0.3, 2.5], eyes: 'closed', mouth: 'flat', look: 0.3 });
  });
  shot(9, 'जलाई', { zoom: 0.18, shake: (lt) => 4, hit: 'slam', note: 'pyre ablaze, smoke into golden sky' }, (lt, d, t, w) => {
    GS(t); ground(); FX.vignette(0.4); pyre(540, 1250, 1.5); const f = eo(seg(lt, 0, 0.6));
    K.jatayu(540, 1010, 1.0, 0.05, t, false, 'n');
    FX.flames(540, 1230, 380 * f, 520 * f, t, 1); FX.smoke(540, 700 - lt * 30, 260, clamp(lt / d), '#5A3A30', 0.6); FX.sparkles(540, 800, 380, t, 12, '#FFD070', 0.8);
    hero(K.RAM, { x: 120, y: feet(0.75, 1330), s: 0.75, t, armR: ARM.bowHold, eyes: 'n', mouth: 'flat', look: 0.6 });
  });
  shot(10, 'जल', { pan: [-40, 0, 40, 0], zoom: 0.12, hit: 'tock', note: 'Ram pours water by the river' }, (lt, d, t, w) => {
    GS(t); ctx.fillStyle = '#4FA0B8'; ctx.fillRect(-100, 1180, 1300, 700); for (let i = 0; i < 6; i++) { ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(100 + i * 170 + Math.sin(t * 2 + i) * 20, 1230 + (i % 3) * 60, 90, 8); }
    hero(K.RAM, { x: 480, y: feet(1.15, 1330), s: 1.15, t, armR: [1.0, 1.0], eyes: 'sad', mouth: 'flat', look: 0.5, holdR: (x, y) => { K.kamandal(x, y + 10, 0.8); for (let k = 0; k < 8; k++) { const u = (lt * 1.4 + k / 8) % 1; ctx.fillStyle = 'rgba(200,235,255,0.9)'; ctx.beginPath(); ctx.arc(x + 40 + u * 30, y + 40 + u * 220, 6, 0, TAU); ctx.fill(); } } });
  });
  shot(11, 'बेटा', { zoom: 0.2, cam: [540, 790], note: 'Ram calm close-up, eyes closed' }, (lt, d, t, w) => {
    GS(t); FX.vignette(0.5); FX.sparkles(540, 800, 400, t, 10, '#FFE08A', 0.5);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'closed', mouth: 'flat', look: 0 });
    nm(lt, w, 'बेटा यही करता है', 540, 300, '#C9791B', 54);
  });
  shot(12, 'जाओ', { pan: [0, 20, 0, -20], zoom: 0.12, hit: 'pop', note: 'Ram looks up at rising smoke, rays' }, (lt, d, t, w) => {
    GS(t); FX.vignette(0.4); FX.glow(540, 500, 600, '#FFE9A0', 0.45); FX.smoke(540, 900, 300, clamp(lt / d), '#6A4A44', 0.5);
    hero(K.RAM, { x: 540, y: feet(1.0, 1380), s: 1.0, t, armR: ARM.bless, armL: [0.2, 2.0], eyes: 'n', mouth: 'o', look: 0 });
  });
  shot(13, 'पक्षी', { zoom: 0.14, hit: 'slide', note: 'bird of light ascends into the golden sky' }, (lt, d, t, w) => {
    GS(t, lt * 300); FX.vignette(0.35); const u = eio(seg(lt, 0, d));
    lightBird(540, lerp(1150, 420, u), lerp(1.3, 0.9, u), t, 1); FX.sparkles(540, lerp(1150, 420, u), 380, t, 16, '#FFF2B0', 0.9);
  });
  shot(14, 'पोंछे', { zoom: 0.18, cam: [540, 790], note: 'Ram wipes his tears, close-up' }, (lt, d, t, w) => {
    GS(t); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: [2.4, 2.2], eyes: 'sad', mouth: 'flat', look: -0.2 });
  });
  shot(15, 'लक्ष्मण', { pan: [-60, 0, 60, 0], shake: () => 3, note: 'Ram and Lakshman walk south into the trees' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 700, dark: lt > 0.6 ? 1 : 0 }); FX.vignette(0.45);
    hero(K.LAKSHMAN, { x: 300, y: feet(0.9, 1380), s: 0.9, t, walk: lt * 12, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    hero(K.RAM, { x: 640, y: feet(1.0, 1380), s: 1.0, t, walk: lt * 12 + 1, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    nm(lt, w, 'दक्षिण', 540, 330, '#2F7A4B', 54);
  });
  shot(16, 'पेड़', { zoom: 0.16, shake: () => 5, hit: 'thud', note: 'dark forest, branches grab' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.6); grabbers(lt, t);
    hero(K.RAM, { x: 400, y: feet(0.8, 1380), s: 0.8, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.5 });
    hero(K.LAKSHMAN, { x: 700, y: feet(0.75, 1380), s: 0.75, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: -0.5 });
  });
  shot(17, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: Ram and Lakshman, dusk, slow fade' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.5);
    hero(K.RAM, { x: 400, y: feet(0.9, 1350), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4 });
    hero(K.LAKSHMAN, { x: 700, y: feet(0.85, 1350), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.4 });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#8E1E2E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
