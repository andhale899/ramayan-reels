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
// EP 35: SHURPANAKHA. One shot per line, placed on the narration's words.
// Look: pink to deep orange, no blood. Signature visual: sweet disguise turning fierce, blade flash, scream rings.
// Local: SHURP (disguise), DEMON (true form), KHARA.
const SHURP = { ...K.SITA, skin: '#D8A27C', shade: '#BC8660', saree: '#E0457B', sareeDark: '#A82A5A', blouse: '#F2B632', hair: 'tiara' };
const DEMON = { ...K.SUBAHU, skin: '#7A4A6A', shade: '#5E3650', lower: '#C0305A', lowerDark: '#8A1E40', armor: false, hair: 'braid' };
const KHARA = { ...K.SUBAHU, skin: '#7A2E2E', shade: '#5A2020', lower: '#3A1E2E', lowerDark: '#26121E' };
const bgPink = (t, a = 1) => { const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#E0457B'); g.addColorStop(0.6, '#F08A6A'); g.addColorStop(1, '#F7B877'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750); ctx.fillStyle = '#6E8F55'; ctx.fillRect(-400, 1280, 1900, 1200); };
const bgFire = (t, k = 1) => { const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#3A0E1E'); g.addColorStop(0.6, '#C9421C'); g.addColorStop(1, '#F29A3A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750); ctx.fillStyle = '#2A1218'; ctx.fillRect(-400, 1280, 1900, 1200); };
function blade(x, y, u, rot = -0.5) { if (u <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.globalAlpha = Math.min(1, u * 3) * (1 - clamp((u - 0.6) * 2.5)); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(-300 * u, -10); ctx.lineTo(300 * u, 0); ctx.lineTo(-300 * u, 10); ctx.closePath(); ctx.fill(); ctx.restore(); }
export function buildShots() {
  shot(0, 'PROPOSAL', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'HOOK: Shurpanakha face close-up, sweet then fierce, big text' }, (lt, d, t, w) => {
    bgPink(t); FX.vignette(0.4); const f = eo(seg(lt, 0.3, 1.6));
    hero(f > 0.5 ? DEMON : SHURP, { x: 540, y: 1520, s: 1.65, t, armR: ARM.hip, eyes: f > 0.5 ? 'angry' : 'n', mouth: f > 0.5 ? 'grin' : 'smile', brow: f > 0.5 ? -1 : 0, look: 0.1 });
    FX.glowText('ONE PROPOSAL, ONE WAR', 540, 290, 60, '#FFE08A', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'Ravan', { zoom: 0.14, cam: [540, 800], hit: 'slam', note: 'Ravan ten-headed on Lanka' }, (lt, d, t, w) => {
    PL.lanka(t, {}); FX.vignette(0.4);
    hero(K.RAVAN, { x: 540, y: feet(0.95, 1450), s: 0.95, t, armR: ARM.hip, heads: eo(seg(lt, 0.1, 0.9)), eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1 });
    nm(lt, w, 'RAVAN, DEMON KING', 540, 280, '#8E1E2E', 50);
  });
  shot(2, 'sister', { pan: [-30, 0, 30, 0], hit: 'pop', note: 'Shurpanakha wanders into the forest' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 80 });
    hero(DEMON, { x: 540, y: feet(0.95, 1450), s: 0.95, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', brow: -1, look: 0.3 });
    nm(lt, w, 'SHURPANAKHA', 540, 330, '#A82A5A', 56);
  });
  shot(3, 'Ram', { pan: [30, 0, -30, 0], zoom: 0.1, hit: 'pop', note: 'she sees Ram by his hut' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day', hutX: 760, hutS: 0.9 });
    hero(K.RAM, { x: 330, y: feet(1.0, 1450), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.1 });
    hero(SHURP, { x: 800, y: feet(0.7, 1450), s: 0.7, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: -0.8 });
    heart(760, 760, 1.2, '#E0457B', eo(seg(lt, w, w + 0.3)));
  });
  shot(4, 'lovely', { zoom: 0.16, cam: [540, 800], hit: 'pop', note: 'her disguise sparkles into a lovely woman' }, (lt, d, t, w) => {
    bgPink(t); FX.sparkles(540, 850, 420, t, 18, '#FFE08A', 0.9); FX.vignette(0.3);
    hero(lt < 0.7 ? DEMON : SHURP, { x: 540, y: 1520, s: 1.45, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1 });
    FX.shards(540, 850, eo(seg(lt, 0.4, 1.4)), '#FFFFFF', 12, 380);
  });
  shot(5, 'Marry', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Shurpanakha close-up with hearts: Marry me' }, (lt, d, t, w) => {
    bgPink(t); FX.vignette(0.35);
    hero(SHURP, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.6 });
    for (let i = 0; i < 4; i++) heart(200 + i * 230, 440 - 40 * Math.sin(t * 3 + i), 1.4, '#FFD6E0', eo(seg(lt, w + i * 0.1, w + 0.4 + i * 0.1)));
  });
  shot(6, 'Sita', { zoom: 0.14, hit: 'pop', note: 'Ram smiles kindly, Sita beside him' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.3);
    hero(K.RAM, { x: 380, y: feet(1.15, 1500), s: 1.15, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.SITA, { x: 760, y: feet(1.05, 1500), s: 1.05, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: -0.3 });
    nm(lt, w, 'I HAVE SITA', 540, 300, '#1E7F86', 54);
  });
  shot(7, 'Lakshman', { zoom: 0.14, hit: 'pop', note: 'Ram points her to Lakshman' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' });
    hero(K.RAM, { x: 280, y: feet(1.0, 1450), s: 1.0, t, armR: ARM.point, eyes: 'n', mouth: 'smile', look: 0.9 });
    hero(K.LAKSHMAN, { x: 800, y: feet(1.0, 1450), s: 1.0, t, flip: true, armR: ARM.hip, eyes: 'wide', mouth: 'o', look: -0.6 });
    nm(lt, w, 'ASK LAKSHMAN', 540, 320, '#C9561C', 54);
  });
  shot(8, 'servant', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Lakshman close-up laughing' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.4);
    hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.6, t, armR: ARM.hip, eyes: 'n', mouth: 'grin', look: 0.2 });
  });
  shot(9, 'anger', { zoom: 0.2, cam: [540, 800], hit: 'slam', shake: () => 4, note: 'sweet face turns angry, background reddens' }, (lt, d, t, w) => {
    bgPink(t); FX.glow(540, 800, 600, '#FF5A1C', 0.5 * eo(seg(lt, 0, 1))); FX.vignette(0.5);
    hero(SHURP, { x: 540, y: 1520, s: 1.6, t, armR: ARM.hip, eyes: 'angry', mouth: 'frown', brow: -1, look: 0.1 });
  });
  shot(10, 'true', { zoom: 0.2, cam: [540, 800], hit: 'slam', note: 'true demon form, smoke' }, (lt, d, t, w) => {
    bgFire(t); FX.smoke(540, 900, 460, eo(seg(lt, 0, 1)), '#3A1E4A', 0.6); FX.vignette(0.5);
    hero(DEMON, { x: 540, y: 1520, s: 1.65, t, armR: ARM.up, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.1 });
  });
  shot(11, 'lunged', { zoom: 0.16, shake: () => 5, hit: 'slam', note: 'she lunges toward Sita, Ram steps between' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' }); FX.vignette(0.4); const k = eo(seg(lt, 0, 0.8));
    hero(DEMON, { x: lerp(180, 440, k), y: feet(1.0, 1450), s: 1.0, t, armR: ARM.reach, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.9 });
    hero(K.SITA, { x: 830, y: feet(0.9, 1450), s: 0.9, t, flip: true, armR: ARM.beg, eyes: 'wide', mouth: 'o', look: -0.6 });
  });
  shot(12, 'stop', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Ram calls out, firm' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' }); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.up, eyes: 'n', mouth: 'shout', brow: 0.3, look: 0.1 });
  });
  shot(13, 'blade', { zoom: 0.18, shake: (lt) => 6 * Math.max(0, 1 - lt), hit: 'slam', note: 'Lakshman draws sword: white blade flash only' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' }); FX.vignette(0.4);
    hero(K.LAKSHMAN, { x: 330, y: feet(1.1, 1480), s: 1.1, t, armR: ARM.up, eyes: 'angry', mouth: 'flat', brow: -1, look: 0.8 });
    hero(DEMON, { x: 800, y: feet(1.0, 1480), s: 1.0, t, flip: true, armR: ARM.down, eyes: 'wide', mouth: 'o', look: -0.6 });
    blade(540, 860, seg(lt, w, w + 0.5), -0.4); FX.flash('#FFFFFF', 0.7 * Math.max(0, 1 - Math.abs(lt - w - 0.15) * 5));
  });
  shot(14, 'fled', { pan: [30, 0, -30, 0], zoom: 0.14, hit: 'pop', note: 'she covers her face and flees, scream rings' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 120 }); FX.rings(540, 800, t, '#FFFFFF', 3, 0); 
    hero(DEMON, { x: lerp(600, 220, eo(seg(lt, 0, d))), y: feet(1.0, 1450), s: 1.0, t, flip: true, walk: lt * 9, run: true, armR: [0.9, 2.9], armL: [-0.9, -2.9], eyes: 'closed', mouth: 'shout', look: -0.5 });
  });
  shot(15, 'Khara', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'Khara, demon commander, with Shurpanakha before him' }, (lt, d, t, w) => {
    bgFire(t); FX.vignette(0.4);
    hero(KHARA, { x: 640, y: feet(1.3, 1500), s: 1.3, t, armR: ARM.hip, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.3 });
    hero(DEMON, { x: 220, y: feet(0.8, 1500), s: 0.8, t, armR: ARM.chest, eyes: 'closed', mouth: 'frown', look: 0.6 });
  });
  shot(16, 'revenge', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Shurpanakha weeping, asks revenge' }, (lt, d, t, w) => {
    bgFire(t); FX.vignette(0.5);
    hero(DEMON, { x: 540, y: 1520, s: 1.6, t, armR: ARM.beg, eyes: 'closed', mouth: 'frown', look: 0.1 });
    nm(lt, w, 'REVENGE', 540, 300, '#8E1E2E', 64);
  });
  shot(17, 'kill', { zoom: 0.2, cam: [540, 800], hit: 'slam', shake: () => 4, note: 'Khara roars, red flash' }, (lt, d, t, w) => {
    bgFire(t); FX.shockLines(540, 800, 500, 0.5, '#FFB060'); FX.vignette(0.5);
    hero(KHARA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.up, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.1 });
  });
  shot(18, 'fire', { zoom: 0.12, cam: [540, 800], hit: 'pop', note: 'Lanka glows under red sky, flames rising' }, (lt, d, t, w) => {
    PL.redSky(t); PL.lanka(t, { dark: 1 }); FX.flames(540, 1250, 900, 500, t, eo(seg(lt, 0, 1)) * 0.8); FX.vignette(0.4);
    nm(lt, w, 'A FIRE BEGAN', 540, 320, '#8E1E2E', 56);
  });
  shot(19, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: Ram and Sita at dusk by the hut, slow fade' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' }); FX.vignette(0.4);
    hero(K.RAM, { x: 400, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.2 });
    hero(K.SITA, { x: 700, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.2 });
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#C9561C', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
