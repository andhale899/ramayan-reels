// HINDI copy of ../ep13-manthara/shots.js (anchors + on-screen text in Hindi). EP 13: MANTHARA POISONS KAIKEYI. One shot per cut, placed on the narration's words.
// Look: marigold festival lamps and flags that sink into bruised purple shadow as Manthara whispers. Local props: lamp, flagString, roofCity, necklace, shadowCreep, angerRoom.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// ---- local props / places ----
function lamp(x, y, s, t, a = 1) {   // clay diya with a flame
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  FX.glow(0, -20, 70, '#FFB347', 0.5);
  ctx.beginPath(); ctx.ellipse(0, 0, 36, 16, 0, 0, Math.PI); ctx.fillStyle = '#B8582A'; ctx.fill();
  const f = 1 + Math.sin(t * 9 + x) * 0.12; ctx.beginPath(); ctx.moveTo(-10, -4); ctx.quadraticCurveTo(0, -60 * f, 10, -4); ctx.fillStyle = '#FFD43B'; ctx.fill();
  ctx.restore();
}
function flagString(x0, x1, y, t, n = 7, dark = 0) {   // line of bunting
  ctx.save(); ctx.strokeStyle = '#7A4A1A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo((x0 + x1) / 2, y + 90, x1, y); ctx.stroke();
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = lerp(x0, x1, u), yy = y + 90 * 2 * u * (1 - u) * 0.9 + Math.sin(t * 3 + i) * 4; ctx.beginPath(); ctx.moveTo(x - 24, yy); ctx.lineTo(x + 24, yy); ctx.lineTo(x, yy + 70); ctx.closePath(); ctx.fillStyle = dark > 0.5 ? (i % 2 ? '#3A2A4E' : '#4E3A64') : (i % 2 ? '#E8742C' : '#F2B632'); ctx.fill(); }
  ctx.restore();
}
function roofCity(t, o = {}) {   // dusk Ayodhya seen from a roof. o.dark 0..1 shadow creep
  const dk = o.dark || 0, g = ctx.createLinearGradient(0, -300, 0, 1300);
  g.addColorStop(0, dk > 0.5 ? '#2A1A42' : '#7A3A5A'); g.addColorStop(0.6, dk > 0.5 ? '#4A2A5A' : '#F08A3A'); g.addColorStop(1, dk > 0.5 ? '#3A2A4E' : '#F6C27A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  for (const [x, y, r] of [[160, 740, 120], [540, 640, 170], [900, 740, 120]]) { ctx.fillStyle = dk > 0.5 ? '#2E2244' : '#E8C48E'; ctx.fillRect(x - r, y, r * 2, 600); ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.fillStyle = dk > 0.5 ? '#4A3A64' : '#F2B632'; ctx.fill(); }
  for (let i = 0; i < 28; i++) lamp(30 + (i % 14) * 76, 1000 + Math.floor(i / 14) * 90 + (i % 3) * 18, 0.5, t, 1 - dk);
  flagString(-40, 560, 560, t, 7, dk); flagString(520, 1120, 600, t, 7, dk);
  ctx.fillStyle = dk > 0.5 ? '#1E1630' : '#8A5A3A'; ctx.fillRect(-400, 1240, 1900, 1200); ctx.fillStyle = dk > 0.5 ? '#2E2244' : '#B07A4A'; ctx.fillRect(-400, 1240, 1900, 24);
}
function shadowCreep(k, t) {   // bruised purple rolling in from the edges
  if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.85 * k;
  for (let i = 0; i < 9; i++) { const x = i * 150 - 60 + Math.sin(t * 1.3 + i) * 30, r = 260 * k + 80; ctx.beginPath(); ctx.arc(x, 360 + (i % 3) * 420, r, 0, TAU); ctx.fillStyle = '#2A1A42'; ctx.fill(); }
  ctx.restore();
}
function necklace(x, y, s = 1, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); FX.glow(0, 0, 150, '#FFE08A', 0.4);
  ctx.lineWidth = 12; ctx.strokeStyle = '#F2B632'; ctx.beginPath(); ctx.arc(0, 0, 90, 0.1, Math.PI - 0.1); ctx.stroke();
  for (let i = 0; i < 7; i++) { const a = 0.25 + i * 0.4; ctx.beginPath(); ctx.arc(Math.cos(a) * 90, Math.sin(a) * 90, i === 3 ? 22 : 13, 0, TAU); ctx.fillStyle = i === 3 ? '#C8202E' : '#2F8FC0'; ctx.fill(); }
  ctx.restore();
}
function angerRoom(t) {
  PL.palaceChamber(t, { night: true }); FX.flash('#1A0A2A', 0.55);
  ctx.fillStyle = '#3A1E3A'; ctx.fillRect(-400, 1230, 1900, 1200);
}
function endCard(lt, pr, fr, q, n) {   // comment-question pill above PART n, then FOLLOW pill
  const k = eob(seg(lt, pr, pr + 0.2));
  FX.pill(q, 540, 330, 40, '#7A2A8A', '#FFFFFF', eob(seg(lt, 0.15, 0.4)));
  if (k > 0) { bigText('भाग ' + n, 540, 480, 120, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Manthara face close-up, hook text
  {
    const tw = Wd('चौदह', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 760], shake: (lt) => (lt > tw ? 8 * Math.max(0, 1 - (lt - tw) * 3) : 0), note: 'HOOK: Manthara face close-up, sly, purple shadow behind, big hook text',
      draw(lt, d, t) {
        roofCity(t, { dark: 1 }); shadowCreep(0.7, t); FX.vignette(0.55);
        K.hero(K.MANTHARA, { x: 540, y: 1520, s: 1.7, t, armR: ARM.chest, eyes: 'angry', mouth: 'grin', brow: -0.7, look: 0.2 });
        bigText('एक फुसफुसाहट', 540, 330, 96, '#FFFFFF', 0, eob(seg(lt, 0.1, 0.3)));
        bigText('राम के चौदह साल गए', 540, 440, 70, '#FFB347', 0, eob(seg(lt, tw - 0.5, tw - 0.3)));
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(tw, 'slam', { gain: 0.8 });
  }
  // 2 · good news: Ram smiling, glow
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.1, zoom: 0.16, cam: [540, 780], note: 'Ram close-up, warm marigold glow, happy',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.glow(540, 760, 600, '#FFE08A', 0.5);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.4, kid: 0.1, t, armR: ARM.chest, mouth: 'smile', look: 0.1, noQuiver: true });
        FX.sparkles(540, 760, 420, lt, 16);
      } });
    cue(st, 'sparkle', { dur: 1.5, gain: 0.7 });
  }
  // 3 · Dasharatha announces, coronation tomorrow
  {
    const st = cut(2), tm = Wd('कल', 2) - st;
    add({ id: 'S03', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Dasharatha on the throne raises a hand; TOMORROW pill',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.glow(540, 700, 600, '#FFE08A', 0.35);
        K.hero(K.KING_DASHARATHA_OLD, { x: 540, y: feet(1.15, 1300), s: 1.15, t, armR: ARM.bless, mouth: 'smile', look: 0.1 });
        FX.pill('कल', 540, 300, 60, '#E8742C', '#FFFFFF', eob(seg(lt, tm, tm + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tm, 'pop');
  }
  // 4 · city lit, flags
  {
    const st = cut(3);
    add({ id: 'S04', at: st, punch: 0.1, pan: [-40, 0, 40, 0], zoom: 0.1, cam: [540, 820], note: 'Ayodhya street at dusk, lamps in rows, flags, citizens celebrating',
      draw(lt, d, t) {
        roofCity(t, { dark: 0 }); FX.glow(540, 900, 700, '#FFB347', 0.3);
        K.hero(K.SUMITRA, { x: 250, y: feet(0.6, 1330), s: 0.6, t, armR: ARM.wave, mouth: 'smile' });
        K.hero(K.HUNTER, { x: 800, y: feet(0.62, 1330), s: 0.62, t, flip: true, armR: ARM.wave, mouth: 'smile' });
        FX.sparkles(540, 800, 520, lt, 22);
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.7 }); cue(st + 0.5, 'whoosh', { gain: 0.3 });
  }
  // 5 · Manthara on the roof, watching
  {
    const st = cut(4), mn = Wd('मंथरा', 4) - st;
    add({ id: 'S05', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'Manthara on a rooftop, small against glowing city, frowning; name pill',
      draw(lt, d, t) {
        roofCity(t, { dark: 0 }); FX.vignette(0.45);
        K.hero(K.MANTHARA, { x: 380, y: feet(1.0, 1330), s: 1.0, t, armR: ARM.hip, eyes: 'angry', mouth: 'frown', brow: -0.7, look: 0.8 });
        FX.pill('मंथरा', 380, 380, 56, '#6B4A2A', '#FFFFFF', eob(seg(lt, mn, mn + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + mn, 'thud');
  }
  // 6 · she ran to Kaikeyi
  {
    const st = cut(5);
    add({ id: 'S06', at: st, punch: 0.15, pan: [-60, 0, 60, 0], zoom: 0.1, cam: [540, 820], shake: () => 3, note: 'Manthara hurries down the palace hall toward Kaikeyi',
      draw(lt, d, t) {
        PL.palaceChamber(t, {});
        const u = eio(seg(lt, 0, d));
        K.hero(K.KAIKEYI, { x: 800, y: feet(0.9, 1320), s: 0.9, t, flip: true, armR: ARM.down, mouth: 'smile', look: -0.4 });
        K.hero(K.MANTHARA, { x: lerp(100, 480, u), y: feet(0.9, 1320), s: 0.9, t, walk: lt * 9, armR: ARM.down, eyes: 'angry', mouth: 'o', look: 0.9 });
      } });
    cue(st, 'whoosh', { dur: 1.8, gain: 0.5 });
  }
  // 7 · Kaikeyi delighted, necklace
  {
    const st = cut(6), nk = Wd('हार', 6) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Kaikeyi beaming close-up, golden necklace glinting and offered',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.glow(540, 760, 600, '#FFE08A', 0.4);
        K.hero(K.KAIKEYI, { x: 540, y: 1500, s: 1.45, t, armR: ARM.reach, mouth: 'smile', look: 0.1 });
        const k = eob(seg(lt, nk - 0.1, nk + 0.3)); if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k); necklace(820, 1040 - 30 * k, 1.0 * k, 0.2); ctx.restore(); }
        FX.sparkles(820, 1000, 240, lt, 12);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + nk, 'sparkle', { dur: 1.2 });
  }
  // 8 · Manthara throws it down
  {
    const st = cut(7), th = Wd('फेंक', 7) - st;
    add({ id: 'S08', at: st, punch: 0.25, zoom: 0.22, cam: [540, 780], shake: (lt) => (lt > th + 0.5 ? 10 * Math.max(0, 1 - (lt - th - 0.5) * 3) : 0), note: 'Manthara close-up flings the necklace to the floor; it bounces',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.flash('#2A1A42', 0.3 * eo(seg(lt, th, d))); FX.vignette(0.5);
        K.hero(K.MANTHARA, { x: 540, y: 1500, s: 1.5, t, armR: ARM.point, eyes: 'angry', mouth: 'frown', brow: -0.8, look: 0.2 });
        const u = seg(lt, th, th + 0.55), y = lerp(900, 1290, u * u), bn = lt > th + 0.55 ? -Math.abs(Math.sin((lt - th - 0.55) * 7)) * 60 * Math.max(0, 1 - (lt - th - 0.55)) : 0;
        necklace(lerp(780, 860, u), y + bn, 0.8, u * 6);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + th + 0.55, 'tock', { gain: 0.8 });
  }
  // 9 · Fool! Bharat servant (shadow creeping, flags sink)
  {
    const st = cut(8), br = Wd('भरत', 8) - st, sv = Wd('दास', 8) - st;
    add({ id: 'S09', at: st, punch: 0.2, zoom: 0.18, cam: [540, 780], note: 'Manthara whispers close to Kaikeyi, shadow creeps in; BHARAT pill then SERVANT',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); shadowCreep(eo(seg(lt, 0.2, sv)), t); FX.vignette(0.45);
        K.hero(K.KAIKEYI, { x: 250, y: feet(1.0, 1320), s: 1.0, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', brow: 0.7, look: 0.8 });
        K.hero(K.MANTHARA, { x: 800, y: feet(1.0, 1320), s: 1.0, t, flip: true, armR: ARM.point, eyes: 'angry', mouth: 'grin', brow: -0.8, look: -0.8 });
        FX.pill('भरत', 540, 330, 56, '#2F8A5A', '#FFFFFF', eob(seg(lt, br, br + 0.2)));
        FX.pill('दास', 540, 470, 56, '#7A2A8A', '#FFFFFF', eob(seg(lt, sv, sv + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + br, 'pop'); cue(st + sv, 'thud', { gain: 0.8 });
  }
  // 10 · serve Kausalya for life
  {
    const st = cut(9), kw = Wd('कौशल्या', 9) - st;
    add({ id: 'S10', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Kaikeyi close-up, fear dawning; Kausalya shown glowing small behind as a throne vision',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); shadowCreep(0.7, t); FX.vignette(0.55);
        K.hero(K.KAIKEYI, { x: 400, y: 1500, s: 1.5, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', brow: 0.8, look: 0.9 });
        const k = eob(seg(lt, kw, kw + 0.3)); ctx.save(); ctx.globalAlpha = 0.9 * clamp(k); FX.glow(860, 880, 300, '#FFE08A', 0.4); K.hero(K.KAUSALYA, { x: 860, y: feet(0.55, 1200), s: 0.55, t, armR: ARM.bless, mouth: 'smile' }); ctx.restore();
        FX.pill('कौशल्या', 860, 560, 40, '#E8A12E', '#FFFFFF', k);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + kw, 'pop');
  }
  // 11 · Kaikeyi's smile dies (extreme close-up, smile turns to frown)
  {
    const st = cut(10), dy = Wd('मर', 10) - st;
    add({ id: 'S11', at: st, punch: 0.3, zoom: 0.3, cam: [540, 760], note: 'Kaikeyi extreme close-up: smile falls to a hard frown, light dims',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.flash('#2A1A42', 0.5 * eo(seg(lt, 0.2, dy))); FX.vignette(0.55);
        K.hero(K.KAIKEYI, { x: 540, y: 1560, s: 1.9, t, armR: ARM.down, eyes: lt > dy - 0.4 ? 'angry' : 'n', mouth: lt > dy - 0.6 ? 'frown' : 'smile', brow: lt > dy - 0.4 ? -0.8 : 0, look: 0.1 });
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + dy, 'thud', { gain: 0.9 });
  }
  // 12 · joy of Ayodhya turns to shadow: lamps go out
  {
    const st = cut(11), sh = Wd('अंधेरा', 11) - st;
    add({ id: 'S12', at: st, punch: 0.1, zoom: 0.12, cam: [540, 820], note: 'the city of lamps and flags goes dark: roofCity fades dark, lamps snuff out',
      draw(lt, d, t) {
        const k = eio(seg(lt, 0.3, sh + 0.3));
        roofCity(t, { dark: 0 }); ctx.save(); ctx.globalAlpha = clamp(k * 1.2); roofCity(t, { dark: 1 }); ctx.restore(); shadowCreep(k, t); FX.vignette(0.5);
        ctx.save(); ctx.globalAlpha = k; FX.silhouette(() => K.hero(K.MANTHARA, { x: 540, y: feet(1.1, 1330), s: 1.1, t, armR: ARM.point }), '#12081E', 0.9); ctx.restore();
        ctx.save(); ctx.globalAlpha = k; FX.glow(500, 830, 40, '#FF4A4A', 0.8); FX.glow(580, 830, 40, '#FF4A4A', 0.8); ctx.restore();
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.6 }); cue(st + sh, 'thud', { gain: 0.7 });
  }
  // 13 · tears off jewels, floor of the anger room
  {
    const st = cut(12), tr = Wd('उतार', 12) - st, fl = Wd('ज़मीन', 12) - st;
    add({ id: 'S13', at: st, punch: 0.2, zoom: 0.16, cam: [540, 800], shake: (lt) => (lt > tr ? 6 * Math.max(0, 1 - (lt - tr) * 2) : 0), note: 'dark anger room; Kaikeyi flings jewels off, then lies on the bare floor',
      draw(lt, d, t) {
        angerRoom(t);
        const lie = eio(seg(lt, fl - 0.2, fl + 0.5));
        ctx.save(); ctx.translate(540, 1280); ctx.rotate(lie * 1.45); ctx.translate(-540, -1280);
        K.hero(K.KAIKEYI, { x: 540, y: feet(1.0, 1290), s: 1.0, t, armR: lt < fl ? ARM.up : ARM.down, eyes: 'angry', mouth: 'frown', brow: -0.8, look: 0.2 });
        ctx.restore();
        for (let i = 0; i < 6; i++) { const u = seg(lt, tr + i * 0.06, tr + 0.7 + i * 0.06); if (u > 0 && u < 1.0 || u >= 1) necklace(540 + (i - 2.5) * 150 * eo(u), lerp(900, 1280, u * u), 0.35, i + u * 4); }
        FX.vignette(0.5);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tr, 'slam', { gain: 0.6 }); cue(st + fl, 'thud');
  }
  // 14 · PART 14 end card
  {
    const st = at('आगे', 13), pr = Wd('आगे', 13) - st, fr = Wd('फ़ॉलो', 13) - st;
    add({ id: 'S14', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Kaikeyi cold glare in dark room; question pill + PART 14 + FOLLOW',
      draw(lt, d, t) {
        angerRoom(t); FX.vignette(0.65);
        K.hero(K.KAIKEYI, { x: 540, y: feet(0.95, 1320), s: 0.95, t, armR: ARM.chest, eyes: 'angry', mouth: 'frown', brow: -0.8, look: 0.2 });
        endCard(lt, pr, fr, 'मंथरा या कैकेयी?', 14);
      } });
    cue(st, 'thud'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
