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
// EP 34: JATAYU AND PANCHAVATI. One shot per line, placed on the narration's words.
// Look: earthy orange + river teal. Signature visual: huge Jatayu wings over the hut by the Godavari.
// Local: SHURP (disguised Shurpanakha), diya, wings.
const SHURP = { ...K.SITA, skin: '#D8A27C', shade: '#BC8660', saree: '#E0457B', sareeDark: '#A82A5A', blouse: '#F2B632', hair: 'tiara' };
function diya(x, y, s, t) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); FX.glow(0, -30, 90, '#FFD070', 0.7); ctx.fillStyle = '#B8742F'; ctx.beginPath(); ctx.ellipse(0, 0, 60, 24, 0, 0, Math.PI); ctx.fill(); ctx.fillStyle = '#FFB020'; ctx.beginPath(); ctx.ellipse(0, -30 + Math.sin(t * 9) * 3, 14, 34, 0, 0, TAU); ctx.fill(); ctx.restore(); }
function bamboo(x, y, len, rot, w = 22) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = '#9CB45A'; ctx.fillRect(-w / 2, -len, w, len); ctx.fillStyle = '#6E8A3A'; for (let k = 1; k < 6; k++) ctx.fillRect(-w / 2 - 3, -len * k / 6, w + 6, 8); ctx.restore(); }
function leaf(i, t, a = 0.9) { const x = (rnd(i) * 1200 + t * 40 * (0.5 + rnd(i + 2))) % 1300 - 100, y = ((rnd(i + 5) * 1500 + t * 140) % 1500) - 100; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.fillStyle = i % 2 ? '#D9822B' : '#B8501C'; ctx.beginPath(); ctx.ellipse(0, 0, 22, 9, 0, 0, TAU); ctx.fill(); ctx.restore(); }
export function buildShots() {
  shot(0, 'guard', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'HOOK: Jatayu face close-up, huge, big text' }, (lt, d, t, w) => {
    PL.sky(t, { scroll: 0 }); FX.glow(540, 800, 560, '#FFB060', 0.4); FX.vignette(0.4);
    K.jatayu(540, 1000, 2.3, 0.5 + 0.5 * Math.sin(t * 3), t, false, 'n');
    FX.glowText('HE KEPT HIS PROMISE', 540, 280, 84, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'vulture', { pan: [-30, 0, 30, 0], hit: 'pop', note: 'Ram meets the huge vulture' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 });
    K.jatayu(700, lerp(500, 760, eo(seg(lt, 0, 0.6))), 1.4, 0.5 + 0.5 * Math.sin(t * 4), t, true, 'n');
    hero(K.RAM, { x: 250, y: feet(0.9, 1420), s: 0.9, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.8 });
    nm(lt, w, 'RAM, A PRINCE IN EXILE', 540, 340, '#C9561C', 44);
  });
  shot(2, 'bow', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Ram close-up raises his bow' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 2.2, 0.6), eyes: 'angry', mouth: 'flat', brow: -1, look: 0.9, noQuiver: false });
  });
  shot(3, 'Jatayu', { zoom: 0.2, cam: [540, 800], hit: 'slam', note: 'Jatayu gentle, names himself' }, (lt, d, t, w) => {
    PL.sky(t, { scroll: 0 }); FX.glow(540, 800, 520, '#FFE6A0', 0.4); FX.vignette(0.3);
    K.jatayu(540, 1000, 2.0, 0.4 + 0.3 * Math.sin(t * 2), t, false, 'n');
    nm(lt, w, 'JATAYU', 540, 300, '#C9561C', 64);
  });
  shot(4, 'Dasharatha', { zoom: 0.14, hit: 'pop', note: 'Dasharatha in a glow above Jatayu: his old friend' }, (lt, d, t, w) => {
    PL.sky(t, { scroll: 0 }); FX.glow(540, 520, 420, '#FFE6A0', 0.5);
    hero(K.DASHARATHA, { x: 540, y: feet(0.95, 980), s: 0.95, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
    K.jatayu(540, 1080, 1.1, 0.4 + 0.3 * Math.sin(t * 3), t, false, 'n');
    nm(lt, w, 'KING DASHARATHA', 540, 1250, '#C9561C', 46);
  });
  shot(5, 'bowed', { zoom: 0.18, hit: 'pop', note: 'Jatayu bows low before Ram' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.3);
    K.jatayu(360, 900 + 40 * eo(seg(lt, 0.3, 1.2)), 1.5, 0.3, t, false, 'n');
    hero(K.RAM, { x: 820, y: feet(0.95, 1420), s: 0.95, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.5 });
    nm(lt, Wd('vultures', 5) - L(5) + 0.08, 'KING OF VULTURES', 540, 340, '#1E7F86', 48);
  });
  shot(6, 'guard', { zoom: 0.18, cam: [540, 800], hit: 'slam', note: 'Sita with Jatayu wings spread protectively behind her' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.3); FX.glow(540, 800, 460, '#FFE6A0', 0.4);
    K.jatayu(540, 700, 2.4, 0.5 + 0.5 * Math.sin(t * 3), t, false, 'n');
    hero(K.SITA, { x: 540, y: feet(1.15, 1520), s: 1.15, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.2 });
    nm(lt, w, 'I WILL GUARD SITA', 540, 1280, '#1E7F86', 44);
  });
  shot(7, 'family', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Ram embraces Jatayu, sparkles' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.glow(540, 800, 480, '#FFE6A0', 0.45);
    K.jatayu(420, 940, 1.5, 0.3, t, false, 'n');
    hero(K.RAM, { x: 800, y: feet(1.1, 1480), s: 1.1, t, flip: true, armR: ARM.chest, eyes: 'closed', mouth: 'smile', look: -0.3 });
    FX.sparkles(600, 800, 360, t, 12, '#FFE08A', eo(seg(lt, w, w + 0.4)));
  });
  shot(8, 'Panchavati', { pan: [-30, 0, 30, 0], zoom: 0.1, hit: 'pop', note: 'the group arrives at Panchavati by the Godavari' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' });
    hero(K.RAM, { x: 540, y: feet(0.8, 1440), s: 0.8, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.SITA, { x: 760, y: feet(0.75, 1440), s: 0.75, t, walk: lt * 4 + 1, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.LAKSHMAN, { x: 330, y: feet(0.75, 1440), s: 0.75, t, walk: lt * 4 + 2, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
    nm(lt, w, 'PANCHAVATI', 540, 300, '#C9561C', 60);
  });
  shot(9, 'build', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Lakshman begins to build, poles in hand' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day', hutS: 0.01 }); FX.vignette(0.3);
    bamboo(220, 1330, 620, -0.18); bamboo(870, 1330, 620, 0.18);
    hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.4, t, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.4 });
  });
  shot(10, 'bamboo', { zoom: 0.16, cam: [540, 820], hit: 'pop', note: 'Lakshman ties leaves to bamboo poles, leaves floating' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 });
    for (let i = 0; i < 4; i++) bamboo(120 + i * 270, 1400, 760, 0.1 * (i - 1.5));
    hero(K.LAKSHMAN, { x: 540, y: feet(1.0, 1440), s: 1.0, t, armR: ARM.up, eyes: 'n', mouth: 'flat', look: 0.4 });
    for (let i = 0; i < 8; i++) leaf(i, t, 0.9);
  });
  shot(11, 'beautiful', { zoom: 0.14, cam: [540, 820], hit: 'pop', note: 'the finished hut glows' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day', hutX: 540, hutS: 1.5 }); FX.glow(540, 1000, 520, '#FFE6A0', 0.3);
    FX.sparkles(540, 900, 420, t, 14, '#FFE08A', eo(seg(lt, w, w + 0.4)));
    nm(lt, w, 'A BEAUTIFUL HUT', 540, 340, '#C9561C', 52);
  });
  shot(12, 'hugged', { zoom: 0.18, cam: [540, 810], hit: 'pop', note: 'Ram hugs Lakshman' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.3);
    hero(K.LAKSHMAN, { x: 400, y: feet(1.2, 1500), s: 1.2, t, armR: ARM.chest, eyes: 'closed', mouth: 'smile', look: 0.6 });
    hero(K.RAM, { x: 700, y: feet(1.2, 1500), s: 1.2, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: -0.6 });
    FX.sparkles(540, 800, 360, t, 10, '#FFE08A', 0.8);
  });
  shot(13, 'lamp', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Sita lights a lamp at dusk' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' }); FX.vignette(0.4);
    hero(K.SITA, { x: 540, y: 1520, s: 1.5, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.2 });
    diya(760, 1250, 1.4, t);
  });
  shot(14, 'sang', { pan: [30, 0, -30, 0], zoom: 0.1, note: 'deer playing by the river' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' });
    K.deer(300, 1330, 1.0, null, t, 0, false); K.deer(760, 1300, 0.8, null, t, 0, true);
    FX.sparkles(540, 1100, 500, t, 10, '#BDF0F0', 0.7);
  });
  shot(15, 'peace', { zoom: 0.1, pan: [-20, 0, 20, 0], note: 'autumn leaves fall, the trio rests at dusk' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' });
    hero(K.RAM, { x: 540, y: feet(0.85, 1450), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.1 });
    hero(K.SITA, { x: 330, y: feet(0.8, 1450), s: 0.8, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.LAKSHMAN, { x: 750, y: feet(0.8, 1450), s: 0.8, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.3 });
    for (let i = 0; i < 14; i++) leaf(i, t, 0.9);
  });
  shot(16, 'Jatayu', { zoom: 0.12, cam: [540, 800], hit: 'pop', note: 'Jatayu circles over the hut at sunrise' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dawn' }); FX.glow(820, 330, 400, '#FFD070', 0.4);
    K.jatayu(lerp(240, 800, eo(seg(lt, 0, d))), 560, 1.3, 0.5 + 0.5 * Math.sin(t * 4), t, false, 'n');
    nm(lt, w, 'JATAYU WATCHES', 540, 1230, '#1E7F86', 46);
  });
  shot(17, 'stranger', { zoom: 0.16, cam: [540, 820], hit: 'slam', note: 'a stranger walks out of the dark woods' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.5);
    hero(SHURP, { x: 540, y: feet(0.9 + 0.25 * eo(seg(lt, 0, d)), 1450), s: 0.9 + 0.25 * eo(seg(lt, 0, d)), t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.1 });
    nm(lt, w, 'A STRANGER', 540, 330, '#A82A5A', 56);
  });
  shot(18, 'love', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'the stranger face close-up, hearts' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.4);
    hero(SHURP, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.6 });
    for (let i = 0; i < 4; i++) heart(220 + i * 220, 420 - 40 * Math.sin(t * 3 + i), 1.4, '#E0457B', eo(seg(lt, w + i * 0.1, w + 0.4 + i * 0.1)));
  });
  shot(19, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: hut by the river, Jatayu overhead, slow fade' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' }); FX.vignette(0.4);
    K.jatayu(540, 560, 1.2, 0.3 + 0.2 * Math.sin(t * 2), t, false, 'n');
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#C9561C', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
