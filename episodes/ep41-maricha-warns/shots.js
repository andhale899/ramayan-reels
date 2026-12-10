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
// EP 41: THE DEMON WHO BECAME A MONK. One shot per line, placed on the narration's words.
// Look: sea blue + ash. Signature visual: Maricha in bark clothes, flashback arrow over the sea.
// Local: MON (Maricha as a hermit), sea, ashTint.
const MON = { ...K.MARICHA, lower: '#9A8A6A', lowerDark: '#6E6048', skin: '#6A5A4C', shade: '#4E4034', border: '#6E6048', armband: false, bangles: false, earring: false, necklace: false, beads: '#3A2A1C', rudraksha: true, eyeCol: '#2A1A14' };
function sea(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#0E2A4A'); g.addColorStop(0.5, '#2A5E8A'); g.addColorStop(1, '#8CB0C8');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  FX.glow(780, 560, 380, '#E8F4FF', 0.35);
  for (let i = 0; i < 14; i++) { const x = ((i * 160 + t * 40) % 1400) - 150, y = 900 + (i % 5) * 90; ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(x, y, 110, 7); }
  ctx.fillStyle = '#1E4468'; ctx.fillRect(-400, 1300, 1900, 1200);
}
const ash = (a) => FX.flash('#6E6A64', a);
export function buildShots() {
  shot(0, 'scared', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'HOOK: Maricha face close-up in bark clothes, big text' }, (lt, d, t, w) => {
    sea(t); ash(0.25); FX.vignette(0.45);
    hero(MON, { x: 540, y: 1530, s: 1.65, t, armR: ARM.chest, eyes: 'wide', brow: 0.3, mouth: 'o', look: 0.1 });
    FX.glowText('BECAME A MONK', 540, 340, 96, '#FFFFFF', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'landed', { pan: [-20, 0, 20, 0], zoom: 0.1, hit: 'pop', note: 'Ravan lands the Pushpak in a quiet forest' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.3);
    const y = lerp(500, 1100, eo(seg(lt, 0, 1.2)));
    K.chariotBack(540, y, 0.8, t);
    hero(K.RAVAN, { x: 520, y: y - 20, s: 0.4, t, heads: 1, armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'grin', eyes: 'angry' });
    K.chariotFront(540, y, 0.8, t);
  });
  shot(2, 'Maricha', { zoom: 0.14, cam: [540, 800], hit: 'pop', note: 'Maricha in bark clothes at a hermit hut' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'day' });
    hero(MON, { x: 540, y: feet(1.1, 1420), s: 1.1, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.2 });
    nm(lt, w, 'MARICHA, A DEMON IN BARK', 540, 330, '#4E6A8A', 46);
  });
  shot(3, 'evil', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Maricha prays with folded hands, calm' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'dusk' }); FX.glow(540, 760, 480, '#FFE6A0', 0.3); FX.vignette(0.3);
    hero(MON, { x: 540, y: 1520, s: 1.5, t, armR: ARM.chest, eyes: 'closed', mouth: 'flat', look: 0.1 });
    nm(lt, w, 'GAVE UP EVIL', 540, 300, '#4E6A8A', 54);
  });
  shot(4, 'steal', { zoom: 0.14, hit: 'slam', note: 'Ravan asks Maricha for help' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.35);
    hero(K.RAVAN, { x: 270, y: feet(0.8, 1400), s: 0.8, t, heads: 1, armR: ARM.point, armL: [-0.6, -2.0], eyes: 'angry', mouth: 'grin', look: 0.9 });
    hero(MON, { x: 800, y: feet(0.95, 1400), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'o', look: -0.5 });
    nm(lt, w, 'STEAL SITA', 540, 330, '#8E1E2E', 54);
  });
  shot(5, 'pale', { zoom: 0.22, cam: [540, 800], hit: 'pop', note: 'Maricha turns pale, wide eyes' }, (lt, d, t, w) => {
    sea(t); ash(0.35); FX.vignette(0.5);
    hero(MON, { x: 540, y: 1520, s: 1.6, t, armR: [0.5, 2.9], eyes: 'wide', mouth: 'o', look: 0 });
    FX.shockLines(540, 760, 420, clamp((lt - 0.3) * 4) * (1 - clamp((lt - 0.8) * 3)), '#FFFFFF');
  });
  shot(6, 'sacrifice', { zoom: 0.12, cam: [540, 800], hit: 'pop', note: 'flashback in ash tint: a yajna, Maricha looming' }, (lt, d, t, w) => {
    PL.yajnaShala(t, {}); ash(0.45);
    FX.silhouette(() => K.hero(K.MARICHA, { x: 760, y: 1000, s: 1.2, t, armR: ARM.up, armL: [-2.5, -0.2], mouth: 'shout' }), '#0B0612', 0.8);
    nm(lt, w, 'FLASHBACK', 540, 330, '#6E6A64', 54);
  });
  shot(7, 'arrow', { zoom: 0.18, cam: [540, 790], shake: () => 4, hit: 'slam', note: 'young Ram shoots a single arrow' }, (lt, d, t, w) => {
    sea(t); ash(0.3); FX.streaks(t, 1, 0.3, '#FFFFFF', 7);
    hero(K.PRINCE_RAM, { x: 330, y: feet(1.1, 1420), s: 1.1, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.4, 0.9), eyes: 'angry', brow: -1, mouth: 'flat', look: 0.9 });
    const u = eo(seg(lt, w, w + 0.7)); K.arrow(lerp(500, 1300, u), 860, 0, 1.2, 1);
  });
  shot(8, 'yojanas', { zoom: 0.1, pan: [-30, 0, 30, 0], hit: 'slam', note: 'Maricha tumbling through the sky far over the sea' }, (lt, d, t, w) => {
    sea(t); ash(0.25); FX.streaks(t, 1, 0.35, '#FFFFFF', 8);
    const u = eio(seg(lt, 0, d * 0.95));
    ctx.save(); ctx.translate(lerp(100, 900, u), lerp(1000, 760, Math.sin(u * Math.PI))); ctx.rotate(u * 9); hero(K.MARICHA, { x: 0, y: 0, s: 0.5, t, armR: ARM.up, armL: [-2.5, -0.2], eyes: 'wide', mouth: 'o' }); ctx.restore();
    nm(lt, w, '100 YOJANAS INTO THE SEA', 540, 330, '#2A5E8A', 46);
  });
  shot(9, 'forgot', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Maricha close-up, haunted memory' }, (lt, d, t, w) => {
    sea(t); ash(0.35); FX.vignette(0.55);
    hero(MON, { x: 540, y: 1520, s: 1.55, t, armR: ARM.chest, eyes: 'closed', mouth: 'frown', look: -0.2 });
    nm(lt, w, 'NEVER FORGOT', 540, 300, '#4E6A8A', 54);
  });
  shot(10, 'whispers', { zoom: 0.12, cam: [540, 800], hit: 'pop', note: 'dark forest, sound rings whispering Ram' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 20 }); FX.flash('#0A1A30', 0.35); FX.vignette(0.5);
    hero(MON, { x: 540, y: feet(1.0, 1420), s: 1.0, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.3 });
    FX.rings(540, 800, t, '#BFE0FF', 3, 0);
    nm(lt, w, 'RAM... RAM...', 540, 330, '#2A5E8A', 56);
  });
  shot(11, 'begged', { zoom: 0.16, hit: 'pop', note: 'Maricha begs Ravan' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.35);
    hero(MON, { x: 300, y: feet(1.0, 1420), s: 1.0, t, armR: ARM.beg, armL: [-0.65, -1.25], eyes: 'n', mouth: 'o', look: 0.8 });
    hero(K.RAVAN, { x: 800, y: feet(0.8, 1400), s: 0.8, t, heads: 1, flip: true, armR: ARM.hip, armL: [-0.6, -2.0], eyes: 'angry', mouth: 'flat', look: -0.6 });
    nm(lt, w, 'GO HOME, RAVAN', 540, 330, '#4E6A8A', 52);
  });
  shot(12, 'fight', { zoom: 0.18, cam: [540, 800], hit: 'slam', note: 'Ram as a glowing figure looming behind Maricha' }, (lt, d, t, w) => {
    sea(t); FX.vignette(0.4); FX.glow(540, 700, 520, '#BFE0FF', 0.5);
    hero(K.RAM, { x: 540, y: feet(1.5, 1500), s: 1.5, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: false });
    hero(MON, { x: 200, y: feet(0.6, 1420), s: 0.6, t, armR: ARM.beg, eyes: 'wide', mouth: 'o', look: 0.8 });
    nm(lt, w, 'NOT A MAN TO FIGHT', 540, 300, '#2A5E8A', 52);
  });
  shot(13, 'burn', { zoom: 0.12, cam: [540, 800], hit: 'slam', note: 'Lanka in flames' }, (lt, d, t, w) => {
    PL.lanka(t); FX.vignette(0.45);
    FX.flames(540, 1090, 900, 520, t, eo(seg(lt, 0.1, 0.8))); FX.flash('#FF5A20', 0.1);
    nm(lt, w, 'YOUR KINGDOM WILL BURN', 540, 330, '#8E1E2E', 50);
  });
  shot(14, 'rage', { zoom: 0.14, cam: [540, 760], shake: () => 5, hit: 'slam', note: 'Ravan ten heads in rage' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.5);
    hero(K.RAVAN, { x: 540, y: 1000, s: 0.9, t, heads: 1, armR: ARM.up, armL: [-2.5, -0.2], mouth: 'shout', eyes: 'angry' });
  });
  shot(15, 'die', { zoom: 0.16, hit: 'slam', note: 'Ravan points at cowering Maricha: help or die' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.flash('#3A0E1E', 0.3); FX.vignette(0.45);
    hero(K.RAVAN, { x: 790, y: feet(0.85, 1400), s: 0.85, t, heads: 1, flip: true, armR: ARM.point, armL: [-0.6, -2.0], mouth: 'shout', eyes: 'angry', look: -0.8 });
    hero(MON, { x: 270, y: feet(0.85, 1420), s: 0.85, t, armR: [0.5, 2.9], eyes: 'wide', mouth: 'o', look: 0.5 });
    nm(lt, w, 'HELP ME, OR DIE', 540, 330, '#8E1E2E', 52);
  });
  shot(16, 'silent', { zoom: 0.2, cam: [540, 800], note: 'Maricha, long silence, eyes lowered' }, (lt, d, t, w) => {
    sea(t); ash(0.4); FX.vignette(0.55);
    hero(MON, { x: 540, y: 1520, s: 1.5, t, armR: ARM.chest, eyes: 'closed', mouth: 'flat', look: 0 });
  });
  shot(17, 'bowed', { zoom: 0.16, cam: [540, 810], hit: 'pop', note: 'Maricha bows his head' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.glow(540, 760, 500, '#BFE0FF', 0.3); FX.vignette(0.4);
    hero(MON, { x: 540, y: 1520, s: 1.5, t, armR: ARM.chest, headTilt: 0.3 * eo(seg(lt, 0, 0.7)), eyes: 'closed', mouth: 'flat', look: 0.1 });
  });
  shot(18, 'Better', { zoom: 0.2, cam: [540, 790], hit: 'slam', note: 'Maricha resolved: better to die by Ram than by you' }, (lt, d, t, w) => {
    sea(t); ash(0.2); FX.vignette(0.45);
    hero(MON, { x: 540, y: 1560, s: 1.55, t, armR: ARM.chest, eyes: 'n', brow: 0.3, mouth: 'flat', look: 0.1 });
    nm(lt, w, 'BETTER TO DIE BY RAM', 540, 330, '#2A5E8A', 46);
    nm(lt, Wd('than', 18) - cut(18), 'THAN BY YOU', 540, 450, '#8E1E2E', 46);
  });
  shot(19, 'Follow', { punch: 0, zoom: 0.06, note: 'calm end card: Pushpak silhouette over a blue sea' }, (lt, d, t, w) => {
    sea(t); FX.vignette(0.45);
    FX.silhouette(() => { K.chariotFront(lerp(300, 620, eio(seg(lt, 0, d))), 700, 0.6, t); }, '#0B1A2E', 0.9);
    endPill(lt, w, '#2A5E8A'); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
