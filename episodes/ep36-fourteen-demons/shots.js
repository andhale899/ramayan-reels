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
// EP 36: FOURTEEN DEMONS. One shot per line, placed on the narration's words.
// Look: dusk red + steel. Signature visual: fourteen arrows fanning out with a counter on screen.
// Local: DEMON/DEMON2/KHARA/DUSHANA/SHURP, bgDusk, fan, demonRow, counter.
const DEMON = { ...K.SUBAHU, skin: '#5A4A5A', shade: '#43353F', lower: '#6A2A2A', lowerDark: '#4A1A1A', armor: true };
const DEMON2 = { ...K.MARICHA, skin: '#4A5A5A', shade: '#364444', lower: '#3A3A4A', lowerDark: '#26262E' };
const KHARA = { ...K.SUBAHU, skin: '#7A2E2E', shade: '#5A2020', lower: '#3A1E2E', lowerDark: '#26121E' };
const DUSHANA = { ...K.SUBAHU, skin: '#3A4A5A', shade: '#2A3644', lower: '#5A1A2A', lowerDark: '#3E1020' };
const SHURP = { ...K.SUBAHU, skin: '#7A4A6A', shade: '#5E3650', lower: '#C0305A', lowerDark: '#8A1E40', armor: false, hair: 'braid' };
function bgDusk(t, k = 1) { const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#2A1A30'); g.addColorStop(0.55, '#B8381C'); g.addColorStop(1, '#F08A4A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750); FX.glow(800, 900, 420, '#FFB060', 0.35);
  ctx.fillStyle = '#3A2A34'; ctx.fillRect(-400, 1260, 1900, 1200); ctx.fillStyle = '#56606E'; ctx.fillRect(-400, 1260, 1900, 10); }
function hutBack(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#6A4A2A'; ctx.fillRect(-170, -200, 340, 200); ctx.fillStyle = '#3E5A3A'; ctx.beginPath(); ctx.moveTo(-230, -190); ctx.lineTo(0, -400); ctx.lineTo(230, -190); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#26181C'; ctx.fillRect(-45, -150, 90, 150); ctx.restore(); }
function fan(n, cx, cy, len = 520, u = 1) {   // n arrows fanning from one point, steel/gold
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * (1.9 / 13); K.arrow(cx + Math.cos(a) * len * u, cy + Math.sin(a) * len * u, a, 1.0, 0.9); }
}
function demonRow(x, y, s, n, t, cols, o = {}) { for (let i = 0; i < n; i++) hero(cols[i % cols.length], { x: x + (i - (n - 1) / 2) * (o.gap ?? 150) , y: y + (i % 2) * (o.stag ?? 0), s, t, walk: o.walk != null ? o.walk + i : null, armR: o.arm ?? ARM.up, eyes: 'angry', mouth: 'shout', brow: -1, look: o.look ?? -0.4, flip: o.flip ?? false }); }
const counter = (n, a = 1) => FX.glowText(String(n), 540, 330, 220, '#FFD040', a, 0);
const cnt = (lt, d, a, b) => a + Math.min(b - a, Math.floor((lt / d) * (b - a + 1)));
export function buildShots() {
  shot(0, 'Fourteen', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'HOOK: Ram face close-up, bow drawn, 14 counter' }, (lt, d, t, w) => {
    bgDusk(t); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: 1530, s: 1.65, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 2.4, 0.6), eyes: 'angry', mouth: 'flat', brow: -1, look: 0.9, noQuiver: false });
    FX.glowText('14 DEMONS, 14 ARROWS', 540, 290, 56, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'revenge', { zoom: 0.16, cam: [540, 800], hit: 'pop', note: 'Shurpanakha begs her brother Khara' }, (lt, d, t, w) => {
    bgDusk(t); FX.vignette(0.4);
    hero(KHARA, { x: 700, y: feet(1.3, 1500), s: 1.3, t, armR: ARM.hip, eyes: 'angry', mouth: 'flat', brow: -1, look: -0.3 });
    hero(SHURP, { x: 240, y: feet(0.85, 1500), s: 0.85, t, armR: ARM.beg, eyes: 'closed', mouth: 'frown', look: 0.6 });
  });
  shot(2, 'FOURTEEN', { zoom: 0.1, cam: [540, 820], hit: 'slam', note: 'fourteen demons in two rows' }, (lt, d, t, w) => {
    bgDusk(t);
    demonRow(540, feet(0.36, 960), 0.36, 7, t, [DEMON, DEMON2], { gap: 150, arm: ARM.hip, look: 0 });
    demonRow(540, feet(0.36, 1200), 0.36, 7, t, [DEMON2, DEMON], { gap: 150, arm: ARM.hip, look: 0 });
    nm(lt, w, '14 DEMONS', 540, 330, '#8E1E2E', 64);
  });
  shot(3, 'giant', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'one huge demon, close-up' }, (lt, d, t, w) => {
    bgDusk(t); FX.vignette(0.5);
    hero(DEMON, { x: 540, y: 1560, s: 1.75, t, armR: ARM.hip, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1 });
  });
  shot(4, 'stormed', { pan: [-30, 0, 30, 0], zoom: 0.1, shake: () => 3, hit: 'pop', note: 'demons storm toward the hut' }, (lt, d, t, w) => {
    bgDusk(t); hutBack(220, 1260, 0.9); FX.streaks(t, -1, 0.3, '#FFB060', 6);
    demonRow(820 - 180 * lt, feet(0.6, 1420), 0.6, 4, t, [DEMON, DEMON2], { gap: 150, walk: lt * 8, arm: ARM.up, look: -0.8 });
  });
  shot(5, 'alone', { zoom: 0.16, cam: [540, 820], hit: 'slam', note: 'Ram alone at the hut door, bow in hand' }, (lt, d, t, w) => {
    bgDusk(t); hutBack(540, 1280, 1.6); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: feet(1.0, 1480), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: false });
    nm(lt, w, 'RAM, A PRINCE IN EXILE', 540, 300, '#56606E', 44);
  });
  shot(6, 'arrows', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Ram warns them, close-up' }, (lt, d, t, w) => {
    bgDusk(t); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.point, eyes: 'n', mouth: 'flat', brow: 0.3, look: 0.1 });
  });
  shot(7, 'rushed', { zoom: 0.12, shake: () => 4, hit: 'pop', note: 'demons laugh and rush' }, (lt, d, t, w) => {
    bgDusk(t); FX.streaks(t, 1, 0.35, '#FFB060', 6);
    demonRow(300 + 200 * lt, feet(0.7, 1420), 0.7, 3, t, [DEMON, DEMON2], { gap: 230, walk: lt * 8, arm: ARM.up, look: 0.8, flip: true });
  });
  shot(8, 'steady', { zoom: 0.22, cam: [540, 790], note: 'Ram calm, steady eyes' }, (lt, d, t, w) => {
    bgDusk(t); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: 1520, s: 1.7, t, armR: ARM.chest, eyes: 'n', mouth: 'flat', look: 0.1 });
  });
  shot(9, 'arrow', { zoom: 0.18, cam: [540, 800], hit: 'slam', note: 'one glowing arrow drawn' }, (lt, d, t, w) => {
    bgDusk(t); FX.vignette(0.4); FX.glow(560, 900, 380, '#FFD040', 0.45);
    hero(K.RAM, { x: 330, y: feet(1.05, 1450), s: 1.05, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.6, 0.9), eyes: 'angry', mouth: 'flat', brow: -1, look: 0.9, noQuiver: false });
    K.arrow(540 + 400 * eo(seg(lt, w, w + 0.5)), 880, 0, 1.4, 1);
  });
  shot(10, 'first', { zoom: 0.14, hit: 'slam', note: 'arrow flies: counter 1, first demon falls back' }, (lt, d, t, w) => {
    bgDusk(t); counter(1);
    K.arrow(lerp(100, 700, eo(seg(lt, 0, 0.5))), 900, 0, 1.2, 1);
    hero(DEMON, { x: 760, y: feet(1.0, 1450), s: 1.0, t, flip: true, armR: ARM.up, eyes: lt > 0.5 ? 'closed' : 'angry', mouth: lt > 0.5 ? 'o' : 'shout', brow: -1, headTilt: -0.3 * eo(seg(lt, 0.5, 0.9)), look: -0.5 });
    FX.flash('#FFFFFF', 0.4 * Math.max(0, 1 - Math.abs(lt - 0.5) * 6));
  });
  shot(11, 'third', { zoom: 0.12, hit: 'pop', note: 'counter 2, 3' }, (lt, d, t, w) => {
    bgDusk(t); counter(cnt(lt, d, 2, 3)); fan(cnt(lt, d, 2, 3), 540, 1180, 600);
  });
  shot(12, 'dusk', { zoom: 0.12, note: 'arrows light up the dusk' }, (lt, d, t, w) => {
    bgDusk(t); FX.glow(540, 800, 600, '#FFD040', 0.3); counter(cnt(lt, d, 3, 4)); fan(4, 540, 1180, 620); FX.sparkles(540, 800, 460, t, 14, '#FFE08A', 0.8);
  });
  shot(13, 'Four', { zoom: 0.12, hit: 'pop', note: 'counter 4 to 7' }, (lt, d, t, w) => {
    bgDusk(t); const n = cnt(lt, d, 4, 7); counter(n); fan(n, 540, 1180, 620);
  });
  shot(14, 'Eight', { zoom: 0.12, hit: 'pop', note: 'counter 8 to 10' }, (lt, d, t, w) => {
    bgDusk(t); const n = cnt(lt, d, 8, 10); counter(n); fan(n, 540, 1180, 620);
  });
  shot(15, 'Eleven', { zoom: 0.12, hit: 'pop', note: 'counter 11, 12' }, (lt, d, t, w) => {
    bgDusk(t); const n = cnt(lt, d, 11, 12); counter(n); fan(n, 540, 1180, 620);
  });
  shot(16, 'Thirteen', { zoom: 0.14, hit: 'slam', note: 'counter 13, 14, full fan' }, (lt, d, t, w) => {
    bgDusk(t); const n = cnt(lt, d, 13, 14); FX.glow(540, 800, 600, '#FFD040', 0.4); counter(n); fan(n, 540, 1180, 620); if (n === 14) FX.shards(540, 900, eo(seg(lt, 0.5, 1.4)), '#FFE08A', 14, 440);
  });
  shot(17, 'missed', { zoom: 0.16, cam: [540, 800], hit: 'slam', note: 'full fan of 14, text 14 of 14' }, (lt, d, t, w) => {
    bgDusk(t); FX.glow(540, 800, 600, '#FFD040', 0.5); fan(14, 540, 1180, 620, eo(seg(lt, 0, 0.5)));
    nm(lt, w, '14 OF 14', 540, 330, '#56606E', 80);
  });
  shot(18, 'standing', { zoom: 0.14, cam: [540, 810], hit: 'pop', note: 'Ram stands alone, empty field' }, (lt, d, t, w) => {
    bgDusk(t); hutBack(220, 1260, 0.9); FX.vignette(0.4);
    hero(K.RAM, { x: 640, y: feet(1.15, 1480), s: 1.15, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.4, 0), eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: false });
  });
  shot(19, 'ran', { pan: [30, 0, -30, 0], zoom: 0.14, hit: 'pop', note: 'Shurpanakha runs back, screaming, rings' }, (lt, d, t, w) => {
    bgDusk(t); FX.rings(540, 800, t, '#FFFFFF', 3, 0);
    hero(SHURP, { x: lerp(850, 300, eo(seg(lt, 0, d))), y: feet(1.0, 1450), s: 1.0, t, walk: lt * 9, run: true, armR: ARM.up, armL: [-2.2, -0.2], eyes: 'closed', mouth: 'shout', flip: true, look: -0.5 });
  });
  shot(20, 'army', { zoom: 0.12, cam: [540, 800], hit: 'slam', note: 'Khara and Dushana rise before a huge army of silhouettes' }, (lt, d, t, w) => {
    bgDusk(t); FX.vignette(0.4);
    for (let r = 0; r < 4; r++) demonRow(540, feet(0.22, 800 + r * 120), 0.22, 11, t, [DEMON, DEMON2], { gap: 95, arm: ARM.up, look: 0 });
    hero(KHARA, { x: 300, y: feet(1.0, 1450), s: 1.0, t, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.4 });
    hero(DUSHANA, { x: 780, y: feet(1.0, 1450), s: 1.0, t, flip: true, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.4 });
    nm(lt, w, '14,000 DEMONS', 540, 330, '#8E1E2E', 56);
  });
  shot(21, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: Ram at the hut at dusk, slow fade' }, (lt, d, t, w) => {
    bgDusk(t); hutBack(260, 1260, 1.0); FX.vignette(0.4);
    hero(K.RAM, { x: 700, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: false });
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#56606E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
