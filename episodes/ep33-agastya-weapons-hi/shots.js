// HINDI copy of ../ep33-agastya-weapons/shots.js (anchors + on-screen text in Hindi). EP 33: WEAPONS OF THE GODS. One shot per line, placed on the narration's words.
// Look: royal blue + gold. Signature visual: divine weapons glowing on an altar, quivers of endless arrows.
// Local: altarHall, altar, AGASTYA, arrowRain.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const AGASTYA = { ...K.SAGE, skin: '#B98A62', shade: '#9C7050', stole: '#2A4A9A', stoleDark: '#1E3470' };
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
const pillAt = (lt, w, text, x, y, col, size = 54) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));

function altarHall(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#0E1A4A'); g.addColorStop(0.6, '#24408A'); g.addColorStop(1, '#4A6AB8');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  FX.glow(540, 700, 560, '#FFD870', o.glow ?? 0.35);
  for (let i = 0; i < 18; i++) { const x = rnd(i) * 1100, y = 100 + rnd(i + 9) * 800; ctx.fillStyle = `rgba(255,236,160,${0.4 + 0.4 * Math.sin(t * 2 + i)})`; ctx.beginPath(); ctx.arc(x, y, 4 + rnd(i + 3) * 4, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#16255C'; ctx.fillRect(-400, 1280, 1900, 1200);
}
function altar(x, y, s = 1) {   // gold-edged stone slab with a cloth
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#B98316'; ctx.fillRect(-380, 0, 760, 36); ctx.fillStyle = '#E8D8A0'; ctx.fillRect(-340, 36, 680, 40); ctx.fillStyle = '#2A4A9A'; ctx.fillRect(-300, 76, 600, 260);
  ctx.strokeStyle = '#F2B632'; ctx.lineWidth = 8; ctx.strokeRect(-300, 76, 600, 260);
  ctx.restore();
}
const nm = (lt, w, text, x, y, col = '#2A4A9A', size = 56) => FX.pill(text, x, y, size, col, '#FFE08A', eob(seg(lt, w, w + 0.2)));
function arrowStream(t, n = 9, a = 0.9) {   // endless arrows streaking across
  for (let i = 0; i < n; i++) { const u = ((t * 1.6 + i / n) % 1), y = 700 + (i % 5) * 110; K.arrow(-100 + u * 1300, y, 0, 0.8, a); }
}
export function buildShots() {
  shot(0, 'तरकश', { zoom: 0.16, cam: [540, 790], hit: 'slam', note: 'HOOK: Ram face close-up, two glowing quivers behind shoulders, big text' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.5 }); FX.vignette(0.4);
    K.quiver(300, 1000, -0.35); K.quiver(780, 1000, 0.35);
    hero(K.RAM, { x: 540, y: 1530, s: 1.65, t, armR: ARM.chest, eyes: 'n', mouth: lt > w ? 'smile' : 'flat', look: 0.1 });
    FX.glowText('कभी खाली नहीं', 540, 300, 130, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'आश्रम', { pan: [-30, 0, 30, 0], note: 'the three arrive at Agastya\'s hermitage' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'day' });
    hero(K.RAM, { x: 540, y: feet(0.85, 1400), s: 0.85, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.SITA, { x: 250, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 4 + 1, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.LAKSHMAN, { x: 830, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 4 + 2, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
    nm(lt, Wd('राजकुमार', 1) - L(1) + 0.08, 'निर्वासित राजकुमार राम', 540, 360, '#2A4A9A', 44);
  });
  shot(2, 'स्वागत', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Agastya welcomes with open hands' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'day' }); FX.glow(540, 760, 520, '#FFE6A0', 0.4); FX.vignette(0.3);
    hero(AGASTYA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
    nm(lt, w, 'ऋषि अगस्त्य', 540, 300, '#2A4A9A');
  });
  shot(3, 'उपहार', { cam: [540, 830], zoom: 0.16, hit: 'pop', note: 'altar appears with gold light, a cloth lifts' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.55 }); const k = eob(seg(lt, 0, 0.5)); altar(540, 1100, 1.3 * k);
    FX.sparkles(540, 900, 420, t, 16, '#FFE08A', 0.8);
    hero(AGASTYA, { x: 200, y: feet(0.85, 1450), s: 0.85, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.7 });
    nm(lt, w, 'देवताओं के उपहार', 540, 360, '#B98316', 50);
  });
  shot(4, 'धनुष', { zoom: 0.18, cam: [540, 800], hit: 'slam', note: 'huge glowing bow of Vishnu over the altar' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.6 }); altar(540, 1250, 1.2); const k = eob(seg(lt, 0, 0.5));
    FX.glow(540, 850, 420, '#7AA8FF', 0.5); K.bow(540, 850 + 8 * Math.sin(t * 2), 0, 2.6 * k, 0); FX.sparkles(540, 850, 360, t, 12, '#FFE08A', 0.8);
    nm(lt, w, 'विष्णु का धनुष', 540, 340, '#3567C9');
  });
  shot(5, 'बाण', { zoom: 0.18, cam: [540, 800], hit: 'slam', note: 'golden arrow of Brahma glowing upright' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.6 }); altar(540, 1250, 1.2); const k = eob(seg(lt, 0, 0.5));
    FX.glow(540, 850, 420, '#FFD040', 0.6); K.arrow(540, 600 + 8 * Math.sin(t * 2), -Math.PI / 2, 2.4 * k, 1); FX.shards(540, 850, eo(seg(lt, 0.2, 1.4)), '#FFE08A', 14, 420);
    nm(lt, w, 'ब्रह्मा का बाण', 540, 340, '#B98316');
  });
  shot(6, 'इंद्र', { zoom: 0.18, cam: [540, 800], hit: 'slam', note: 'two quivers glowing on the altar, Indra named' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.55 }); altar(540, 1250, 1.2); const k = eob(seg(lt, 0, 0.5));
    FX.glow(540, 880, 420, '#7AA8FF', 0.5);
    ctx.save(); ctx.translate(380, 900); ctx.scale(2.2 * k, 2.2 * k); K.quiver(0, 0, -0.2); ctx.restore();
    ctx.save(); ctx.translate(700, 900); ctx.scale(2.2 * k, 2.2 * k); K.quiver(0, 0, 0.2); ctx.restore();
    nm(lt, w, 'इंद्र के तरकश', 540, 340, '#7A3A9A');
  });
  shot(7, 'खाली', { zoom: 0.12, pan: [-30, 0, 30, 0], shake: () => 3, hit: 'pop', note: 'endless arrows streaming across the sky from a quiver; Ram shoots' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.4 }); arrowStream(t); FX.streaks(t, 1, 0.3, '#FFE08A', 6);
    hero(K.RAM, { x: 300, y: feet(1.05, 1400), s: 1.05, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.4, 0.9), eyes: 'n', mouth: 'flat', look: 0.9, noQuiver: false });
    nm(lt, w, 'कभी खाली नहीं', 700, 420, '#B98316');
  });
  shot(8, 'तलवार', { zoom: 0.18, cam: [540, 800], hit: 'slam', note: 'golden sword in gold sheath glowing over the altar' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.6 }); altar(540, 1250, 1.2); const k = eob(seg(lt, 0, 0.5));
    FX.glow(540, 850, 420, '#FFD040', 0.55);
    ctx.save(); ctx.translate(540, 900 + 8 * Math.sin(t * 2)); ctx.rotate(-0.15); ctx.scale(k, k);
    ctx.fillStyle = '#B98316'; ctx.beginPath(); ctx.moveTo(-26, -360); ctx.lineTo(0, -400); ctx.lineTo(26, -360); ctx.lineTo(20, 300); ctx.lineTo(-20, 300); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 6; ctx.stroke();
    ctx.fillStyle = '#F2B632'; ctx.fillRect(-90, 300, 180, 24); ctx.fillStyle = '#6A4220'; ctx.fillRect(-14, 324, 28, 110); ctx.restore();
    nm(lt, w, 'सुनहरी तलवार', 540, 340, '#B98316');
  });
  shot(9, 'हाथों', { zoom: 0.16, cam: [540, 820], hit: 'pop', note: 'Agastya hands the weapons to Ram' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'dusk' }); FX.vignette(0.3);
    hero(AGASTYA, { x: 290, y: feet(1.05, 1400), s: 1.05, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.6 });
    hero(K.RAM, { x: 800, y: feet(0.95, 1400), s: 0.95, t, flip: true, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: -0.5 });
    const k = eob(seg(lt, w - 0.2, w + 0.4)); FX.glow(540, 960, 240 * k, '#FFE08A', 0.7); K.bow(540, 980, 1.2, 1.1 * k, 0);
  });
  shot(10, 'शत्रुओं', { zoom: 0.22, cam: [540, 790], hit: 'slam', note: 'Agastya close-up, firm' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.4 }); FX.vignette(0.4);
    hero(AGASTYA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.up, eyes: 'n', mouth: lt > 0.3 ? 'flat' : 'o', brow: 0.3, look: 0.1 });
    nm(lt, w, 'शत्रुओं को हराओ', 540, 300, '#2A4A9A', 46);
  });
  shot(11, 'प्रणाम', { zoom: 0.2, cam: [540, 800], hit: 'pop', note: 'Ram bows with folded hands' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'dusk' }); FX.glow(540, 760, 520, '#FFE6A0', 0.35); FX.vignette(0.35);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, headTilt: 0.25 * eo(seg(lt, 0, 0.7)), eyes: 'closed', mouth: 'smile', look: 0.1 });
  });
  shot(12, 'पंचवटी', { pan: [30, 0, -30, 0], zoom: 0.1, hit: 'pop', note: 'Agastya points toward Panchavati by the river' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' });
    hero(AGASTYA, { x: 270, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.point, eyes: 'n', mouth: 'smile', look: 0.9 });
    nm(lt, w, 'पंचवटी', 700, 400, '#2F7A4B', 60);
  });
  shot(13, 'सीता', { zoom: 0.16, cam: [540, 800], note: 'Sita smiling happily at Panchavati' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day' }); FX.vignette(0.3);
    hero(K.SITA, { x: 540, y: feet(1.3, 1500), s: 1.3, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.2 });
    FX.sparkles(540, 850, 340, t, 10, '#FFE08A', eo(seg(lt, w, w + 0.4)));
  });
  shot(14, 'चल', { pan: [-30, 0, 30, 0], zoom: 0.1, note: 'the three walk away from the hermitage' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 100 });
    hero(K.RAM, { x: 540, y: feet(0.85, 1400), s: 0.85, t, walk: lt * 5, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.SITA, { x: 250, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 5 + 1, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.LAKSHMAN, { x: 830, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 5 + 2, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3, noQuiver: false });
  });
  shot(15, 'सुनहरे', { pan: [-40, 0, 40, 0], zoom: 0.1, note: 'golden sunset sky, small trio walking' }, (lt, d, t, w) => {
    PL.sky(t, { scroll: lt * 80 }); FX.glow(780, 1100, 500, '#FFE8A0', 0.35);
    hero(K.RAM, { x: 540, y: feet(0.7, 1450), s: 0.7, t, walk: lt * 5, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
    hero(K.SITA, { x: 320, y: feet(0.66, 1450), s: 0.66, t, walk: lt * 5 + 1, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
    hero(K.LAKSHMAN, { x: 760, y: feet(0.66, 1450), s: 0.66, t, walk: lt * 5 + 2, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
  });
  shot(16, 'विशाल', { zoom: 0.2, cam: [540, 760], shake: (lt) => (lt > 0.3 ? 8 * Math.max(0, 1 - (lt - 0.3) * 2) : 0), hit: 'slam', note: 'a giant bird swoops into the frame and blocks the way' }, (lt, d, t, w) => {
    PL.sky(t, { scroll: 0 }); FX.vignette(0.4);
    const k = eob(seg(lt, 0, 0.6)); K.jatayu(700, lerp(300, 760, k), 1.5, 0.5 + 0.5 * Math.sin(t * 6), t, true, 'n');
    hero(K.RAM, { x: 260, y: feet(0.8, 1450), s: 0.8, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.8 });
    FX.shockLines(700, 760, 420, clamp((lt - 0.4) * 4) * (1 - clamp((lt - 0.8) * 3)), '#FFE08A');
  });
  shot(17, 'मित्र', { zoom: 0.18, cam: [540, 790], hit: 'pop', note: 'Ram with bow ready, giant bird looming; question pill' }, (lt, d, t, w) => {
    PL.sky(t, { mood: 'storm' }); FX.vignette(0.5);
    K.jatayu(760, 760, 1.4, 0.5 + 0.5 * Math.sin(t * 4), t, true, 'n');
    hero(K.RAM, { x: 290, y: feet(1.0, 1450), s: 1.0, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.4, 0.7), eyes: 'angry', mouth: 'flat', brow: -1, look: 0.9, noQuiver: false });
    nm(lt, w, 'मित्र या शत्रु?', 540, 330, '#3567C9', 54);
  });
  shot(18, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: Ram holding the glowing bow, golden stars, slow fade' }, (lt, d, t, w) => {
    altarHall(t, { glow: 0.45 }); FX.vignette(0.4);
    hero(K.RAM, { x: 540, y: feet(1.0, 1350), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.3, 0), eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: false });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#B98316', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
