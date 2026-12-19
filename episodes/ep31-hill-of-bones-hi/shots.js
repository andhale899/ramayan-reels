// HINDI copy of ../ep31-hill-of-bones/shots.js (anchors + on-screen text in Hindi). EP 31: THE HILL OF BONES. One shot per line, placed on the narration's words.
// Look: ash grey + soft green. Signature visual: a pale bone-hill silhouette (no gore), then Sita and Ram by a stream.
// Local: ashSky, boneHill, stream, sword, SAGE2.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const SAGE2 = { ...K.SAGE, skin: '#C99874', stole: '#4E7A52', stoleDark: '#365A3A' };

function ashSky(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#6E7A78'); g.addColorStop(0.6, '#A9B4A6'); g.addColorStop(1, '#CFD8C4');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  FX.glow(o.sunX ?? 800, 600, 380, '#EEF2DC', 0.4);
  ctx.fillStyle = '#7C8A80'; ctx.beginPath(); ctx.moveTo(-100, 1250); ctx.lineTo(200, 950); ctx.lineTo(520, 1150); ctx.lineTo(900, 880); ctx.lineTo(1250, 1250); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#56644F'; ctx.fillRect(-400, 1260, 1900, 1200);
}
function boneHill(x, y, s) {   // pale mound with plain white sticks and round stones; no gore
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-520, 0); ctx.quadraticCurveTo(-200, -420, 0, -440); ctx.quadraticCurveTo(220, -420, 520, 0); ctx.closePath(); ctx.fillStyle = '#E4E0D2'; ctx.fill();
  ctx.lineCap = 'round';
  for (let i = 0; i < 26; i++) {
    const bx = -420 + rnd(i) * 840, by = -rnd(i + 40) * 300 * (1 - Math.abs(bx) / 620), a = (rnd(i + 80) - 0.5) * 2.6, l = 70 + rnd(i + 5) * 70;
    ctx.strokeStyle = i % 2 ? '#F7F4EA' : '#CFC9B6'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(bx - Math.cos(a) * l / 2, by - Math.sin(a) * l / 2); ctx.lineTo(bx + Math.cos(a) * l / 2, by + Math.sin(a) * l / 2); ctx.stroke();
  }
  ctx.restore();
}
function stream(t) {   // quiet stream band in the foreground
  const g = ctx.createLinearGradient(0, 1280, 0, 1500); g.addColorStop(0, '#7FB8C8'); g.addColorStop(1, '#4F8FA8');
  ctx.fillStyle = g; ctx.fillRect(-400, 1330, 1900, 190);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) { const x = ((i * 170 + t * 40) % 1400) - 150; ctx.beginPath(); ctx.moveTo(x, 1380 + (i % 3) * 40); ctx.lineTo(x + 70, 1380 + (i % 3) * 40); ctx.stroke(); }
}
function sword(x, y, rot = 0, s = 1) {   // the sword of the story, point up when rot 0
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = '#DDE4EA'; ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(0, -330); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = '#B98316'; ctx.fillRect(-60, 0, 120, 18); ctx.fillStyle = '#6A4220'; ctx.fillRect(-12, 18, 24, 90);
  ctx.restore();
}
const grey = (a = 0.2) => FX.flash('#5A6A60', a);

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });

  // 0 · HOOK: Sita close-up
  {
    const w = Wd('हथियार', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.16, cam: [540, 790], note: 'HOOK: Sita close-up, serious, big text',
      draw(lt, d, t) {
        ashSky(t); FX.vignette(0.45);
        hero(K.SITA, { x: 540, y: 1530, s: 1.65, t, armR: ARM.chest, eyes: 'n', mouth: lt > w ? 'flat' : 'o', brow: 0.4, look: 0.1 });
        FX.glowText('एक चेतावनी', 540, 300, 140, '#FFF2B0', eob(seg(lt, 0.1, 0.4)), 0);
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(w, 'slam', { gain: 0.6 });
  }
  // 1 · who they are
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 840], note: 'Ram, Sita, Lakshman walk in a green forest',
      draw(lt, d, t) {
        PL.forest(t, { scroll: lt * 60 }); grey(0.08);
        hero(K.RAM, { x: 540, y: feet(0.85, 1400), s: 0.85, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
        hero(K.SITA, { x: 250, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 4 + 1, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
        hero(K.LAKSHMAN, { x: 830, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 4 + 2, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
        FX.pill('निर्वासित राजकुमार राम', 540, 380, 46, '#4E7A52', '#FFFFFF', eob(seg(lt, Wd('राजकुमार', 1) - st, Wd('राजकुमार', 1) - st + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 });
  }
  // 2 · hermits lead them to a pale hill
  {
    const st = cut(2), hi = Wd('पहाड़', 2) - st;
    add({ id: 'S03', at: st, punch: 0.15, pan: [30, 0, -30, 0], zoom: 0.1, cam: [540, 820], note: 'a hermit leads, pale hill appears on the horizon',
      draw(lt, d, t) {
        ashSky(t); const k = eo(seg(lt, 0, 1.2)); boneHill(760, 1260, 0.5 + 0.1 * k); grey(0.1);
        hero(SAGE2, { x: 330, y: feet(0.95, 1400), s: 0.95, t, walk: lt * 4, armR: ARM.point, eyes: 'n', mouth: 'flat', look: 0.8 });
        hero(K.RAM, { x: 130, y: feet(0.8, 1420), s: 0.8, t, walk: lt * 4 + 1, armR: ARM.down, eyes: 'wide', mouth: 'flat', look: 0.6 });
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hi, 'thud', { gain: 0.5 });
  }
  // 3 · hill of bones
  {
    const st = cut(3), bo = Wd('हड्डियों', 3) - st;
    add({ id: 'S04', at: st, punch: 0.25, zoom: 0.2, cam: [540, 800], shake: (lt) => (lt > bo ? 8 * Math.max(0, 1 - (lt - bo) * 3) : 0), note: 'huge pale bone hill fills the frame, BONES text',
      draw(lt, d, t) {
        ashSky(t); FX.vignette(0.5); const k = eob(seg(lt, 0, 0.4)); boneHill(540, 1330, 1.7 * k); grey(0.1);
        FX.glowText('हड्डियाँ', 540, 380, 170, '#FFFFFF', eob(seg(lt, bo, bo + 0.2)), 0);
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + bo, 'thud', { gain: 0.6 });
  }
  // 4 · demons hunted the sages
  {
    const st = cut(4), de = Wd('राक्षस', 4) - st;
    add({ id: 'S05', at: st, punch: 0.15, zoom: 0.14, cam: [540, 820], shake: () => 3, note: 'dark forest, a demon shadow looms over a small praying sage',
      draw(lt, d, t) {
        PL.forest(t, { dark: 1 }); FX.flash('#2A0A1A', 0.25); FX.vignette(0.55);
        K.demonShadow(540, 1000, 1.9, eo(seg(lt, 0, 0.6)), t);
        hero(SAGE2, { x: 540, y: feet(0.6, 1400), s: 0.6, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', brow: 0.7, look: 0.1 });
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + de, 'thud', { gain: 0.6 });
  }
  // 5 · hermits beg
  {
    const st = cut(5), be = Wd('गुहार', 5) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.12, cam: [540, 820], note: 'two hermits plead with folded hands before Ram',
      draw(lt, d, t) {
        ashSky(t, { sunX: 300 }); FX.vignette(0.35); grey(0.08);
        hero(SAGE2, { x: 230, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.beg, headTilt: 0.2, eyes: 'sad', mouth: 'flat', brow: 0.8, look: 0.6 });
        hero({ ...SAGE2, skin: '#BC8B66' }, { x: 470, y: feet(0.85, 1420), s: 0.85, t, armR: ARM.beg, headTilt: 0.15, eyes: 'sad', mouth: 'flat', brow: 0.8, look: 0.6 });
        hero(K.RAM, { x: 850, y: feet(1.0, 1400), s: 1.0, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.4 });
        FX.pill('हमारी रक्षा करो', 400, 400, 54, '#4E7A52', '#FFFFFF', eob(seg(lt, be, be + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 });
  }
  // 6 · Ram gives his word
  {
    const st = cut(6), wo = Wd('वचन', 6) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Ram close-up, bows head, hand on chest, warm glow',
      draw(lt, d, t) {
        ashSky(t); FX.glow(540, 760, 520, '#FFE6A0', 0.4); FX.vignette(0.35);
        hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, headTilt: 0.2 * eo(seg(lt, 0, 0.6)), eyes: 'n', mouth: 'flat', look: 0.1 });
        FX.pill('एक वचन', 540, 330, 56, '#C9961A', '#FFFFFF', eob(seg(lt, wo, wo + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + wo, 'pop', { gain: 0.5 });
  }
  // 7 · by a quiet stream, Sita speaks
  {
    const st = cut(7);
    add({ id: 'S08', at: st, punch: 0.1, pan: [20, 0, -20, 0], zoom: 0.1, cam: [540, 840], note: 'calm stream, Sita and Ram sit side by side',
      draw(lt, d, t) {
        PL.forest(t, {}); stream(t); FX.glow(540, 800, 600, '#EAF5D0', 0.25);
        hero(K.RAM, { x: 740, y: feet(0.9, 1330), s: 0.9, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.5 });
        hero(K.SITA, { x: 340, y: feet(0.9, 1330), s: 0.9, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.5 });
        FX.sparkles(540, 1000, 300, t, 8, '#FFFFFF', 0.4);
      } });
    cue(st, 'sparkle', { dur: 1.5, gain: 0.4 });
  }
  // 8 · a sage kept a sword
  {
    const st = cut(8), sw = Wd('तलवार', 8) - st;
    add({ id: 'S09', at: st, punch: 0.15, zoom: 0.14, cam: [540, 820], note: 'Sita close, a glowing sword floats beside, story bubble',
      draw(lt, d, t) {
        ashSky(t); FX.vignette(0.4);
        hero(K.SITA, { x: 330, y: feet(1.15, 1400), s: 1.15, t, armR: ARM.point, eyes: 'n', mouth: 'o', look: 0.7 });
        const k = eob(seg(lt, sw - 0.1, sw + 0.35)); FX.glow(780, 900, 300 * k, '#FFFFFF', 0.35); sword(780, 1100 - 20 * Math.sin(t * 2), 0.2, 1.5 * k);
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + sw, 'pop', { gain: 0.5 });
  }
  // 9 · he carried it everywhere
  {
    const st = cut(9), ch = Wd('बदल', 9) - st;
    add({ id: 'S10', at: st, punch: 0.1, pan: [-40, 0, 40, 0], zoom: 0.1, cam: [540, 840], note: 'a sage walks with the sword in hand; his mood darkens',
      draw(lt, d, t) {
        const dk = eo(seg(lt, ch - 0.3, ch + 0.8)); PL.forest(t, { scroll: lt * 80, dark: dk > 0.5 ? 1 : 0 }); FX.flash('#3A1A1A', 0.3 * dk);
        hero(SAGE2, { x: 540, y: feet(1.05, 1400), s: 1.05, t, walk: lt * 4, armR: ARM.up, holdR: (x, y) => sword(x, y - 20, 0.1, 0.8), eyes: dk > 0.4 ? 'angry' : 'n', mouth: 'flat', brow: dk > 0.4 ? -1 : 0, look: 0.3 });
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + ch, 'thud', { gain: 0.6 });
  }
  // 10 · quick to anger
  {
    const st = cut(10), an = Wd('गुस्स', 10) - st;
    add({ id: 'S11', at: st, punch: 0.25, zoom: 0.24, cam: [540, 770], shake: (lt) => (lt > an ? 8 : 2), note: 'the sage face close-up, angry, red tint, no peace',
      draw(lt, d, t) {
        ashSky(t); FX.flash('#5A0A10', 0.3); FX.vignette(0.55);
        hero(SAGE2, { x: 540, y: 1560, s: 1.75, t, armR: ARM.down, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1 });
        FX.shockLines(540, 800, 500, clamp((lt - an) * 4) * (1 - clamp((lt - an - 0.4) * 3)), '#FFB347');
      } });
    cue(st, 'slam', { gain: 0.6 });
  }
  // 11 · a weapon makes a person look for a fight
  {
    const st = cut(11), fi = Wd('लड़ाई', 11) - st;
    add({ id: 'S12', at: st, punch: 0.15, zoom: 0.18, cam: [540, 790], note: 'Sita close-up, gentle but firm; bow icon pill',
      draw(lt, d, t) {
        PL.forest(t, {}); stream(t); FX.glow(540, 780, 520, '#FFF4C8', 0.3); FX.vignette(0.35);
        hero(K.SITA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, eyes: 'n', mouth: lt > fi ? 'flat' : 'o', brow: 0.3, look: 0.1 });
        FX.pill('लड़ाई ढूँढता है', 540, 330, 48, '#7A3A3A', '#FFFFFF', eob(seg(lt, fi - 0.2, fi + 0.1)));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + fi, 'pop', { gain: 0.5 });
  }
  // 12 · never strike without cause
  {
    const st = cut(12), ne = Wd('कभी', 12) - st;
    add({ id: 'S13', at: st, punch: 0.1, zoom: 0.16, cam: [540, 820], note: 'Sita gently touches Ram\'s bow arm; Ram listens',
      draw(lt, d, t) {
        PL.forest(t, {}); stream(t); FX.vignette(0.35);
        hero(K.SITA, { x: 310, y: feet(1.05, 1330), s: 1.05, t, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.6 });
        hero(K.RAM, { x: 780, y: feet(1.05, 1330), s: 1.05, t, flip: true, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.2, 0), eyes: 'n', mouth: 'flat', look: -0.5, noQuiver: false });
        FX.pill('बिना कारण कभी नहीं', 540, 420, 46, '#4E7A52', '#FFFFFF', eob(seg(lt, ne, ne + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 });
  }
  // 13 · Ram smiles
  {
    const st = cut(13), sm = Wd('मुस्कुराए', 13) - st;
    add({ id: 'S14', at: st, punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Ram close-up, warm smile',
      draw(lt, d, t) {
        ashSky(t); FX.glow(540, 760, 560, '#FFE6A0', 0.45); FX.vignette(0.3);
        hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: lt > sm ? 'smile' : 'flat', look: 0.1 });
        FX.sparkles(540, 800, 300, t, 10, '#FFE08A', eo(seg(lt, sm, sm + 0.4)));
      } });
    cue(st, 'sparkle', { dur: 1.5, gain: 0.4 });
  }
  // 14 · a promise is a duty
  {
    const st = cut(14), du = Wd('कर्तव्य', 14) - st;
    add({ id: 'S15', at: st, punch: 0.15, zoom: 0.14, cam: [540, 820], note: 'Ram stands firm with hand raised, bone hill behind',
      draw(lt, d, t) {
        ashSky(t); boneHill(300, 1290, 0.7); grey(0.1); FX.vignette(0.35);
        hero(K.RAM, { x: 700, y: feet(1.2, 1400), s: 1.2, t, flip: true, armR: ARM.up, eyes: 'n', mouth: 'flat', look: -0.3 });
        FX.pill('यह भी कर्तव्य', 700, 360, 56, '#C9961A', '#FFFFFF', eob(seg(lt, du, du + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + du, 'pop', { gain: 0.5 });
  }
  // 15 · ten years pass
  {
    const st = cut(15), te = Wd('दस', 15) - st;
    add({ id: 'S16', at: st, punch: 0.1, pan: [-50, 0, 50, 0], zoom: 0.1, cam: [540, 840], note: 'the three walk through seasons of forest; 10 YEARS pill',
      draw(lt, d, t) {
        PL.forest(t, { scroll: lt * 120 }); grey(0.06);
        hero(K.RAM, { x: 540, y: feet(0.85, 1400), s: 0.85, t, walk: lt * 5, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
        hero(K.SITA, { x: 250, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 5 + 1, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
        hero(K.LAKSHMAN, { x: 830, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 5 + 2, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
        FX.pill('दस साल', 540, 380, 70, '#4E7A52', '#FFFFFF', eob(seg(lt, te, te + 0.2)));
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.4 });
  }
  // 16 · a sage who swallowed a demon
  {
    const st = cut(16), sw = Wd('निगल', 16) - st;
    add({ id: 'S17', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'mysterious sage silhouette in warm mist, tiny demon shadow beside',
      draw(lt, d, t) {
        ashSky(t); FX.flash('#D9A441', 0.2); FX.glow(540, 760, 560, '#FFD890', 0.4); FX.vignette(0.45);
        K.demonShadow(220, 1100, 0.9, 0.6, t);
        hero(K.SAGE, { x: 600, y: feet(1.2, 1400), s: 1.2, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.2 });
        FX.pill('??? वह ऋषि', 540, 330, 54, '#A8501C', '#FFFFFF', eob(seg(lt, sw - 0.3, sw)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sw, 'pop', { gain: 0.5 });
  }
  // 17 · calm end card
  {
    const st = cut(17), fo = Wd('फ़ॉलो', 17) - st;
    add({ id: 'S18', at: st, punch: 0, zoom: 0.08, cam: [540, 820], note: 'calm end card: Ram and Sita by the stream, slow fade, FOLLOW pill',
      draw(lt, d, t) {
        PL.forest(t, {}); stream(t); FX.glow(540, 800, 600, '#FFE6A0', 0.3); FX.vignette(0.4);
        hero(K.RAM, { x: 700, y: feet(0.9, 1330), s: 0.9, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.4 });
        hero(K.SITA, { x: 360, y: feet(0.9, 1330), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.4 });
        FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#4E7A52', '#FFFFFF', eo(seg(lt, fo + 0.3, fo + 0.9)));
        FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.3 });
  }
  return { shots: S, cues: CUES };
}
