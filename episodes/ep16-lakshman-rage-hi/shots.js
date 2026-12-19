// HINDI copy of ../ep16-lakshman-rage/shots.js (anchors + on-screen text in Hindi). EP 16: LAKSHMAN RAGE. One shot per cut, placed on the narration words.
// Look: red anger aura around Lakshman that cools to blue as Ram speaks. Local props: rageAura, coolAura, chamber backdrops.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// ---- local props / places ----
const QUESTION = 'क्रोध या शांति?';
function aura(cx, cy, r, k, t, cool = 0) {   // red rage aura that turns blue as cool goes 0..1
  if (k <= 0) return;
  const col = cool > 0.5 ? '#6FA8FF' : '#E0302A';
  FX.glow(cx, cy, r * (1 + 0.05 * Math.sin(t * 9)), col, 0.55 * k);
  FX.glow(cx, cy, r * 0.6, cool > 0.5 ? '#B8D8FF' : '#FF7A3A', 0.3 * k);
}
function dusk(t, tint = 0) {   // plain dim palace wall for emotional close-ups
  const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, tint ? '#1E2A4A' : '#3A1020'); g.addColorStop(1, tint ? '#5A7AB0' : '#8A2A28');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
}
const PRINCE_RAM = K.PRINCE_RAM, LAK = { ...K.LAKSHMAN, quiver: false };

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Lakshman face close-up, red aura, big text
  {
    const fg = Wd('लड़ने', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.2, cam: [540, 760], shake: (lt) => (lt > fg ? 9 * Math.max(0, 1 - (lt - fg) * 3) : 3), note: 'HOOK: Lakshman face fills screen, angry, red aura, big text',
      draw(lt, d, t) {
        dusk(t); aura(540, 780, 640, 1, t); FX.vignette(0.5);
        K.hero(LAK, { x: 540, y: 1660, s: 1.7, t, armR: ARM.down, eyes: 'angry', mouth: 'frown', brow: -1, look: 0.0, noQuiver: true });
        bigText('अपने ही', 540, 290, 84, '#FFD43B', -0.03, eob(seg(lt, 0.05, 0.3)));
        bigText('पिता से?', 540, 430, 120, '#FF5A4A', 0.03, eob(seg(lt, fg, fg + 0.25)));
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(fg, 'slam', { gain: 0.8 });
  }
  // 2 · Ram lost the throne: calm, crown on the floor
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Ram calm in palace chamber, crown lying on the floor, name pill',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.vignette(0.35);
        K.hero(PRINCE_RAM, { x: 540, y: feet(1.05, 1330), s: 1.05, kid: 0.1, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: true });
        ctx.save(); ctx.translate(840, 1300); ctx.fillStyle = '#F2B632'; ctx.strokeStyle = '#B98316'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-70, 30); ctx.lineTo(-76, -30); ctx.lineTo(-36, 0); ctx.lineTo(0, -44); ctx.lineTo(36, 0); ctx.lineTo(76, -30); ctx.lineTo(70, 30); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        FX.pill('राम', 540, 360, 62, '#2F6EC4', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.5, 'thud', { gain: 0.6 });
  }
  // 3 · he told his mother
  {
    const st = cut(2), fl = Wd('गिर', 2) - st;
    add({ id: 'S03', at: st, punch: 0.12, zoom: 0.14, cam: [540, 820], shake: (lt) => (lt > fl ? 10 * Math.max(0, 1 - (lt - fl) * 3) : 0), note: 'Ram and Kausalya two-shot; she sinks to the floor on "fell"',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.vignette(0.4);
        K.hero(PRINCE_RAM, { x: 800, y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.down, eyes: 'sad', mouth: 'frown', look: 0.6, noQuiver: true });
        const k = eo(seg(lt, fl - 0.1, fl + 0.6));
        ctx.save(); ctx.translate(300, 1330); ctx.rotate(-k * 1.2); ctx.translate(-300, -1330);
        K.hero(K.KAUSALYA, { x: 300, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.chest, eyes: k > 0.3 ? 'closed' : 'sad', mouth: 'frown', brow: 0.9, look: 0.3 });
        ctx.restore();
        FX.pill('कौशल्या', 300, 440, 46, '#2B7BA8', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fl, 'thud', { gain: 0.9 });
  }
  // 4 · Lakshman's eyes burned red
  {
    const st = cut(3), rd = Wd('लाल', 3) - st;
    add({ id: 'S04', at: st, punch: 0.25, zoom: 0.28, cam: [540, 760], shake: () => 5, note: 'extreme close-up Lakshman angry eyes, aura flares red on "red"',
      draw(lt, d, t) {
        dusk(t); aura(540, 760, 700, 0.6 + 0.4 * eo(seg(lt, rd - 0.2, rd + 0.3)), t); FX.vignette(0.55);
        K.hero(LAK, { x: 540, y: 1580, s: 2.0, t, armR: ARM.down, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.2, noQuiver: true });
        FX.flash('#C01818', 0.25 * eo(seg(lt, rd - 0.1, rd + 0.2)));
        FX.shockLines(540, 780, 560, clamp((lt - rd) * 4) * (1 - clamp((lt - rd - 0.4) * 3)), '#FF8A5A');
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + rd, 'zip');
  }
  // 5 · "the king is old and fooled"
  {
    const st = cut(4), fo = Wd('बहकाया', 4) - st;
    add({ id: 'S05', at: st, punch: 0.2, zoom: 0.16, cam: [540, 800], note: 'Lakshman jabs a finger toward the palace, shouting; Ram stands beside him unmoved; red aura',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true }); FX.flash('#5A0A10', 0.3); FX.vignette(0.4);
        aura(300, 820, 560, 1, t);
        K.hero(LAK, { x: 300, y: feet(1.05, 1330), s: 1.05, t, armR: ARM.point, eyes: 'angry', mouth: 'o', brow: -1, look: 0.6, noQuiver: true });
        K.hero(PRINCE_RAM, { x: 830, y: feet(0.85, 1330), s: 0.85, kid: 0.1, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.3, noQuiver: true });
        FX.pill('राजा?', 300, 380, 50, '#B8323E', '#FFFFFF', eob(seg(lt, fo - 0.4, fo - 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + fo, 'slam', { gain: 0.7 });
  }
  // 6 · gripped his bow
  {
    const st = cut(5), gr = Wd('पकड़ा', 5) - st;
    add({ id: 'S06', at: st, punch: 0.25, zoom: 0.24, cam: [540, 840], shake: (lt) => (lt > gr ? 8 : 0), note: 'Lakshman close, fist closes round the bow, shock lines',
      draw(lt, d, t) {
        dusk(t); aura(540, 900, 640, 1, t); FX.vignette(0.5);
        K.hero(LAK, { x: 540, y: 1560, s: 1.6, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x + 10, y, 0, 1.7, 0.2), eyes: 'angry', mouth: 'frown', brow: -1, look: 0.1, noQuiver: true });
        FX.shockLines(540, 1000, 520, clamp((lt - gr) * 4) * (1 - clamp((lt - gr - 0.4) * 3)), '#FF8A5A');
      } });
    cue(st, 'whoosh'); cue(st + gr, 'tock', { gain: 0.9 });
  }
  // 7 · Ram raises one hand
  {
    const st = cut(6), wt = Wd('रुको', 6) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Ram close-up, hand raised, calm blue glow starts; WAIT pill',
      draw(lt, d, t) {
        dusk(t, 1); FX.glow(540, 780, 560 * eo(seg(lt, wt - 0.1, wt + 0.5)), '#7FB0FF', 0.45); FX.vignette(0.35);
        K.hero(PRINCE_RAM, { x: 540, y: 1520, s: 1.5, kid: 0.1, t, armR: ARM.up, eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: true });
        FX.pill('रुको', 800, 420, 64, '#2F6EC4', '#FFFFFF', eob(seg(lt, wt, wt + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + wt, 'pop');
  }
  // 8 · not Kaikeyi's fault: fate and father's word
  {
    const st = cut(7), ft = Wd('भाग्य', 7) - st, fw = Wd('पिता', 7) - st;
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], pan: [-20, 0, 20, 0], note: 'Ram and Lakshman face to face; Ram speaks gently, blue light grows; pills FATE and FATHER\'S WORD',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true }); FX.flash('#0A1A3A', 0.25); FX.vignette(0.35);
        FX.glow(780, 780, 520, '#7FB0FF', 0.4);
        K.hero(LAK, { x: 260, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.down, eyes: 'angry', mouth: 'frown', brow: -0.6, look: 0.7, noQuiver: true });
        K.hero(PRINCE_RAM, { x: 810, y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.6, noQuiver: true });
        FX.pill('भाग्य', 540, 420, 52, '#4A6AB0', '#FFFFFF', eob(seg(lt, ft, ft + 0.2)));
        FX.pill('पिता का वचन', 540, 520, 46, '#2F6EC4', '#FFFFFF', eob(seg(lt, fw, fw + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ft, 'pop'); cue(st + fw, 'pop');
  }
  // 9 · Lakshman's anger cooled (red aura to blue)
  {
    const st = cut(8);
    add({ id: 'S09', at: st, punch: 0.12, zoom: 0.2, cam: [540, 780], note: 'Lakshman close-up: aura fades red to blue, brow softens, bow lowers',
      draw(lt, d, t) {
        const k = eio(seg(lt, 0.2, d - 0.3));
        dusk(t, k > 0.5 ? 1 : 0); aura(540, 780, 640, 1 - k * 0.3, t, k); FX.vignette(0.4);
        K.hero(LAK, { x: 540, y: 1520, s: 1.6, t, armR: ARM.down, eyes: k > 0.6 ? 'sad' : 'angry', mouth: k > 0.6 ? 'flat' : 'frown', brow: -1 + k, look: 0.1, headTilt: 0.15 * k, noQuiver: true });
        FX.sparkles(540, 760, 460, lt, 14, '#B8D8FF', k);
      } });
    cue(st, 'sparkle', { dur: 1.8, gain: 0.6 });
  }
  // 10 · Kausalya begs Ram to stay
  {
    const st = cut(9), bg = Wd('विनती', 9) - st;
    add({ id: 'S10', at: st, punch: 0.12, zoom: 0.18, cam: [540, 800], note: 'Kausalya close, hands folded, pleading; Ram stands with head bowed',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.vignette(0.45);
        K.hero(PRINCE_RAM, { x: 830, y: feet(0.8, 1330), s: 0.8, kid: 0.1, t, flip: true, armR: ARM.down, headTilt: 0.15, eyes: 'sad', mouth: 'flat', look: -0.6, noQuiver: true });
        K.hero(K.KAUSALYA, { x: 360, y: 1500, s: 1.3, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.25 * eo(seg(lt, bg - 0.1, bg + 0.4)), eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.5 });
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 11 · a promise is a promise
  {
    const st = cut(10), pm = Wd('वचन', 10) - st;
    add({ id: 'S11', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Ram close-up gentle and firm, golden glow; pill A PROMISE',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.glow(540, 780, 560, '#FFE08A', 0.4); FX.vignette(0.4);
        K.hero(PRINCE_RAM, { x: 540, y: 1520, s: 1.55, kid: 0.1, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        FX.pill('एक वचन', 540, 330, 56, '#C9961A', '#FFFFFF', eob(seg(lt, pm, pm + 0.2)));
      } });
    cue(st + pm, 'tock');
  }
  // 12 · she wiped her tears
  {
    const st = cut(11);
    add({ id: 'S12', at: st, punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Kausalya close-up, wipes her eyes with her saree end, then looks up steady',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.vignette(0.45);
        const k = eo(seg(lt, 0.2, d - 0.3));
        K.hero(K.KAUSALYA, { x: 540, y: 1520, s: 1.5, t, armR: armMix(ARM.chest, ARM.bless, k), eyes: k > 0.6 ? 'n' : 'sad', mouth: k > 0.6 ? 'smile' : 'frown', brow: 0.7 * (1 - k), look: 0.1 });
      } });
    cue(st, 'whoosh', { gain: 0.3 });
  }
  // 13 · blessing
  {
    const st = cut(12);
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Kausalya blesses Ram: hand over his head, golden sparkles',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.glow(540, 760, 700, '#FFE08A', 0.4);
        K.hero(PRINCE_RAM, { x: 760, y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.chest, headTilt: 0.2, eyes: 'closed', mouth: 'smile', look: 0.4, noQuiver: true });
        K.hero(K.KAUSALYA, { x: 300, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.6 });
        FX.sparkles(540, 760, 420, lt, 20);
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.8 });
  }
  // 14 · Ram walks to Sita
  {
    const st = cut(13), sg = Wd('सीता', 13) - st;
    add({ id: 'S14', at: st, punch: 0.1, pan: [-50, 0, 50, 0], zoom: 0.1, cam: [540, 840], note: 'Ram walks alone down the palace corridor toward a glowing doorway; SITA pill',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.vignette(0.3);
        const w = eio(seg(lt, 0, d));
        K.hero(PRINCE_RAM, { x: lerp(200, 640, w), y: feet(0.8, 1330), s: 0.8, kid: 0.1, t, walk: lt * 6, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6, noQuiver: true });
        FX.glow(940, 760, 320, '#FFE08A', 0.45);
        FX.pill('सीता', 880, 420, 54, '#C8202E', '#FFFFFF', eob(seg(lt, sg, sg + 0.2)));
      } });
    cue(st, 'slide', { gain: 0.4 });
  }
  // 15 · Sita: but she had an answer; END CARD
  {
    const st = cut(14), pr = Wd('आगे', 14) - st, fr = Wd('फ़ॉलो', 14) - st;
    add({ id: 'S15', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Sita face close-up, resolute; comment-question pill, PART 17 card, FOLLOW pill',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true }); FX.flash('#000000', 0.35); FX.vignette(0.55);
        K.hero(K.BRIDE_SITA, { x: 540, y: feet(1.05, 1360), s: 1.05, t, armR: ARM.chest, eyes: 'n', mouth: 'flat', brow: -0.5, look: 0.1 });
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { FX.pill(QUESTION, 540, 300, 38, '#E8742C', '#FFFFFF', k); bigText('भाग १७', 540, 450, 110, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'thud'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
