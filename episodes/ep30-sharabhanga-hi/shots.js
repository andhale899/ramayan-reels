// HINDI copy of ../ep30-sharabhanga/shots.js (anchors + on-screen text in Hindi). EP 30: THE SAGE WHO WAITED FOR RAM. One shot per cut, placed on the words of the narration.
// Look: white fire + sky blue. Signature visual: Indra sky chariot, and a sage stepping into a fire that turns him to shining light.
// Local: SHARABHANGA, skyBg, indraChariot, fireRing, risingLight.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const SHARABHANGA = { ...K.SAGE, skin: '#D0A27C', hairCol: '#F0ECE4', beard: '#D8D4CC', stole: '#F4EDE0', stoleDark: '#CFC8BC', top: '#F4EDE0', lower: '#F4EDE0', lowerDark: '#CFC8BC', belt: '#CFC8BC' };
const YOUNG = { ...SHARABHANGA, hairCol: '#2A1E1C', beard: '#2A1E1C', brow: '#2A1E1C' };
const INDRA = { ...K.INDRA };
const RAM = { ...K.RAM };

function skyBg(t, o = {}) {   // sky blue to white; clouds; ground optional
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, o.top || '#3E86C8'); g.addColorStop(0.6, '#8EC4EA'); g.addColorStop(1, '#F2F8FC');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  for (let i = 0; i < 6; i++) { const x = ((i * 300 + t * 20) % 1600) - 300, y = 260 + (i % 3) * 330; ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.beginPath(); ctx.ellipse(x, y, 190, 56, 0, 0, TAU); ctx.ellipse(x + 90, y - 30, 120, 50, 0, 0, TAU); ctx.fill(); }
  if (!o.ground) { ctx.fillStyle = '#E8F2FA'; ctx.fillRect(-400, 1290, 1900, 1200); }
  if (o.ground) { ctx.fillStyle = '#6AA05A'; ctx.fillRect(-400, 1290, 1900, 1200); ctx.fillStyle = '#4E8A48'; ctx.fillRect(-400, 1290, 1900, 12); }
}
function hermitBg(t, o = {}) { PL.hermitage(t, { mood: o.mood || 'day', hutX: o.hutX ?? 840 }); }
function indraChariot(x, y, s, t, o = {}) {   // Indra standing on the sky chariot, shining
  FX.glow(x, y - 100 * s, 520 * s, '#FFF4C0', 0.45);
  K.chariotFront(x, y, s, t);
  K.hero(INDRA, { x: x - 40 * s, y: y - 40 * s - K.FEET * 0.8 * s, s: 0.8 * s, t, flip: !!o.flip, armR: o.armR || ARM.bless, eyes: o.eyes || 'n', mouth: o.mouth || 'smile', look: o.look || 0.2 });
}
function fireRing(x, y, w, h, t, a = 1) { FX.glow(x, y - h / 2, w * 1.5, '#FFD890', 0.5 * a); FX.flames(x, y, w, h, t, a); }
function risingLight(x, yBottom, w, a) {
  ctx.save(); ctx.globalAlpha = a * 0.55; const g = ctx.createLinearGradient(0, yBottom, 0, -300); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(x - w / 2, yBottom); ctx.lineTo(x - w, -300); ctx.lineTo(x + w, -300); ctx.lineTo(x + w / 2, yBottom); ctx.closePath(); ctx.fill(); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Sharabhanga close-up, chariot glow in sky behind
  {
    const so = Wd('किसी', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 780], note: 'HOOK: old sage face close-up, eyes on the horizon; Indra chariot shining small in the sky behind; big text',
      draw(lt, d, t) {
        skyBg(t); FX.vignette(0.3);
        const k = eo(seg(lt, 0.1, 0.9)); indraChariot(820, lerp(700, 520, k), 0.35, t);
        K.hero(SHARABHANGA, { x: 440, y: 1540, s: 1.7, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.6 });
        FX.glowText('देवता आए।', 540, 230, 100, '#FFFFFF', eob(seg(lt, 0.15, 0.4)), 0);
        FX.glowText('किसी और का इंतज़ार', 540, 360, 70, '#FFF4C0', eob(seg(lt, 0.4, 0.7)), 0);
      } });
    cue(0.1, 'sparkle', { dur: 1.6, gain: 0.5 }); cue(so, 'pop', { gain: 0.6 });
  }
  // 2 · Sharabhanga, old sage of great prayer
  {
    const st = cut(1), pr = Wd('तपस्या', 1) - st;
    add({ id: 'S02', at: st, punch: 0.1, zoom: 0.14, cam: [540, 820], note: 'the sage sits in prayer outside his hut, glow rings',
      draw(lt, d, t) {
        hermitBg(t); FX.vignette(0.3); FX.glow(540, 900, 500, '#FFF4C0', 0.3);
        K.hero(SHARABHANGA, { x: 540, y: feet(1.15, 1400), s: 1.15, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'smile', look: 0 });
        FX.rings(540, 800, t, '#FFF4C0', 3, 0);
        FX.pill('ऋषि शरभंग', 540, 400, 52, '#3E86C8', '#FFFFFF', eob(seg(lt, Wd('शरभंग', 1) - st, Wd('शरभंग', 1) - st + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 });
  }
  // 3 · Ram comes to the hermitage
  {
    const st = cut(2), pa = Wd('राजकुमार', 2) - st;
    add({ id: 'S03', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 850], note: 'Ram, Sita and Lakshman walk toward the hermitage hut',
      draw(lt, d, t) {
        hermitBg(t, { hutX: 840 }); FX.vignette(0.3);
        K.hero(K.LAKSHMAN, { x: 130, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3, noQuiver: true });
        K.hero(K.SITA, { x: 350, y: feet(0.8, 1400), s: 0.8, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
        K.hero(RAM, { x: 580, y: feet(0.9, 1400), s: 0.9, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3, noQuiver: true });
        FX.pill('राजकुमार राम', 540, 420, 52, '#4E9A6A', '#FFFFFF', eob(seg(lt, pa, pa + 0.25)));
      } });
    cue(st, 'whoosh', { gain: 0.3 });
  }
  // 4 · blazing chariot in the sky
  {
    const st = cut(3), bl = Wd('दमकता', 3) - st;
    add({ id: 'S04', at: st, punch: 0.2, zoom: 0.14, cam: [540, 800], note: 'heroes look up; a blazing golden chariot descends in a sky of rays',
      draw(lt, d, t) {
        skyBg(t, { ground: true }); FX.vignette(0.3);
        const k = eo(seg(lt, 0, 1.2));
        FX.glow(700, lerp(100, 520, k), 700, '#FFF4C0', 0.55);
        K.chariotFront(700, lerp(100, 560, k), 0.6, t);
        K.hero(RAM, { x: 160, y: feet(0.75, 1400), s: 0.75, t, armR: ARM.point, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0.8, noQuiver: true });
        K.hero(K.SITA, { x: 400, y: feet(0.7, 1400), s: 0.7, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.8 });
        FX.pill('दमकता रथ', 540, 1050, 50, '#C9961A', '#FFFFFF', eob(seg(lt, bl, bl + 0.25)));
      } });
    cue(st, 'whoosh', { dur: 1.5, gain: 0.5 }); cue(st + bl, 'sparkle', { dur: 1.4, gain: 0.6 });
  }
  // 5 · Indra, king of the gods
  {
    const st = cut(4), ki = Wd('इंद्र', 4) - st;
    add({ id: 'S05', at: st, punch: 0.15, zoom: 0.2, cam: [540, 790], note: 'Indra close-up on the chariot, crown, blue stole, shining',
      draw(lt, d, t) {
        skyBg(t); FX.glow(540, 800, 600, '#FFF4C0', 0.5); FX.vignette(0.25);
        K.hero(INDRA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0 });
        FX.sparkles(540, 800, 400, t, 14, '#FFFFFF', 1);
        FX.pill('इंद्र, देवताओं के राजा', 540, 330, 48, '#2F8FC0', '#FFFFFF', eob(seg(lt, ki - 0.1, ki + 0.2)));
      } });
    cue(st, 'slam', { gain: 0.5 });
  }
  // 6 · came to take sage to heaven
  {
    const st = cut(5), he = Wd('स्वर्ग', 5) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'Indra on chariot beckons the sage, golden heaven gate glows high in the clouds',
      draw(lt, d, t) {
        skyBg(t); FX.vignette(0.25);
        const k = eo(seg(lt, he - 0.3, he + 0.5)); FX.glow(250, 380, 420 * k + 60, '#FFE08A', 0.6 * k); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#E8C060'; ctx.fillRect(150, 400, 200, 160); ctx.beginPath(); ctx.moveTo(130, 400); ctx.lineTo(250, 300); ctx.lineTo(370, 400); ctx.fill(); ctx.restore();
        indraChariot(700, 1000, 0.8, t, { armR: ARM.reach, flip: false });
        K.hero(SHARABHANGA, { x: 200, y: feet(0.85, 1400), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.6 });
        FX.pill('स्वर्ग ले जाने', 540, 1250, 46, '#2F8FC0', '#FFFFFF', eob(seg(lt, he - 0.1, he + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + he, 'sparkle', { dur: 1.2, gain: 0.5 });
  }
  // 7 · Indra sees Ram and stops
  {
    const st = cut(6), sp = Wd('रुक', 6) - st;
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.16, cam: [540, 810], note: 'Indra raises a hand in surprise, looks down at Ram; Ram small at left',
      draw(lt, d, t) {
        skyBg(t, { ground: true }); FX.vignette(0.3);
        indraChariot(660, 760, 0.8, t, { armR: ARM.up, eyes: 'wide', mouth: 'o', look: -0.7 });
        K.hero(RAM, { x: 190, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.6, noQuiver: true });
        FX.pill('इंद्र रुके', 540, 330, 56, '#2F8FC0', '#FFFFFF', eob(seg(lt, sp - 0.1, sp + 0.2)));
      } });
    cue(st, 'tock', { gain: 0.5 }); cue(st + sp, 'pop');
  }
  // 8 · not yet, Ram: first finish your work
  {
    const st = cut(7), no = Wd('नहीं', 7) - st;
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.2, cam: [540, 800], note: 'Indra close-up speaking kindly, hand raised in a stop sign, glow',
      draw(lt, d, t) {
        skyBg(t); FX.glow(540, 800, 560, '#FFF4C0', 0.45); FX.vignette(0.25);
        K.hero(INDRA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.2 });
        FX.pill('अभी नहीं, राम', 540, 330, 64, '#C9961A', '#FFFFFF', eob(seg(lt, no - 0.1, no + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 });
  }
  // 9 · chariot vanishes
  {
    const st = cut(8), va = Wd('ओझल', 8) - st;
    add({ id: 'S09', at: st, punch: 0.1, zoom: 0.1, cam: [540, 840], note: 'chariot shrinks into the sky in a trail of sparkles, empty blue',
      draw(lt, d, t) {
        skyBg(t, { ground: true }); FX.vignette(0.25);
        const k = eo(seg(lt, 0, 1.4));
        ctx.save(); ctx.globalAlpha = 1 - k; indraChariot(lerp(600, 900, k), lerp(700, 200, k), lerp(0.7, 0.2, k), t); ctx.restore();
        FX.sparkles(lerp(600, 900, k), lerp(700, 200, k), 200, t, 12, '#FFFFFF', 1 - k * 0.5);
        K.hero(RAM, { x: 300, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.6, noQuiver: true });
      } });
    cue(st, 'whoosh', { dur: 1.6, gain: 0.5 });
  }
  // 10 · I refused heaven to see you first
  {
    const st = cut(9), re = Wd('ठुकराया', 9) - st;
    add({ id: 'S10', at: st, punch: 0.1, zoom: 0.16, cam: [540, 820], note: 'Sharabhanga and Ram face to face, the sage smiling warmly with a hand on Ram; glow',
      draw(lt, d, t) {
        hermitBg(t); FX.glow(540, 800, 520, '#FFE8B0', 0.3); FX.vignette(0.3);
        K.hero(SHARABHANGA, { x: 300, y: feet(1.1, 1400), s: 1.1, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.4 });
        K.hero(RAM, { x: 790, y: feet(1.05, 1400), s: 1.05, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: -0.4, noQuiver: true });
        FX.pill('आपसे मिलना था', 540, 400, 46, '#3E86C8', '#FFFFFF', eob(seg(lt, re, re + 0.25)));
      } });
    cue(st, 'tock'); cue(st + re, 'pop');
  }
  // 11 · lit a sacred fire
  {
    const st = cut(10), fi = Wd('अग्नि', 10) - st;
    add({ id: 'S11', at: st, punch: 0.15, zoom: 0.14, cam: [540, 840], note: 'the sage kneels and lights a sacred fire; flames grow; Ram stands back',
      draw(lt, d, t) {
        hermitBg(t); FX.vignette(0.35);
        const k = eo(seg(lt, fi - 0.2, fi + 0.8)); fireRing(540, 1330, 200 + 160 * k, 100 + 260 * k, t, k);
        K.hero(SHARABHANGA, { x: 220, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.6 });
        K.hero(RAM, { x: 900, y: feet(0.8, 1400), s: 0.8, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.6, noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + fi, 'sparkle', { dur: 1.4, gain: 0.5 });
  }
  // 12 · steps calmly into the flames
  {
    const st = cut(11), fl = Wd('लपटों', 11) - st;
    add({ id: 'S12', at: st, punch: 0.1, zoom: 0.18, cam: [540, 820], note: 'the sage steps into the fire with folded hands, calm, eyes closed, white glow',
      draw(lt, d, t) {
        hermitBg(t); FX.vignette(0.4);
        const k = eo(seg(lt, 0, 1.6));
        fireRing(540, 1340, 420, 380, t, 1);
        K.hero(SHARABHANGA, { x: lerp(260, 540, k), y: feet(1.05, 1400 - 20 * k), s: 1.05, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'smile', look: 0 });
        FX.flames(540, 1340, 380 * k, 200 * k, t, 0.8 * k);
        FX.pill('शांत भाव से', 540, 400, 64, '#E8742C', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'tock'); cue(st + fl, 'sparkle', { dur: 1.2, gain: 0.5 });
  }
  // 13 · the fire did not burn him, it lifted him
  {
    const st = cut(12), li = Wd('उठा', 12) - st;
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'white-gold light beam from the fire lifts the sage upward, sparkles, no harm',
      draw(lt, d, t) {
        hermitBg(t); FX.flash('#FFFFFF', 0.15); FX.vignette(0.35);
        const k = eo(seg(lt, li - 0.3, li + 1.0));
        fireRing(540, 1340, 340, 260, t, 1 - 0.4 * k); risingLight(540, 1340, 300, 0.4 + 0.5 * k);
        K.hero(SHARABHANGA, { x: 540, y: lerp(feet(1.0, 1380), 700, k), s: 1.0, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'smile', look: 0 });
        FX.sparkles(540, 800, 450, t, 18, '#FFFFFF', 1);
        FX.pill('आग ने उठा लिया', 540, 330, 56, '#C9961A', '#FFFFFF', eob(seg(lt, li, li + 0.25)));
      } });
    cue(st, 'sparkle', { dur: 2.2, gain: 0.7 });
  }
  // 14 · young and shining like gold
  {
    const st = cut(13), yo = Wd('जवान', 13) - st;
    add({ id: 'S14', at: st, punch: 0.15, zoom: 0.18, cam: [540, 790], note: 'young shining golden Sharabhanga in the sky, halo rays, close-up',
      draw(lt, d, t) {
        skyBg(t, { top: '#F2C860' }); FX.glow(540, 780, 700, '#FFF4C0', 0.7); FX.vignette(0.2);
        const k = eo(seg(lt, 0, 0.6));
        K.hero({ ...YOUNG, skin: '#F2C26A', shade: '#D9A44A' }, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0 });
        FX.sparkles(540, 780, 450, t, 20, '#FFFFFF', k);
        FX.pill('जवान और चमकते', 540, 330, 54, '#C9961A', '#FFFFFF', eob(seg(lt, Wd('जवान', 13) - st, Wd('जवान', 13) - st + 0.2)));
      } });
    cue(st, 'slam', { gain: 0.5 }); cue(st + 0.2, 'sparkle', { dur: 1.6, gain: 0.5 });
  }
  // 15 · flew past the gods to Brahma world
  {
    const st = cut(14), br = Wd('ब्रह्म', 14) - st;
    add({ id: 'S15', at: st, punch: 0.1, zoom: 0.12, cam: [540, 840], note: 'the shining sage rises through clouds past small devas toward a golden light at the top',
      draw(lt, d, t) {
        skyBg(t, { top: '#F2D890' }); FX.vignette(0.2);
        const k = eo(seg(lt, 0, 2.4));
        FX.glow(540, 200, 520, '#FFF4C0', 0.7);
        ctx.save(); ctx.globalAlpha = 0.9; K.hero(K.AGNI, { x: 180, y: feet(0.4, 1000), s: 0.4, t, armR: ARM.down, eyes: 'n', mouth: 'smile' });
        K.hero(INDRA, { x: 900, y: feet(0.4, 800), s: 0.4, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile' });
        ctx.restore();
        K.hero({ ...YOUNG, skin: '#F2C26A', shade: '#D9A44A' }, { x: 540, y: lerp(1500, 760, k), s: 0.75, t, armR: ARM.up, armL: [-2.75, -0.15], eyes: 'n', mouth: 'smile', look: 0 });
        FX.sparkles(540, 700, 400, t, 16, '#FFFFFF', 1);
        FX.pill('ब्रह्मलोक', 540, 380, 54, '#C9961A', '#FFFFFF', eob(seg(lt, br - 0.1, br + 0.2)));
      } });
    cue(st, 'whoosh', { dur: 2.4, gain: 0.6 });
  }
  // 16 · hermits beg Ram for help
  {
    const st = cut(15), be = Wd('माँगी', 15) - st;
    add({ id: 'S16', at: st, punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'a crowd of hermits with folded hands before Ram, who listens gently',
      draw(lt, d, t) {
        hermitBg(t, { mood: 'day' }); FX.vignette(0.3);
        const H = [K.SAGE, K.VASHISHTHA, K.GAUTAMA];
        for (let i = 0; i < 3; i++) K.hero(H[i], { x: 140 + i * 190, y: feet(0.8, 1400), s: 0.8, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.2, eyes: 'sad', mouth: 'flat', brow: 0.7, look: 0.4 });
        K.hero(RAM, { x: 830, y: feet(1.05, 1400), s: 1.05, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.3, noQuiver: true });
        FX.pill('हमारी मदद करो', 540, 420, 52, '#B8742F', '#FFFFFF', eob(seg(lt, be - 0.1, be + 0.2)));
      } });
    cue(st, 'tock');
  }
  // 17 · a hill, not made of stone
  {
    const st = cut(16), no = Wd('पत्थर', 16) - st;
    add({ id: 'S17', at: st, punch: 0.15, pan: [-20, 0, 20, 0], zoom: 0.14, cam: [540, 830], note: 'distant pale hill in grey mist, a shape that is not rock, the group small at the left, hermits pointing',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#4A5262'); g.addColorStop(1, '#C8C4C0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
        ctx.fillStyle = '#E8E4DC'; ctx.beginPath(); ctx.moveTo(100, 1150); ctx.quadraticCurveTo(420, 640, 540, 600); ctx.quadraticCurveTo(700, 560, 1000, 1150); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#C4BFB4'; for (let i = 0; i < 14; i++) { const x = 300 + rnd(i) * 500, y = 760 + rnd(i + 4) * 300; ctx.beginPath(); ctx.ellipse(x, y, 40 + rnd(i + 2) * 30, 16, rnd(i) * 3, 0, TAU); ctx.fill(); }
        ctx.fillStyle = '#26382E'; ctx.fillRect(-400, 1230, 1900, 1200);
        for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.ellipse(((i * 320 + t * 20) % 1500) - 200, 1100, 240, 60, 0, 0, TAU); ctx.fillStyle = 'rgba(210,210,215,0.3)'; ctx.fill(); }
        FX.vignette(0.5);
        K.hero(RAM, { x: 200, y: feet(0.8, 1400), s: 0.8, t, armR: ARM.down, eyes: 'wide', mouth: 'flat', look: 0.7, noQuiver: true });
        K.hero(K.SAGE, { x: 420, y: feet(0.75, 1400), s: 0.75, t, armR: ARM.point, eyes: 'sad', mouth: 'flat', look: 0.8 });
        FX.pill('पत्थर का नहीं', 540, 400, 54, '#6A727E', '#FFFFFF', eob(seg(lt, no - 0.2, no + 0.1)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + no, 'thud', { gain: 0.6 });
  }
  // 18 · end card
  {
    const st = cut(17);
    add({ id: 'S18', at: st, punch: 0, zoom: 0.08, cam: [540, 860], note: 'calm end card: a shining light fading upward over the hermitage at dawn, follow pill',
      draw(lt, d, t) {
        hermitBg(t); FX.vignette(0.3);
        const k = eo(seg(lt, 0, 1.0));
        risingLight(540, 1200, 320, 0.4); FX.sparkles(540, 700, 480, t, 16, '#FFFFFF', 0.9);
        K.hero(RAM, { x: 540, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0, noQuiver: true });
        FX.pill('क्या आप रुकते?', 540, 330, 44, '#3E86C8', '#FFFFFF', eo(seg(lt, 0.3, 0.8)));
        FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1150, 40, '#C9961A', '#FFFFFF', eo(seg(lt, 0.8, 1.4)));
      } });
    cue(st, 'sparkle', { dur: 2.4, gain: 0.35 });
  }
  return { shots: S, cues: CUES };
}
