// EP 44: THE FALSE SAGE. One shot per line, placed on the narration's words.
// Look: saffron to black. Signature visual: a gentle sage whose shadow has ten heads.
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
const HUT = (t, mood = 'day', o = {}) => PL.panchavati(t, { mood, ...o });
const tenShadow = (x, y, s, a) => { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#1A0A14';
  for (let i = -4; i <= 5; i++) { ctx.beginPath(); ctx.arc(i * 70 - 30, -300 - Math.abs(i) * 14, 46, 0, TAU); ctx.fill(); }
  ctx.fillRect(-300, -260, 560, 700); ctx.restore(); };
export function buildShots() {
  shot(0, 'dangerous', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'HOOK: gentle sage face close-up, ten-headed shadow behind, big text' }, (lt, d, t, w) => {
    HUT(t, 'dusk'); FX.vignette(0.5); tenShadow(540, 1300, 1.7, 0.5 * eo(seg(lt, 0.3, 1.2)));
    hero(K.SAGE, { x: 540, y: 1530, s: 1.65, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
    FX.glowText('DANGEROUS GUEST', 540, 300, 84, '#FFB347', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'alone', { zoom: 0.12, pan: [-30, 0, 30, 0], note: 'Sita alone at her hut' }, (lt, d, t, w) => {
    HUT(t, 'day');
    hero(K.SITA, { x: 540, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4 });
    nm(lt, Wd('wife', 1) - L(1) + 0.05, 'WIFE OF RAM', 540, 380, '#C9791B', 46);
  });
  shot(2, 'monk', { pan: [60, 0, -60, 0], hit: 'tock', note: 'monk with staff and bowl walks to the door' }, (lt, d, t, w) => {
    HUT(t, 'day'); const u = eio(seg(lt, 0, 1.3));
    hero(K.SITA, { x: 280, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    hero(K.SAGE, { x: lerp(1250, 820, u), y: feet(0.9, 1400), s: 0.9, t, flip: true, walk: u < 1 ? lt * 8 : null, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 1), holdL: (x, y) => K.staff(x, y, 0), eyes: 'closed', mouth: 'smile' });
  });
  shot(3, 'welcomed', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Sita smiling, welcoming with hand' }, (lt, d, t, w) => {
    HUT(t, 'day'); FX.vignette(0.3);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.2 });
  });
  shot(4, 'fruit', { pan: [-30, 0, 30, 0], note: 'Sita offers bowl of fruit' }, (lt, d, t, w) => {
    HUT(t, 'day');
    hero(K.SITA, { x: 300, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 1), eyes: 'n', mouth: 'smile', look: 0.7 });
    hero(K.SAGE, { x: 800, y: feet(0.9, 1400), s: 0.9, t, flip: true, armR: ARM.down, eyes: 'closed', mouth: 'smile' });
  });
  shot(5, 'queen', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'sage close-up asks, gentle' }, (lt, d, t, w) => {
    HUT(t, 'dusk'); FX.vignette(0.4);
    hero(K.SAGE, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: lt > 0.3 ? 'o' : 'smile', look: 0.1 });
    nm(lt, w, 'WHY A QUEEN HERE?', 540, 300, '#C9791B', 46);
  });
  shot(6, 'exile', { zoom: 0.18, cam: [540, 800], note: 'Sita explains sadly' }, (lt, d, t, w) => {
    HUT(t, 'dusk'); FX.vignette(0.3);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.chest, eyes: 'sad', mouth: 'o', look: 0.2 });
    nm(lt, w, "RAM'S EXILE", 540, 300, '#C9791B');
  });
  shot(7, 'praised', { zoom: 0.2, cam: [540, 790], note: 'sage close-up, smile too wide, shadow creeping' }, (lt, d, t, w) => {
    HUT(t, 'dusk'); FX.vignette(0.5); tenShadow(540, 1350, 1.6, 0.25 * eo(seg(lt, 0.3, d)));
    hero(K.SAGE, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'grin', brow: -0.4, look: 0.1 });
  });
  shot(8, 'chill', { zoom: 0.2, cam: [540, 790], hit: 'alarm', note: 'Sita uneasy close-up, dark' }, (lt, d, t, w) => {
    HUT(t, 'dark'); FX.vignette(0.6);
    hero(K.SITA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.5 });
  });
  shot(9, 'robes', { zoom: 0.3, cam: [540, 800], shake: (lt) => 2 + lt * 8, hit: 'alarm', note: 'sage shakes, smoke rises' }, (lt, d, t, w) => {
    HUT(t, 'dark'); FX.smoke(540, 950, 650, seg(lt, 0.3, d)); FX.vignette(0.6);
    const sh = Math.sin(lt * 60) * 10 * clamp(lt);
    hero(K.SAGE, { x: 540 + sh, y: 1520, s: 1.6, t, armR: ARM.down, eyes: lt > 0.5 ? 'angry' : 'n', mouth: lt > 0.5 ? 'grin' : 'flat', brow: lt > 0.5 ? -1 : 0 });
  });
  shot(10, 'heads', { punch: 0.35, zoom: 0.08, shake: (lt) => 22 * Math.max(0, 1 - lt * 1.5), hit: 'slam', note: 'Ravan reveal, ten heads' }, (lt, d, t, w) => {
    PL.redSky(t); const k = eob(seg(lt, 0.05, 0.45));
    hero(K.RAVAN, { x: 540, y: 1290, s: 1.1, t, heads: k, armR: ARM.up, armL: [-2.5, -0.2], mouth: 'grin' });
    FX.shockLines(540, 800, 520, clamp((lt - 0.05) * 4) * (1 - clamp((lt - 0.6) * 2)), '#FFE08A'); FX.flash('#FFFFFF', 0.8 * (1 - clamp(lt * 6)));
  });
  shot(11, 'Ravan', { zoom: 0.1, note: 'Ravan with name pill, red sky' }, (lt, d, t, w) => {
    PL.redSky(t);
    hero(K.RAVAN, { x: 540, y: 1290, s: 1.1, t, heads: 1, armR: ARM.chest, armL: [-0.35, -2.55], mouth: 'grin' });
    nm(lt, w, 'RAVAN, KING OF LANKA', 540, 280, '#8E1E2E', 46);
  });
  shot(12, 'queen', { pan: [-30, 0, 30, 0], note: 'Ravan reaching toward Sita, Sita shrinks back' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.4);
    hero(K.RAVAN, { x: 740, y: 1290, s: 1.0, t, heads: 1, flip: true, armR: ARM.reach, mouth: 'grin' });
    hero(K.SITA, { x: 240, y: feet(0.85, 1400), s: 0.85, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.8 });
    nm(lt, w, 'BE MY QUEEN', 400, 420, '#8E1E2E', 44);
  });
  shot(13, 'bow', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Sita brave close-up, chin up' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.5); FX.glow(540, 760, 460, '#FFD070', 0.3);
    hero(K.SITA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'angry', mouth: 'flat', brow: -0.6, look: 0.1 });
  });
  shot(14, 'lion', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'Sita points firmly' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.5);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.point, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.8 });
  });
  shot(15, 'rage', { zoom: 0.14, shake: () => 6, hit: 'alarm', note: 'Ravan raging, dark smoke' }, (lt, d, t, w) => {
    PL.redSky(t); FX.smoke(540, 1000, 600, seg(lt, 0, d), '#1A0A14');
    hero(K.RAVAN, { x: 540, y: 1290, s: 1.15, t, heads: 1, armR: ARM.up, armL: [-2.5, -0.2], eyes: 'angry', mouth: 'shout' });
  });
  shot(16, 'ground', { zoom: 0.12, shake: (lt) => 16 * Math.max(0, 1 - lt * 0.8), hit: 'thud', note: 'ground shakes, dust, Ravan grabs Sita' }, (lt, d, t, w) => {
    PL.redSky(t); FX.flash('#FFFFFF', 0.4 * (1 - clamp(lt * 6)));
    hero(K.RAVAN, { x: 600, y: 1290, s: 1.05, t, heads: 1, flip: true, armR: ARM.reach, mouth: 'grin' });
    hero(K.SITA, { x: 300, y: feet(0.85, 1390), s: 0.85, t, armR: ARM.wave, armL: [-2.5, -0.2], eyes: 'wide', mouth: 'shout', look: 0.7 });
  });
  shot(17, 'chariot', { pan: [-60, 0, 60, 0], shake: () => 3, hit: 'slide', note: 'Pushpak lifting over the trees' }, (lt, d, t, w) => {
    PL.sky(t, { mood: 'storm', scroll: lt * 500 }); const u = eio(seg(lt, 0, d)), x = lerp(400, 700, u), y = lerp(1250, 900, u);
    K.chariotBack(x, y, 0.8, t);
    hero(K.SITA, { x: x - 150, y: y - 230, s: 0.5, armL: [-2.5, -0.2], armR: [-0.4, 0.3], eyes: 'wide', mouth: 'shout', look: -0.7 });
    hero(K.RAVAN, { x: x + 90, y: y - 240, s: 0.52, t, heads: 1, armR: [1.2, -0.3], mouth: 'grin' });
    K.chariotFront(x, y, 0.8, t);
  });
  shot(18, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: Pushpak in storm sky, slow fade' }, (lt, d, t, w) => {
    PL.sky(t, { mood: 'storm', scroll: lt * 100 }); FX.vignette(0.5);
    K.chariotBack(540, 900, 0.6, t); K.chariotFront(540, 900, 0.6, t);
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#D9622B', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
