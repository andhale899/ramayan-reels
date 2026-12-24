// HINDI copy of ../ep23-bharat-returns/shots.js (anchors + on-screen text in Hindi). EP 23: BHARAT RETURNS. One shot per cut, placed on the narration words.
// Look: mourning grey + white, silent empty streets. Signature visual: racing riders, then Ayodhya with every lamp dark.
// Local: horse, grey(), darkLamps, crownProp.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const MOURN = '#8E98A6';
const BHARAT_W = { ...K.BHARAT, lower: '#E8E8EC', lowerDark: '#B8BCC6', stole: '#C8CCD4', stoleDark: '#9AA0AC' };   // mourning white
const grey = (a = 0.45) => FX.flash(MOURN, a);

function horse(x, y, s, t, col = '#6B4A2A', rider = null) {   // y = hoof line, facing right
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const g = Math.sin(t * 14);
  ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 26;
  for (const [lx, ph] of [[-120, 0], [-80, 2], [90, 1], [130, 3]]) { ctx.beginPath(); ctx.moveTo(lx, -190); ctx.lineTo(lx + 40 * Math.sin(t * 14 + ph), -20 - 20 * Math.max(0, Math.cos(t * 14 + ph))); ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(0, -230, 180, 80, 0, 0, TAU); ctx.fillStyle = col; ctx.fill();
  ctx.beginPath(); ctx.moveTo(110, -260); ctx.lineTo(210, -400); ctx.lineTo(270, -370); ctx.lineTo(180, -230); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(250, -380, 52, 34, 0.5, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-170, -250); ctx.quadraticCurveTo(-250, -230 + g * 10, -260, -150); ctx.stroke();
  ctx.fillStyle = '#B01E32'; ctx.fillRect(-60, -300, 120, 28);
  ctx.restore();
  if (rider) K.hero(rider, { x: x - 10 * s, y: y - 360 * s - K.FEET * 0.38 * s + 80 * s, s: 0.38 * s, t, armR: ARM.bowHold, eyes: '\x6e', mouth: 'flat', noQuiver: true });
}
function darkLamps(t, a = 1) {   // unlit lamp posts along an empty street
  for (const [x, h, s] of [[120, 520, 1], [960, 520, 1], [300, 360, 0.7], [790, 360, 0.7]]) {
    ctx.fillStyle = '#3A3F4A'; ctx.fillRect(x - 10 * s, 1290 - h, 20 * s, h);
    ctx.beginPath(); ctx.arc(x, 1290 - h - 20, 36 * s, 0, TAU); ctx.fillStyle = '#242830'; ctx.fill();
  }
}
function street(t) { PL.ayodhya(t, {}); grey(0.6); FX.flash('#10131A', 0.35); }
function crownProp(x, y, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#F2B632'; ctx.strokeStyle = '#B98316'; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(-120, 70); ctx.lineTo(-130, -30); ctx.lineTo(-60, 20); ctx.lineTo(0, -70); ctx.lineTo(60, 20); ctx.lineTo(130, -30); ctx.lineTo(120, 70); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK
  {
    const cu = Wd('श्राप', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 780], shake: (lt) => (lt > cu ? 8 * Math.max(0, 1 - (lt - cu) * 3) : 0), note: 'HOOK: Bharat face close-up, grey sky, big text',
      draw(lt, d, t) {
        PL.ayodhya(t, {}); grey(0.55); FX.vignette(0.5);
        K.hero(BHARAT_W, { x: 540, y: 1520, s: 1.65, t, armR: ARM.chest, eyes: 'wide', mouth: lt > cu ? '\x6f' : 'flat', brow: 0.9, look: 0.1 });
        FX.glowText('अपनी माँ को', 540, 330, 100, '#FFB3B3', eob(seg(lt, 0.15, 0.4)), 0); FX.glowText('श्राप दिया', 540, 445, 100, '#F2F4F8', eob(seg(lt, 0.25, 0.5)), 0);
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(cu, 'thud', { gain: 0.8 });
  }
  // 2 · king dead, nobody told Bharat
  {
    const st = cut(1), na = Wd('किसी', 1) - st;
    add({ id: 'S02', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'grey palace; Vashishtha with folded hands, grief; pill',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); grey(0.6); FX.vignette(0.5);
        K.hero(K.VASHISHTHA, { x: 540, y: 1500, s: 1.35, t, armR: ARM.chest, headTilt: 0.12, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.1 });
        FX.pill('राजा नहीं रहे', 540, 340, 52, '#5A6270', '#FFFFFF', eob(seg(lt, 0.15, 0.4)));
        FX.pill('भरत को नहीं बताया', 540, 440, 44, '#3A4150', '#FFFFFF', eob(seg(lt, na, na + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.2, 'thud', { gain: 0.7 });
  }
  // 3 · riders race
  {
    const st = cut(2), ri = Wd('घुड़सवार', 2) - st;
    add({ id: 'S03', at: st, punch: 0.1, pan: [60, 0, -60, 0], zoom: 0.1, cam: [540, 860], shake: () => 5, note: 'three riders on horses gallop across a dusty plain at dusk',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#3A4150'); g.addColorStop(0.7, '#9AA3AD'); g.addColorStop(1, '#D8DCE2'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
        ctx.fillStyle = '#6A6F7A'; ctx.beginPath(); ctx.moveTo(-100, 1100); ctx.lineTo(300, 800); ctx.lineTo(700, 1100); ctx.lineTo(1000, 900); ctx.lineTo(1300, 1100); ctx.lineTo(1300, 1300); ctx.lineTo(-100, 1300); ctx.fill();
        ctx.fillStyle = '#8A7A68'; ctx.fillRect(-400, 1290, 1900, 1200);
        FX.streaks(t, 1, 0.5, '#E8EAEE', 8);
        for (const [i, [dx, y, s]] of [[0, [150, 1270, 0.55]], [1, [480, 1330, 0.7]], [2, [820, 1290, 0.6]]]) horse(((lt * 500 + i * 400) % 1700) - 300, y, s, t + i, '#5A3F2A', K.HUNTER);
        FX.pill('कैकेय देश', 540, 420, 54, '#5A6270', '#FFFFFF', eob(seg(lt, ri, ri + 0.3)));
      } });
    cue(st, 'whoosh', { dur: 2.5, gain: 0.6 }); cue(st + 0.3, 'tock'); cue(st + 0.55, 'tock'); cue(st + 0.8, 'tock'); cue(st + 1.05, 'tock');
  }
  // 4 · bad dreams
  {
    const st = cut(3), dr = Wd('सपने', 3) - st;
    add({ id: 'S04', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], shake: (lt) => (lt > dr ? 5 : 1), note: 'Bharat close-up troubled in dark, swirling grey smoke',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1900); g.addColorStop(0, '#0F1218'); g.addColorStop(1, '#3A4150'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        FX.smoke(540, 700, 560, (lt * 0.3) % 1, '#9AA3AD', 0.5); FX.smoke(300, 900, 400, (lt * 0.4 + 0.5) % 1, '#6A7180', 0.5);
        K.hero(BHARAT_W, { x: 540, y: 1540, s: 1.7, t, armR: ARM.down, headTilt: -0.1, eyes: lt > dr ? 'wide' : 'closed', mouth: '\x6f', brow: 0.9, look: 0.2 });
        FX.vignette(0.6);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + dr, 'thud', { gain: 0.5 });
  }
  // 5 · silent city
  {
    const st = cut(4), si = Wd('सन्नाटा', 4) - st;
    add({ id: 'S05', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 840], note: 'Bharat small on the empty street, grey city, nobody around',
      draw(lt, d, t) {
        street(t); darkLamps(t);
        K.hero(BHARAT_W, { x: lerp(200, 640, lt / d), y: feet(0.8, 1340), s: 0.8, t, walk: lt * 6, armR: ARM.down, eyes: 'wide', mouth: 'flat', brow: 0.7, look: 0.5 });
        FX.pill('सन्नाटा', 540, 400, 60, '#5A6270', '#FFFFFF', eob(seg(lt, si, si + 0.2)));
        FX.vignette(0.5);
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.3 });
  }
  // 6 · no lamps, no music, no Ram
  {
    const st = cut(5), ra = Wd('राम', 5) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.14, cam: [540, 820], note: 'dark unlit lamps on an empty street; NO RAM glows',
      draw(lt, d, t) {
        street(t); FX.flash('#05070C', 0.25); darkLamps(t); FX.vignette(0.6);
        FX.glowText('न दीये', 540, 480, 90, '#E8EAEE', eob(seg(lt, 0.1, 0.35)), 0);
        FX.glowText('न संगीत', 540, 610, 90, '#E8EAEE', eob(seg(lt, 0.9, 1.15)), 0);
        FX.glowText('न राम', 540, 740, 110, '#FFD43B', eob(seg(lt, ra, ra + 0.25)), 0);
      } });
    cue(st, 'thud', { gain: 0.5 }); cue(st + 0.9, 'thud', { gain: 0.5 }); cue(st + ra, 'slam', { gain: 0.8 });
  }
  // 7 · Kaikeyi smiles
  {
    const st = cut(6), sm = Wd('मुस्कुरा', 6) - st;
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.22, cam: [540, 780], note: 'Kaikeyi close-up proud smile, palace chamber',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); grey(0.3); FX.vignette(0.5);
        K.hero(K.KAIKEYI, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: '\x6e', mouth: lt > sm ? 'smile' : 'flat', look: 0.1 });
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + sm, 'pop', { gain: 0.6 });
  }
  // 8 · she tells him
  {
    const st = cut(7), go = Wd('गए', 7) - st;
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Kaikeyi (left) tells Bharat (right) who goes pale; "YOURS" pill',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); grey(0.35); FX.vignette(0.4);
        K.hero(K.KAIKEYI, { x: 260, y: feet(1.0, 1330), s: 1.0, t, armR: ARM.reach, eyes: '\x6e', mouth: 'smile', look: 0.8 });
        K.hero(BHARAT_W, { x: 830, y: feet(1.0, 1330), s: 1.0, t, flip: true, armR: ARM.down, headTilt: 0.1 * eo(seg(lt, go, go + 0.5)), eyes: 'wide', mouth: '\x6f', brow: 0.9, look: 0.6 });
        FX.pill('राजगद्दी तुम्हारी', 540, 430, 48, '#8A2A5A', '#FFFFFF', eob(seg(lt, Wd('राजगद्दी', 7) - st, Wd('राजगद्दी', 7) - st + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + go, 'thud', { gain: 0.7 });
  }
  // 9 · horrified
  {
    const st = cut(8), ki = Wd('जान', 8) - st;
    add({ id: 'S09', at: st, punch: 0.25, zoom: 0.26, cam: [540, 760], shake: (lt) => (lt > ki ? 12 : 3), note: 'Bharat extreme close-up, horror turning to fury, shock lines',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.flash('#3A0A10', 0.3); grey(0.2); FX.vignette(0.55);
        K.hero(BHARAT_W, { x: 540, y: 1580, s: 1.85, t, armR: ARM.down, eyes: lt > ki ? 'angry' : 'wide', mouth: lt > ki ? 'grin' : '\x6f', brow: lt > ki ? -1 : 0.9, look: 0.1 });
        FX.shockLines(540, 800, 520, clamp((lt - ki) * 4) * (1 - clamp((lt - ki - 0.4) * 3)), '#FFFFFF');
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + ki, 'thud');
  }
  // 10 · turns on her; crown cursed
  {
    const st = cut(9), cr = Wd('शापित', 9) - st;
    add({ id: 'S10', at: st, punch: 0.2, zoom: 0.14, cam: [540, 800], shake: () => 3, note: 'Bharat points at Kaikeyi who shrinks back; crown pill',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); grey(0.3); FX.vignette(0.5);
        K.hero(K.KAIKEYI, { x: 830, y: feet(0.9, 1330), s: 0.9, t, flip: true, armR: ARM.chest, headTilt: 0.15, eyes: 'wide', mouth: '\x6f', brow: 0.8, look: -0.5 });
        K.hero(BHARAT_W, { x: 270, y: feet(1.05, 1330), s: 1.05, t, armR: ARM.point, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.8 });
        FX.pill('ये मुकुट शापित है', 540, 430, 48, '#3A4150', '#FFFFFF', eob(seg(lt, cr - 0.3, cr)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + cr, 'slam', { gain: 0.7 });
  }
  // 11 · send this
  {
    const st = cut(10), se = Wd('भेजिए', 10) - st;
    add({ id: 'S11', at: st, punch: 0.15, zoom: 0.18, cam: [540, 780], note: 'Bharat calm, hand on heart, soft glow; SEND THIS pill',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); grey(0.4); FX.glow(540, 760, 560, '#FFE9B0', 0.3); FX.vignette(0.4);
        K.hero(BHARAT_W, { x: 540, y: 1500, s: 1.4, t, armR: ARM.chest, eyes: 'sad', mouth: 'flat', brow: 0.6, look: 0.1 });
        FX.pill('उसे भेजिए', 540, 340, 52, '#E8742C', '#FFFFFF', eob(seg(lt, se, se + 0.25)));
        FX.sparkles(540, 760, 460, lt, 14);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + se, 'pop');
  }
  // 12 · refuses the crown
  {
    const st = cut(11), re = Wd('ठुकरा', 11) - st;
    add({ id: 'S12', at: st, punch: 0.2, zoom: 0.16, cam: [540, 840], note: 'a golden crown on a cushion; Bharat turns his back, hand raised in refusal',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); grey(0.35); FX.vignette(0.45);
        crownProp(260, 1020 + 8 * Math.sin(t * 2), 1.2); FX.glow(260, 1020, 260, '#FFE08A', 0.35);
        K.hero(BHARAT_W, { x: 780, y: feet(1.0, 1330), s: 1.0, t, flip: true, armR: ARM.up, headTilt: 0.15, eyes: 'closed', mouth: 'flat', look: 0.6 });
        FX.pill('ठुकराया', 540, 400, 60, '#5A6270', '#FFFFFF', eob(seg(lt, re, re + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + re, 'slam', { gain: 0.6 });
  }
  // 13 · final
  {
    const st = cut(12), pr = Wd('फ़ॉलो', 12) - st;
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'Bharat resolute toward the forest, question pill, PART 24, FOLLOW pill',
      draw(lt, d, t) {
        PL.forest(t, { scroll: lt * 100 }); grey(0.15); FX.vignette(0.45);
        K.hero(BHARAT_W, { x: 540, y: feet(1.1, 1330), s: 1.0, t, armR: ARM.down, eyes: '\x6e', mouth: 'flat', brow: -0.5, look: 0.5 });
        FX.pill('गद्दी या परिवार?', 540, 330, 44, '#5A6270', '#FFFFFF', eob(seg(lt, pr - 0.2, pr + 0.1)));
        const k = eob(seg(lt, pr + 0.1, pr + 0.35));
        if (k > 0) { bigText('भाग चौबीस', 540, 470, 110, '#FFFFFF', -0.04, k); FX.pill('आगे के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, pr + 0.4, pr + 0.6))); }
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + pr, 'slam');
  }
  return { shots: S, cues: CUES };
}
