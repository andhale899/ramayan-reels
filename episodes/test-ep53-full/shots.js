// EP 53: THE MONKEY WHO CARRIED TWO PRINCES. One shot per line, placed on the narration's words.
// Look: mountain green + fire orange. Signature visual: Hanuman with a prince on each shoulder, the fire pact.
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
// close-up placement: hips y so the crown top sits at `top` (world px) for scale s; keeps head clear of the badge/name pill under zoom
const cu = (s, top = 400) => top + 620 * s;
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
const SUGRIVA = { ...K.HANUMAN, skin: '#C98A4A', shade: '#A86E36', muzzle: '#E4B27A', lower: '#2F6E9A', lowerDark: '#1E4E74', stole: '#E8742C', stoleDark: '#BF5A1C' };
const HAN = K.HANUMAN;
const hill = (t, sc = 0) => { PL.sky(t, { mood: 'day', scroll: sc }); ctx.fillStyle = '#4E7A4A'; ctx.beginPath(); ctx.moveTo(-200, 2200); ctx.lineTo(300, 1250); ctx.lineTo(620, 1100); ctx.lineTo(1000, 1300); ctx.lineTo(1400, 2200); ctx.fill(); };
const fire = (x, y, t, k = 1) => { FX.glow(x, y - 100, 400 * k, '#FF8A2A', 0.45); FX.flames(x, y, 200 * k, 280 * k, t, 1); };
export function buildShots() {
  shot(0, 'shoulder', { zoom: 0.14, cam: [540, 800], hit: 'slam', note: 'HOOK: Hanuman with Ram and Lakshman on his shoulders' }, (lt, d, t, w) => {
    hill(t, lt * 200); FX.vignette(0.4);
    hero(HAN, { x: 540, y: 1330, s: 1.0, t, armL: ARM.hip, armR: ARM.hip, eyes: 'n', mouth: 'smile' });
    hero(K.RAM, { x: 380, y: 880, s: 0.42, t, armR: ARM.down, noQuiver: true, mouth: 'flat' });
    hero(K.LAKSHMAN, { x: 700, y: 880, s: 0.42, t, armR: ARM.down, noQuiver: true, mouth: 'flat' });
    FX.glowText('TWO PRINCES', 540, 300, 100, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'Hanuman', { zoom: 0.18, cam: [540, 790], hit: 'pop', note: 'Hanuman close-up with name pill' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.4); hero(HAN, { x: 540, y: cu(1.15), s: 1.15, t, eyes: 'n', mouth: 'smile' }); nm(lt, w, 'HANUMAN', 540, 300, '#C9561C', 60);
  });
  shot(2, 'Sugriva', { zoom: 0.14, hit: 'pop', note: 'Sugriva hiding on the hill' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.5); hero(SUGRIVA, { x: 540, y: cu(1.15), s: 1.15, t, eyes: 'wide', mouth: 'o', look: -0.5 }); nm(lt, w, 'KING SUGRIVA', 540, 300, '#2F6E9A', 54);
  });
  shot(3, 'Ram', { zoom: 0.16, cam: [540, 790], note: 'Ram searching, sad' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 200 }); FX.vignette(0.5); hero(K.RAM, { x: 540, y: cu(1.15, 300), s: 1.15, t, noQuiver: true, eyes: 'sad', mouth: 'flat', look: 0.4 });
  });
  shot(4, 'beggar', { pan: [-40, 0, 40, 0], hit: 'tock', note: 'Hanuman as a beggar talks to the brothers' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.4);
    hero(K.SAGE, { x: 250, y: feet(0.95, 1360), s: 0.95, t, armR: ARM.point, eyes: 'n', mouth: 'smile', look: 0.5 });
    hero(K.RAM, { x: 640, y: feet(0.95, 1360), s: 0.95, t, noQuiver: true, mouth: 'flat', look: -0.5 });
    hero(K.LAKSHMAN, { x: 880, y: feet(0.85, 1360), s: 0.85, t, noQuiver: true, mouth: 'flat', look: -0.5 });
    nm(lt, w, 'NO SPIES', 540, 320, '#2F7A4B', 54);
  });
  shot(5, 'lifted', { pan: [0, 20, 0, -20], zoom: 0.14, hit: 'whoosh', note: 'Hanuman lifts both brothers' }, (lt, d, t, w) => {
    hill(t); const u = eio(seg(lt, 0.2, d - 0.3));
    hero(HAN, { x: 540, y: 1330, s: 1.0, t, armL: ARM.up, armR: ARM.up, eyes: 'n', mouth: 'smile' });
    hero(K.RAM, { x: 380, y: lerp(1300, 880, u), s: 0.42, t, noQuiver: true, mouth: 'flat' });
    hero(K.LAKSHMAN, { x: 700, y: lerp(1300, 880, u), s: 0.42, t, noQuiver: true, mouth: 'flat' });
  });
  shot(6, 'Sugriva', { pan: [0, 0, 0, 40], zoom: 0.1, note: 'Sugriva waiting at hilltop, afraid and hopeful' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.4); hero(SUGRIVA, { x: 540, y: cu(1.15, 300), s: 1.15, t, armR: ARM.down, eyes: 'wide', mouth: 'smile', look: 0.3 });
  });
  shot(7, 'fire', { zoom: 0.16, cam: [540, 850], hit: 'pop', note: 'Hanuman lights the fire' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.5); fire(540, 1250, t, eo(seg(lt, 0, 0.8)));
    hero(HAN, { x: 220, y: feet(0.8, 1330), s: 0.8, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.6 });
  });
  shot(8, 'clasped', { zoom: 0.14, cam: [540, 820], hit: 'slam', note: 'Ram and Sugriva clasp hands before the fire' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.5); fire(540, 1180, t, 0.8);
    hero(K.RAM, { x: 250, y: feet(0.8, 1330), s: 0.8, t, noQuiver: true, armR: ARM.reach, look: 0.5, mouth: 'smile' });
    hero(SUGRIVA, { x: 830, y: feet(0.8, 1330), s: 0.8, t, armR: ARM.reach, look: -0.5, mouth: 'smile' });
    FX.sparkles(540, 800, 300, t, 10, '#FFE08A', 0.7);
  });
  shot(9, 'friend', { zoom: 0.2, cam: [540, 790], hit: 'slam', note: 'Ram speaking the vow' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.5); FX.glow(540, 800, 500, '#FF8A2A', 0.35);
    hero(K.RAM, { x: 540, y: cu(1.15), s: 1.15, t, noQuiver: true, eyes: 'n', mouth: 'shout' });
    nm(lt, w, 'FRIEND = FRIEND', 540, 345, '#8E1E2E', 56);
  });
  shot(10, 'bundle', { zoom: 0.16, cam: [540, 790], hit: 'tock', note: 'Sugriva holds out a cloth bundle' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.5); hero(SUGRIVA, { x: 540, y: cu(1.15, 300), s: 1.15, t, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.4 });
    ctx.fillStyle = '#E8D9B8'; ctx.beginPath(); ctx.ellipse(780, 1050, 90, 70, 0, 0, TAU); ctx.fill();
  });
  shot(11, 'jewels', { zoom: 0.16, cam: [540, 800], hit: 'pop', note: 'jewels glitter in the cloth' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.6); ctx.fillStyle = '#E8D9B8'; ctx.beginPath(); ctx.ellipse(540, 1100, 320, 140, 0, 0, TAU); ctx.fill();
    for (let i = 0; i < 9; i++) { ctx.fillStyle = i % 2 ? '#FFD040' : '#E0457B'; ctx.beginPath(); ctx.arc(330 + i * 52, 1080 + Math.sin(i) * 30, 20, 0, TAU); ctx.fill(); }
    FX.sparkles(540, 1050, 320, t, 14, '#FFE08A', 0.9); nm(lt, w, "SITA'S JEWELS", 540, 320, '#C9791B', 54);
  });
  shot(12, 'speak', { zoom: 0.2, cam: [540, 790], note: 'Ram silent, eyes wet' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.6); hero(K.RAM, { x: 540, y: cu(1.15, 300), s: 1.15, t, noQuiver: true, armR: ARM.down, eyes: 'sad', mouth: 'o' });
  });
  shot(13, 'Lakshman', { zoom: 0.16, cam: [540, 790], note: 'Ram turns to Lakshman' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.4);
    hero(K.RAM, { x: 280, y: feet(0.95, 1360), s: 0.95, t, noQuiver: true, look: 0.5, eyes: 'sad', mouth: 'flat' });
    hero(K.LAKSHMAN, { x: 790, y: feet(0.95, 1360), s: 0.95, t, noQuiver: true, look: -0.5, mouth: 'flat' });
  });
  shot(14, 'anklets', { zoom: 0.2, cam: [540, 790], hit: 'tock', note: 'Lakshman bowed, respectful' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.5); FX.glow(540, 900, 450, '#FFE08A', 0.3);
    hero(K.LAKSHMAN, { x: 540, y: cu(1.15), s: 1.15, t, noQuiver: true, eyes: 'sad', mouth: 'flat' });
    nm(lt, w, 'ONLY HER ANKLETS', 540, 345, '#7A3A1A', 52);
  });
  shot(15, 'wept', { zoom: 0.14, note: 'Ram and Sugriva side by side, hope' }, (lt, d, t, w) => {
    hill(t); FX.vignette(0.4); FX.sparkles(540, 800, 400, t, 8, '#FFE08A', 0.5);
    hero(K.RAM, { x: 330, y: feet(1.0, 1380), s: 1.0, t, noQuiver: true, eyes: 'sad', mouth: 'smile' });
    hero(SUGRIVA, { x: 760, y: feet(1.0, 1380), s: 1.0, t, eyes: 'n', mouth: 'smile', look: -0.3 });
  });
  shot(16, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: fire at dusk, slow fade' }, (lt, d, t, w) => {
    PL.sky(t, { mood: 'storm', scroll: 0 }); FX.vignette(0.5); fire(540, 1250, t, 0.7);
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#8E1E2E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  // ---- sample SFX (assets/sfx via tools/mix.py cue type "sfx"; db is relative to the voice). Ambience beds are in script.json "ambience".
  const sfx = (t, file, o = {}) => cue(t, 'sfx', { file, ...o });
  const at = (key, i, dt = 0) => Wd(key, i) + dt;
  sfx(0.05, 'sa3_taiko_hit', { db: -8 });                                                     // hook: one war drum
  sfx(at('monkey', 0, 0.3), 'sa3_monkeys_call', { db: -15, dur: 2.6, pan: -0.4 });
  sfx(at('armed', 0, 0.1), 'bow_handle', { db: -17, pan: 0.2 });
  sfx(at('mountain', 0, -0.2), 'sa3_climb_rock', { db: -14, dur: 2.4 });
  sfx(at('exiled', 1, 0), 'sa3_eagle_cry', { db: -20, pan: 0.5 });
  sfx(at('hiding', 2, 0.1), 'sa3_branch_snap', { db: -15, pan: -0.4 });
  sfx(at('brother', 2, 0), 'sa3_heartbeat', { db: -9, dur: 2.4 });
  sfx(L(3) + 0.1, 'sa3_walk_forest', { db: -14, dur: 3.4 });
  sfx(at('beggar', 4, 0.1), 'sa3_staff_tap', { db: -14, pan: -0.3 });
  sfx(at('lifted', 5, -0.1), 'sa3_cloth_swish', { db: -13 });
  sfx(at('lifted', 5, 0.05), 'sa3_whoosh_air', { db: -13 });
  sfx(at('climbed', 5, -0.1), 'sa3_climb_rock', { db: -12, dur: 3.2 });
  sfx(at('afraid', 6, -0.2), 'sa3_heartbeat', { db: -10, dur: 1.8 });
  sfx(at('lit', 7, -0.1), 'sa3_fire_ignite', { db: -6 });
  sfx(at('clasped', 8, 0.0), 'hand_clasp', { db: -14 });
  sfx(at('clasped', 8, 0.05), 'sa3_boom_deep', { db: -8 });                                   // the one big impact
  sfx(L(9) - 0.05, 'sa3_temple_bell', { db: -16, dur: 4.5, fade: 1.5 });                       // the vow
  sfx(at('bundle', 10, -0.1), 'sa3_cloth_unwrap', { db: -12 });
  sfx(at('jewels', 11, 0.0), 'sa3_jewels_spill', { db: -12 });
  sfx(Le(12) + 0.05, 'sa3_heartbeat', { db: -8, dur: 1.0, fade: 0.3 });                       // he cannot speak
  sfx(at('anklets', 14, -0.05), 'jewel_clink', { db: -19, off: 0.3, dur: 1.2, pan: 0.2 });
  sfx(at('bowed', 14, 0), 'sa3_cloth_swish', { db: -18 });
  sfx(Le(16) - 0.2, 'sa3_conch', { db: -18, dur: 2.6, fade: 1.2 });                            // soft goodbye
  return { shots: S, cues: CUES };
}
