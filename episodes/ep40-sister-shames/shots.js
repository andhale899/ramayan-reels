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
// EP 40: A SISTER SHAMES THE KING. One shot per line, placed on the narration's words.
// Look: crimson + gold. Signature visual: Shurpanakha in Ravan's court, his ten heads turning one by one.
// Local: court, throne, SHURP.
const SHURP = { ...K.SITA, skin: '#B88A6A', shade: '#9A6E50', saree: '#B01E36', sareeDark: '#7E1426', blouse: '#E8B030', bindi: false, hair: 'braid', hairCol: '#140A10' };
function court(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#2A0610'); g.addColorStop(0.6, '#6A1226'); g.addColorStop(1, '#9A2A3A');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  FX.glow(540, 640, 600, '#FFC060', o.glow ?? 0.3);
  for (const x of [60, 300, 780, 1020]) { ctx.fillStyle = '#B98316'; ctx.fillRect(x - 38, -100, 76, 1400); ctx.fillStyle = '#F2B632'; ctx.fillRect(x - 38, 200, 76, 22); ctx.fillRect(x - 38, 900, 76, 22); }
  ctx.fillStyle = '#3A0A16'; ctx.fillRect(-400, 1280, 1900, 1200);
  ctx.fillStyle = '#B98316'; ctx.fillRect(-400, 1280, 1900, 14);
}
function throne(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#F2B632'; ctx.beginPath(); ctx.roundRect(-200, -600, 400, 640, 40); ctx.fill();
  ctx.fillStyle = '#8E1E2E'; ctx.beginPath(); ctx.roundRect(-150, -540, 300, 500, 30); ctx.fill();
  ctx.fillStyle = '#B98316'; ctx.fillRect(-240, -30, 480, 70);
  ctx.restore();
}
export function buildShots() {
  shot(0, 'wounded', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'HOOK: Shurpanakha face close-up, angry, big text' }, (lt, d, t, w) => {
    court(t, { glow: 0.4 }); FX.vignette(0.45);
    hero(SHURP, { x: 540, y: 1530, s: 1.65, t, armR: ARM.chest, eyes: 'angry', brow: -1, mouth: lt > w ? 'shout' : 'frown', look: 0.1 });
    FX.glowText('THIEF', 540, 480, 150, '#FFD040', eob(seg(lt, 0.9, 1.3)), 0);
    FX.glowText('A WOUNDED SISTER', 540, 330, 72, '#FFFFFF', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'Ravan', { pan: [-20, 0, 20, 0], zoom: 0.1, hit: 'pop', note: 'Ravan on his throne, golden court' }, (lt, d, t, w) => {
    court(t); throne(540, 1290, 1.25);
    hero(K.RAVAN, { x: 540, y: feet(0.85, 1250), s: 0.85, t, heads: eo(seg(lt, 0, 0.8)), armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'grin', eyes: 'angry' });
    nm(lt, Wd('Lanka', 1) - L(1), 'RAVAN, KING OF LANKA', 540, 330, '#8E1E2E', 46);
  });
  shot(2, 'burst', { zoom: 0.18, shake: (lt) => (lt < 0.5 ? 6 : 2), hit: 'slam', note: 'Shurpanakha bursts into the hall' }, (lt, d, t, w) => {
    court(t); throne(850, 1290, 0.8);
    hero(SHURP, { x: lerp(-100, 400, eo(seg(lt, 0, 0.7))), y: feet(1.15, 1400), s: 1.15, t, walk: lt * 6, armR: ARM.up, armL: [-2.2, -0.3], eyes: 'angry', brow: -1, mouth: 'shout', look: 0.5 });
    FX.shockLines(400, 800, 420, clamp((lt - 0.5) * 4) * (1 - clamp((lt - 0.9) * 3)), '#FFE08A');
  });
  shot(3, 'Ram', { zoom: 0.14, hit: 'pop', note: 'Shurpanakha tells; Ram shown in a thought circle' }, (lt, d, t, w) => {
    court(t); FX.vignette(0.3);
    hero(SHURP, { x: 700, y: feet(1.2, 1420), s: 1.2, t, armR: ARM.beg, eyes: 'n', mouth: 'o', look: -0.4 });
    const k = eob(seg(lt, w - 0.1, w + 0.4)); ctx.save(); ctx.translate(290, 780); ctx.scale(k, k);
    FX.glow(0, 0, 330, '#FFE6A0', 0.6); ctx.fillStyle = '#3A6A4A'; ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.fill(); ctx.clip();
    hero(K.RAM, { x: 0, y: 330, s: 0.8, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0 }); ctx.restore();
    nm(lt, w, 'RAM, A FOREST PRINCE', 540, 330, '#2F7A4B', 44);
  });
  shot(4, 'shame', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Shurpanakha covers her face and turns away in shame (no gore)' }, (lt, d, t, w) => {
    court(t); FX.vignette(0.45);
    hero(SHURP, { x: 540, y: 1520, s: 1.5, t, armR: [0.5, 2.9], armL: [-0.2, 0.3], headTilt: 0.2, eyes: 'closed', mouth: 'frown', look: -0.5 });
    FX.rings(540, 760, t, '#FFC060', 2, 0);
  });
  shot(5, 'bow', { zoom: 0.12, cam: [540, 820], hit: 'slam', note: 'she faces the throne and refuses to bow' }, (lt, d, t, w) => {
    court(t); throne(820, 1290, 0.95);
    hero(K.RAVAN, { x: 820, y: feet(0.6, 1250), s: 0.6, t, heads: 1, armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'flat', eyes: 'angry' });
    hero(SHURP, { x: 290, y: feet(1.0, 1440), s: 1.0, t, flip: false, armR: ARM.hip, armL: [-0.6, 2.0], eyes: 'angry', brow: -1, mouth: 'flat', look: 0.8 });
  });
  shot(6, 'careless', { zoom: 0.2, cam: [540, 800], hit: 'slam', note: 'Shurpanakha close-up pointing: a careless king' }, (lt, d, t, w) => {
    court(t); FX.vignette(0.4);
    hero(SHURP, { x: 540, y: 1520, s: 1.55, t, armR: ARM.point, eyes: 'angry', brow: -1, mouth: lt > w ? 'shout' : 'o', look: 0.3 });
    nm(lt, w, 'A CARELESS KING', 540, 300, '#8E1E2E', 58);
  });
  shot(7, 'sleep', { zoom: 0.12, pan: [20, 0, -20, 0], hit: 'pop', note: 'two guards asleep, Zzz' }, (lt, d, t, w) => {
    court(t); FX.vignette(0.35);
    const G = { ...K.MARICHA, armor: true };
    hero(G, { x: 270, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.down, eyes: 'closed', mouth: 'o', headTilt: 0.15 });
    hero(G, { x: 810, y: feet(0.95, 1400), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'closed', mouth: 'o', headTilt: -0.15 });
    for (let i = 0; i < 3; i++) { const u = (t * 0.7 + i / 3) % 1; ctx.globalAlpha = Math.sin(u * Math.PI); bigText('Z', 300 + i * 30, 760 - u * 200, 70 + i * 16, '#FFE08A'); bigText('Z', 780 - i * 30, 760 - u * 200, 70 + i * 16, '#FFE08A'); }
    ctx.globalAlpha = 1; nm(lt, w, 'SPIES ASLEEP', 540, 360, '#8E1E2E', 54);
  });
  shot(8, 'Fourteen', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: '14,000 warriors as small silhouettes fading, big number' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.5);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 12; i++) {
      const x = 40 + i * 90 + (r % 2) * 40, y = 1050 + r * 70, a = 0.9 - clamp((lt - 0.6) * 0.5) * 0.7;
      FX.silhouette(() => K.hero(K.MARICHA, { x, y, s: 0.2 + r * 0.03, t, armR: ARM.down }), '#0B0612', a);
    }
    FX.glowText('14,000', 540, 560, 210, '#FFD040', eob(seg(lt, w, w + 0.3)), 0);
    nm(lt, Wd('knew', 8) - cut(8), 'AND YOU NEVER KNEW', 540, 340, '#8E1E2E', 50);
  });
  shot(9, 'throne', { zoom: 0.14, cam: [540, 800], hit: 'pop', note: 'a crown wobbling and slipping off the empty throne' }, (lt, d, t, w) => {
    court(t); throne(540, 1290, 1.3); FX.vignette(0.4);
    const k = eo(seg(lt, w - 0.2, w + 1.2));
    ctx.save(); ctx.translate(540, 560 + k * 220); ctx.rotate(Math.sin(lt * 9) * 0.1 * (1 - k * 0.5) + k * 0.6); K.crown(0, 0, 90); ctx.restore();
    nm(lt, w, 'LOSE THE THRONE', 540, 330, '#8E1E2E', 54);
  });
  shot(10, 'silent', { zoom: 0.08, pan: [-15, 0, 15, 0], note: 'the court freezes; courtiers in shadow' }, (lt, d, t, w) => {
    court(t, { glow: 0.2 }); FX.vignette(0.55); throne(540, 1290, 1.0);
    hero(K.RAVAN, { x: 540, y: feet(0.7, 1250), s: 0.7, t, heads: 1, armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'flat', eyes: 'angry' });
    for (const [x, s] of [[130, 0.9], [950, 0.9], [300, 0.7], [780, 0.7]]) FX.silhouette(() => K.hero(K.MARICHA, { x, y: feet(s, 1400), s, t, armR: ARM.down, armor: true }), '#0B0612', 0.85);
  });
  shot(11, 'heads', { zoom: 0.14, cam: [540, 760], shake: () => 3, hit: 'slam', note: 'ten heads turn toward her one by one' }, (lt, d, t, w) => {
    court(t, { glow: 0.45 }); FX.vignette(0.4);
    hero(K.RAVAN, { x: 540, y: 1000, s: 0.9, t, heads: eo(seg(lt, 0.15, 1.6)), armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'grin', eyes: 'angry', look: -0.8 });
  });
  shot(12, 'Sita', { zoom: 0.14, hit: 'pop', note: 'Shurpanakha speaks of Sita; Sita in a glowing circle' }, (lt, d, t, w) => {
    court(t); FX.vignette(0.3);
    hero(SHURP, { x: 760, y: feet(1.2, 1420), s: 1.2, t, flip: true, armR: ARM.point, eyes: 'n', mouth: 'smile', look: -0.5 });
    const k = eob(seg(lt, w - 0.1, w + 0.4)); ctx.save(); ctx.translate(300, 800); ctx.scale(k, k);
    FX.glow(0, 0, 360, '#FFE6A0', 0.7); ctx.fillStyle = '#3A6A4A'; ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.fill(); ctx.clip();
    hero(K.SITA, { x: 0, y: 360, s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0 }); ctx.restore();
    nm(lt, w, 'SITA, WIFE OF RAM', 540, 330, '#2F7A4B', 46);
  });
  shot(13, 'radiant', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'radiant Sita close-up, sparkles' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.glow(540, 800, 500, '#FFE6A0', 0.5); FX.vignette(0.3);
    hero(K.SITA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1 });
    FX.sparkles(540, 800, 420, t, 16, '#FFE08A', eo(seg(lt, w, w + 0.4)));
    nm(lt, w, 'MORE RADIANT', 540, 300, '#B98316', 54);
  });
  shot(14, 'Take', { zoom: 0.14, hit: 'slam', note: 'Shurpanakha urges Ravan' }, (lt, d, t, w) => {
    court(t); throne(820, 1290, 0.9); FX.vignette(0.3);
    hero(K.RAVAN, { x: 790, y: feet(0.7, 1250), s: 0.7, t, heads: 1, flip: true, armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'flat', eyes: 'angry', look: -0.5 });
    hero(SHURP, { x: 270, y: feet(1.05, 1440), s: 1.05, t, armR: ARM.reach, eyes: 'angry', brow: -1, mouth: 'shout', look: 0.8 });
    nm(lt, w, 'TAKE HER, BROTHER', 540, 340, '#8E1E2E', 50);
  });
  shot(15, 'gleam', { zoom: 0.22, cam: [540, 800], hit: 'pop', note: 'Ravan close-up, a gleam in his eyes' }, (lt, d, t, w) => {
    court(t, { glow: 0.5 }); FX.vignette(0.5);
    hero(K.RAVAN, { x: 540, y: 1150, s: 1.0, t, heads: 1, armR: ARM.chest, eyes: 'angry', brow: -1, mouth: 'grin', look: 0.2 });
    FX.sparkles(540, 700, 260, t, 8, '#FF6A40', eo(seg(lt, w, w + 0.5)));
  });
  shot(16, 'steal', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'dark red sky, Ravan reaching: a king chose to steal' }, (lt, d, t, w) => {
    PL.redSky(t); FX.vignette(0.5);
    hero(K.RAVAN, { x: 540, y: 1100, s: 0.95, t, heads: 1, armR: ARM.reach, armL: [-0.6, -2.0], eyes: 'angry', brow: -1, mouth: 'grin', look: 0.9 });
    nm(lt, w, 'A KING CHOSE TO STEAL', 540, 300, '#8E1E2E', 50);
  });
  shot(17, 'Pushpak', { zoom: 0.12, cam: [540, 800], hit: 'pop', note: 'the Pushpak chariot appears' }, (lt, d, t, w) => {
    PL.lanka(t); FX.vignette(0.3);
    const k = eob(seg(lt, 0, 0.6)); K.chariotBack(540, 1100, 0.9 * k, t); K.chariotFront(540, 1100 + 8 * Math.sin(t * 3), 0.9 * k, t);
    nm(lt, w, 'THE PUSHPAK', 540, 330, '#B98316', 58);
  });
  shot(18, 'rose', { zoom: 0.06, cam: [540, 760], pan: [0, 40, 0, -40], punch: 0.05, hit: 'whoosh', note: 'Ravan on the Pushpak rising over Lanka toward the dark sky' }, (lt, d, t, w) => {
    PL.lanka(t); FX.vignette(0.4);
    const y = lerp(1250, 520, eio(seg(lt, 0, d * 0.9)));
    K.chariotBack(540, y, 0.8, t);
    hero(K.RAVAN, { x: 520, y: y - 20, s: 0.4, t, heads: 1, armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'grin', eyes: 'angry' });
    K.chariotFront(540, y, 0.8, t);
    nm(lt, Wd('arrow', 18) - cut(18), "RAM'S ARROW", 540, 1080, '#8E1E2E', 50);
  });
  shot(19, 'Follow', { punch: 0, zoom: 0.06, note: 'calm end card: Pushpak silhouette drifting over moonlit Lanka' }, (lt, d, t, w) => {
    PL.lanka(t); FX.vignette(0.5);
    FX.silhouette(() => { K.chariotFront(lerp(300, 560, eio(seg(lt, 0, d))), 640, 0.6, t); }, '#0B0612', 0.9);
    endPill(lt, w, '#8E1E2E'); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
