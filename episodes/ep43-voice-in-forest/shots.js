// EP 43: A STOLEN VOICE. One shot per line, placed on the narration's words.
// Look: dusk orange + shadow. Signature visual: sound rings echoing through the forest, Sita's face, Lakshman turning away.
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
function shot(i, key, o, draw) {
  const st = cut(i), w = Wd(key, i) - st;
  S.push({ id: 'S' + String(i + 1).padStart(2, '0'), at: st, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.14, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(st + (i ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(st + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#D9622B', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
const HUT = (t, mood = 'dusk') => PL.panchavati(t, { mood });
export function buildShots() {
  shot(0, 'stolen', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'HOOK: Sita face close-up hearing a voice, rings, big text' }, (lt, d, t, w) => {
    HUT(t); FX.vignette(0.5); FX.rings(540, 760, t, '#FFE08A', 3, 0);
    hero(K.SITA, { x: 540, y: 1530, s: 1.65, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.5 });
    FX.glowText('STOLEN VOICE', 540, 300, 100, '#FFB347', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'golden', { pan: [-40, 0, 40, 0], note: 'Ram shoots at the golden deer in the forest' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 });
    hero(K.RAM, { x: 280, y: feet(0.9, 1390), s: 0.9, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.4, 1), eyes: 'angry', mouth: 'flat', brow: -1, look: 0.9, noQuiver: false });
    K.deer(800, 1260, 0.8, null, lt, 0);
    K.arrow(lerp(480, 760, clamp(lt / 0.5)), 1000, 0, 0.9, 1);
    nm(lt, 0.1, 'A PRINCE IN EXILE', 540, 380, '#2F7A4B', 44);
  });
  shot(2, 'Maricha', { zoom: 0.18, cam: [540, 800], shake: () => 4, hit: 'alarm', note: 'demon shadow rises from the deer' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.vignette(0.6);
    const u = eo(seg(lt, w - 0.2, w + 0.6));
    K.demonShadow(540, lerp(1250, 900, u), 1.2, u, t); K.deer(540, 1250, 1.0, null, lt, 1);
    nm(lt, w, 'MARICHA', 540, 340, '#7A2A5A');
  });
  shot(3, 'copied', { zoom: 0.14, hit: 'thud', shake: (lt) => 10 * Math.max(0, 1 - lt * 2), note: 'demon falling, flash of a golden outline of Ram, rings' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.vignette(0.5);
    const u = eo(seg(lt, 0, 0.8)); K.demonShadow(540, lerp(900, 1040, u), 1.0, 1 - u * 0.2, t);
    FX.rings(540, 800, t, '#FFE08A', 3, -Math.PI / 2);
    nm(lt, w, "RAM'S VOICE", 540, 360, '#D9622B');
  });
  shot(4, 'Sita', { zoom: 0.1, shake: () => 5, hit: 'alarm', note: 'big echo text across the dark forest' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.vignette(0.5);
    FX.rings(300, 1000, t, '#FFE08A', 4, 0); FX.rings(800, 900, t + 0.4, '#FFE08A', 3, 0);
    bigText('"HA SITA!"', 540, 520, 120, '#FFE08A', -0.05, eob(seg(lt, w, w + 0.2)));
    bigText('"HA LAKSHMAN!"', 540, 760, 100, '#FFB347', 0.04, eob(seg(lt, w + 0.5, w + 0.7)));
  });
  shot(5, 'echoed', { pan: [-80, 0, 80, 0], zoom: 0.1, note: 'forest scrolling, rings travelling' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 500, dark: 1 }); FX.vignette(0.4);
    FX.rings(540, 900, lt * 2, '#FFE08A', 5, 0);
  });
  shot(6, 'froze', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Sita at the hut door, frozen, wide eyes' }, (lt, d, t, w) => {
    HUT(t); FX.vignette(0.4);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.3 });
  });
  shot(7, 'dying', { zoom: 0.2, cam: [540, 790], shake: () => 3, note: 'Sita crying out, close up' }, (lt, d, t, w) => {
    HUT(t, 'dusk'); FX.vignette(0.5);
    hero(K.SITA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.wave, eyes: 'sad', mouth: 'shout', look: 0.2 });
    nm(lt, w, 'RAM IS IN DANGER?', 540, 300, '#7A2A5A', 46);
  });
  shot(8, 'Go', { pan: [-30, 0, 30, 0], hit: 'pop', note: 'Sita points to the forest, urging Lakshman' }, (lt, d, t, w) => {
    HUT(t);
    hero(K.SITA, { x: 270, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.point, eyes: 'sad', mouth: 'shout', look: 0.9 });
    hero(K.LAKSHMAN, { x: 780, y: feet(0.95, 1400), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.5, noQuiver: false });
  });
  shot(9, 'calm', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Lakshman close-up, calm' }, (lt, d, t, w) => {
    HUT(t); FX.vignette(0.4);
    hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: false });
    nm(lt, Wd('younger', 9) - L(9) + 0.05, "RAM'S YOUNGER BROTHER", 540, 300, '#D9622B', 40);
  });
  shot(10, 'harm', { zoom: 0.2, cam: [540, 790], hit: 'slam', note: 'Lakshman firm, glow behind' }, (lt, d, t, w) => {
    HUT(t); FX.glow(540, 700, 520, '#FFD070', 0.4); FX.vignette(0.4);
    hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.6, t, armR: ARM.up, eyes: 'n', mouth: 'flat', brow: 0.3, look: 0.1, noQuiver: false });
    nm(lt, w, 'RAM CANNOT BE HARMED', 540, 300, '#C9791B', 42);
  });
  shot(11, 'demon', { zoom: 0.14, hit: 'alarm', note: 'dark trees, shadow with red eyes and fading rings: the trick' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.vignette(0.6);
    K.demonShadow(540, 980, 0.9, 0.7, t); FX.rings(540, 700, t, '#FFE08A', 3, 0);
    nm(lt, w, 'A TRICK', 540, 340, '#7A2A5A');
  });
  shot(12, 'listen', { zoom: 0.16, cam: [540, 800], note: 'Sita shakes her head, upset' }, (lt, d, t, w) => {
    HUT(t, 'dark'); FX.vignette(0.5);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.hip, eyes: 'sad', mouth: 'frown', look: 0.4 + 0.3 * Math.sin(lt * 8) });
  });
  shot(13, 'cruel', { zoom: 0.2, cam: [540, 790], hit: 'slam', shake: () => 3, note: 'Sita angry close-up' }, (lt, d, t, w) => {
    HUT(t, 'dark'); FX.vignette(0.55);
    hero(K.SITA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.point, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.7 });
  });
  shot(14, 'accused', { pan: [-30, 0, 30, 0], hit: 'pop', note: 'Sita points at Lakshman, he stands still' }, (lt, d, t, w) => {
    HUT(t, 'dark');
    hero(K.SITA, { x: 270, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.point, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.9 });
    hero(K.LAKSHMAN, { x: 780, y: feet(0.95, 1400), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: -0.5, noQuiver: false });
  });
  shot(15, 'pale', { zoom: 0.22, cam: [540, 790], hit: 'thud', note: 'Lakshman hurt close-up with a white flash' }, (lt, d, t, w) => {
    HUT(t, 'dark'); FX.vignette(0.6); FX.flash('#FFFFFF', 0.5 * (1 - clamp(lt * 5)));
    hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, headTilt: 0.2, eyes: 'sad', mouth: 'frown', look: 0.1, noQuiver: false });
  });
  shot(16, 'turned', { pan: [20, 0, -20, 0], zoom: 0.1, note: 'Lakshman folds hands then walks away toward the forest' }, (lt, d, t, w) => {
    HUT(t, 'dark'); const u = eio(seg(lt, w, w + 1.4));
    hero(K.SITA, { x: 760, y: feet(0.9, 1400), s: 0.9, t, flip: true, armR: ARM.chest, eyes: 'sad', mouth: 'frown', look: -0.4 });
    hero(K.LAKSHMAN, { x: lerp(430, 120, u), y: feet(0.95, 1400), s: 0.95, t, walk: u > 0 && u < 1 ? lt * 6 : null, flip: false, armR: u < 0.1 ? ARM.chest : ARM.down, eyes: 'sad', mouth: 'frown', look: -0.5, noQuiver: false });
  });
  shot(17, 'prayed', { zoom: 0.18, cam: [540, 800], note: 'Lakshman in the dark forest, eyes closed, folded hands, glow' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.glow(540, 760, 420, '#FFD070', 0.3); FX.vignette(0.5);
    hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.5, t, armR: ARM.chest, eyes: 'closed', mouth: 'flat', look: 0.1, noQuiver: false });
    FX.sparkles(540, 800, 380, t, 10, '#FFE08A', 0.7);
  });
  shot(18, 'alone', { pan: [0, 0, 0, -30], zoom: 0.12, note: 'the hut alone at dusk, Sita small and still' }, (lt, d, t, w) => {
    HUT(t, 'dark'); FX.vignette(0.5);
    hero(K.SITA, { x: 540, y: feet(0.8, 1400), s: 0.8, t, armR: ARM.chest, eyes: 'sad', mouth: 'flat', look: 0.4 });
  });
  shot(19, 'holy', { zoom: 0.16, cam: [540, 800], hit: 'tock', note: 'a holy man (Ravan in disguise) approaches the hut door in shadow' }, (lt, d, t, w) => {
    HUT(t, 'dark'); FX.vignette(0.55);
    const u = eio(seg(lt, 0, d));
    hero(K.SITA, { x: 300, y: feet(0.85, 1400), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.5 });
    hero(K.SAGE, { x: lerp(1250, 800, u), y: feet(0.9, 1400), s: 0.9, t, flip: true, walk: u < 1 ? lt * 6 : null, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 1), eyes: 'closed', mouth: 'smile' });
  });
  shot(20, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: the dark hut and a long shadow, slow fade' }, (lt, d, t, w) => {
    HUT(t, 'dark'); FX.vignette(0.5);
    hero(K.SITA, { x: 540, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.chest, eyes: 'sad', mouth: 'flat', look: 0.3 });
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#D9622B', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
