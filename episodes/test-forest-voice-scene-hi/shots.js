// TEST SCENE (Dec 26, 2026): THE STOLEN VOICE as spoken drama, new sound (VoxCPM2 voices). Not a scheduled episode.
// Characters speak their own lines; mouths open and close on the words.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, bigText } from '../../src/core/lib.js';
import { L, Le, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1400) => ground - K.FEET * s;
const S = [], CUES = [];
const cut = (i) => (i === 0 ? 0 : L(i) - 0.12);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
const LK = (o) => hero(K.LAKSHMAN, { noQuiver: false, ...o });
const HUT = (t, mood = 'dusk') => PL.panchavati(t, { mood });
// open while a word of line i is being said, with a quick flutter inside long words
const talk = (i, t, open, shut) => (T.words.some((w) => w.line === i && t >= w.s && t < w.e) && (t * 6.2) % 1 < 0.68 ? open : shut);
function shot(i, o, draw) {
  const st = o.at ?? cut(i);
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at: st, punch: o.punch ?? 0.06, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t) });
}
const two = (t, a, b, mood) => { HUT(t, mood); hero(K.SITA, { x: 270, y: feet(1.0), s: 1.0, t, armR: ARM.point, eyes: 'sad', look: 0.9, ...a }); LK({ x: 780, y: feet(0.95), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.5, ...b }); };
export function buildShots() {
  shot(0, { zoom: 0.16, note: 'the dying demon in the dark forest' }, (lt, d, t) => {
    PL.forest(t, { dark: 1 }); FX.vignette(0.6); K.demonShadow(540, lerp(860, 1040, eo(seg(lt, 0, d))), 1.15, 1, t);
    if (lt > d * 0.55) FX.rings(540, 800, t, '#FFE08A', 3, -Math.PI / 2);
  });
  shot(1, { zoom: 0.1, shake: () => 5, note: 'the stolen cry echoes' }, (lt, d, t) => {
    PL.forest(t, { scroll: lt * 160, dark: 1 }); FX.vignette(0.5); FX.rings(300, 1000, t, '#FFE08A', 4, 0); FX.rings(800, 900, t + 0.4, '#FFE08A', 3, 0);
  });
  shot(2, { zoom: 0.2, cam: [540, 790], note: 'Sita hears it' }, (lt, d, t) => { HUT(t); FX.vignette(0.4); hero(K.SITA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'wide', mouth: talk(2, t, 'shout', 'o'), look: 0.4 }); });
  shot(3, { pan: [-30, 0, 30, 0], note: 'Sita sends Lakshman' }, (lt, d, t) => two(t, { mouth: talk(3, t, 'shout', 'frown') }, {}));
  shot(4, { zoom: 0.16, cam: [540, 790], note: 'Lakshman calm' }, (lt, d, t) => { HUT(t); FX.vignette(0.35); LK({ x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: talk(4, t, 'o', 'flat'), look: 0.1 }); });
  shot(5, { zoom: 0.2, cam: [540, 780], note: 'Lakshman warns' }, (lt, d, t) => { HUT(t, 'dark'); FX.vignette(0.5); LK({ x: 540, y: 1540, s: 1.7, t, armR: ARM.up, eyes: 'n', brow: -0.5, mouth: talk(5, t, 'o', 'flat'), look: 0.3 }); });
  shot(6, { pan: [-20, 0, 20, 0], note: 'Sita cannot believe him' }, (lt, d, t) => two(t, { armR: ARM.hip, mouth: talk(6, t, 'shout', 'frown') }, {}, 'dark'));
  shot(7, { zoom: 0.24, cam: [540, 790], shake: () => 4, note: 'Sita furious' }, (lt, d, t) => { HUT(t, 'dark'); FX.vignette(0.55); hero(K.SITA, { x: 540, y: 1520, s: 1.65, t, armR: ARM.point, eyes: 'angry', brow: -1, mouth: talk(7, t, 'shout', 'frown'), look: 0.7 }); });
  shot(8, { zoom: 0.2, cam: [540, 790], at: Le(7) + 0.35, note: 'Lakshman hurt; silence, then he speaks' }, (lt, d, t) => { HUT(t, 'dark'); FX.vignette(0.6); LK({ x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, headTilt: 0.2, eyes: 'sad', mouth: talk(8, t, 'o', 'frown'), look: 0.1 }); });
  shot(9, { zoom: 0.14, cam: [540, 800], note: 'Lakshman prays in the forest' }, (lt, d, t) => { PL.forest(t, { dark: 1 }); FX.glow(540, 760, 420, '#FFD070', 0.3); FX.vignette(0.5); LK({ x: 540, y: 1520, s: 1.5, t, armR: ARM.chest, eyes: 'closed', mouth: talk(9, t, 'o', 'flat'), look: 0.1 }); FX.sparkles(540, 800, 380, t, 10, '#FFE08A', 0.7); });
  shot(10, { zoom: 0.12, note: 'Sita alone, someone comes' }, (lt, d, t) => {
    HUT(t, 'dark'); FX.vignette(0.55); const u = eio(seg(lt, d * 0.55, d));
    hero(K.SITA, { x: 330, y: feet(0.85), s: 0.85, t, armR: ARM.chest, eyes: 'sad', mouth: 'flat', look: 0.5 });
    if (u > 0) hero(K.SAGE, { x: lerp(1280, 800, u), y: feet(0.9), s: 0.9, t, flip: true, walk: u < 1 ? lt * 6 : null, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 1), eyes: 'closed', mouth: 'smile' });
  });
  shot(11, { zoom: 0.22, cam: [540, 790], note: 'the holy man asks for alms' }, (lt, d, t) => { HUT(t, 'dark'); FX.vignette(0.65); hero(K.SAGE, { x: 540, y: 1520, s: 1.6, t, flip: true, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 1), eyes: 'n', mouth: talk(11, t, 'o', 'smile'), look: -0.3 }); });
  shot(12, { zoom: 0.16, cam: [540, 800], note: 'Sita uneasy' }, (lt, d, t) => { HUT(t, 'dark'); FX.vignette(0.55); hero(K.SITA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'wide', mouth: talk(12, t, 'o', 'flat'), look: 0.6 }); });
  shot(13, { zoom: 0.18, cam: [540, 800], shake: (lt) => (T.words.filter((w) => w.line === 13).slice(-3)[0].s < L(13) - 0.12 + lt ? 6 : 0), note: 'the holy man is Ravan' }, (lt, d, t) => {
    const rv = T.words.filter((w) => w.line === 13).slice(-2)[0].s, u = eo(seg(t, rv - 0.1, rv + 0.5));
    HUT(t, 'dark'); FX.vignette(0.7);
    if (u < 1) { ctx.save(); ctx.globalAlpha *= 1 - u; hero(K.SAGE, { x: 540, y: 1480, s: 1.35, t, flip: true, armR: ARM.beg, eyes: 'closed', mouth: 'smile' }); ctx.restore(); }
    if (u > 0) { FX.glow(540, 760, 620, '#FF3B1E', 0.55 * u); ctx.save(); ctx.globalAlpha *= u; hero(K.RAVAN, { x: 540, y: 1480, s: 1.3, t, armR: ARM.hip }); ctx.restore(); FX.flash('#FF5A2A', 0.6 * (1 - clamp((t - rv) * 3)) * (t > rv - 0.1 ? 1 : 0)); }
    FX.flash('#000000', eio(seg(lt, d - 0.9, d)));
  });
  return { shots: S, cues: CUES };
}
