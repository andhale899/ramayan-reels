// HINDI copy of ../ep50-kabandha/shots.js (anchors + on-screen text in Hindi). EP 50: THE GIANT WITH NO HEAD. One shot per line, placed on the narration's words.
// Look: deep green + black. Signature visual: huge dark silhouette, one glowing eye in the chest, mouth in the belly, long arms through the trees.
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
const DF = (t, sc = 0) => PL.forest(t, { scroll: sc, dark: 1 });
// Kabandha: huge headless giant. (x, y) = chest centre. o.reachL/reachR 0..1 arm stretch, o.angL/angR arm direction (rad), o.eye 0..1, o.mouth 0..1, o.fade = arms fading to shadow
function kabandha(x, y, s, t, o = {}) {
  const col = '#140E1E', col2 = '#241A32';
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const arm = (sd, reach, ang, a) => {
    if (reach <= 0 || a <= 0) return;
    const sx = sd * 190, sy = -190, L = 220 + 1100 * reach, ex = sx + Math.cos(ang) * L * sd, ey = sy + Math.sin(ang) * L;
    ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.strokeStyle = col; ctx.lineWidth = 78;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + sd * 160, sy + 120 + Math.sin(t * 2 + sd) * 20, ex, ey); ctx.stroke();
    ctx.lineWidth = 40; ctx.strokeStyle = col2; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(sx + sd * 160, sy + 100, ex, ey); ctx.stroke();
    ctx.fillStyle = col; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.ellipse(ex + sd * 40, ey + k * 26, 62, 15, k * 0.25, 0, TAU); ctx.fill(); }
    ctx.restore();
  };
  const fa = o.fade ?? 1;
  arm(-1, o.reachL ?? 0.3, o.angL ?? 0.5, fa); arm(1, o.reachR ?? 0.3, o.angR ?? 0.5, fa);
  for (const sd of [-1, 1]) { ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(sd * 130 - 70, 260, 140, 260, 40); ctx.fill(); }   // stumpy legs
  ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 40, 270, 340, 0, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, -270, 190, 90, 0, Math.PI, 0); ctx.fill();   // shoulders, no head
  ctx.strokeStyle = '#2E2340'; ctx.lineWidth = 7; for (let i = 0; i < 18; i++) { const hx = (rnd(i) - 0.5) * 420, hy = -200 + rnd(i + 9) * 480; ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + 10, hy + 40); ctx.stroke(); }
  // one glowing eye in the chest
  const ey = o.eye ?? 1; FX.glow(0, -90, 220 * ey, '#FFD040', 0.55 * ey);
  ctx.fillStyle = '#FFE060'; ctx.beginPath(); ctx.ellipse(0, -90, 95, 55 * (0.35 + 0.65 * ey), 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C0201C'; ctx.beginPath(); ctx.ellipse(0, -90, 28, 40 * (0.35 + 0.65 * ey), 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#0A0A0A'; ctx.beginPath(); ctx.ellipse(0, -90, 10, 28 * (0.35 + 0.65 * ey), 0, 0, TAU); ctx.fill();
  // mouth in the belly
  const m = o.mouth ?? 0.6, mh = 40 + 90 * m;
  ctx.fillStyle = '#5A0E1E'; ctx.beginPath(); ctx.ellipse(0, 160, 150, mh, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F4EBDD'; for (let k = 0; k < 7; k++) { const tx = -120 + k * 40; ctx.beginPath(); ctx.moveTo(tx - 14, 160 - mh * 0.85); ctx.lineTo(tx + 14, 160 - mh * 0.85); ctx.lineTo(tx, 160 - mh * 0.85 + 36); ctx.fill(); ctx.beginPath(); ctx.moveTo(tx - 14, 160 + mh * 0.85); ctx.lineTo(tx + 14, 160 + mh * 0.85); ctx.lineTo(tx, 160 + mh * 0.85 - 36); ctx.fill(); }
  ctx.restore();
}
const treesFront = (lt, a = 1) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#0B140E'; for (const [x, w] of [[-20, 120], [150, 70], [930, 90], [1090, 130]]) ctx.fillRect(x - w / 2, 0, w, 1400); ctx.restore(); };
const slash = (x, y, u, ang, col = '#FFFFFF') => { if (u <= 0 || u >= 1) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.globalAlpha = 1 - u; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-420 * u - 80, -4); ctx.lineTo(420 * u + 80, 0); ctx.lineTo(-420 * u - 80, 4); ctx.fill(); ctx.fillRect(-460, -3, 920, 6); ctx.restore(); };
const pair = (t, sx = 0.9) => { hero(K.RAM, { x: 330, y: feet(sx, 1380), s: sx, t, armR: ARM.bowHold, eyes: 'wide', mouth: 'oo'.slice(1), look: 0.5 }); hero(K.LAKSHMAN, { x: 740, y: feet(sx * 0.95, 1380), s: sx * 0.95, t, armR: ARM.down, eyes: 'wide', mouth: 'oo'.slice(1), look: -0.5 }); };
export function buildShots() {
  shot(0, 'सिर', { zoom: 0.16, cam: [540, 800], shake: () => 3, hit: 'slam', note: 'HOOK: eye and belly mouth close up, big text' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.6); kabandha(540, 880, 1.15, t, { reachL: 0.2, reachR: 0.2, mouth: 0.5 + 0.5 * Math.sin(t * 4) });
    FX.glowText('बिना सिर', 540, 300, 110, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'राम', { pan: [40, 0, -40, 0], zoom: 0.1, note: 'Ram searching, mid shot' }, (lt, d, t, w) => {
    DF(t, lt * 150); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: feet(1.05, 1380), s: 1.05, t, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.4 });
    nm(lt, w, 'वनवासी राजकुमार', 540, 330, '#C9791B', 50);
  });
  shot(2, 'घने', { pan: [-70, 0, 70, 0], shake: () => 3, note: 'brothers walk into the dark forest' }, (lt, d, t, w) => {
    DF(t, lt * 700); FX.vignette(0.65);
    hero(K.LAKSHMAN, { x: 300, y: feet(0.9, 1380), s: 0.9, t, walk: lt * 12, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    hero(K.RAM, { x: 640, y: feet(1.0, 1380), s: 1.0, t, walk: lt * 12 + 1, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
  });
  shot(3, 'विशाल', { zoom: 0.2, shake: (lt) => 10 * Math.max(0, 1 - lt), hit: 'slam', note: 'huge arms swing out of the trees' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.6); const u = eo(seg(lt, w - 0.1, w + 0.5));
    kabandha(540, 1700, 1.2, t, { reachL: 0.9 * u, reachR: 0.9 * u, angL: -0.5, angR: -0.5, mouth: 0.4 });
    treesFront(lt); pair(t, 0.75);
  });
  shot(4, 'मीलों', { pan: [-120, 0, 120, 0], hit: 'whoosh', note: 'arm stretching across the whole frame' }, (lt, d, t, w) => {
    DF(t, lt * 300); FX.vignette(0.6); const u = eio(seg(lt, 0, d));
    kabandha(-300, 900, 1.0, t, { reachL: 0, reachR: lerp(0.2, 1.0, u), angR: 0.05, eye: 0.3, mouth: 0.2 });
    nm(lt, w, 'मीलों लंबी', 540, 330, '#4A2A7A', 54);
  });
  shot(5, 'कबंध', { zoom: 0.16, cam: [540, 850], hit: 'slam', shake: () => 5, note: 'Kabandha revealed, full body' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.65); kabandha(540, 800, 1.1, t, { reachL: 0.5, reachR: 0.5, angL: 0.9, angR: 0.9, mouth: 0.5 });
    nm(lt, w, 'कबंध', 540, 280, '#4A2A7A', 66);
  });
  shot(6, 'चमकती', { zoom: 0.22, cam: [540, 760], hit: 'pop', note: 'close on the glowing eye' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.7); kabandha(540, 1000, 1.9, t, { reachL: 0, reachR: 0, eye: eo(seg(lt, 0, 0.5)), mouth: 0.1 });
  });
  shot(7, 'मुँह', { zoom: 0.2, cam: [540, 800], shake: () => 4, hit: 'thud', note: 'close on the belly mouth, opening' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.7); kabandha(540, 540, 1.9, t, { reachL: 0, reachR: 0, mouth: 0.3 + 0.7 * eo(seg(lt, 0, 1.2)), eye: 0.8 });
  });
  shot(8, 'पकड़ा', { zoom: 0.14, shake: () => 6, hit: 'whoosh', note: 'giant arms drag the brothers toward his belly' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.6); const u = eio(seg(lt, 0.2, d));
    kabandha(540, 700, 1.0, t, { reachL: 0.25, reachR: 0.25, angL: 1.1 - 0.2 * u, angR: 1.1 - 0.2 * u, mouth: 0.8 });
    hero(K.RAM, { x: lerp(190, 400, u), y: feet(0.6, lerp(1180, 1000, u)), s: 0.6, t, armR: ARM.up, eyes: 'wide', mouth: 'shout', look: 0.3 });
    hero(K.LAKSHMAN, { x: lerp(890, 680, u), y: feet(0.6, lerp(1180, 1000, u)), s: 0.6, t, armR: ARM.up, eyes: 'wide', mouth: 'shout', look: -0.3 });
  });
  shot(9, 'शांत', { zoom: 0.18, cam: [540, 790], note: 'Lakshman afraid, then Ram calm close-up' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.6);
    hero(lt < w ? K.LAKSHMAN : K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.down, eyes: lt < w ? 'wide' : 'n', mouth: lt < w ? 'shout' : 'flat', look: 0 });
  });
  shot(10, 'काटनी', { zoom: 0.16, cam: [540, 790], hit: 'tock', note: 'Ram firm, giving the order' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.6);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.point, eyes: 'angry', mouth: 'shout', look: 0.3 });
    nm(lt, w, 'भुजाएँ काटो', 540, 300, '#8E1E2E', 58);
  });
  shot(11, 'तलवारें', { zoom: 0.18, shake: (lt) => 12 * Math.max(0, 1 - lt), hit: 'slam', note: 'two blade flashes in the dark' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.7); kabandha(540, 800, 1.0, t, { reachL: 0.35, reachR: 0.35, angL: 1.0, angR: 1.0, mouth: 0.8 });
    pair(t, 0.7);
    slash(300, 700, seg(lt, 0.2, 0.7), -0.6); slash(780, 700, seg(lt, 0.5, 1.0), 0.6);
    FX.flash('#FFFFFF', 0.5 * (1 - clamp((lt - 0.2) * 6)) * (lt > 0.2 ? 1 : 0));
  });
  shot(12, 'भुजाएँ', { pan: [0, 20, 0, -20], zoom: 0.1, hit: 'pop', note: 'arms fall away as shadow, giant sinks' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.65); const u = eo(seg(lt, 0, 1.6));
    kabandha(540, lerp(800, 960, u), 1.0, t, { reachL: 0.35, reachR: 0.35, angL: 1.0 + u, angR: 1.0 + u, fade: 1 - u, mouth: 0.3, eye: 1 - 0.3 * u });
    FX.smoke(540, 1000, 300, u, '#1A1228', 0.5);
  });
  shot(13, 'कौन', { zoom: 0.14, cam: [540, 800], note: 'weak giant on the ground, eye dim, brothers stand over him' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.55); kabandha(540, 1000, 1.1, t, { reachL: 0, reachR: 0, fade: 0, mouth: 0.3, eye: 0.5 });
    pair(t, 0.6);
  });
  shot(14, 'बताया', { zoom: 0.18, cam: [540, 790], note: 'Ram speaks, calm close-up' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'o', look: 0 });
    nm(lt, w, 'चुराई गई सीता', 540, 300, '#C9791B', 48);
  });
  shot(15, 'श्राप', { zoom: 0.16, cam: [540, 800], hit: 'tock', note: 'giant silhouette, a faint beautiful figure inside' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.6); kabandha(540, 880, 1.3, t, { reachL: 0, reachR: 0, fade: 0, mouth: 0.2, eye: 0.7 });
    FX.sparkles(540, 800, 380, t, 10, '#C9A8FF', 0.6);
    nm(lt, w, 'एक श्राप', 540, 300, '#4A2A7A', 60);
  });
  shot(16, 'जला', { zoom: 0.18, cam: [540, 850], hit: 'pop', note: 'giant pleads, small flame glow, calm hope' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.55); kabandha(540, 1000, 1.2, t, { reachL: 0, reachR: 0, fade: 0, mouth: 0.15, eye: 0.6 });
    FX.flames(540, 1260, 120, 180, t, 0.7 * eo(seg(lt, w, w + 0.8)));
    nm(lt, w, 'मेरा शरीर जला दो', 540, 300, '#C9791B', 58);
  });
  shot(17, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: brothers, dark forest, slow fade' }, (lt, d, t, w) => {
    DF(t); FX.vignette(0.6); pair(t, 0.85);
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#8E1E2E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
