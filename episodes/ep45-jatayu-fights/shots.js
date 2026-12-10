// EP 45: THE OLD BIRD WHO FOUGHT RAVAN. One shot per line, placed on the narration's words.
// Look: storm red + gold. Signature visual: sky duel, Jatayu vs the flying chariot, feathers falling.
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
const SKY = (t, sc = 0) => PL.sky(t, { mood: 'storm', scroll: sc });
const feathers = (t, u, n = 14) => { for (let i = 0; i < n; i++) { const x = 120 + rnd(i) * 840, y = lerp(300, 1250, (u * 0.8 + rnd(i + 5) * 0.6) % 1) , r = t * 2 + i; ctx.save(); ctx.translate(x + Math.sin(r) * 40, y); ctx.rotate(Math.sin(r) * 0.8); ctx.fillStyle = i % 2 ? '#9C6638' : '#F1E6D2'; ctx.beginPath(); ctx.ellipse(0, 0, 11, 36, 0, 0, TAU); ctx.fill(); ctx.restore(); } };
const pushpak = (x, y, s, t, withRiders = true, bowOn = true) => {
  K.chariotBack(x, y, s, t);
  if (withRiders) {
    K.hero(K.SITA, { x: x - 150 * s / 0.8, y: y - 230 * s / 0.8, s: 0.5 * s / 0.8, armL: [-2.5, -0.2], armR: [-0.4, 0.3], eyes: 'wide', mouth: 'shout', look: -0.7 });
    K.hero(K.RAVAN, { x: x + 90 * s / 0.8, y: y - 240 * s / 0.8, s: 0.52 * s / 0.8, t, heads: 1, armR: [1.2, -0.3], mouth: 'grin' });
  }
  K.chariotFront(x, y, s, t);
};
export function buildShots() {
  shot(0, 'bird', { zoom: 0.16, cam: [540, 780], hit: 'slam', note: 'HOOK: Jatayu face close-up, determined, big text' }, (lt, d, t, w) => {
    SKY(t); FX.vignette(0.5);
    K.jatayu(340, 1020, 1.8, 0.5 + 0.5 * Math.sin(t * 5), t, false, 'angry');
    FX.glowText('ONE OLD BIRD', 540, 300, 100, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'Sita', { pan: [-60, 0, 60, 0], shake: () => 3, note: 'Pushpak flying with Sita and Ravan' }, (lt, d, t, w) => {
    SKY(t, lt * 600); pushpak(lerp(400, 700, eio(seg(lt, 0, d))), 1050 + Math.sin(lt * 3) * 20, 0.8, t);
  });
  shot(2, 'cried', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Sita crying out close-up with rings' }, (lt, d, t, w) => {
    SKY(t); FX.vignette(0.5); FX.rings(540, 760, t, '#FFE08A', 3, 0);
    hero(K.SITA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.wave, eyes: 'sad', mouth: 'shout', look: 0.4 });
  });
  shot(3, 'Tell', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'Sita pleading, text' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 300 }); FX.vignette(0.5);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.reach, armL: [-1.2, -0.3], eyes: 'sad', mouth: 'shout', look: 0.5 });
    nm(lt, w, '"TELL RAM!"', 540, 300, '#8E1E2E', 60);
  });
  shot(4, 'vulture', { pan: [0, 20, 0, -20], zoom: 0.12, hit: 'tock', note: 'old Jatayu opens his eyes on a crag' }, (lt, d, t, w) => {
    SKY(t, 600); ctx.fillStyle = '#3A2440'; ctx.beginPath(); ctx.moveTo(-300, 2200); ctx.lineTo(200, 1260); ctx.lineTo(600, 1200); ctx.lineTo(1000, 1300); ctx.lineTo(1400, 2200); ctx.fill();
    K.jatayu(540, 1030, 1.2, lerp(0.2, 0.1, clamp(lt)), t, false, lt > 0.8 ? 'angry' : 'n');
  });
  shot(5, 'Jatayu', { pan: [40, 0, -40, 0], hit: 'pop', note: 'Jatayu sees the chariot far away' }, (lt, d, t, w) => {
    SKY(t, 700); const cx = lerp(900, 300, lt / d);
    K.chariotBack(cx, 520, 0.22, t); K.chariotFront(cx, 520, 0.22, t);
    K.jatayu(300, 1000, 1.3, 0.5 + 0.5 * Math.sin(t * 4), t, false, 'angry');
    nm(lt, w, "A FRIEND OF RAM'S FATHER", 540, 340, '#7A3A1A', 40);
  });
  shot(6, 'Stop', { zoom: 0.2, cam: [540, 790], shake: () => 6, hit: 'slam', note: 'Jatayu roaring, wings spread, glow' }, (lt, d, t, w) => {
    SKY(t); FX.vignette(0.5); FX.glow(540, 800, 500, '#FFD070', 0.4);
    K.jatayu(380, 1020, 1.8, 0.5 + 0.5 * Math.sin(t * 8), t, false, 'angry'); FX.shockLines(540, 800, 520, 0.5, '#FFE08A');
    nm(lt, w, '"STOP, RAVAN!"', 540, 300, '#8E1E2E', 58);
  });
  shot(7, 'laughed', { zoom: 0.18, cam: [540, 800], note: 'Ravan laughing, ten heads, in the sky' }, (lt, d, t, w) => {
    SKY(t); FX.vignette(0.4);
    hero(K.RAVAN, { x: 540, y: 1290, s: 1.1, t, heads: 1, armR: ARM.hip, armL: [-0.6, 2.0], eyes: 'n', mouth: 'grin' });
  });
  shot(8, 'fear', { zoom: 0.14, hit: 'pop', note: 'Jatayu brave in the sky, gold light' }, (lt, d, t, w) => {
    SKY(t); FX.glow(540, 800, 520, '#FFE08A', 0.45);
    K.jatayu(540, 900 + Math.sin(t * 3) * 12, 1.5, 0.5 + 0.5 * Math.sin(t * 5), t, false, 'angry');
  });
  shot(9, 'dived', { pan: [-80, 0, 80, 0], shake: () => 5, hit: 'whoosh', note: 'Jatayu dives at the chariot' }, (lt, d, t, w) => {
    SKY(t, lt * 700); const u = eio(seg(lt, 0.2, d - 0.1));
    pushpak(720, 1100, 0.7, t);
    K.jatayu(lerp(150, 560, u), lerp(400, 900, u), 1.1, 0.5 + 0.5 * Math.sin(t * 9), t, false, 'angry');
    FX.streaks(t, 1, 0.3, '#FFE08A', 6);
  });
  shot(10, 'Wings', { zoom: 0.14, shake: (lt) => 12, hit: 'slam', note: 'wings crash against chariot, flash, shards' }, (lt, d, t, w) => {
    SKY(t); pushpak(660, 1050, 0.75, t); K.jatayu(300, 950, 1.3, 0.5 + 0.5 * Math.sin(t * 10), t, false, 'angry');
    FX.flash('#FFFFFF', 0.5 * (1 - clamp(lt * 5))); FX.shards(480, 900, eo(seg(lt, 0, 1)), '#FFE08A', 14, 420);
  });
  shot(11, 'bow', { zoom: 0.16, hit: 'thud', shake: () => 8, note: 'chariot cracks, Ravan holds a broken bow' }, (lt, d, t, w) => {
    SKY(t); const sk = Math.sin(lt * 40) * 6 * (1 - clamp(lt));
    pushpak(540 + sk, 1100, 0.8, t, false);
    hero(K.RAVAN, { x: 600, y: 900, s: 0.62, t, heads: 1, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x, y, 0.8, 1.0, 0), mouth: 'o' });
    FX.shards(540, 900, eo(seg(lt, 0.3, 1.5)), '#FFD040', 10, 320);
    nm(lt, w, 'BOW BROKEN', 540, 340, '#8E1E2E', 54);
  });
  shot(12, 'stumbled', { zoom: 0.2, cam: [540, 790], note: 'Ravan close-up, shaken' }, (lt, d, t, w) => {
    SKY(t); FX.vignette(0.5);
    hero(K.RAVAN, { x: 540, y: 1290, s: 1.0, t, heads: 1, armR: ARM.down, eyes: 'wide', mouth: 'o' });
  });
  shot(13, 'sword', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'Ravan angry, sword raised' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.5);
    hero(K.RAVAN, { x: 540, y: 1290, s: 1.0, t, heads: 1, armR: ARM.up, armL: [-2.5, -0.2], eyes: 'angry', mouth: 'shout' });
    FX.pill('SWORD', 540, 280, 54, '#8E1E2E', '#FFFFFF', eob(seg(lt, w, w + 0.2)));
  });
  shot(14, 'wings', { zoom: 0.14, shake: (lt) => 14 * Math.max(0, 1 - lt * 2), hit: 'thud', note: 'flash, Jatayu recoils, wings folding' }, (lt, d, t, w) => {
    SKY(t); FX.flash('#FFFFFF', 0.6 * (1 - clamp(lt * 5)));
    K.jatayu(540, 900 + lt * 80, 1.5, lerp(0.8, 0.0, eo(seg(lt, 0.1, d))), t, false, 'angry'); feathers(t, lt * 0.6, 8);
  });
  shot(15, 'drifted', { pan: [0, 0, 0, 20], zoom: 0.1, note: 'feathers drifting down over the storm sky' }, (lt, d, t, w) => {
    SKY(t); FX.vignette(0.4); feathers(t, lt * 0.5, 22); FX.sparkles(540, 800, 400, t, 8, '#FFE08A', 0.5);
  });
  shot(16, 'fell', { pan: [0, -30, 0, 30], zoom: 0.1, note: 'Jatayu falls, wings limp, feathers' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.4);
    const u = eo(seg(lt, 0, 1.6)); K.jatayu(540, lerp(500, 1130, u), 1.3, 0.1, t, false, 'n'); feathers(t, lt * 0.5, 14);
  });
  shot(17, 'jewels', { zoom: 0.16, cam: [540, 790], hit: 'tock', note: 'Sita dropping jewels from the sky' }, (lt, d, t, w) => {
    SKY(t); FX.vignette(0.4);
    hero(K.SITA, { x: 540, y: 1520, s: 1.5, t, armR: ARM.reach, eyes: 'sad', mouth: 'o', look: -0.3 });
    for (let i = 0; i < 6; i++) { const u = (lt * 0.7 + i / 6) % 1; ctx.fillStyle = '#FFD040'; ctx.beginPath(); ctx.arc(300 + rnd(i) * 400, 900 + u * 450, 11, 0, TAU); ctx.fill(); }
    nm(lt, w, 'A TRAIL OF JEWELS', 540, 300, '#C9791B', 46);
  });
  shot(18, 'away', { pan: [-60, 0, 60, 0], shake: () => 3, hit: 'slide', note: 'Pushpak flies away into red sky' }, (lt, d, t, w) => {
    SKY(t, lt * 600); const u = eio(seg(lt, 0, d)); pushpak(lerp(500, 880, u), lerp(1100, 800, u), lerp(0.8, 0.5, u), t);
  });
  shot(19, 'running', { pan: [-80, 0, 80, 0], shake: () => 4, zoom: 0.1, note: 'Ram running through the forest, bow in hand' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 900 });
    hero(K.RAM, { x: 540, y: feet(1.0, 1380), s: 1.0, t, walk: lt * 13, run: true, armR: ARM.reach, armL: [-0.9, -0.4], holdL: (x, y) => K.bow(x, y, -0.3, 0.8), eyes: 'n', mouth: 'flat', look: 0.6 });
    nm(lt, w, 'RAM RUNS HOME', 540, 340, '#2F7A4B', 50);
  });
  shot(20, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: Ram running, dusk, slow fade' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: feet(1.0, 1350), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4 });
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#8E1E2E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
