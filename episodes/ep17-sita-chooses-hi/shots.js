// HINDI copy of ../ep17-sita-chooses/shots.js (anchors + on-screen text in Hindi). EP 17: SITA CHOOSES THE FOREST. One shot per cut, placed on the narration's words.
// Look: forest green + saffron; Sita walks ahead into a glowing forest path while the palace fades behind her.
// Local props: glowPath (forest with light), fadingPalace, coins, TRIJATA config, staffProp.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

const QUESTION = 'रुकें या जाएँ?';
const RAM = K.PRINCE_RAM, LAK = { ...K.PRINCE_LAKSHMAN, quiver: false };
const SITA = K.BRIDE_SITA;
const TRIJATA = { ...K.SAGE, skin: '#B88A64', shade: '#9A6F4C', lower: '#EFE6CF', lowerDark: '#CFC4A8', top: '#EFE6CF', stole: '#B8A070', stoleDark: '#8F7A50', hairCol: '#EDEAE4', beard: '#EDEAE4' };

function glowPath(t, o = {}) {   // forest with a saffron light at the end of the path
  PL.forest(t, { scroll: o.scroll || 0 });
  const k = o.k ?? 1;
  FX.glow(540, 1000, 700, '#FFC864', 0.45 * k); FX.glow(540, 1100, 300, '#FFF1C8', 0.5 * k);
  ctx.save(); ctx.globalAlpha = 0.55 * k; ctx.fillStyle = '#F2C27A'; ctx.beginPath(); ctx.moveTo(500, 1260); ctx.lineTo(580, 1260); ctx.lineTo(1100, 2000); ctx.lineTo(-20, 2000); ctx.closePath(); ctx.fill(); ctx.restore();
}
function coins(x, y, r, lt, n = 18) {
  for (let i = 0; i < n; i++) { const u = (lt * 0.7 + i / n) % 1, a = i * 2.4; const cx = x + Math.cos(a) * r * u, cy = y - Math.sin(u * Math.PI) * 220 + u * 260 + Math.sin(a) * 40; ctx.beginPath(); ctx.arc(cx, cy, 20, 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#B98316'; ctx.stroke(); }
}
function staffProp(x, y, rot = 0, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = '#6A4220'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(0, -240); ctx.stroke(); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Sita face close-up, defiant
  {
    const no = Wd('नहीं', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.2, cam: [540, 760], shake: (lt) => (lt > no ? 8 * Math.max(0, 1 - (lt - no) * 3) : 0), note: 'HOOK: Sita face fills screen, chin up, big text "STAY? NO."',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.flash('#2A0A10', 0.3); FX.vignette(0.5);
        K.hero(SITA, { x: 540, y: 1680, s: 1.65, t, armR: ARM.down, eyes: 'angry', mouth: 'flat', brow: -0.6, look: 0.0 });
        bigText('राम ने कहा, रुको।', 540, 290, 84, '#FFD43B', -0.03, eob(seg(lt, 0.05, 0.3)));
        bigText('सीता ने कहा, नहीं।', 540, 430, 104, '#7DE08A', 0.03, eob(seg(lt, no - 0.4, no - 0.15)));
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(no, 'slam', { gain: 0.8 });
  }
  // 2 · Ram finds Sita
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.12, pan: [-30, 0, 30, 0], zoom: 0.12, cam: [540, 820], note: 'Ram and Sita two-shot in the chamber, he speaks gently; STAY pill',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.vignette(0.35);
        K.hero(RAM, { x: 280, y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, armR: ARM.reach, eyes: 'sad', mouth: 'flat', look: 0.6, noQuiver: true });
        K.hero(SITA, { x: 810, y: feet(0.95, 1330), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.5 });
        FX.pill('यहीं रहो', 280, 420, 50, '#C9561C', '#FFFFFF', eob(seg(lt, Wd('यहीं', 1) - st, Wd('यहीं', 1) - st + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 3 · serve my mother, forest is hard
  {
    const st = cut(2), fh = Wd('कठिन', 2) - st;
    add({ id: 'S03', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Ram close-up, concerned; behind him a dark thorny forest flickers in on "hard"',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); const k = eo(seg(lt, fh - 0.3, fh + 0.2)); ctx.save(); ctx.globalAlpha = 0.5 * k; PL.forest(t, { dark: 1 }); ctx.restore(); FX.vignette(0.4);
        K.hero(RAM, { x: 540, y: 1520, s: 1.5, kid: 0.1, t, armR: ARM.chest, eyes: 'sad', mouth: 'flat', look: 0.1, noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + fh, 'thud', { gain: 0.6 });
  }
  // 4 · Sita's eyes flashed
  {
    const st = cut(3), fl = Wd('चमक', 3) - st;
    add({ id: 'S04', at: st, punch: 0.25, zoom: 0.28, cam: [540, 760], shake: (lt) => (lt > fl ? 8 * Math.max(0, 1 - (lt - fl) * 3) : 0), note: 'extreme close-up Sita eyes, golden flash',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.glow(540, 760, 600 * eo(seg(lt, fl - 0.2, fl + 0.3)), '#FFD43B', 0.45); FX.vignette(0.5);
        K.hero(SITA, { x: 540, y: 1580, s: 2.0, t, armR: ARM.down, eyes: 'angry', mouth: 'flat', brow: -0.8, look: 0.2 });
        FX.shockLines(540, 780, 540, clamp((lt - fl) * 4) * (1 - clamp((lt - fl - 0.4) * 3)), '#FFE08A');
      } });
    cue(st, 'slam', { gain: 0.6 }); cue(st + fl, 'zip');
  }
  // 5 · a wife's place is beside her husband
  {
    const st = cut(4), bs = Wd('साथ', 4) - st;
    add({ id: 'S05', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Sita steps beside Ram, takes her place at his side; BESIDE HIM pill',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.glow(540, 800, 600, '#FFE08A', 0.3); FX.vignette(0.35);
        const k = eo(seg(lt, bs - 0.3, bs + 0.5));
        K.hero(RAM, { x: 650, y: feet(1.0, 1330), s: 1.0, kid: 0.1, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.3, noQuiver: true });
        K.hero(SITA, { x: lerp(180, 360, k), y: feet(1.0, 1330), s: 1.0, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.6 });
        FX.pill('पति के साथ', 540, 380, 46, '#C8202E', '#FFFFFF', eob(seg(lt, bs, bs + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bs, 'pop');
  }
  // 6 · forest with you beats a palace without you
  {
    const st = cut(5), fo = Wd('वन', 5) - st, pa = Wd('महल', 5) - st;
    add({ id: 'S06', at: st, punch: 0.15, zoom: 0.18, cam: [540, 780], note: 'Sita close; behind her a bright glowing forest wins over a grey palace wall',
      draw(lt, d, t) {
        const k = eo(seg(lt, fo - 0.1, fo + 0.5));
        PL.palaceChamber(t, {}); FX.flash('#808080', 0.4 * (1 - k) + 0.1); ctx.save(); ctx.globalAlpha = k; glowPath(t, { scroll: lt * 30 }); ctx.restore(); FX.vignette(0.35);
        K.hero(SITA, { x: 540, y: 1520, s: 1.5, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1 });
        FX.pill('आपके साथ वन', 540, 300, 44, '#2F7A4B', '#FFFFFF', eob(seg(lt, fo, fo + 0.2)));
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.5 }); cue(st + pa, 'tock');
  }
  // 7 · Ram still said no
  {
    const st = cut(6), no = Wd('मना', 6) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Ram close-up, firm head turn away',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true }); FX.vignette(0.45);
        K.hero(RAM, { x: 540, y: 1520, s: 1.5, kid: 0.1, t, armR: ARM.down, headTilt: -0.2 * eo(seg(lt, no - 0.2, no + 0.3)), eyes: 'sad', mouth: 'frown', look: -0.6 * eo(seg(lt, no - 0.2, no + 0.3)), noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + no, 'thud', { gain: 0.7 });
  }
  // 8 · she walked ahead: glowing forest path, palace fading
  {
    const st = cut(7);
    add({ id: 'S08', at: st, punch: 0.1, zoom: 0.1, cam: [540, 860], note: 'Sita walks ahead down a glowing forest path, Ram a few steps behind; the palace fades to a ghost on the left',
      draw(lt, d, t) {
        const k = eio(seg(lt, 0, d));
        glowPath(t, { scroll: lt * 120 });
        ctx.save(); ctx.globalAlpha = 0.5 * (1 - k); ctx.translate(120, 760); ctx.scale(0.5, 0.5); PL.ayodhya(t, {}); ctx.restore();
        FX.vignette(0.3);
        K.hero(RAM, { x: 620, y: feet(0.72, 1380), s: 0.72, kid: 0.1, t, walk: lt * 6, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: true });
        K.hero(SITA, { x: 480, y: feet(lerp(0.9, 0.62, k), 1330), s: lerp(0.9, 0.62, k), t, walk: lt * 6 + 1, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.1 });
        FX.sparkles(540, 1000, 460, lt, 18);
      } });
    cue(st, 'slide', { gain: 0.4 }); cue(st + 0.5, 'sparkle', { dur: 1.8, gain: 0.5 });
  }
  // 9 · Lakshman begs to come
  {
    const st = cut(8), bg = Wd('विनती', 8) - st;
    add({ id: 'S09', at: st, punch: 0.12, zoom: 0.18, cam: [540, 800], note: 'Lakshman close, folded hands, eager; Ram looks on',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.vignette(0.4);
        K.hero(RAM, { x: 830, y: feet(0.8, 1330), s: 0.8, kid: 0.1, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.5, noQuiver: true });
        K.hero(LAK, { x: 360, y: 1500, s: 1.3, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.25 * eo(seg(lt, bg - 0.1, bg + 0.4)), eyes: 'sad', mouth: 'frown', brow: 0.6, look: 0.5, noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 10 · I will serve you both
  {
    const st = cut(9), sv = Wd('सेवा', 9) - st;
    add({ id: 'S10', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Lakshman close-up, steady and loyal, golden glow; SERVE pill',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.glow(540, 780, 520, '#FFE08A', 0.35); FX.vignette(0.4);
        K.hero(LAK, { x: 540, y: 1520, s: 1.55, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        FX.pill('मैं सेवा करूँगा', 540, 320, 54, '#E8742C', '#FFFFFF', eob(seg(lt, sv, sv + 0.2)));
      } });
    cue(st + sv, 'pop');
  }
  // 11 · Ram agreed
  {
    const st = cut(10);
    add({ id: 'S11', at: st, punch: 0.12, zoom: 0.14, cam: [540, 800], note: 'Ram nods and smiles, Sita and Lakshman beside him; three together',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.glow(540, 780, 700, '#FFE08A', 0.35);
        K.hero(LAK, { x: 190, y: feet(0.82, 1340), s: 0.82, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.5, noQuiver: true });
        K.hero(SITA, { x: 890, y: feet(0.82, 1340), s: 0.82, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: -0.5 });
        K.hero(RAM, { x: 540, y: feet(1.0, 1340), s: 1.0, kid: 0.1, t, armR: ARM.reach, headTilt: 0.12 * Math.sin(lt * 5) * clamp(1 - lt * 2), eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        FX.sparkles(540, 740, 460, lt, 16);
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.6 });
  }
  // 12 · send this to someone who would follow you anywhere
  {
    const st = cut(11), sd = Wd('भेजिए', 11) - st;
    add({ id: 'S12', at: st, punch: 0.12, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 840], note: 'three walk away down the glowing path: Sita, Ram, Lakshman; SEND THIS pill',
      draw(lt, d, t) {
        glowPath(t, { scroll: lt * 140 }); FX.vignette(0.3);
        K.hero(LAK, { x: 760, y: feet(0.68, 1380), s: 0.68, t, walk: lt * 6 + 2, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        K.hero(RAM, { x: 580, y: feet(0.68, 1380), s: 0.68, kid: 0.1, t, walk: lt * 6 + 1, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        K.hero(SITA, { x: 400, y: feet(0.68, 1380), s: 0.68, t, walk: lt * 6, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.1 });
        FX.pill('ये भेजिए उसे', 540, 380, 50, '#2F7A4B', '#FFFFFF', eob(seg(lt, sd, sd + 0.25)));
        FX.pill('जो हर जगह साथ चले', 540, 500, 42, '#E8742C', '#FFFFFF', eob(seg(lt, sd + 0.3, sd + 0.55)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sd, 'pop');
  }
  // 13 · giving away everything
  {
    const st = cut(12);
    add({ id: 'S13', at: st, punch: 0.12, zoom: 0.14, cam: [540, 800], note: 'Ram pours gold coins and cows\' worth of wealth to waiting hands; coins fall in a golden shower',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.glow(540, 780, 700, '#FFE08A', 0.4);
        K.hero(RAM, { x: 540, y: feet(1.0, 1330), s: 1.0, kid: 0.1, t, armR: ARM.reach, armL: [1.0, 0.4], eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        coins(540, 700, 440, lt, 20); FX.sparkles(540, 700, 440, lt, 18);
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.7 });
  }
  // 14 · END CARD: poor old man throws his stick
  {
    const st = cut(13), pr = Wd('आगे', 13) - st, fr = Wd('फ़ॉलो', 13) - st, th = Wd('फेंकी', 13) - st;
    add({ id: 'S14', at: st, punch: 0.2, zoom: 0.18, cam: [540, 800], note: 'old poor Trijata with his stick on the Sarayu bank; stick spins away on "threw"; question pill, PART 18, FOLLOW pill',
      draw(lt, d, t) {
        PL.ayodhya(t, {}); FX.flash('#201408', 0.35); FX.vignette(0.5);
        const f = eo(seg(lt, th, th + 0.8));
        K.hero(TRIJATA, { x: 400, y: feet(1.0, 1330), s: 1.0, t, armR: f > 0 ? ARM.up : ARM.down, holdR: f > 0 ? null : (x, y) => staffProp(x, y - 40, 0.05, 0.9), eyes: 'n', mouth: 'o', look: 0.6 });
        if (f > 0) staffProp(lerp(560, 1100, f), lerp(700, 380, f) , f * 8, 0.8);
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { FX.pill(QUESTION, 540, 300, 38, '#2F7A4B', '#FFFFFF', k); bigText('भाग १८', 540, 450, 110, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'thud'); cue(st + th, 'zip'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
