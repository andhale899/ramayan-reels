// HINDI copy of ../ep06-divine-weapons/shots.js (anchors + on-screen text in Hindi). EP 6: DIVINE WEAPONS WITH FACES. One shot per cut, placed on the narration's words.
// Look: night sky, violet + electric blue; glowing weapon-spirits (with faces and folded hands) in a ring around young Ram.
// Local props: astra() weapon being, ring(), nightSky(), tally(). Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const VIO = '#8A4DFF', BLU = '#3BC4FF', PAL = '#EAD9FF';

// night sky: u 0..1 = how violet/starry (0 = dusk blue-grey); red 0..1 turns it blood-orange red (no gore, just sky)
function nightSky(t, o = {}) {
  const u = o.u ?? 1, red = o.red ?? 0, dawn = o.dawn ?? 0;
  const mix = (a, b, k) => { const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), k)).toString(16).padStart(2, '0')).join(''); };
  const g = ctx.createLinearGradient(0, -300, 0, 1500);
  const top = mix(mix('#3A4A6A', '#140A38', u), '#5A0F1E', red), bot = mix(mix('#6A7A9A', '#4A2A9A', u), '#D8452A', red);
  g.addColorStop(0, mix(top, '#2A2A6A', dawn)); g.addColorStop(1, mix(bot, '#F6A96B', dawn));
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
  for (let i = 0; i < 70; i++) { const x = rnd(i) * 1300 - 110, y = rnd(i + 90) * 1200, tw = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.fillStyle = `rgba(255,255,255,${(0.25 + 0.6 * tw * rnd(i + 9)) * u * (1 - red * 0.8) * (1 - dawn)})`; ctx.beginPath(); ctx.arc(x, y, 2 + rnd(i + 5) * 3, 0, TAU); ctx.fill(); }
  ctx.fillStyle = mix('#0E0820', '#2A0A12', red); ctx.beginPath(); ctx.moveTo(-100, 1500); ctx.lineTo(-100, 1180); ctx.lineTo(160, 1090); ctx.lineTo(420, 1190); ctx.lineTo(700, 1070); ctx.lineTo(960, 1180); ctx.lineTo(1200, 1100); ctx.lineTo(1200, 1500); ctx.fill();
}
function face(x, y, r, k = 1, mood = 'smile') {   // a glowing little face: white eyes, dark pupils, calm mouth
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp(k);
  for (const sx of [-1, 1]) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.ellipse(sx * r * 0.42, 0, r * 0.26, r * (mood === 'closed' ? 0.07 : 0.2), 0, 0, TAU); ctx.fill(); if (mood !== 'closed') { ctx.fillStyle = '#1A0F3A'; ctx.beginPath(); ctx.arc(sx * r * 0.42, 0, r * 0.1, 0, TAU); ctx.fill(); } }
  ctx.strokeStyle = '#1A0F3A'; ctx.lineWidth = Math.max(3, r * 0.07); ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, r * 0.35, r * 0.28, 0.2, Math.PI - 0.2); ctx.stroke();
  ctx.restore();
}
function hands(x, y, s, fold) {   // two small hands: apart at the sides -> pressed together (namaste)
  for (const sx of [-1, 1]) { const hx = x + sx * lerp(95, 12, fold) * s, hy = y + lerp(40, -10, fold) * s; ctx.strokeStyle = '#F2C79A'; ctx.lineWidth = 12 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + sx * 55 * s, y + 70 * s); ctx.lineTo(hx, hy); ctx.stroke(); ctx.fillStyle = '#F2C79A'; ctx.beginPath(); ctx.ellipse(hx, hy, 15 * s, 22 * s, sx * lerp(0.3, 0, fold), 0, TAU); ctx.fill(); }
}
// weapon-being. kind: chakra | vajra | brahma | mace | trident. o: fold 0..1, k appear 0..1, bow 0..1 (tilts toward the centre), tint colour
function astra(x, y, s, t, kind, o = {}) {
  const k = o.k ?? 1, fold = o.fold ?? 0, col = o.tint || (kind === 'vajra' ? BLU : kind === 'brahma' ? '#FFE08A' : kind === 'chakra' ? '#FFB84D' : VIO);
  ctx.save(); ctx.translate(x, y + Math.sin(t * 2 + (o.ph || 0)) * 10 * s); ctx.scale(s * (0.6 + 0.4 * eob(k)), s * (0.6 + 0.4 * eob(k))); ctx.rotate((o.rot || 0) + 0.25 * (o.bow || 0));
  FX.glow(0, 0, 230, col, 0.55 * k); FX.glow(0, 0, 120, '#FFFFFF', 0.3 * k);
  ctx.globalAlpha = clamp(k * 1.4);
  const fillG = (c1, c2) => { const g = ctx.createLinearGradient(0, -120, 0, 120); g.addColorStop(0, c1); g.addColorStop(1, c2); return g; };
  if (kind === 'chakra') {
    ctx.save(); ctx.rotate(t * 1.2); for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.fillStyle = '#FFD580'; ctx.beginPath(); ctx.moveTo(-12, -92); ctx.lineTo(12, -92); ctx.lineTo(0, -142); ctx.fill(); } ctx.restore();
    ctx.fillStyle = '#D98B1E'; ctx.beginPath(); ctx.arc(0, 0, 96, 0, TAU); ctx.fill(); ctx.fillStyle = fillG('#FFF1B8', '#FFB84D'); ctx.beginPath(); ctx.arc(0, 0, 80, 0, TAU); ctx.fill();
  } else if (kind === 'vajra') {
    ctx.fillStyle = fillG('#E8F8FF', col); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sx * 18, -60); ctx.quadraticCurveTo(sx * 90, -120, sx * 40, -190); ctx.quadraticCurveTo(sx * 20, -120, sx * 6, -100); ctx.fill(); ctx.beginPath(); ctx.moveTo(sx * 18, 60); ctx.quadraticCurveTo(sx * 90, 120, sx * 40, 190); ctx.quadraticCurveTo(sx * 20, 120, sx * 6, 100); ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(0, -200); ctx.lineTo(26, -70); ctx.lineTo(26, 70); ctx.lineTo(0, 200); ctx.lineTo(-26, 70); ctx.lineTo(-26, -70); ctx.fill();
    ctx.fillStyle = fillG('#FFFFFF', '#8FD8FF'); ctx.beginPath(); ctx.arc(0, 0, 74, 0, TAU); ctx.fill(); ctx.strokeStyle = BLU; ctx.lineWidth = 8; ctx.stroke();
  } else if (kind === 'brahma') {
    ctx.fillStyle = fillG('#FFF8D8', '#FFC94D'); ctx.beginPath(); ctx.moveTo(0, -240); ctx.lineTo(70, -40); ctx.lineTo(40, 170); ctx.lineTo(-40, 170); ctx.lineTo(-70, -40); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; for (const a of [-0.5, 0, 0.5]) { ctx.save(); ctx.rotate(a); ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(18, -240); ctx.lineTo(-18, -240); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.fill();
  } else if (kind === 'trident') {
    ctx.strokeStyle = VIO; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(0, -150); ctx.moveTo(-60, -100); ctx.quadraticCurveTo(-60, -170, -50, -200); ctx.moveTo(60, -100); ctx.quadraticCurveTo(60, -170, 50, -200); ctx.moveTo(0, -150); ctx.lineTo(0, -230); ctx.stroke();
    ctx.strokeStyle = '#E8D4FF'; ctx.lineWidth = 6; ctx.stroke(); ctx.fillStyle = fillG('#EAD9FF', VIO); ctx.beginPath(); ctx.arc(0, 0, 66, 0, TAU); ctx.fill();
  } else {   // mace
    ctx.strokeStyle = '#B98316'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(0, -80); ctx.stroke();
    ctx.fillStyle = fillG('#FFE08A', '#D98B1E'); ctx.beginPath(); ctx.arc(0, -50, 82, 0, TAU); ctx.fill();
  }
  face(0, kind === 'mace' ? -50 : 0, kind === 'vajra' ? 52 : 58, k, o.mood || 'smile');
  hands(0, 20, 1, fold);
  ctx.restore();
}
// a ring (ellipse) of weapons around (cx, cy); kinds cycle; fold appears one by one with stagger
function ring(cx, cy, rx, ry, n, s, t, o = {}) {
  const kinds = o.kinds || ['chakra', 'vajra', 'brahma', 'trident', 'mace'];
  const order = [...Array(n).keys()].map((i) => ({ i, a: -Math.PI / 2 + (i / n) * TAU + (o.spin || 0) }));
  order.sort((p, q) => Math.sin(p.a) - Math.sin(q.a));   // back ones first
  for (const { i, a } of order) {
    const ap = clamp(((o.k ?? 1) * (1 + (o.stagger ?? 0.5) * n) - i * (o.stagger ?? 0.5)));
    const dep = 0.65 + 0.35 * (Math.sin(a) * 0.5 + 0.5);
    astra(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, s * dep, t, kinds[i % kinds.length], { k: ap, fold: o.fold ?? 0, bow: Math.cos(a) * -(o.bow ?? 0), ph: i * 1.3, mood: o.mood });
  }
}
function tally(x, y, n, lt, red = 0) {   // n night marks; the last one pops in
  for (let i = 0; i < 6; i++) {
    const on = i < n, px = x + (i - 2.5) * 120, pop = i === n - 1 ? eob(clamp(lt * 4)) : 1;
    ctx.save(); ctx.translate(px, y); ctx.scale(on ? pop : 1, on ? pop : 1);
    ctx.fillStyle = on ? (i === 5 && red ? '#FF5A3A' : '#FFE08A') : 'rgba(255,255,255,0.18)'; if (on) FX.glow(0, 0, 70, i === 5 && red ? '#FF5A3A' : '#FFE08A', 0.5);
    ctx.beginPath(); ctx.arc(0, 0, 36, Math.PI, 0); ctx.lineTo(36, 40); ctx.lineTo(-36, 40); ctx.fill(); ctx.restore();   // little diya shapes
    ctx.fillStyle = on ? '#FFFFFF' : 'rgba(255,255,255,0.25)'; ctx.beginPath(); ctx.ellipse(px, y - 54, 10, 18, 0, 0, TAU); ctx.fill();
  }
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const ram = (o) => K.hero(K.PRINCE_RAM, { kid: 0.2, noQuiver: true, mouth: 'smile', ...o });

  // 1 · HOOK: ring of glowing weapons with faces around a tiny Ram
  {
    const fc = Wd('चेहरे', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.24, cam: [540, 800], shake: (lt) => (lt > fc ? 8 * Math.max(0, 1 - (lt - fc) * 3) : 0), note: 'HOOK: ring of five glowing weapon-spirits with faces, young Ram tiny in the middle, "FACES" slam',
      draw(lt, d, t) {
        nightSky(t); FX.glow(540, 1000, 700, VIO, 0.35);
        ram({ x: 540, y: feet(0.62, 1270), s: 0.62, t, armR: ARM.bowHold, look: 0, eyes: 'n' });
        ring(540, 840, 400, 160, 5, 0.9, t, { k: 1, spin: lt * 0.08 });
        FX.sparkles(540, 800, 500, lt, 22, PAL);
        FX.glowText('चेहरे', 540, 330, 190, BLU, eob(seg(lt, fc, fc + 0.2)), -0.04);
        FX.flash(BLU, 0.4 * clamp(1 - Math.abs(lt - fc) * 5));
      } });
    cue(0.1, 'sparkle', { dur: 2, gain: 0.7 }); cue(fc, 'slam', { gain: 0.8 });
  }
  // 2 · ...and they bowed: weapons tilt toward Ram
  {
    const st = at('झुक', 0), bw = 0.25;
    add({ id: 'S02', at: st, punch: 0.12, zoom: 0.18, cam: [540, 800], note: 'all weapons bow toward young Ram, "A TEENAGER" tag on him',
      draw(lt, d, t) {
        nightSky(t); FX.glow(540, 900, 700, BLU, 0.3);
        ring(540, 800, 400, 140, 5, 0.9, t, { k: 1, bow: eio(seg(lt, 0, 0.7)), fold: eio(seg(lt, 0.2, 0.9)), spin: 0.2 });
        ram({ x: 540, y: feet(0.95, 1300), s: 0.95, t, armR: ARM.bless, armL: [-0.1, -0.1], look: 0.1 });
        FX.pill('एक किशोर', 540, 1080, 52, VIO, '#FFFFFF', eob(seg(lt, Wd('किशोर', 0) - st, Wd('किशोर', 0) - st + 0.2)));
      } });
    cue(st, 'whoosh'); cue(st + 0.5, 'sparkle', { dur: 1.2, gain: 0.6 });
  }
  // 3 · Ram and Lakshman had just defeated Tataka
  {
    const st = cut(1), tk = Wd('ताड़का', 1) - st;
    add({ id: 'S03', at: st, punch: 0.08, pan: [-30, 0, 30, 0], zoom: 0.12, cam: [540, 820], note: 'forest at dusk: the two princes stand tall, a dark demoness-shaped smoke dissolves, name pill TATAKA',
      draw(lt, d, t) {
        PL.forest(t, {}); FX.flash('#2A1048', 0.35);
        K.demonShadow(780, 1000, 0.9, 1 - eo(seg(lt, tk - 0.2, tk + 1.2)), t); FX.smoke(780, 950, 300, eo(seg(lt, tk, d)), '#2A1048', 0.7);
        ram({ x: 330, y: feet(0.82, 1300), s: 0.82, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.9), look: 0.7 });
        K.hero(K.PRINCE_LAKSHMAN, { x: 150, y: feet(0.72, 1300), s: 0.72, kid: 0.2, t, armR: ARM.chest, noQuiver: true, mouth: 'smile', look: 0.7 });
        FX.pill('ताड़का हारी', 540, 420, 50, '#7A3AB0', '#FFFFFF', eob(seg(lt, tk, tk + 0.2)));
      } });
    cue(st, 'whoosh'); cue(st + tk, 'thud');
  }
  // 4 · Vishwamitra calls every celestial weapon
  {
    const st = cut(2), ev = Wd('सारे', 2) - st;
    add({ id: 'S04', at: st, punch: 0.2, zoom: 0.2, cam: [540, 800], shake: () => 3, note: 'Vishwamitra, arms raised, glowing tendrils of light reach up to the sky; low angle',
      draw(lt, d, t) {
        nightSky(t, { u: 0.6 }); FX.vignette(0.4); FX.glow(540, 700, 800, VIO, 0.4 * eo(seg(lt, 0.3, 1.2)));
        K.hero(K.VISHWAMITRA, { x: 540, y: 1440, s: 1.35, t, armR: ARM.up, armL: [-2.75, -0.15], eyes: 'n', mouth: 'flat', brow: -0.4, look: 0 });
        FX.rings(540, 560, lt, PAL, 3, 0); FX.sparkles(540, 500, 400, lt * 1.6, 18, BLU);
        FX.shockLines(540, 520, 360, clamp((lt - ev) * 3) * (1 - clamp((lt - ev - 0.4) * 2)), PAL);
      } });
    cue(st, 'slam', { gain: 0.6 }); cue(st + ev, 'sparkle', { dur: 1.8 });
  }
  // 5 · night sky turns violet
  {
    const st = cut(3), vi = Wd('बैंगनी', 3) - st;
    add({ id: 'S05', at: st, punch: 0.06, zoom: 0.18, pan: [0, 30, 0, 0], cam: [540, 760], note: 'sky sweeps from dusk blue-grey to deep violet, stars switch on, a violet shockwave on VIOLET',
      draw(lt, d, t) {
        nightSky(t, { u: eio(seg(lt, 0.1, vi + 0.4)) }); FX.glow(540, 760, 900 * eo(seg(lt, vi - 0.1, vi + 0.6)), VIO, 0.5);
        ram({ x: 300, y: feet(0.62, 1280), s: 0.62, t, armR: ARM.chest, look: 0.6 });
        K.hero(K.VISHWAMITRA, { x: 760, y: feet(0.75, 1290), s: 0.75, t, flip: true, armR: ARM.bless, armL: [-0.1, -0.1], eyes: 'n', mouth: 'flat', look: 0.5 });
        FX.glowText('बैंगनी', 540, 300, 140, VIO, eob(seg(lt, vi, vi + 0.2)), 0.05);
      } });
    cue(st, 'whoosh'); cue(st + vi, 'slam', { gain: 0.6 });
  }
  // 6 · out of the dark they rose, glowing and alive
  {
    const st = cut(4), ri = Wd('उठे', 4) - st;
    add({ id: 'S06', at: st, punch: 0.08, zoom: 0.14, cam: [540, 960], pan: [0, -40, 0, 40], note: 'from under the horizon, dark shapes rise and ignite one by one into glowing faces',
      draw(lt, d, t) {
        nightSky(t); FX.glow(540, 1000, 700, BLU, 0.3);
        const up = eo(seg(lt, ri - 0.2, ri + 1.2));
        ring(540, lerp(1350, 800, up), 400, 160, 5, 0.85, t, { k: up, stagger: 0.7, mood: 'smile' });
        ram({ x: 540, y: feet(0.62, 1290), s: 0.62, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0 });
        FX.sparkles(540, 900, 520, lt, 24, PAL);
      } });
    cue(st + ri, 'whoosh'); cue(st + ri + 0.6, 'sparkle', { dur: 2 });
  }
  // 7 · The Chakra
  {
    const st = cut(5), ch = Wd('चक्र', 5) - st;
    add({ id: 'S07', at: st, punch: 0.16, zoom: 0.2, cam: [540, 780], note: 'close on the fiery Chakra spinning, face on its hub, name pill',
      draw(lt, d, t) {
        nightSky(t, { u: 0.9 }); FX.glow(540, 760, 700, '#FFB84D', 0.4);
        astra(540, 780, 1.9, t, 'chakra', { k: Math.max(0.4, eob(seg(lt, ch - 0.1, ch + 0.2))) });
        FX.flames(540, 1000, 700, 500, t * 1.4, 0.5);
        FX.pill('चक्र', 540, 330, 66, '#D98B1E', '#FFFFFF', eob(seg(lt, ch, ch + 0.2)));
      } });
    cue(st + ch, 'slam', { gain: 0.7 });
  }
  // 8 · The Vajra
  {
    const st = at('वज्र', 5), vj = 0.08;
    add({ id: 'S08', at: st, punch: 0.16, zoom: 0.2, cam: [540, 780], shake: (lt) => 10 * Math.max(0, 1 - lt * 4), note: 'electric-blue Vajra crackles with lightning, face on its centre',
      draw(lt, d, t) {
        nightSky(t, { u: 1 }); FX.glow(540, 760, 700, BLU, 0.45);
        astra(540, 780, 1.6, t, 'vajra', { k: eob(seg(lt, 0, 0.25)) });
        FX.shockLines(540, 780, 420, clamp(1 - lt * 3), BLU); FX.sparkles(540, 780, 360, lt * 3, 26, '#FFFFFF');
        FX.pill('वज्र', 540, 330, 66, '#1F8FD0', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
        FX.flash('#FFFFFF', 0.45 * clamp(1 - lt * 5));
      } });
    cue(st, 'slam', { gain: 0.8 }); cue(st + 0.05, 'zip');
  }
  // 9 · The Brahmastra
  {
    const st = at('ब्रह्मास्त्र', 5);
    add({ id: 'S09', at: st, punch: 0.2, zoom: 0.24, cam: [540, 780], shake: (lt) => 4 + 8 * Math.max(0, 1 - lt * 3), note: 'the Brahmastra: tall golden-white arrow-weapon, huge halo, face glowing, the mightiest one',
      draw(lt, d, t) {
        nightSky(t, { u: 1 }); FX.glow(540, 760, 900, '#FFE08A', 0.5); FX.sparkles(540, 760, 460, lt * 1.5, 22, '#FFFFFF');
        astra(540, 800, 1.6, t, 'brahma', { k: eob(seg(lt, 0, 0.3)) });
        FX.pill('ब्रह्मास्त्र', 540, 300, 62, '#C9961A', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
        FX.flash('#FFE08A', 0.5 * clamp(1 - lt * 4));
      } });
    cue(st, 'slam', { gain: 0.9 }); cue(st + 0.1, 'sparkle', { dur: 1.6 });
  }
  // 10 · each one had a face
  {
    const st = cut(6), fc = Wd('चेहरा', 6) - st;
    add({ id: 'S10', at: st, punch: 0.28, zoom: 0.34, cam: [540, 800], note: 'extreme close-up of one weapon face blinking, then a slow smile; calm, eerie',
      draw(lt, d, t) {
        nightSky(t, { u: 1 }); FX.vignette(0.5); FX.glow(540, 800, 600, VIO, 0.5);
        astra(540, 800, 2.6, t, 'trident', { k: 1, mood: lt > 0.6 && lt < 0.78 ? 'closed' : 'smile' });
        FX.pill('एक चेहरा', 540, 330, 66, VIO, '#FFFFFF', eob(seg(lt, fc, fc + 0.2)));
      } });
    cue(st, 'heartbeat', { gain: 0.7 }); cue(st + fc, 'pop');
  }
  // 11 · they folded their hands
  {
    const st = cut(7), fd = Wd('जोड़े', 7) - st;
    add({ id: 'S11', at: st, punch: 0.1, zoom: 0.14, cam: [540, 820], note: 'the five spirits close their hands in namaste one after another, light ripples out',
      draw(lt, d, t) {
        nightSky(t); FX.glow(540, 900, 700, BLU, 0.3);
        ring(540, 790, 410, 150, 5, 0.95, t, { k: 1, fold: eio(seg(lt, fd - 0.1, fd + 0.8)), bow: eio(seg(lt, fd, fd + 0.9)) * 0.7 });
        ram({ x: 540, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.hip, armL: [-0.1, -0.1], look: 0 });
        FX.rings(540, 800, Math.max(0, lt - fd), PAL, 3, 0);
      } });
    cue(st + fd, 'sparkle', { dur: 1.6 }); cue(st + fd + 0.3, 'pop', { gain: 0.5 });
  }
  // 12 · We are yours, Ram
  {
    const st = at('आपके', 7);
    add({ id: 'S12', at: st, punch: 0.2, zoom: 0.24, cam: [540, 780], note: 'weapon-spirit with folded hands in the foreground, Ram small behind; WE ARE YOURS text in electric blue',
      draw(lt, d, t) {
        nightSky(t); FX.glow(540, 780, 800, VIO, 0.35);
        ram({ x: 540, y: feet(0.62, 1290), s: 0.62, t, armR: ARM.chest, look: 0 });
        astra(300, 700, 1.3, t, 'vajra', { fold: 1, bow: 0.8 }); astra(780, 700, 1.3, t, 'chakra', { fold: 1, bow: -0.8, ph: 2 });
        FX.glowText('हम आपके हैं', 540, 330, 112, BLU, eob(seg(lt, 0.05, 0.3)), -0.03);
      } });
    cue(st, 'pop'); cue(st + 0.1, 'sparkle', { dur: 1.6 });
  }
  // 13 · Ram touched each one and promised
  {
    const st = cut(8), pr = Wd('वचन', 8) - st;
    add({ id: 'S13', at: st, punch: 0.1, zoom: 0.18, cam: [540, 800], note: 'Ram reaches out and touches the Brahmastra; it flares gold, then settles; sage watches from the edge',
      draw(lt, d, t) {
        nightSky(t); FX.glow(540, 780, 800, '#FFE08A', 0.3);
        astra(780, 720, 1.2, t, 'brahma', { fold: 1 - 0.5 * eo(seg(lt, 0.3, 0.8)) });
        K.hero(K.VISHWAMITRA, { x: 140, y: feet(0.62, 1290), s: 0.62, t, armR: ARM.bless, armL: [-0.1, -0.1], mouth: 'smile', look: 0.8 });
        ram({ x: 480, y: feet(0.95, 1300), s: 0.95, t, flip: false, armR: armMix(ARM.down, ARM.reach, eo(seg(lt, 0, 0.5))), look: 0.8 });
        FX.sparkles(700, 720, 220, lt * 2, 14, '#FFFFFF'); FX.flash('#FFE08A', 0.4 * clamp(1 - Math.abs(lt - 0.5) * 5));
        FX.pill('केवल ज़रूरत पर', 540, 360, 50, '#C9961A', '#FFFFFF', eob(seg(lt, Wd('केवल', 8) - st, Wd('केवल', 8) - st + 0.2)));
      } });
    cue(st + 0.5, 'pop'); cue(st + pr, 'sparkle', { dur: 1.2, gain: 0.6 });
  }
  // 14 · then the sage taught him something rarer
  {
    const st = cut(9);
    add({ id: 'S14', at: st, punch: 0.06, pan: [-40, 0, 40, 0], zoom: 0.12, cam: [540, 820], note: 'calm two-shot under the violet sky: sage teaches, Ram listens with hands folded, soft blue glow',
      draw(lt, d, t) {
        nightSky(t, { u: 0.8 }); FX.glow(540, 900, 700, BLU, 0.25);
        K.hero(K.VISHWAMITRA, { x: 280, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.bless, armL: [-0.1, -0.1], mouth: 'smile', look: 0.8 });
        ram({ x: 800, y: feet(0.8, 1300), s: 0.8, t, flip: true, armR: ARM.chest, armL: [-0.35, -2.5], look: 0.7 });
        FX.sparkles(540, 800, 400, lt, 14, PAL);
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 15 · how to call a weapon back
  {
    const st = cut(10), bk = Wd('वापस', 10) - st;
    add({ id: 'S15', at: st, punch: 0.14, zoom: 0.16, cam: [540, 780], note: 'a chakra flies away then reverses and returns to Ram open palm with a blue streak; "CALL IT BACK"',
      draw(lt, d, t) {
        nightSky(t); FX.glow(540, 780, 700, BLU, 0.25);
        const out = eio(seg(lt, 0, 0.9)), back = eio(seg(lt, bk - 0.3, bk + 0.5)), p = out * (1 - back);
        ram({ x: 220, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.point, look: 0.7 });
        for (let i = 1; i < 6; i++) astra(lerp(340, 940, p) - i * 40 * (back > 0 ? -1 : 1) * 0.3, 640, 0.35, t, 'chakra', { k: 0.12 * (6 - i) / 5 });
        astra(lerp(340, 940, p), 640, 0.7, t, 'chakra', { k: 1, ph: lt });
        FX.pill('वापस बुलाना', 540, 340, 56, '#1F8FD0', '#FFFFFF', eob(seg(lt, bk, bk + 0.2)));
      } });
    cue(st + 0.1, 'zip'); cue(st + bk, 'whoosh'); cue(st + bk + 0.4, 'pop');
  }
  // 16 · anyone can release, only a master withdraws (split)
  {
    const st = cut(11), rl = Wd('छोड़ना', 11) - st, ms = Wd('महारथी', 11) - st;
    add({ id: 'S16', at: st, punch: 0.08, zoom: 0.1, cam: [540, 800], note: 'split: RELEASE (bolt flying out, anyone) vs WITHDRAW (Ram palm up, bolt coming home); divider flashes',
      draw(lt, d, t) {
        ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 940, 2800); ctx.clip(); nightSky(t, { u: 0.8 }); FX.flash('#000000', 0.3);
        astra(270, 700, 1.1, t, 'vajra', { k: 1 }); FX.streaks(t * 3, 1, 0.5, BLU, 6); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(540, -400, 1000, 2800); ctx.clip(); nightSky(t, { u: 1 }); FX.flash('#000000', 0.1);
        ram({ x: 810, y: feet(0.82, 1300), s: 0.82, t, flip: true, armR: ARM.reach, look: -0.2 }); astra(810, 520, 0.7, t, 'vajra', { fold: 1, k: 1 }); ctx.restore();
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(534, -300, 12, 2400);
        FX.pill('छोड़े: कोई भी', 270, 400, 40, '#B8323E', '#FFFFFF', eob(seg(lt, rl, rl + 0.2))); FX.pill('लौटाए: महारथी', 810, 400, 40, '#2F8A5A', '#FFFFFF', eob(seg(lt, ms, ms + 0.2)));
        FX.flash('#FFFFFF', 0.35 * clamp(1 - Math.abs(lt - ms) * 6));
      } });
    cue(st + rl, 'tock'); cue(st + ms, 'slam', { gain: 0.6 });
  }
  // 17 · Ram learned it all before dawn
  {
    const st = cut(12), dw = Wd('भोर', 12) - st;
    add({ id: 'S17', at: st, punch: 0.06, zoom: 0.16, cam: [540, 820], pan: [20, 0, -20, 0], note: 'Ram sits cross-legged-ish bust, eyes closed, weapon-spirits circling softly; sky warms toward dawn',
      draw(lt, d, t) {
        nightSky(t, { u: 1, dawn: eio(seg(lt, dw - 0.3, d)) }); FX.glow(540, 850, 700, '#FFE08A', 0.3 * eo(seg(lt, dw, d)));
        ring(540, 560, 380, 90, 5, 0.6, t, { k: 1, fold: 1, spin: lt * 0.5 });
        ram({ x: 540, y: 1500, s: 1.25, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', look: 0 });
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.5 });
  }
  // 18 · they reached Siddhashrama
  {
    const st = cut(13), sd = Wd('सिद्धाश्रम', 13) - st;
    add({ id: 'S18', at: st, punch: 0.06, pan: [-50, 0, 50, 0], zoom: 0.1, cam: [540, 830], note: 'dawn hermitage in a forest clearing, Vishwamitra leads, Ram and Lakshman follow; name pill SIDDHASHRAMA',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'day' });
        const x = lerp(180, 600, eio(seg(lt, 0, d - 0.2)));
        K.hero(K.VISHWAMITRA, { x: x + 260, y: feet(0.75, 1300), s: 0.75, t, walk: lt * 7, armR: ARM.down, armL: [-0.1, -0.1], mouth: 'smile', look: 0.6 });
        ram({ x: x + 100, y: feet(0.7, 1300), s: 0.7, t, walk: lt * 7 + 1, armR: ARM.down, look: 0.6 });
        K.hero(K.PRINCE_LAKSHMAN, { x, y: feet(0.68, 1300), s: 0.68, kid: 0.2, t, walk: lt * 7 + 2, armR: ARM.down, noQuiver: true, mouth: 'smile', look: 0.6 });
        FX.pill('सिद्धाश्रम', 540, 420, 60, '#2F8A5A', '#FFFFFF', eob(seg(lt, sd, sd + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sd, 'pop');
  }
  // 19 · six nights of sacrifice began
  {
    const st = cut(14), sx = Wd('छह', 14) - st;
    add({ id: 'S19', at: st, punch: 0.1, zoom: 0.16, cam: [540, 780], note: 'yajna hall, fire lit, row of six diyas; first light up, "6 NIGHTS"',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.7 }); K.havan(540, 1250, 0.95, t, 0.7);
        K.hero(K.VISHWAMITRA, { x: 190, y: feet(0.62, 1230), s: 0.62, t, armR: ARM.chest, armL: [-0.35, -2.5], eyes: 'closed', mouth: 'flat' });
        tally(540, 520, 1, lt); FX.pill('छह रातें', 540, 340, 66, '#E8742C', '#FFFFFF', eob(seg(lt, sx, sx + 0.2))); FX.sparkles(540, 800, 380, lt, 12, '#FFB84D');
      } });
    cue(st, 'pop'); cue(st + 0.5, 'sparkle', { dur: 1.4, gain: 0.5 });
  }
  // 20 · demons coming
  {
    const st = cut(15), dm = Wd('राक्षस', 15) - st, aw = Wd('जागते', 15) - st;
    add({ id: 'S20', at: st, punch: 0.1, zoom: 0.16, cam: [540, 800], shake: () => 3, note: 'dark forest edge: demon shadows creep in at the sides; Ram alert in the centre, bow ready, eyes wide',
      draw(lt, d, t) {
        nightSky(t, { u: 1, red: 0.25 * eo(seg(lt, 0, d)) }); FX.vignette(0.5);
        K.demonShadow(150, 1050 - 40 * Math.abs(Math.sin(lt * 3)), 0.8, eo(seg(lt, dm, dm + 0.4)), t); K.demonShadow(940, 1020 - 40 * Math.abs(Math.sin(lt * 3 + 1)), 0.75, eo(seg(lt, dm + 0.2, dm + 0.6)), t);
        ram({ x: 540, y: feet(1.0, 1310), s: 1.0, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 10, y, 0, 1.1, 0.8), eyes: 'wide', mouth: 'flat', brow: -0.6, look: 0.4 });
        FX.pill('जागते रहे', 540, 420, 56, '#1F8FD0', '#FFFFFF', eob(seg(lt, aw, aw + 0.2)));
      } });
    cue(st + dm, 'alarm', { dur: 1.4, gain: 0.5 }); cue(st + aw, 'heartbeat');
  }
  // 21 · sixth night, sky went red
  {
    const st = cut(16), sx = Wd('छठी', 16) - st, rd = Wd('लाल', 16) - st;
    add({ id: 'S21', at: st, punch: 0.14, zoom: 0.16, cam: [540, 760], shake: (lt) => (lt > rd ? 12 * Math.max(0, 1 - (lt - rd) * 2) : 2), note: 'six diyas lit under a sky that floods red on RED; Ram tiny and still below',
      draw(lt, d, t) {
        nightSky(t, { u: 1, red: eio(seg(lt, rd - 0.2, rd + 0.5)) }); FX.vignette(0.5);
        tally(540, 520, 6, lt - sx, lt > rd ? 1 : 0);
        ram({ x: 540, y: feet(0.8, 1300), s: 0.8, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 10, y, 0, 0.9, 0.7), eyes: 'wide', mouth: 'flat', look: 0.3 });
        FX.flash('#FF3A2A', 0.4 * clamp(1 - Math.abs(lt - rd) * 4));
      } });
    cue(st + sx, 'tock'); cue(st + rd, 'slam', { gain: 0.8 }); cue(st + rd + 0.1, 'alarm', { dur: 1.4, gain: 0.6 });
  }
  // 22 · PART 7
  {
    const st = at('आगे', 16), pr = Wd('आगे', 16) - st, fr = Wd('फ़ॉलो', 16) - st;
    add({ id: 'S22', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'red sky, Ram alone with bow; PART 7 card + FOLLOW pill',
      draw(lt, d, t) {
        nightSky(t, { u: 1, red: 1 }); FX.vignette(0.6);
        ram({ x: 540, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 10, y, 0, 1.0, 0.8), eyes: 'wide', mouth: 'flat', brow: -0.6, look: 0.3 });
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('आगे क्या?', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('अगले भाग के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
