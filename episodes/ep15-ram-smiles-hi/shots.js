// HINDI copy of ../ep15-ram-smiles/shots.js (anchors + on-screen text in Hindi). EP 15: RAM SMILES. One shot per cut, placed on the narration's words.
// Look: deep teal dark room, Ram's calm face lit soft gold, his crown set down. Local props: tealRoom, crownProp, tear, SUMANTRA, endCard.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// ---- local cast / props / places ----
const SUMANTRA = { ...K.KING_DASHARATHA_OLD, skin: '#C99A74', shade: '#AC7E5A', lower: '#2F6E7A', lowerDark: '#1F505A', stole: '#F4EDE0', stoleDark: '#C9C2B5' };   // charioteer-minister, no crown
function tealRoom(t, o = {}) {
  PL.palaceChamber(t, { night: true }); FX.flash('#06303A', o.dark ?? 0.62);
  ctx.fillStyle = '#12303A'; ctx.fillRect(-400, 1240, 1900, 1200);
}
function crownProp(x, y, s = 1, glow = 0.4) {   // golden crown on a small teal cushion
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); FX.glow(0, -60, 200, '#FFD43B', glow);
  ctx.fillStyle = '#1F6A7A'; ctx.beginPath(); ctx.ellipse(0, 20, 150, 36, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F2B632'; ctx.strokeStyle = '#B98316'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(-130, -100); ctx.lineTo(-60, -50); ctx.lineTo(0, -140); ctx.lineTo(60, -50); ctx.lineTo(130, -100); ctx.lineTo(120, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
}
function tear(x, y, u) { if (u <= 0 || u >= 1) return; ctx.save(); ctx.globalAlpha = 1 - u * 0.5; ctx.fillStyle = '#BFE8FF'; ctx.beginPath(); ctx.ellipse(x, y + u * 130, 9, 14, 0, 0, TAU); ctx.fill(); ctx.restore(); }
function endCard(lt, pr, fr, q, n) {   // comment-question pill above PART n, then FOLLOW pill
  const k = eob(seg(lt, pr, pr + 0.2));
  FX.pill(q, 540, 330, 40, '#1F6A7A', '#FFFFFF', eob(seg(lt, 0.15, 0.4)));
  if (k > 0) { bigText('भाग ' + n, 540, 480, 120, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Ram's calm smiling face, gold light, hook text
  {
    const tw = Wd('मुस्कुराए', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 760], shake: (lt) => (lt > tw ? 6 * Math.max(0, 1 - (lt - tw) * 3) : 0), note: 'HOOK: Ram face close-up, calm, soft gold light on dark teal, hook text',
      draw(lt, d, t) {
        tealRoom(t); FX.glow(540, 780, 640, '#FFD98A', 0.6); FX.vignette(0.55);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1520, s: 1.7, kid: 0.1, t, armR: ARM.chest, eyes: 'n', mouth: lt > tw ? 'smile' : 'flat', look: 0.1, noQuiver: true });
        bigText('एक वाक्य में राज्य गया', 540, 330, 80, '#FFFFFF', 0, eob(seg(lt, 0.1, 0.3)));
        bigText('और वो मुस्कुराए', 540, 440, 84, '#FFD43B', 0, eob(seg(lt, tw - 0.4, tw - 0.2)));
        FX.sparkles(540, 780, 460, lt, 14);
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(tw, 'pop');
  }
  // 2 · Sumantra brings Ram
  {
    const st = cut(1), sm = Wd('सुमंत्र', 1) - st;
    add({ id: 'S02', at: st, punch: 0.1, pan: [-40, 0, 40, 0], zoom: 0.1, cam: [540, 820], note: 'Sumantra leads Ram down the dim hall; SUMANTRA pill',
      draw(lt, d, t) {
        tealRoom(t, { dark: 0.5 });
        const u = eio(seg(lt, 0, d));
        K.hero(SUMANTRA, { x: lerp(120, 380, u), y: feet(0.95, 1320), s: 0.95, t, walk: lt * 7, armR: ARM.point, mouth: 'flat', eyes: 'sad', look: 0.9 });
        K.hero(K.PRINCE_RAM, { x: lerp(-100, 640, u), y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, walk: lt * 7 + 1, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.9, noQuiver: true });
        FX.pill('सुमंत्र', 380, 360, 48, '#2F6E7A', '#FFFFFF', eob(seg(lt, sm, sm + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sm, 'pop');
  }
  // 3 · the king can only whisper "Ram" and weep
  {
    const st = cut(2), rm = Wd('राम', 2) - st;
    add({ id: 'S03', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Dasharatha close-up, trembling lips, tears falling',
      draw(lt, d, t) {
        tealRoom(t); FX.vignette(0.55);
        K.hero(K.KING_DASHARATHA_OLD, { x: 540, y: 1500, s: 1.55, t, armR: ARM.chest, headTilt: 0.1, eyes: 'sad', mouth: 'o', brow: 0.9, look: 0.1 });
        for (let i = 0; i < 2; i++) { tear(470 + i * 140, 860, ((lt * 0.8 + i * 0.5) % 1)); }
        bigText('"राम..."', 540, 300, 90, '#FFFFFF', 0, eob(seg(lt, rm, rm + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + rm, 'thud', { gain: 0.6 });
  }
  // 4 · Kaikeyi spoke for him
  {
    const st = cut(3);
    add({ id: 'S04', at: st, punch: 0.2, zoom: 0.2, cam: [540, 780], note: 'Kaikeyi close-up, cold and firm, speaking',
      draw(lt, d, t) {
        tealRoom(t); FX.vignette(0.55);
        K.hero(K.KAIKEYI, { x: 540, y: 1500, s: 1.5, t, armR: ARM.point, eyes: 'angry', mouth: lt % 0.5 < 0.25 ? 'o' : 'flat', brow: -0.5, look: 0.1 });
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 5 · two boons: Bharat is king, you go to the forest; fourteen years
  {
    const st = cut(4), bh = Wd('भरत', 4) - st, fo = Wd('वन', 4) - st, fy = Wd('चौदह', 5) - st;
    add({ id: 'S05', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Kaikeyi (left) faces Ram (right); pills BHARAT IS KING, FOREST; glow 14 YEARS',
      draw(lt, d, t) {
        tealRoom(t); FX.vignette(0.45);
        K.hero(K.KAIKEYI, { x: 250, y: feet(0.95, 1320), s: 0.95, t, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -0.5, look: 0.9 });
        K.hero(K.PRINCE_RAM, { x: 830, y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.6, noQuiver: true });
        FX.pill('भरत राजा', 540, 330, 46, '#2F8A5A', '#FFFFFF', eob(seg(lt, bh, bh + 0.2)));
        FX.pill('राम को वनवास', 540, 450, 46, '#1F6A7A', '#FFFFFF', eob(seg(lt, fo - 0.3, fo)));
        FX.glowText('14 YEARS', 540, 640, 120, '#FFD43B', eob(seg(lt, fy, fy + 0.25)), 0.04);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bh, 'pop'); cue(st + fo, 'pop'); cue(st + fy, 'slam', { gain: 0.8 });
  }
  // 6 · no anger, not even a frown
  {
    const st = cut(6), fr = Wd('शिकन', 6) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.26, cam: [540, 760], note: 'Ram extreme close-up: steady calm eyes, soft gold glow, gentle smile on "frown"',
      draw(lt, d, t) {
        tealRoom(t); FX.glow(540, 780, 700, '#FFD98A', 0.55); FX.vignette(0.5);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1570, s: 1.9, kid: 0.1, t, armR: ARM.down, eyes: 'n', mouth: lt > fr ? 'smile' : 'flat', look: 0.1, noQuiver: true });
        FX.sparkles(540, 780, 480, lt, 12);
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + fr, 'pop', { gain: 0.6 });
  }
  // 7 · he set his crown aside
  {
    const st = cut(7), cr = Wd('मुकुट', 7) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.16, cam: [540, 840], note: 'Ram lifts the crown from his head and sets it on a cushion; crown glows alone',
      draw(lt, d, t) {
        tealRoom(t); FX.vignette(0.5);
        K.hero(K.PRINCE_RAM, { x: 300, y: feet(1.05, 1330), s: 1.05, kid: 0.1, t, armR: lt < cr + 0.3 ? ARM.up : ARM.point, eyes: 'n', mouth: 'smile', look: 0.9, noQuiver: true });
        const u = eio(seg(lt, cr - 0.2, cr + 0.6)); crownProp(lerp(420, 800, u), lerp(660, 1210, u), 0.9, 0.3 + 0.3 * u);
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + cr + 0.5, 'tock', { gain: 0.8 });
  }
  // 8 · I will go today, Mother
  {
    const st = cut(8), td = Wd('आज', 8) - st;
    add({ id: 'S08', at: st, punch: 0.2, zoom: 0.2, cam: [540, 780], note: 'Ram close-up, gentle voice, gold glow, TODAY pill',
      draw(lt, d, t) {
        tealRoom(t); FX.glow(540, 780, 600, '#FFD98A', 0.5); FX.vignette(0.5);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.5, kid: 0.1, t, armR: ARM.chest, eyes: 'n', mouth: lt % 0.5 < 0.25 ? 'o' : 'smile', look: 0.1, noQuiver: true });
        FX.pill('"मैं आज ही जाऊँगा"', 540, 280, 54, '#1F6A7A', '#FFFFFF', eob(seg(lt, td - 0.5, td - 0.3)));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + td, 'thud', { gain: 0.7 });
  }
  // 9 · bowed to both
  {
    const st = cut(9), bw = Wd('प्रणाम', 9) - st;
    add({ id: 'S09', at: st, punch: 0.1, zoom: 0.12, cam: [540, 820], note: 'Ram bows with folded hands between the king (left) and Kaikeyi (right)',
      draw(lt, d, t) {
        tealRoom(t, { dark: 0.55 }); FX.vignette(0.45);
        K.hero(K.KING_DASHARATHA_OLD, { x: 190, y: feet(0.8, 1320), s: 0.8, t, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.8, look: 0.8 });
        K.hero(K.KAIKEYI, { x: 890, y: feet(0.8, 1320), s: 0.8, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.8 });
        const k = eio(seg(lt, bw - 0.2, bw + 0.5));
        K.hero(K.PRINCE_RAM, { x: 540, y: feet(1.1, 1330), s: 1.1, kid: 0.1, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.5 * k, eyes: k > 0.5 ? 'closed' : 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        FX.glow(540, 900, 400, '#FFD98A', 0.25 * k);
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + bw, 'pop', { gain: 0.6 });
  }
  // 10 · send this to someone who stays calm
  {
    const st = cut(10), sd = Wd('भेजिए', 10) - st;
    add({ id: 'S10', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Ram calm in gold light with a glowing SEND THIS pill and hearts of light',
      draw(lt, d, t) {
        tealRoom(t, { dark: 0.5 }); FX.glow(540, 800, 760, '#FFD98A', 0.5); FX.vignette(0.4);
        K.hero(K.PRINCE_RAM, { x: 540, y: feet(1.15, 1330), s: 1.15, kid: 0.1, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        FX.pill('ये भेजिए उसे', 540, 360, 50, '#E8742C', '#FFFFFF', eob(seg(lt, sd, sd + 0.25)));
        FX.pill('जो शांत रहता है', 540, 480, 50, '#1F6A7A', '#FFFFFF', eob(seg(lt, sd + 1.2, sd + 1.45)));
        FX.sparkles(540, 800, 520, lt, 20);
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.7 }); cue(st + sd, 'pop'); cue(st + sd + 1.2, 'pop');
  }
  // 11 · Lakshman hears, grabs his bow
  {
    const st = cut(11), bw = Wd('धनुष', 11) - st;
    add({ id: 'S11', at: st, punch: 0.3, zoom: 0.22, cam: [540, 780], shake: (lt) => (lt > bw ? 10 * Math.max(0, 1 - (lt - bw) * 3) : 0), note: 'Lakshman close-up eyes blazing, hand on a bow; red light flares on teal',
      draw(lt, d, t) {
        tealRoom(t, { dark: 0.55 }); FX.flash('#8A1E2E', 0.25 * eo(seg(lt, 0.2, bw))); FX.vignette(0.55);
        K.hero(K.PRINCE_LAKSHMAN, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.4, 0), eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1, noQuiver: true });
        FX.shockLines(540, 800, 520, clamp((lt - bw) * 5) * (1 - clamp((lt - bw - 0.4) * 3)), '#FF8A6A');
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + bw, 'slam', { gain: 0.8 });
  }
  // 12 · fight the whole palace; PART 16
  {
    const st = at('लक्ष्मण', 12), pr = Wd('आगे', 12) - st, fr = Wd('फ़ॉलो', 12) - st;
    add({ id: 'S12', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Lakshman fierce, bow raised; question pill + PART 16 + FOLLOW',
      draw(lt, d, t) {
        tealRoom(t, { dark: 0.6 }); FX.flash('#8A1E2E', 0.2); FX.vignette(0.6);
        K.hero(K.PRINCE_LAKSHMAN, { x: 540, y: feet(0.95, 1320), s: 0.95, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1, 0), eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1, noQuiver: true });
        endCard(lt, pr, fr, 'शांत या क्रोधी?', 16);
      } });
    cue(st, 'thud'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES};
}
