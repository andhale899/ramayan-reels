// HINDI copy of ../ep29-viradha/shots.js (anchors + on-screen text in Hindi). EP 29: VIRADHA. One shot per cut, placed on the narration's words.
// Look: swamp green + black. Signature visual: a towering shadow over Sita, a deep pit, a shining figure rising out of it.
// Local: VIRADHA, GANDHARVA, swampBg, pit, lightBeam.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const VIRADHA = { ...K.MARICHA, skin: '#4A6A44', shade: '#365232', lower: '#2A3A1E', lowerDark: '#1C2814', mustache: '#0E1A0C', armor: false };
const GANDHARVA = { ...K.INDRA, skin: '#9AD2E8', shade: '#78B2CA', lower: '#F4EDE0', lowerDark: '#C9C2B5', stole: '#F2C230', stoleDark: '#C9961A' };
const RAM = { ...K.RAM };

function swampBg(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#0B1A12'); g.addColorStop(0.6, '#1E4030'); g.addColorStop(1, '#3E6A4A');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  ctx.strokeStyle = '#0A140E'; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) { const x = 60 + i * 200 + (o.sc || 0); ctx.lineWidth = 34; ctx.beginPath(); ctx.moveTo(x, 1300); ctx.quadraticCurveTo(x + 30, 900, x - 20, 520); ctx.stroke(); ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(x - 10, 760); ctx.lineTo(x + 90, 640); ctx.stroke(); }
  for (let i = 0; i < 6; i++) { const x = ((i * 260 + t * 25) % 1500) - 200; ctx.beginPath(); ctx.ellipse(x, 1130 + (i % 3) * 40, 260, 60, 0, 0, TAU); ctx.fillStyle = 'rgba(170,210,180,0.18)'; ctx.fill(); }
  ctx.fillStyle = '#16281E'; ctx.fillRect(-400, 1290, 1900, 1200);
  ctx.fillStyle = '#2A4A34'; ctx.fillRect(-400, 1290, 1900, 12);
}
function pit(x, y, w, h, depth = 1) {   // dark pit seen from the front, rim around
  ctx.fillStyle = '#5A4630'; ctx.beginPath(); ctx.ellipse(x, y, w * 0.58, h * 0.62, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#050805'; ctx.beginPath(); ctx.ellipse(x, y + 6, w * 0.5, h * 0.5 * depth, 0, 0, TAU); ctx.fill();
}
function lightBeam(x, yBottom, w, a, t) {
  ctx.save(); ctx.globalAlpha = a * 0.55; const g = ctx.createLinearGradient(0, yBottom, 0, -300); g.addColorStop(0, '#FFF4C0'); g.addColorStop(1, 'rgba(255,244,192,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w / 2, yBottom); ctx.lineTo(x - w, -300); ctx.lineTo(x + w, -300); ctx.lineTo(x + w / 2, yBottom); ctx.closePath(); ctx.fill(); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Viradha face close-up, huge, laughing
  {
    const bw = Wd('हथियार', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 780], shake: (lt) => (lt > bw ? 7 * Math.max(0, 1 - (lt - bw) * 3) : 0), note: 'HOOK: giant Viradha face close-up laughing, swamp, big text',
      draw(lt, d, t) {
        swampBg(t); FX.flash('#0A3A1A', 0.2); FX.vignette(0.55);
        K.hero(VIRADHA, { x: 540, y: 1540, s: 1.7, t, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1 });
        FX.glowText('कोई हथियार नहीं', 540, 250, 120, '#9CFFB0', eob(seg(lt, 0.15, 0.4)), 0); FX.glowText('इसे मार नहीं सकता', 540, 390, 100, '#9CFFB0', eob(seg(lt, 0.15, 0.4)), 0);
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(bw, 'slam', { gain: 0.8 });
  }
  // 2 · Ram, Lakshman, Sita walking
  {
    const st = cut(1), ex = Wd('निर्वासित', 1) - st;
    add({ id: 'S02', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 840], note: 'Ram, Sita, Lakshman walk through a swampy forest, calm',
      draw(lt, d, t) {
        PL.forest(t, { dark: 1, scroll: t * 90 }); FX.vignette(0.4);
        K.hero(K.LAKSHMAN, { x: 250, y: feet(0.85, 1340), s: 0.85, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', noQuiver: true });
        K.hero(K.SITA, { x: 540, y: feet(0.9, 1360), s: 0.9, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat' });
        K.hero(RAM, { x: 820, y: feet(0.95, 1380), s: 0.95, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', noQuiver: true });
        FX.pill('निर्वासित राजकुमार', 540, 420, 50, '#2E5A3E', '#FFFFFF', eob(seg(lt, ex - 0.1, ex + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 3 · roar shakes trees
  {
    const st = cut(2), ro = Wd('दहाड़', 2) - st;
    add({ id: 'S03', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], shake: (lt) => (lt > ro ? 12 : 2), note: 'three heroes freeze, leaves fall, sound rings from the dark trees',
      draw(lt, d, t) {
        swampBg(t, { sc: Math.sin(t * 40) * (lt > ro ? 6 : 0) }); FX.vignette(0.55);
        K.hero(K.LAKSHMAN, { x: 250, y: feet(0.85, 1340), s: 0.85, t, armR: ARM.down, eyes: 'wide', mouth: 'o', brow: 0.7, look: 0.8, noQuiver: true });
        K.hero(K.SITA, { x: 540, y: feet(0.9, 1360), s: 0.9, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', brow: 0.8, look: 0.8 });
        K.hero(RAM, { x: 820, y: feet(0.95, 1380), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'wide', mouth: 'flat', look: -0.4, noQuiver: true });
        FX.rings(540, 560, t, '#9CFFB0', 3, 0);
        FX.pill('दहाड़!', 540, 380, 70, '#2E5A3E', '#FFFFFF', eob(seg(lt, ro, ro + 0.2)));
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + ro, 'thud');
  }
  // 4 · Viradha crashes out, tall as a hill
  {
    const st = cut(3), hi = Wd('पहाड़', 3) - st;
    add({ id: 'S04', at: st, punch: 0.2, zoom: 0.12, cam: [540, 830], shake: (lt) => 6 * Math.max(0, 1 - lt), note: 'giant Viradha towers over three tiny heroes on the left',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.5);
        const k = eo(seg(lt, 0, 0.6));
        K.hero(VIRADHA, { x: lerp(1400, 740, k), y: 1700, s: 1.8, t, walk: lt * 3, armR: ARM.up, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.5 });
        K.hero(K.SITA, { x: 160, y: feet(0.45, 1380), s: 0.45, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.8 });
        K.hero(RAM, { x: 280, y: feet(0.45, 1380), s: 0.45, t, armR: ARM.down, eyes: 'wide', mouth: 'flat', look: 0.8, noQuiver: true });
        FX.pill('विराध', 540, 330, 66, '#2E5A3E', '#FFFFFF', eob(seg(lt, Wd('विराध', 3) - st, Wd('विराध', 3) - st + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.5, 'thud', { gain: 0.8 });
  }
  // 5 · grabs Sita
  {
    const st = cut(4), gr = Wd('पकड़', 4) - st;
    add({ id: 'S05', at: st, punch: 0.25, zoom: 0.2, cam: [540, 800], shake: (lt) => (lt > gr ? 9 : 3), note: 'giant looms over Sita in his hand, Sita frightened, shadow over her',
      draw(lt, d, t) {
        swampBg(t); FX.flash('#000000', 0.25); FX.vignette(0.6);
        const k = eo(seg(lt, gr - 0.1, gr + 0.5));
        K.hero(VIRADHA, { x: 640, y: 1760, s: 1.8, t, armR: ARM.reach, armL: [-1.2, -0.3], eyes: 'angry', mouth: 'grin', brow: -1, look: -0.3 });
        K.hero(K.SITA, { x: 270, y: lerp(feet(0.9, 1400), 1000, k), s: 0.9, t, armR: ARM.up, armL: [-2.6, -0.2], eyes: 'wide', mouth: 'o', brow: 0.9, look: 0.5 });
        FX.shockLines(270, 900, 380, clamp((lt - gr) * 4) * (1 - clamp((lt - gr - 0.4) * 3)), '#9CFFB0');
      } });
    cue(st, 'slam', { gain: 0.6 });
  }
  // 6 · laughs: boon from Brahma
  {
    const st = cut(5), bo = Wd('वरदान', 5) - st;
    add({ id: 'S06', at: st, punch: 0.15, zoom: 0.2, cam: [540, 790], note: 'giant laughs head back, shield of golden light around him, arrows bounce',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.5);
        const k = eo(seg(lt, bo - 0.1, bo + 0.5));
        FX.glow(540, 760, 560 * k + 80, '#FFE08A', 0.5 * k);
        K.hero(VIRADHA, { x: 540, y: 1560, s: 1.6, t, armR: ARM.up, armL: [-2.75, -0.15], eyes: 'angry', mouth: 'grin', brow: -1, look: 0 });
        FX.pill('ब्रह्मा का वरदान', 540, 330, 64, '#C9961A', '#FFFFFF', eob(seg(lt, bo, bo + 0.25)));
        FX.sparkles(540, 760, 360, t, 12, '#FFE08A', k);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bo, 'sparkle', { dur: 1.2, gain: 0.6 });
  }
  // 7 · brothers draw bows
  {
    const st = cut(6), bw = Wd('धनुष', 6) - st;
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], shake: (lt) => (lt > bw ? 5 : 0), note: 'Ram and Lakshman draw bows side by side, giant shadow behind them',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.5);
        K.hero(VIRADHA, { x: 540, y: 1520, s: 1.3, t, armR: ARM.reach, eyes: 'angry', mouth: 'grin', brow: -1, look: 0 }); FX.flash('#000000', 0.35);
        K.hero(K.LAKSHMAN, { x: 270, y: feet(1.05, 1380), s: 1.05, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.3, 0.9), eyes: 'angry', mouth: 'grin', brow: -1, look: 0.9, noQuiver: true });
        K.hero(RAM, { x: 820, y: feet(1.05, 1380), s: 1.05, t, flip: true, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.3, 0.9), eyes: 'angry', mouth: 'grin', brow: -1, look: -0.9, noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + bw, 'slam', { gain: 0.6 });
  }
  // 8 · he dropped Sita
  {
    const st = cut(7);
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.14, cam: [540, 850], note: 'Sita set down, falls to her knees safe, Ram behind; giant arm swings away',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.45);
        const k = eo(seg(lt, 0, 0.5));
        K.hero(K.SITA, { x: 540, y: lerp(900, feet(1.0, 1400), k), s: 1.0, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', brow: 0.8, look: 0.2 });
        FX.pill('सीता सुरक्षित', 540, 420, 52, '#2E5A3E', '#FFFFFF', eob(seg(lt, 0.4, 0.65)));
      } });
    cue(st, 'thud', { gain: 0.5 });
  }
  // 9 · snatches brothers onto shoulders
  {
    const st = cut(8), sn = Wd('झपट', 8) - st;
    add({ id: 'S09', at: st, punch: 0.2, zoom: 0.14, cam: [540, 800], shake: (lt) => 6, note: 'giant strides with a brother seated on each shoulder, brothers calm',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.5);
        K.hero(VIRADHA, { x: 540, y: 1720, s: 1.7, t, walk: lt * 3, armR: ARM.hip, armL: [-0.6, 2.0], eyes: 'angry', mouth: 'grin', brow: -1, look: 0 });
        K.hero(K.LAKSHMAN, { x: 280, y: 520, s: 0.5, t, armR: ARM.down, eyes: 'n', mouth: 'flat', noQuiver: true });
        K.hero(RAM, { x: 800, y: 520, s: 0.5, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sn, 'thud');
  }
  // 10 · broke his arms, he fell
  {
    const st = cut(9), br = Wd('तोड़', 9) - st, fe = Wd('गिरा', 9) - st;
    add({ id: 'S10', at: st, punch: 0.3, zoom: 0.16, cam: [540, 820], shake: (lt) => (lt > fe ? 16 * Math.max(0, 1 - (lt - fe) * 2.5) : 0), note: 'brothers leap down; flash; giant sags and topples; dust ring',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.45);
        const k = eo(seg(lt, fe - 0.2, fe + 0.5));
        ctx.save(); ctx.translate(540, 1500); ctx.rotate(k * 1.15); ctx.translate(-540, -1500);
        K.hero(VIRADHA, { x: 540, y: 1720, s: 1.5, t, armR: ARM.down, armL: [-0.1, -0.12], eyes: lt > fe ? 'closed' : 'angry', mouth: 'o', brow: 0.4, look: 0 });
        ctx.restore();
        FX.flash('#FFFFFF', 0.6 * (1 - clamp((lt - br) * 5)) * (lt > br ? 1 : 0));
        FX.shockLines(540, 900, 460, clamp((lt - fe) * 4) * (1 - clamp((lt - fe - 0.4) * 3)), '#9CFFB0');
        K.hero(K.LAKSHMAN, { x: 150, y: feet(0.7, 1400), s: 0.7, t, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -1, look: 0.9, noQuiver: true });
        K.hero(RAM, { x: 940, y: feet(0.7, 1400), s: 0.7, t, flip: true, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -1, look: -0.9, noQuiver: true });
      } });
    cue(st + br, 'slam', { gain: 0.8 }); cue(st + fe, 'thud', { gain: 0.9 });
  }
  // 11 · Ram thinks: weapon cannot, a grave can
  {
    const st = cut(10), gv = Wd('कब्र', 10) - st;
    add({ id: 'S11', at: st, punch: 0.15, zoom: 0.2, cam: [540, 790], note: 'Ram close-up thinking, a lightbulb-like glow, pit icon appears beside him',
      draw(lt, d, t) {
        swampBg(t); FX.glow(540, 760, 520, '#FFD890', 0.3); FX.vignette(0.4);
        K.hero(RAM, { x: 480, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'flat', look: 0.3, noQuiver: true });
        const k = eob(seg(lt, gv - 0.1, gv + 0.3));
        ctx.save(); ctx.translate(900, 720); ctx.scale(0.7 * k, 0.7 * k); pit(0, 0, 360, 200); ctx.restore();
        FX.pill('कब्र मार सकती है', 540, 330, 58, '#2E5A3E', '#FFFFFF', eob(seg(lt, gv, gv + 0.25)));
      } });
    cue(st, 'tock'); cue(st + gv, 'pop');
  }
  // 12 · Dig a pit
  {
    const st = cut(11), di = Wd('खोदो', 11) - st;
    add({ id: 'S12', at: st, punch: 0.2, zoom: 0.14, cam: [540, 860], shake: (lt) => 4, note: 'Lakshman digs a huge pit, mounds of earth, dust; Ram points',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.45);
        const k = eo(seg(lt, 0, 2.0));
        pit(540, 1380, 760 * (0.4 + 0.6 * k), 300 * (0.4 + 0.6 * k));
        K.hero(K.LAKSHMAN, { x: 160, y: feet(0.85, 1400), s: 0.85, t, armR: ARM.draw, armL: [-1.2, -0.3], eyes: 'angry', mouth: 'flat', brow: -1, look: 0.6, noQuiver: true });
        K.hero(RAM, { x: 930, y: feet(0.85, 1400), s: 0.85, t, flip: true, armR: ARM.point, eyes: 'n', mouth: 'flat', look: -0.8, noQuiver: true });
        FX.smoke(540, 1300, 200, k, '#8A6A44', 0.5);
        FX.pill('गड्ढा खोदो!', 540, 400, 70, '#8A5A2B', '#FFFFFF', eob(seg(lt, di - 0.1, di + 0.2)));
      } });
    cue(st, 'thud', { gain: 0.6 }); cue(st + 0.5, 'tock'); cue(st + 1.0, 'tock');
  }
  // 13 · wait, I know who you are
  {
    const st = cut(12), wh = Wd('कौन', 12) - st;
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.2, cam: [540, 800], note: 'giant face close-up, fear turning to wonder, hand raised in a plea',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.45);
        K.hero(VIRADHA, { x: 540, y: 1540, s: 1.7, t, armR: ARM.bless, eyes: 'wide', mouth: 'o', brow: 0.9, look: 0 });
        FX.pill('रुको!', 540, 330, 80, '#C9961A', '#FFFFFF', eob(seg(lt, 0.15, 0.4)));
        FX.sparkles(540, 760, 300, t, 8, '#FFE08A', eo(seg(lt, wh, wh + 0.4)));
      } });
    cue(st, 'pop', { gain: 0.6 });
  }
  // 14 · heavenly singer, cursed
  {
    const st = cut(13), cu = Wd('शाप', 13) - st;
    add({ id: 'S14', at: st, punch: 0.15, zoom: 0.14, cam: [540, 820], note: 'a blue-skinned gandharva singer with a veena in golden light flickers into the dark giant and back',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.45);
        const k = eo(seg(lt, cu - 0.2, cu + 0.5));
        ctx.save(); ctx.globalAlpha = 1 - 0.7 * k;
        K.hero(GANDHARVA, { x: 540, y: feet(1.2, 1380), s: 1.2, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0 }); K.veena(380, 900, 0.2, 1.1);
        ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.35 * k; K.hero(VIRADHA, { x: 540, y: feet(1.2, 1380), s: 1.2, t, armR: ARM.down, eyes: 'angry', mouth: 'flat', brow: -1 }); ctx.restore();
        FX.sparkles(540, 800, 400, t, 12, '#9CE0FF', 1 - k);
        FX.pill('स्वर्ग का गायक', 540, 400, 54, '#2F8FC0', '#FFFFFF', eob(seg(lt, Wd('स्वर्ग', 13) - st, Wd('स्वर्ग', 13) - st + 0.2)));
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.5 }); cue(st + cu, 'thud', { gain: 0.5 });
  }
  // 15 · only Ram could free me
  {
    const st = cut(14), ra = Wd('राम', 14) - st;
    add({ id: 'S15', at: st, punch: 0.1, zoom: 0.18, cam: [540, 810], note: 'Ram close-up gentle, golden light, giant bowing at the left edge',
      draw(lt, d, t) {
        swampBg(t); FX.glow(540, 760, 520, '#FFD890', 0.4); FX.vignette(0.4);
        K.hero(VIRADHA, { x: 160, y: 1600, s: 1.2, t, armR: ARM.down, headTilt: 0.35, eyes: 'closed', mouth: 'flat', look: 0.6 });
        K.hero(RAM, { x: 680, y: 1520, s: 1.5, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.3, noQuiver: true });
        FX.sparkles(680, 760, 300, t, 10, '#FFE08A', eo(seg(lt, ra - 0.1, ra + 0.3)));
      } });
    cue(st, 'sparkle', { dur: 1.4, gain: 0.5 });
  }
  // 16 · buried in the pit
  {
    const st = cut(15), pi = Wd('गड्ढे', 15) - st;
    add({ id: 'S16', at: st, punch: 0.15, zoom: 0.14, cam: [540, 860], shake: (lt) => (lt < 0.6 ? 6 : 0), note: 'the brothers push earth over the pit; the pit fills; mound',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.45);
        const k = eo(seg(lt, 0.2, 2.2));
        pit(540, 1380, 760, 300, 1 - k);
        ctx.fillStyle = '#5A4630'; ctx.beginPath(); ctx.ellipse(540, 1380, 380 * k, 90 * k, 0, 0, TAU); ctx.fill();
        K.hero(K.LAKSHMAN, { x: 150, y: feet(0.8, 1400), s: 0.8, t, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.6, noQuiver: true });
        K.hero(RAM, { x: 940, y: feet(0.8, 1400), s: 0.8, t, flip: true, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: -0.6, noQuiver: true });
        FX.smoke(540, 1300, 220, k, '#8A6A44', 0.5);
      } });
    cue(st, 'thud', { gain: 0.6 }); cue(st + 0.7, 'tock');
  }
  // 17 · shining figure rises
  {
    const st = cut(16), sh = Wd('चमकता', 16) - st;
    add({ id: 'S17', at: st, punch: 0.1, zoom: 0.16, cam: [540, 830], note: 'light beam from the mound; a shining gandharva rises into the sky, sparkles',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.35);
        const k = eo(seg(lt, 0, 1.0));
        pit(540, 1380, 760, 300, 0.2); lightBeam(540, 1380, 380, k, t);
        K.hero(GANDHARVA, { x: 540, y: lerp(1500, 760, k), s: 1.0, t, armR: ARM.up, armL: [-2.75, -0.15], eyes: 'n', mouth: 'smile', look: 0 });
        FX.sparkles(540, 800, 500, t, 20, '#FFF4C0', 1);
      } });
    cue(st, 'sparkle', { dur: 2.2, gain: 0.7 });
  }
  // 18 · points the way to a sage about to enter fire
  {
    const st = cut(17), fi = Wd('आग', 17) - st;
    add({ id: 'S18', at: st, punch: 0.1, pan: [-20, 0, 20, 0], zoom: 0.12, cam: [540, 840], note: 'shining gandharva in the sky points to a distant glowing hermitage fire',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'day', hutX: 820 }); FX.vignette(0.35);
        K.hero(GANDHARVA, { x: 260, y: feet(0.7, 900), s: 0.7, t, armR: ARM.point, eyes: 'n', mouth: 'smile', look: 0.8 });
        const k = eo(seg(lt, fi - 0.3, fi + 0.3)); FX.flames(820, 1160, 120 * k, 160 * k, t, k);
        K.hero(K.RAM, { x: 250, y: feet(0.6, 1400), s: 0.6, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4, noQuiver: true });
        FX.pill('आग में जाते ऋषि', 540, 430, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fi - 0.2, fi + 0.1)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fi, 'tock');
  }
  // 19 · end card
  {
    const st = cut(18);
    add({ id: 'S19', at: st, punch: 0, zoom: 0.08, cam: [540, 860], note: 'calm end card: shining light in the sky above the quiet swamp, follow pill',
      draw(lt, d, t) {
        swampBg(t); FX.vignette(0.35);
        const k = eo(seg(lt, 0, 1.0));
        pit(540, 1380, 760, 300, 0.2); lightBeam(540, 1380, 380, 0.6, t);
        K.hero(GANDHARVA, { x: 540, y: 820, s: 0.7, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0 });
        FX.sparkles(540, 700, 500, t, 16, '#FFF4C0', 0.8);
        FX.pill('क्या आप खोदते?', 540, 420, 44, '#2E5A3E', '#FFFFFF', eo(seg(lt, 0.3, 0.8)));
        FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1150, 40, '#2F8A5A', '#FFFFFF', eo(seg(lt, 0.8, 1.4)));
      } });
    cue(st, 'sparkle', { dur: 2.4, gain: 0.35 });
  }
  return { shots: S, cues: CUES };
}
