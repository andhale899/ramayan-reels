// HINDI copy of ../ep22-dasharatha-curse/shots.js (anchors + on-screen text in Hindi). EP 22: DASHARATHA CURSE. One shot per cut, placed on the narration words.
// Look: moonlit Sarayu, silver + ink black. Signature visual: a fallen water pot and spreading ripples (the boy is never shown).
// Local: moonRiver, ripples, waterPot, moonTree, YOUNG_DASHARATHA, BLIND_FATHER, BLIND_MOTHER.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

const YOUNG_DASHARATHA = { ...K.DASHARATHA, hair: 'hcrown', hairCol: '#1E1416', beard: false, mustache: '#1E1416', brow: '#1E1416', skin: '#DCA97E', shade: '#BF8C62' };
const BLIND_FATHER = { ...K.SAGE, lower: '#E4EEF4', lowerDark: '#B3C4D0', top: '#E4EEF4', stole: '#9A8A6A', stoleDark: '#76684C' };
const BLIND_MOTHER = { ...K.MANTHARA, skin: '#D8AC86', shade: '#BA8E6A', saree: '#E8E4DC', sareeDark: '#B8B2A6', blouse: '#8A7A6A', hairCol: '#C8C4BC' };

function moonRiver(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1000); g.addColorStop(0, '#05070C'); g.addColorStop(0.6, '#141C2C'); g.addColorStop(1, '#2A3850');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1500);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(230,236,255,${0.3 + 0.5 * Math.abs(Math.sin(t * 1.5 + i))})`; ctx.fillRect(((i * 211) % 1500) - 200, (i * 97) % 700, 4, 4); }
  const mx = o.moonX ?? 800, my = o.moonY ?? 420;
  FX.glow(mx, my, 480, '#CFE0FF', 0.4); ctx.beginPath(); ctx.arc(mx, my, 130, 0, TAU); ctx.fillStyle = '#EEF3FF'; ctx.fill();
  ctx.fillStyle = '#1A2336'; ctx.fillRect(-400, 1000, 1900, 300);
  for (let i = 0; i < 18; i++) { const y = 1020 + i * 15, w = 120 + rnd(i) * 220, x = ((i * 233 + t * (20 + i)) % 1500) - 200; ctx.fillStyle = `rgba(207,224,255,${0.12 + 0.2 * (i % 3) / 3})`; ctx.fillRect(x, y, w, 5); }
  ctx.fillStyle = '#080B12'; ctx.fillRect(-400, 1285, 1900, 1200);
  for (let i = 0; i < 14; i++) { const x = i * 90 - 40, h = 100 + rnd(i + 4) * 90; ctx.strokeStyle = '#0B0F18'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(x, 1300); ctx.quadraticCurveTo(x + 20 + Math.sin(t * 2 + i) * 8, 1300 - h / 2, x + 30, 1300 - h); ctx.stroke(); }
}
function ripples(x, y, t, a = 1, n = 4) {
  ctx.save(); ctx.strokeStyle = '#DCE8FF'; ctx.lineWidth = 6;
  for (let i = 0; i < n; i++) { const u = ((t * 0.5 + i / n) % 1); ctx.globalAlpha = a * (1 - u) * 0.9; ctx.beginPath(); ctx.ellipse(x, y, 40 + u * 330, 10 + u * 70, 0, 0, TAU); ctx.stroke(); }
  ctx.restore();
}
function waterPot(x, y, rot = 0, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 110, 100, 0, 0, TAU); ctx.fillStyle = '#B8742F'; ctx.fill();
  ctx.fillStyle = '#B8742F'; ctx.fillRect(-45, -150, 90, 70); ctx.beginPath(); ctx.ellipse(0, -150, 58, 16, 0, 0, TAU); ctx.fillStyle = '#7A4A1C'; ctx.fill();
  ctx.lineWidth = 10; ctx.strokeStyle = '#8A5420'; ctx.beginPath(); ctx.ellipse(0, 0, 110, 100, 0, 0.3, 2.2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(-30, -20, 36, 50, 0.4, 0, TAU); ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.fill();
  ctx.restore();
}
function moonTree(x, y, s = 1) {
  ctx.fillStyle = '#05070C'; ctx.fillRect(x - 30 * s, y - 700 * s, 60 * s, 700 * s);
  for (const [dx, dy, r] of [[0, -760, 230], [-170, -660, 170], [170, -660, 170], [0, -900, 160]]) { ctx.beginPath(); ctx.arc(x + dx * s, y + dy * s, r * s, 0, TAU); ctx.fillStyle = '#0A101A'; ctx.fill(); }
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: young prince face close up, big text
  {
    const bo = Wd('बालक', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 780], shake: (lt) => (lt > bo ? 8 * Math.max(0, 1 - (lt - bo) * 3) : 0), note: 'HOOK: young Dasharatha face close-up, moonlit, "IT WAS A BOY"',
      draw(lt, d, t) {
        moonRiver(t, { moonX: 820, moonY: 480 }); FX.vignette(0.55);
        K.hero(YOUNG_DASHARATHA, { x: 540, y: 1520, s: 1.65, t, armR: ARM.point, holdR: (x, y) => K.bow(x + 20, y, 0, 1.3, 0.5), eyes: lt > bo ? 'wide' : '\x6e', mouth: lt > bo ? '\x6f' : 'flat', brow: lt > bo ? 0.8 : 0, look: 0.5, noQuiver: true });
        FX.glowText('वो एक बालक था', 540, 330, 110, '#DCE8FF', eob(seg(lt, 0.15, 0.4)), 0);
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(bo, 'thud', { gain: 0.8 });
  }
  // 2 · dying king confesses
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'old king lies grieving in a dim chamber beside Kausalya; he confesses',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.flash('#05070C', 0.6); FX.vignette(0.6);
        K.hero(K.KING_DASHARATHA_OLD, { x: 330, y: 1500, s: 1.35, t, armR: ARM.chest, headTilt: -0.15, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.6 });
        K.hero(K.KAUSALYA, { x: 830, y: feet(0.8, 1330), s: 0.8, t, flip: true, armR: ARM.down, eyes: 'sad', mouth: 'frown', look: -0.6 });
        FX.pill('दशरथ', 330, 330, 48, '#5A6A88', '#FFFFFF', eob(seg(lt, 0.2, 0.4)));
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 3 · young prince hunting at night
  {
    const st = cut(2);
    add({ id: 'S03', at: st, punch: 0.1, pan: [-40, 0, 40, 0], zoom: 0.1, cam: [540, 840], note: 'young prince with bow walks the moonlit riverbank',
      draw(lt, d, t) {
        moonRiver(t); FX.vignette(0.4);
        K.hero(YOUNG_DASHARATHA, { x: lerp(260, 640, lt / d), y: feet(0.95, 1330), s: 0.95, t, walk: lt * 6, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1, 0), eyes: '\x6e', mouth: 'flat', look: 0.5, noQuiver: true });
        FX.pill('बरसों पहले', 540, 360, 56, '#5A6A88', '#FFFFFF', eob(seg(lt, 0.1, 0.35)));
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.4 });
  }
  // 4 · gurgle: ear toward the river, sound rings
  {
    const st = cut(3), gu = Wd('गुड़', 3) - st;
    add({ id: 'S04', at: st, punch: 0.15, zoom: 0.2, cam: [540, 800], note: 'prince crouches listening; ripples rise on the dark river',
      draw(lt, d, t) {
        moonRiver(t); FX.vignette(0.5);
        ripples(820, 1090, lt, clamp((lt - gu) * 4), 3);
        K.hero(YOUNG_DASHARATHA, { x: 360, y: 1500, s: 1.35, t, armR: ARM.chest, headTilt: 0.12, eyes: 'wide', mouth: 'flat', look: 0.9, noQuiver: true });
        FX.rings(820, 1080, lt, '#DCE8FF', 3, 0);
      } });
    cue(st + gu, 'plop', { gain: 0.8 }); cue(st + gu + 0.3, 'bubbles', { dur: 1.2, gain: 0.5 });
  }
  // 5 · thought elephant, shot: arrow flies across the river
  {
    const st = cut(4), sh = Wd('तीर', 4) - st;
    add({ id: 'S05', at: st, punch: 0.2, zoom: 0.16, cam: [540, 820], shake: (lt) => (lt > sh ? 10 * Math.max(0, 1 - (lt - sh) * 3) : 0), note: 'prince draws and looses; arrow streaks across the dark river toward ripples',
      draw(lt, d, t) {
        moonRiver(t); FX.vignette(0.45);
        const p = eo(seg(lt, sh - 0.4, sh)), f = eo(seg(lt, sh, sh + 0.5));
        K.hero(YOUNG_DASHARATHA, { x: 280, y: feet(1.1, 1330), s: 1.1, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.4, 0.9 * (1 - f)), eyes: '\x6e', mouth: 'flat', brow: -0.7, look: 0.9, noQuiver: true });
        if (lt > sh) K.arrow(lerp(560, 1100, f), lerp(900, 1060, f), 0.12, 1.2, 1);
        FX.flash('#FFFFFF', 0.3 * clamp(1 - (lt - sh) * 5) * (lt > sh ? 1 : 0)); FX.streaks(t, 1, 0.4 * (lt > sh ? 1 : 0), '#DCE8FF', 5);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sh, 'zip', { gain: 0.8 }); cue(st + sh + 0.4, 'thud', { gain: 0.6 });
  }
  // 6 · a human cry: face close-up, wide eyes
  {
    const st = cut(5), cr = Wd('चीख', 5) - st;
    add({ id: 'S06', at: st, punch: 0.25, zoom: 0.26, cam: [540, 760], shake: (lt) => (lt > cr ? 10 : 2), note: 'prince freezes, face horror, sound rings',
      draw(lt, d, t) {
        moonRiver(t, { moonX: 260, moonY: 440 }); FX.vignette(0.6);
        K.hero(YOUNG_DASHARATHA, { x: 540, y: 1560, s: 1.8, t, armR: ARM.down, eyes: 'wide', mouth: '\x6f', brow: 0.9, look: -0.3, noQuiver: true });
        FX.rings(540, 800, lt, '#DCE8FF', 3, 0); FX.shockLines(540, 800, 520, clamp((lt - cr) * 4) * (1 - clamp((lt - cr - 0.4) * 3)), '#DCE8FF');
      } });
    cue(st, 'slam', { gain: 0.6 }); cue(st + cr, 'thud');
  }
  // 7 · fallen water pot and ripples (no person)
  {
    const st = cut(6), po = Wd('घड़े', 6) - st;
    add({ id: 'S07', at: st, punch: 0.1, zoom: 0.18, cam: [540, 900], note: 'a clay water pot lies tipped at the water edge, water spilling, ripples spread; nobody shown',
      draw(lt, d, t) {
        moonRiver(t, { moonX: 540, moonY: 430 }); FX.vignette(0.5);
        ripples(540, 1130, lt, 1, 5);
        waterPot(520, 1200, 1.3, 1.5);
        ctx.fillStyle = 'rgba(190,215,255,0.55)'; ctx.beginPath(); ctx.ellipse(690, 1250, 70 + 10 * Math.sin(lt * 3), 18, 0, 0, TAU); ctx.fill();
        FX.glow(540, 1140, 260, '#CFE0FF', 0.2);
        FX.pill('एक ऋषिकुमार', 540, 560, 54, '#5A6A88', '#FFFFFF', eob(seg(lt, Wd('ऋषि', 6) - st, Wd('ऋषि', 6) - st + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.2, 'plop'); cue(st + po, 'bubbles', { dur: 1.2, gain: 0.5 });
  }
  // 8 · blind parents under a tree
  {
    const st = cut(7), bl = Wd('अंधे', 7) - st;
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.14, cam: [540, 820], note: 'blind hermit couple wait under a moonlit tree, hands in lap, thirsty',
      draw(lt, d, t) {
        moonRiver(t, { moonX: 880, moonY: 360 }); FX.vignette(0.5);
        moonTree(540, 1300, 1.1);
        K.hero(BLIND_FATHER, { x: 360, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.down, eyes: 'closed', mouth: 'frown', look: 0.4 });
        K.hero(BLIND_MOTHER, { x: 720, y: feet(0.9, 1330), s: 0.9, t, flip: true, armR: ARM.down, eyes: 'closed', mouth: 'frown', look: -0.4 });
        FX.pill('अंधे माता-पिता', 540, 420, 50, '#5A6A88', '#FFFFFF', eob(seg(lt, bl, bl + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bl, 'thud', { gain: 0.5 });
  }
  // 9 · prince runs to them with water
  {
    const st = cut(8);
    add({ id: 'S09', at: st, punch: 0.15, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 840], note: 'prince runs with a water vessel toward the parents under the tree',
      draw(lt, d, t) {
        moonRiver(t); FX.vignette(0.4); moonTree(860, 1300, 0.9);
        K.hero(BLIND_FATHER, { x: 800, y: feet(0.7, 1330), s: 0.7, t, flip: true, armR: ARM.down, eyes: 'closed', mouth: 'flat', look: -0.4 });
        K.hero(YOUNG_DASHARATHA, { x: lerp(120, 540, eo(lt / d)), y: feet(0.95, 1340), s: 0.95, t, walk: lt * 12, armR: ARM.down, holdR: (x, y) => K.kamandal(x, y + 10, 0.6), eyes: 'sad', mouth: '\x6f', brow: 0.9, look: 0.7, noQuiver: true });
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.5 }); cue(st + 0.4, 'tock'); cue(st + 0.8, 'tock');
  }
  // 10 · the father weeps, curse
  {
    const st = cut(9), cu = Wd('श्राप', 9) - st;
    add({ id: 'S10', at: st, punch: 0.2, zoom: 0.22, cam: [540, 780], shake: (lt) => (lt > cu ? 6 : 0), note: 'blind father close-up, eyes closed, tears, raised hand, silver glow on curse',
      draw(lt, d, t) {
        moonRiver(t, { moonX: 200, moonY: 460 }); FX.vignette(0.6); FX.glow(540, 820, 520, '#9FB4E8', 0.25 * eo(seg(lt, cu, cu + 0.4)));
        K.hero(BLIND_FATHER, { x: 540, y: 1540, s: 1.7, t, armR: lt > cu ? ARM.up : ARM.chest, headTilt: 0.08, eyes: 'closed', mouth: lt > cu ? '\x6f' : 'frown', brow: 0.9, look: 0.1 });
        FX.sparkles(540, 800, 420, lt, 14, '#CFE0FF', eo(seg(lt, cu, cu + 0.3)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + cu, 'slam', { gain: 0.7 });
  }
  // 11 · you too will die grieving: glowing text over the pot at the bank
  {
    const st = cut(10), di = Wd('मर', 10) - st, so = Wd('बेटे', 10) - st;
    add({ id: 'S11', at: st, punch: 0.2, zoom: 0.18, cam: [540, 800], shake: (lt) => (lt > di ? 5 : 0), note: 'young prince small and stricken before the glowing words of the curse; ink dark',
      draw(lt, d, t) {
        moonRiver(t, { moonX: 540, moonY: 380 }); FX.flash('#05070C', 0.3); FX.vignette(0.6);
        K.hero(YOUNG_DASHARATHA, { x: 540, y: feet(0.95, 1340), s: 0.95, t, armR: ARM.chest, headTilt: 0.15, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.2, noQuiver: true });
        FX.glowText('तुम भी', 540, 420, 110, '#DCE8FF', eob(seg(lt, 0.1, 0.35)), 0);
        FX.glowText('मरोगे', 540, 560, 110, '#FFB3B3', eob(seg(lt, di - 0.05, di + 0.2)), 0);
        FX.glowText('बेटे के शोक में', 540, 700, 80, '#DCE8FF', eob(seg(lt, di + 0.3, di + 0.55)), 0);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + di, 'slam', { gain: 0.8 }); cue(st + so, 'thud');
  }
  // 12 · the curse has come true: old king close-up
  {
    const st = cut(11), tr = Wd('सच', 11) - st;
    add({ id: 'S12', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'old Dasharatha close-up, tears, dim chamber, one candle glow',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.flash('#05070C', 0.55); FX.vignette(0.6); FX.glow(540, 780, 420, '#FFE08A', 0.2);
        K.hero(K.KING_DASHARATHA_OLD, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, headTilt: -0.12, eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.1 });
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + tr, 'thud', { gain: 0.8 });
  }
  // 13 · final: whisper Ram's name + question pill + PART 23
  {
    const st = cut(12), pr = Wd('फ़ॉलो', 12) - st;
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'old king lying in the dark; question pill, PART 23, FOLLOW pill',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.flash('#05070C', 0.72); FX.vignette(0.7);
        K.hero(K.KING_DASHARATHA_OLD, { x: 540, y: feet(1.0, 1330), s: 1.0, t, armR: ARM.chest, headTilt: -0.2, eyes: 'closed', mouth: '\x6f', brow: 0.9, look: 0.1 });
        FX.pill('माफ़ी या श्राप?', 540, 330, 44, '#5A6A88', '#FFFFFF', eob(seg(lt, pr - 0.2, pr + 0.1)));
        const k = eob(seg(lt, pr + 0.1, pr + 0.35));
        if (k > 0) { bigText('भाग तेईस', 540, 480, 120, '#DCE8FF', -0.04, k); FX.pill('आगे के लिए फ़ॉलो करें', 540, 1150, 40, '#5A6A88', '#FFFFFF', eob(seg(lt, pr + 0.4, pr + 0.6))); }
      } });
    cue(st + pr, 'slam'); 
  }
  return { shots: S, cues: CUES };
}
