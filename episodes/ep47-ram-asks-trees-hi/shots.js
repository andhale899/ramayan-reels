// HINDI copy of ../ep47-ram-asks-trees/shots.js (anchors + on-screen text in Hindi). EP 47: RAM ASKS THE TREES (v3 test: Opening v2). One shot per line, placed on the narration's words.
// Look: misty green + grey. Signature visual: Ram in tears asking trees, deer turning south, broken bow and chariot.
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
const wash = (col, a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(-400, -400, 1900, 2800); ctx.restore(); };
const petals = (t, u, n = 14, cols = ['#F7C531', '#E64F6A', '#FFFFFF']) => { for (let i = 0; i < n; i++) { const x = 120 + rnd(i) * 840, y = 1320 + rnd(i + 5) * 380, r = i * 1.7; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.3 + i) * 3 * u); ctx.rotate(r); ctx.fillStyle = cols[i % cols.length]; ctx.beginPath(); ctx.ellipse(0, 0, 16, 8, 0, 0, TAU); ctx.fill(); ctx.restore(); } };
const mist = (t, a = 0.3) => { wash('#B8C8BC', a); ctx.save(); ctx.globalAlpha = 0.18; ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 6; i++) { const x = ((i * 300 + t * 25) % 1500) - 200; ctx.beginPath(); ctx.ellipse(x, 1000 + (i % 3) * 200, 320, 50, 0, 0, TAU); ctx.fill(); } ctx.restore(); };
const FOR = (t, sc = 0) => { PL.forest(t, { scroll: sc }); mist(t); };
const tears = (t, x, y, s) => { for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) { const u = (t * 0.9 + j / 3 + k * 0.17) % 1, sx = (k ? 1 : -1) * 30 * s; ctx.fillStyle = 'rgba(150,210,245,0.9)'; ctx.beginPath(); ctx.ellipse(x + sx, y + u * 120 * s, 6 * s, 10 * s, 0, 0, TAU); ctx.fill(); } };
const brokenBow = (x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.save(); ctx.rotate(-0.5); K.bow(-60, 0, 0, 1, 0); ctx.restore(); ctx.save(); ctx.translate(120, 60); ctx.rotate(2.2); K.bow(0, 0, 0, 0.8, 0); ctx.restore(); ctx.restore(); };
const bigTree = (x, y, s, flowers) => { PL.tree(x, y, s, ['#2F6A4A', '#3E8E5A', '#4FA36A'], '#5A3A24', 0); if (flowers) for (let i = 0; i < 14; i++) { ctx.fillStyle = flowers; ctx.beginPath(); ctx.arc(x + (rnd(i) - 0.5) * 380 * s, y - 440 * s + rnd(i + 9) * 260 * s, 11 * s, 0, TAU); ctx.fill(); } };
const bird = (x, y, s, t, i) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = '#1E2A26'; ctx.lineWidth = 8; ctx.lineCap = 'round'; const f = Math.sin(t * 9 + i) * 24; ctx.beginPath(); ctx.moveTo(-40, -f); ctx.quadraticCurveTo(-18, 6, 0, 0); ctx.quadraticCurveTo(18, 6, 40, -f); ctx.stroke(); ctx.restore(); };
const deerRow = (t, n, flip, x0 = 140, dx = 190, y = 1330, s = 0.5) => { for (let i = 0; i < n; i++) K.deer(x0 + i * dx, y + (i % 2) * 40, s, null, t, 0, flip); };
export function buildShots() {
  shot(0, 'दुख', { zoom: 0.16, cam: [540, 780], hit: 'slam', note: 'HOOK: Ram close-up in tears' }, (lt, d, t, w) => {
    FOR(t, lt * 200); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1520, s: 1.7, t, eyes: 'sad', mouth: 'frown', look: 0, armR: ARM.down }); tears(t, 540, 840, 1.7);
  });
  shot(1, 'खो', { zoom: 0.14, note: 'Ram alone, a faint Sita memory beside' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dawn', hutX: 240, hutS: 0.9 }); wash('#B8C8BC', 0.4);
    ctx.save(); ctx.globalAlpha = 0.28 * (0.7 + 0.3 * Math.sin(t * 2)); hero(K.SITA, { x: 800, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.4 }); ctx.restore();
    hero(K.RAM, { x: 520, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.down, eyes: 'sad', mouth: 'frown', look: 0.5 });
    nm(lt, w, 'अयोध्या के राजकुमार राम', 540, 330, '#4A6A5A', 44);
  });
  shot(2, 'भाग', { pan: [-80, 0, 80, 0], shake: () => 4, zoom: 0.1, hit: 'whoosh', note: 'Ram runs through the misty forest' }, (lt, d, t, w) => {
    FOR(t, lt * 900);
    hero(K.RAM, { x: 540, y: feet(1.0, 1400), s: 1.0, t, walk: lt * 13, run: true, armR: ARM.reach, eyes: 'sad', mouth: 'o', look: 0.6 });
  });
  shot(3, 'कदम्ब', { zoom: 0.16, cam: [540, 800], hit: 'pop', note: 'Ram asks the kadamba tree' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); mist(t, 0.35); bigTree(800, 1420, 1.5, '#F2C94C');
    hero(K.RAM, { x: 330, y: feet(1.15, 1420), s: 1.15, t, armR: ARM.beg, eyes: 'sad', mouth: 'o', look: 0.7 });
    nm(lt, w, '"क्या देखा उन्हें?"', 540, 300, '#4A6A5A', 46);
  });
  shot(4, 'अशोक', { zoom: 0.16, cam: [540, 800], hit: 'tock', note: 'Ram asks the ashoka tree, red flowers' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 200 }); mist(t, 0.3); bigTree(260, 1420, 1.5, '#E0453A');
    hero(K.RAM, { x: 740, y: feet(1.15, 1420), s: 1.15, t, flip: true, armR: ARM.reach, eyes: 'sad', mouth: 'o', look: 0.7 });
    nm(lt, w, 'अशोक: "शोक हर लो"', 540, 300, '#9A3A2E', 40);
  });
  shot(5, 'नदी', { pan: [-50, 0, 50, 0], zoom: 0.1, note: 'Ram at the river and hills calling' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dawn', hutX: 2000 }); wash('#B8C8BC', 0.4);
    hero(K.RAM, { x: 380, y: feet(1.05, 1420), s: 1.05, t, armR: ARM.reach, eyes: 'sad', mouth: 'shout', look: 0.8 });
    FX.rings(560, 800, t, '#E8F0E8', 3, 0);
  });
  shot(6, 'जवाब', { zoom: 0.18, cam: [540, 800], note: 'silence: Ram head down, drifting leaves' }, (lt, d, t, w) => {
    FOR(t, 0); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1520 + 20 * eio(seg(lt, 0, d)), s: 1.6, t, eyes: 'sad', mouth: 'flat', armR: ARM.down }); tears(t, 540, 860, 1.6);
    for (let i = 0; i < 8; i++) { ctx.fillStyle = '#6A9A5A'; ctx.beginPath(); ctx.ellipse(100 + rnd(i) * 880 + Math.sin(t + i) * 30, 400 + ((lt * 90 + rnd(i + 3) * 900) % 900), 14, 7, t + i, 0, TAU); ctx.fill(); }
  });
  shot(7, 'हिरण', { pan: [40, 0, -40, 0], zoom: 0.12, hit: 'pop', note: 'deer standing in a line' }, (lt, d, t, w) => {
    FOR(t, 0); deerRow(t, 5, false); FX.vignette(0.4);
  });
  shot(8, 'दक्षिण', { zoom: 0.14, cam: [540, 900], hit: 'tock', note: 'deer look south, arrow' }, (lt, d, t, w) => {
    FOR(t, 0); deerRow(t, 3, false, 260, 300, 1350, 0.75);
    const u = eob(seg(lt, w - 0.1, w + 0.3)); ctx.save(); ctx.translate(540, 560); ctx.scale(u, u); ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.moveTo(-120, -40); ctx.lineTo(40, -40); ctx.lineTo(40, -100); ctx.lineTo(150, 0); ctx.lineTo(40, 100); ctx.lineTo(40, 40); ctx.lineTo(-120, 40); ctx.closePath(); ctx.fill(); ctx.restore();
    nm(lt, w, 'दक्षिण', 540, 380, '#4A6A5A', 60);
  });
  shot(9, 'फूल', { zoom: 0.16, cam: [540, 1100], hit: 'pop', note: 'Sita\'s flowers on the ground' }, (lt, d, t, w) => {
    FOR(t, 0); petals(t, 1, 34); FX.vignette(0.45);
    hero(K.RAM, { x: 300, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.point, eyes: 'wide', mouth: 'o', look: 0.8 });
    nm(lt, w, 'सीता के फूल', 540, 330, '#C9791B', 50);
  });
  shot(10, 'टूटा', { pan: [-30, 0, 30, 0], zoom: 0.14, hit: 'thud', note: 'giant footprints and a broken bow' }, (lt, d, t, w) => {
    FOR(t, 0); for (let i = 0; i < 3; i++) { ctx.fillStyle = 'rgba(50,40,30,0.55)'; ctx.beginPath(); ctx.ellipse(180 + i * 300, 1420 + (i % 2) * 90, 110, 52, 0.1, 0, TAU); ctx.fill(); }
    brokenBow(540, 1180, 1.1); FX.vignette(0.4); nm(lt, w, 'टूटा धनुष', 540, 330, '#6A4A2A', 50);
  });
  shot(11, 'टूटा', { zoom: 0.16, shake: () => 4, hit: 'slam', note: 'smashed golden chariot' }, (lt, d, t, w) => {
    FOR(t, 0); ctx.save(); ctx.translate(540, 1150); ctx.rotate(0.35); K.chariotBack(0, 0, 0.8, t); K.chariotFront(0, 0, 0.8, t); ctx.restore();
    FX.shards(540, 1150, eo(seg(lt, 0, 1.2)), '#FFD040', 12, 380); FX.vignette(0.4);
  });
  shot(12, 'क्रोध', { zoom: 0.22, cam: [540, 790], shake: () => 6, hit: 'slam', note: 'Ram sorrow to rage, red wash' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1520, s: 1.7, t, eyes: lt > w ? 'angry' : 'sad', mouth: lt > w ? 'shout' : 'frown', armR: ARM.down });
  });
  shot(13, 'जला', { zoom: 0.2, cam: [540, 800], shake: () => 8, hit: 'slam', note: 'Ram roars, shock lines' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.5); FX.shockLines(540, 800, 520, 0.6, '#FFB070');
    hero(K.RAM, { x: 540, y: 1520, s: 1.7, t, eyes: 'angry', mouth: 'shout', armR: ARM.up });
    nm(lt, w, '"दुनिया जला दूँगा!"', 540, 290, '#8E1E2E', 54);
  });
  shot(14, 'काँप', { shake: (lt) => 14 * Math.max(0.3, 1 - lt), zoom: 0.12, hit: 'thud', note: 'trees shake, birds fly up' }, (lt, d, t, w) => {
    FOR(t, Math.sin(lt * 40) * 40); for (let i = 0; i < 7; i++) bird(200 + i * 110, 700 - lt * 180 - (i % 3) * 90, 1.2, t, i); FX.vignette(0.4);
  });
  shot(15, 'लक्ष्मण', { zoom: 0.14, note: 'Lakshman holds Ram\'s hands' }, (lt, d, t, w) => {
    FOR(t, 0); FX.vignette(0.4);
    hero(K.RAM, { x: 380, y: feet(1.1, 1420), s: 1.1, t, armR: ARM.reach, armL: [-1.2, -0.3], eyes: 'angry', mouth: 'flat', look: 0.4 });
    hero(K.LAKSHMAN, { x: 740, y: feet(1.1, 1420), s: 1.1, t, flip: true, armR: ARM.reach, armL: [-1.2, -0.3], eyes: 'sad', mouth: 'o', look: -0.4 });
    nm(lt, w, 'भाई लक्ष्मण', 540, 330, '#C9791B', 46);
  });
  shot(16, 'शांत', { zoom: 0.18, cam: [540, 800], hit: 'tock', note: 'Lakshman close-up, gentle' }, (lt, d, t, w) => {
    FOR(t, 0); FX.vignette(0.5);
    hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.6, t, eyes: 'sad', mouth: 'o', armR: ARM.chest });
    nm(lt, w, '"शांत हो जाइए"', 540, 290, '#4A6A5A', 60);
  });
  shot(17, 'नीचे', { zoom: 0.14, cam: [540, 850], note: 'Ram breathes and lowers his bow' }, (lt, d, t, w) => {
    FOR(t, 0); FX.vignette(0.45); const u = eio(seg(lt, 0.3, d - 0.2));
    hero(K.RAM, { x: 540, y: feet(1.15, 1420), s: 1.15, t, armR: [lerp(1.4, 0.1, u), lerp(0, 0.12, u)], armL: [-0.3, -0.4], holdR: (x, y) => K.bow(x, y, lerp(0, 1.3, u), 0.9), eyes: 'n', mouth: 'flat' });
  });
  shot(18, 'विशाल', { pan: [0, 0, 0, -20], zoom: 0.1, hit: 'thud', note: 'a huge dark shape lying ahead, breathing' }, (lt, d, t, w) => {
    FOR(t, 0); wash('#10181A', 0.45); const br = 1 + Math.sin(t * 2.4) * 0.02;
    ctx.save(); ctx.translate(560, 1260); ctx.rotate(0.12); ctx.fillStyle = '#0C100F'; ctx.beginPath(); ctx.ellipse(0, 0, 420 * br, 150 * br, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.ellipse(-360, -20, 130, 70, 0, 0, TAU); ctx.fill(); ctx.restore();
    hero(K.RAM, { x: 190, y: feet(0.6, 1330), s: 0.6, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.8 });
  });
  shot(19, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: dim misty forest' }, (lt, d, t, w) => {
    FOR(t, 0); wash('#10181A', 0.4); FX.vignette(0.55);
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1000, 40, '#4A6A5A', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
