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
const nm = (lt, w, text, x, y, col = '#2A4A9A', size = 56) => FX.pill(text, x, y, size, col, '#FFE08A', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
const endPill = (lt, w, col) => FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, col, '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9)));
// EP 42: THE GOLDEN DEER. One shot per line, placed on the narration's words.
// Look: gold + emerald. Signature visual: the golden deer glittering among emerald trees.
// Local: glade (emerald glow over forest).
const glade = (t, o = {}) => { PL.forest(t, { scroll: o.scroll || 0 }); FX.flash('#0E5A3A', 0.18); FX.glow(o.gx ?? 700, o.gy ?? 900, 420, '#FFD060', o.ga ?? 0.3); };
export function buildShots() {
  shot(0, 'not', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'HOOK: golden deer face close-up, its eye turns red' }, (lt, d, t, w) => {
    glade(t, { gx: 540, gy: 800, ga: 0.5 }); FX.vignette(0.45);
    K.deer(300, 1180, 1.7, null, t, eo(seg(lt, w, w + 0.4)));
    FX.sparkles(540, 800, 420, t, 16, '#FFE08A', 0.9);
    FX.glowText('NOT A DEER', 540, 330, 120, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'hut', { pan: [-20, 0, 20, 0], zoom: 0.1, hit: 'pop', note: 'Ram and Sita by their hut' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' });
    hero(K.RAM, { x: 640, y: feet(0.85, 1400), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.2 });
    hero(K.SITA, { x: 340, y: feet(0.8, 1400), s: 0.8, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.2 });
    nm(lt, w, 'RAM AND SITA', 540, 330, '#2F7A4B', 52);
  });
  shot(2, 'shimmered', { zoom: 0.14, cam: [540, 800], hit: 'pop', note: 'a glitter between trees' }, (lt, d, t, w) => {
    glade(t, { gx: 780, gy: 1000, ga: 0.5 }); FX.vignette(0.35);
    K.deer(780, 1130, 0.5, null, t, 0);
    FX.sparkles(780, 1000, 220, t, 14, '#FFE08A', eo(seg(lt, w - 0.2, w + 0.3)));
  });
  shot(3, 'silver', { zoom: 0.14, cam: [540, 820], hit: 'pop', note: 'the whole deer, silver spots and jewelled horns' }, (lt, d, t, w) => {
    glade(t, { gx: 540, gy: 900, ga: 0.5 }); FX.vignette(0.3);
    K.deer(380, 1250, 1.4, null, t, 0); FX.sparkles(540, 960, 400, t, 18, '#FFE08A', 0.9);
    nm(lt, w, 'SILVER SPOTS, JEWELLED HORNS', 540, 330, '#B98316', 44);
  });
  shot(4, 'beautiful', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Sita awed, sparkles in her eyes' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.glow(540, 800, 480, '#FFE6A0', 0.45); FX.vignette(0.3);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.6 });
    FX.sparkles(540, 800, 420, t, 14, '#FFE08A', 0.9);
  });
  shot(5, 'catch', { zoom: 0.14, hit: 'pop', note: 'Sita asks Ram to catch it' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.3);
    hero(K.SITA, { x: 300, y: feet(1.05, 1440), s: 1.05, t, armR: ARM.beg, eyes: 'n', mouth: 'smile', look: 0.8 });
    hero(K.RAM, { x: 790, y: feet(0.95, 1440), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.6 });
    nm(lt, w, 'CATCH IT FOR ME', 540, 330, '#B98316', 52);
  });
  shot(6, 'frowned', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Lakshman frowns' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.4);
    hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.55, t, armR: ARM.chest, eyes: 'angry', brow: -1, mouth: 'flat', look: 0.4 });
    nm(lt, w, 'LAKSHMAN, RAM\'S BROTHER', 540, 300, '#2F7A4B', 44);
  });
  shot(7, 'warned', { zoom: 0.14, hit: 'slam', note: 'Lakshman warns, deer glittering far off' }, (lt, d, t, w) => {
    glade(t, { gx: 800, gy: 1000, ga: 0.4 }); FX.vignette(0.35);
    K.deer(830, 1150, 0.5, null, t, 0);
    hero(K.LAKSHMAN, { x: 300, y: feet(1.05, 1440), s: 1.05, t, armR: ARM.point, eyes: 'angry', brow: -1, mouth: 'flat', look: 0.9 });
    nm(lt, w, 'NO DEER IS GOLD', 540, 330, '#8E1E2E', 52);
  });
  shot(8, 'Maricha', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'demon shadow rising behind the deer' }, (lt, d, t, w) => {
    glade(t, { gx: 540, gy: 900, ga: 0.3 }); FX.flash('#3A0E1E', 0.3 * eo(seg(lt, w, w + 0.5))); FX.vignette(0.5);
    K.demonShadow(540, lerp(1250, 900, eo(seg(lt, w - 0.2, w + 0.8))), 1.2, eo(seg(lt, w - 0.2, w + 0.6)), t);
    K.deer(380, 1250, 1.1, null, t, eo(seg(lt, w, w + 0.4)));
    nm(lt, w, 'IT IS MARICHA, A DEMON', 540, 330, '#8E1E2E', 46);
  });
  shot(9, 'wanted', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Sita longing, deer glimmer' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.glow(540, 800, 480, '#FFE6A0', 0.4); FX.vignette(0.3);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.beg, eyes: 'n', mouth: 'smile', look: 0.7 });
    FX.sparkles(800, 700, 180, t, 8, '#FFE08A', 0.9);
  });
  shot(10, 'end', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Ram smiling, bow in hand' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.3);
    hero(K.RAM, { x: 540, y: 1520, s: 1.5, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: false });
  });
  shot(11, 'keep', { zoom: 0.14, hit: 'pop', note: 'Ram and Sita smiling together' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.3);
    hero(K.SITA, { x: 330, y: feet(1.05, 1440), s: 1.05, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.4 });
    hero(K.RAM, { x: 760, y: feet(1.05, 1440), s: 1.05, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.4 });
  });
  shot(12, 'guard', { zoom: 0.14, hit: 'slam', note: 'Ram tells Lakshman to guard Sita' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.3);
    hero(K.LAKSHMAN, { x: 300, y: feet(1.0, 1440), s: 1.0, t, armR: ARM.chest, eyes: 'n', mouth: 'flat', look: 0.8 });
    hero(K.RAM, { x: 790, y: feet(1.0, 1440), s: 1.0, t, flip: true, armR: ARM.point, eyes: 'n', mouth: 'flat', look: -0.8 });
    nm(lt, w, 'GUARD SITA', 540, 330, '#B98316', 56);
  });
  shot(13, 'followed', { pan: [30, 0, -30, 0], zoom: 0.1, note: 'Ram walks into the trees with his bow' }, (lt, d, t, w) => {
    glade(t, { scroll: lt * 120 });
    hero(K.RAM, { x: lerp(300, 650, lt / d), y: feet(0.85, 1400), s: 0.85, t, walk: lt * 5, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.2, 0), eyes: 'n', mouth: 'flat', look: 0.8, noQuiver: false });
  });
  shot(14, 'leapt', { zoom: 0.12, shake: () => 3, hit: 'whoosh', note: 'the deer leaps away through the trees' }, (lt, d, t, w) => {
    glade(t, { scroll: lt * 200 }); FX.streaks(t, 1, 0.25, '#FFE08A', 6);
    K.deer(lerp(300, 800, eo(seg(lt, 0, d))), 1180 - 60 * Math.sin(lt * 6), 0.9, lt * 13, t, 0);
    hero(K.RAM, { x: 160, y: feet(0.6, 1400), s: 0.6, t, run: lt * 6, armR: ARM.bowHold, eyes: 'n', mouth: 'o', look: 0.9 });
  });
  shot(15, 'flashed', { zoom: 0.12, shake: () => 4, hit: 'whoosh', note: 'the deer flashes through the leaves like a spark' }, (lt, d, t, w) => {
    glade(t, { scroll: lt * 300 }); FX.streaks(t, 1, 0.4, '#FFE08A', 9); FX.vignette(0.3);
    K.deer(620, 1150, 1.0, lt * 15, t, 0); FX.sparkles(620, 1000, 260, t, 14, '#FFE08A', 0.9);
  });
  shot(16, 'stopped', { zoom: 0.12, hit: 'pop', note: 'it stops, looks back, then runs' }, (lt, d, t, w) => {
    glade(t, { scroll: 0 }); FX.vignette(0.35);
    const run = lt > w;
    K.deer(run ? lerp(500, 900, eo(seg(lt, w, d))) : 500, 1180, 1.0, run ? lt * 15 : null, t, 0, false);
    hero(K.RAM, { x: 160, y: feet(0.7, 1400), s: 0.7, t, armR: ARM.bowHold, eyes: 'n', mouth: 'o', look: 0.9 });
  });
  shot(17, 'luring', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'red-eyed deer, shadow, Ram small behind' }, (lt, d, t, w) => {
    glade(t, { gx: 540, gy: 900, ga: 0.3 }); FX.flash('#3A0E1E', 0.3); FX.vignette(0.5);
    K.demonShadow(600, 900, 1.1, 0.7, t); K.deer(420, 1250, 1.2, null, t, 1);
    hero(K.RAM, { x: 900, y: feet(0.45, 1450), s: 0.45, t, armR: ARM.bowHold, eyes: 'n', mouth: 'flat', look: -0.8 });
  });
  shot(18, 'hut', { pan: [-40, 0, 40, 0], zoom: 0.08, hit: 'pop', note: 'the tiny hut far behind as Ram follows the deer deeper' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 150 }); FX.flash('#0E5A3A', 0.18);
    ctx.save(); ctx.translate(120, 1090); ctx.scale(0.3, 0.3); ctx.fillStyle = '#8A5A2B'; ctx.fillRect(-120, -90, 240, 130); ctx.fillStyle = '#C9A24A'; ctx.beginPath(); ctx.moveTo(-160, -90); ctx.lineTo(0, -200); ctx.lineTo(160, -90); ctx.fill(); ctx.restore();
    K.deer(lerp(560, 940, eo(seg(lt, w, d))), 1130, 0.7, lt * 14, t, 0);
    hero(K.RAM, { x: lerp(300, 600, eo(seg(lt, w, d))), y: feet(0.6, 1400), s: 0.6, t, run: lt * 6, armR: ARM.bowHold, eyes: 'n', mouth: 'flat', look: 0.9 });
    nm(lt, w, 'FARTHER FROM THE HUT', 540, 330, '#B98316', 50);
  });
  shot(19, 'Follow', { punch: 0, zoom: 0.06, note: 'calm end card: the quiet hut at dusk, golden glow' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' }); FX.glow(540, 900, 520, '#FFD060', 0.3); FX.vignette(0.4);
    hero(K.SITA, { x: 400, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.8 });
    hero(K.LAKSHMAN, { x: 700, y: feet(0.9, 1400), s: 0.9, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.8, noQuiver: false });
    endPill(lt, w, '#2F7A4B'); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
