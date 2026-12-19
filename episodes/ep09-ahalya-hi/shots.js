// HINDI copy of ../ep09-ahalya/shots.js (anchors + on-screen text in Hindi). EP 9: SHE DID NOT TURN TO STONE. One shot per cut, placed on the narration's words.
// Look: ash-grey hermitage that blooms back into colour (grey to green); drifting ash; faint unseen Ahalya.
// Shot: { id, at, cam, zoom, pan, shake, punch, note, draw(lt, d, t) }. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// hermitage with a colour level k (0 = ash grey, 1 = full colour): drawn, then desaturated by an overlay
function ashPlace(t, k, o = {}) {
  PL.hermitage(t, { mood: o.mood || 'day', hutX: o.hutX ?? 800, sunX: o.sunX, sunY: o.sunY });
  if (k < 1) { ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = 1 - k; ctx.fillStyle = '#808080'; ctx.fillRect(-400, -400, 1900, 2800); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.28 * (1 - k); ctx.fillStyle = '#6E6A66'; ctx.fillRect(-400, -400, 1900, 2800); ctx.restore(); }
}
// drifting ash flakes
function ash(t, a = 1, n = 40) {
  ctx.save();
  for (let i = 0; i < n; i++) { const x = (rnd(i + 5) * 1400 - 160 + Math.sin(t * 0.8 + i) * 40 + t * 30) % 1400, y = ((rnd(i + 90) * 1800 + t * (50 + (i % 5) * 18)) % 1800) - 100; ctx.globalAlpha = a * (0.35 + 0.4 * rnd(i + 7)); ctx.fillStyle = i % 3 ? '#C9C4BE' : '#8F8A86'; ctx.beginPath(); ctx.arc(x - 100, y, 3 + rnd(i + 11) * 6, 0, TAU); ctx.fill(); }
  ctx.restore();
}
// petals raining down
function petals(t, a = 1, n = 36) {
  ctx.save();
  for (let i = 0; i < n; i++) { const x = rnd(i + 3) * 1200 - 60 + Math.sin(t * 1.6 + i) * 50, y = ((rnd(i + 30) * 1800 + t * (160 + (i % 4) * 40)) % 1800) - 120; ctx.globalAlpha = a; ctx.fillStyle = ['#F08FAE', '#FFD43B', '#FFFFFF', '#E8742C'][i % 4]; ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.beginPath(); ctx.ellipse(0, 0, 16, 8, 0, 0, TAU); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// a faint, unseen figure: Ahalya drawn translucent and ash-coloured
function unseen(o, a) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; K.hero(K.AHALYA, o); ctx.restore();
}
function eyeSlash(x, y, s, k) { // "unseen" icon: eye with a slash
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineCap = 'round';
  ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.quadraticCurveTo(0, -80, 90, 0); ctx.quadraticCurveTo(0, 80, -90, 0); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1E1416'; ctx.beginPath(); ctx.arc(0, 0, 28, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#D62839'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-90, -80); ctx.lineTo(90, 80); ctx.stroke(); ctx.restore();
}
// a cart-and-box silhouette on eight wheels for the teaser
function boxCart(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#3A3A42'; ctx.fillRect(-300, -190, 600, 170); ctx.fillStyle = '#55555F'; ctx.fillRect(-300, -190, 600, 22); ctx.fillStyle = '#2A2A30'; for (let i = -2; i <= 2; i++) ctx.fillRect(i * 110 - 6, -190, 12, 170);
  for (let i = 0; i < 8; i++) { const wx = -270 + i * 77; ctx.fillStyle = '#1E1416'; ctx.beginPath(); ctx.arc(wx, 0, 36, 0, TAU); ctx.fill(); ctx.fillStyle = '#8A5A2B'; ctx.beginPath(); ctx.arc(wx, 0, 16, 0, TAU); ctx.fill(); }
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: a grey stone statue of a woman, then a red cross strikes it out
  {
    const st = Wd('पत्थर', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.2, cam: [540, 800], shake: (lt) => (lt > st ? 6 * Math.max(0, 1 - (lt - st) * 3) : 0), note: 'HOOK: grey stone statue of Ahalya in the ash hermitage; a red cross slashes across it on "stone"',
      draw(lt, d, t) {
        ashPlace(t, 0); FX.vignette(0.45);
        FX.silhouette(() => K.hero(K.AHALYA, { x: 540, y: 1480, s: 1.45, t: 0, armR: ARM.down, eyes: 'closed', mouth: 'flat' }), '#8C8C94', 1);
        FX.pill('पत्थर?', 540, 400, 90, '#55555F', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
        const k = eo(seg(lt, st, st + 0.18)); ctx.save(); ctx.strokeStyle = '#D62839'; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(240, 520); ctx.lineTo(240 + 600 * k, 520 + 800 * k); ctx.moveTo(840, 520); ctx.lineTo(840 - 600 * k, 520 + 800 * k); ctx.stroke(); ctx.restore();
        ash(t, 0.7, 24);
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(st, 'slam', { gain: 0.7 });
  }
  // 2 · Valmiki says something stranger
  {
    const st = at('वाल्मीकि', 0), sr = Wd('अनोखा', 0) - st;
    add({ id: 'S02', at: st, punch: 0.12, zoom: 0.2, cam: [540, 800], note: 'Valmiki in a dawn ashram, hand raised, glow text "UNSEEN" pops at "stranger"',
      draw(lt, d, t) {
        ashPlace(t, 0.9, { mood: 'dawn', hut: false }); FX.glow(540, 800, 520, '#FFE08A', 0.3);
        K.hero(K.VALMIKI, { x: 540, y: 1500, s: 1.35, t, armR: ARM.bless, mouth: 'smile', look: 0.2 });
        FX.pill('वाल्मीकि', 540, 250, 60, '#D9A441', '#1E1416', eob(seg(lt, 0.1, 0.3)));
        FX.glowText('अनदेखी', 540, 420, 120, '#FFE08A', eob(seg(lt, sr, sr + 0.25)), -0.04);
      } });
    cue(st, 'pop'); cue(st + sr, 'slam', { gain: 0.6 });
  }
  // 3 · Ram and Lakshman walk into the grey, empty hermitage
  {
    const st = cut(1);
    add({ id: 'S03', at: st, punch: 0.06, pan: [-50, 0, 50, 0], zoom: 0.1, cam: [540, 900], note: 'wide: Ram and Lakshman walk toward the ash-grey hut, ash drifting',
      draw(lt, d, t) {
        ashPlace(t, 0); FX.vignette(0.4);
        const x = lerp(160, 520, eio(seg(lt, 0, d)));
        K.hero(K.LAKSHMAN, { x: x - 130, y: feet(0.62, 1300), s: 0.62, t, walk: lt * 8 + 0.5, armR: ARM.down, mouth: 'flat', look: 0.7 });
        K.hero(K.RAM, { x, y: feet(0.62, 1300), s: 0.62, t, walk: lt * 8, armR: ARM.down, mouth: 'flat', look: 0.7 });
        ash(t, 0.9);
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 4 · silent and grey: empty hut, dead stillness
  {
    const st = at('शांत', 1);
    add({ id: 'S04', at: st, punch: 0.08, zoom: 0.2, cam: [700, 1050], note: 'push in on the empty grey hut and cold fire pit, ash drifts, no one there',
      draw(lt, d, t) {
        ashPlace(t, 0, { hutX: 620, hutS: 0.9 }); FX.vignette(0.55); ash(t, 1, 50);
        FX.pill('सूना', 540, 480, 70, '#55555F', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'thud', { gain: 0.5 });
  }
  // 5 · Here lived Ahalya, wife of Gautama (colour flashback)
  {
    const st = cut(2), g = Wd('गौतम', 2) - st;
    add({ id: 'S05', at: st, punch: 0.1, zoom: 0.12, pan: [-30, 0, 30, 0], cam: [540, 820], note: 'flashback in full colour: Ahalya and Gautama side by side at their hut, name pills',
      draw(lt, d, t) {
        ashPlace(t, 1, { mood: 'dawn', hutX: 800, hutS: 0.55 }); FX.sparkles(540, 800, 400, lt, 10);
        K.hero(K.AHALYA, { x: 300, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.chest, mouth: 'smile', look: 0.4 });
        K.hero(K.GAUTAMA, { x: 760, y: feet(0.9, 1300), s: 0.9, t, flip: true, armR: ARM.bless, mouth: 'smile', look: -0.4 });
        FX.pill('अहल्या', 300, 520, 46, '#6A8A4A', '#FFFFFF', eob(seg(lt, 0.3, 0.5)));
        FX.pill('गौतम', 760, 520, 46, '#6A8A4A', '#FFFFFF', eob(seg(lt, g, g + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.3, 'pop', { gain: 0.5 }); cue(st + g, 'pop', { gain: 0.5 });
  }
  // 6 · Indra disguised as her husband tricked her
  {
    const st = cut(3), dg = Wd('रूप', 3) - st, tr = Wd('छल', 3) - st;
    add({ id: 'S06', at: st, punch: 0.12, zoom: 0.14, cam: [540, 820], note: 'Indra in a shimmering Gautama look at the hut door, his crown shadow behind; Ahalya at a distance, eyes wide on "tricked". Nothing more.',
      draw(lt, d, t) {
        ashPlace(t, 1, { mood: 'dusk', hutX: 820, hutS: 0.55 }); FX.vignette(0.35);
        const sh = eo(seg(lt, dg, dg + 0.5));
        FX.glow(300, 780, 380, '#7FB0FF', 0.35 * sh);
        if (sh > 0) { ctx.save(); ctx.globalAlpha = 0.5 * sh; K.hero(K.INDRA, { x: 270, y: feet(0.9, 1300), s: 0.9, t, eyes: 'n', mouth: 'flat', look: 0.4 }); ctx.restore(); }
        ctx.save(); ctx.globalAlpha = 1 - 0.55 * sh; K.hero(K.GAUTAMA, { x: 300, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.down, mouth: 'smile', look: 0.5 }); ctx.restore();
        K.hero(K.AHALYA, { x: 800, y: feet(0.9, 1300), s: 0.9, t, flip: true, armR: ARM.down, eyes: lt > tr ? 'wide' : 'n', mouth: lt > tr ? 'o' : 'smile', look: -0.4 });
        FX.pill('इंद्र', 300, 480, 50, '#7A3A9A', '#FFFFFF', eob(seg(lt, dg, dg + 0.2)));
        FX.sparkles(300, 800, 260, lt * 1.5, 12, '#9FC4FF', sh);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + dg, 'sparkle', { dur: 1.4, gain: 0.6 }); cue(st + tr, 'thud', { gain: 0.6 });
  }
  // 7 · Gautama returned and raged
  {
    const st = cut(4), rg = Wd('क्रोध', 4) - st;
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.24, cam: [540, 780], shake: (lt) => 3 + (lt > rg ? 10 * Math.max(0, 1 - (lt - rg) * 3) : 0), note: 'Gautama close-up in a stormy red-dusk, eyes angry, glow flashes on "raged"',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dark', hut: false }); FX.flash('#8E1E2E', 0.3); FX.vignette(0.55);
        K.hero(K.GAUTAMA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.up, eyes: 'angry', mouth: 'frown', brow: -1, look: 0.1 });
        FX.flash('#FFFFFF', 0.4 * clamp(1 - Math.abs(lt - rg) * 7));
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + rg, 'thud');
  }
  // 8 · the curse: live unseen
  {
    const st = cut(5), us = Wd('अनदेखी', 5) - st;
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], shake: () => 3, note: 'Gautama points; Ahalya fades from solid to faint, eye-slash icon appears on "unseen"',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dark', hut: false }); FX.flash('#4A0A1A', 0.3); FX.vignette(0.5);
        K.hero(K.GAUTAMA, { x: 250, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -1, look: 0.7 });
        const f = eio(seg(lt, us - 0.2, us + 1.2));
        unseen({ x: 800, y: feet(0.9, 1300), s: 0.9, t, flip: true, armR: ARM.chest, eyes: 'sad', mouth: 'frown', look: -0.3 }, lerp(1, 0.18, f));
        FX.glowText('शाप', 540, 400, 120, '#FF5A5A', eob(seg(lt, 0.1, 0.35)), -0.04);
        eyeSlash(800, 640, 1.0, eob(seg(lt, us, us + 0.25)));
      } });
    cue(st, 'slam', { gain: 0.6 }); cue(st + us, 'whoosh');
  }
  // 9 · on air and ash: Ahalya, faint, on a bed of ash with a thin breath of wind
  {
    const st = at('हवा', 5), ax = Wd('राख', 5) - st;
    add({ id: 'S09', at: st, punch: 0.1, zoom: 0.18, cam: [540, 880], note: 'faint Ahalya sits in silent meditation on a bed of ash; wind streaks (air) then ash flakes pile on "ash"',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hut: false }); ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = 0.85; ctx.fillStyle = '#808080'; ctx.fillRect(-400, -400, 1900, 2800); ctx.restore(); FX.vignette(0.5);
        ctx.fillStyle = '#B9B4AE'; ctx.beginPath(); ctx.ellipse(540, 1290, 330, 44, 0, 0, TAU); ctx.fill();
        unseen({ x: 540, y: feet(1.05, 1290), s: 1.05, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'flat' }, 0.3);
        FX.streaks(t, 1, 0.35 * (1 - seg(lt, ax, ax + 0.2)), '#FFFFFF', 7); ash(t * 1.6, seg(lt, ax - 0.2, ax + 0.4), 50);
        FX.pill('हवा', 250, 420, 56, '#9FB4C8', '#1E1416', eob(seg(lt, 0.2, 0.4))); FX.pill('राख', 830, 420, 56, '#6E6A66', '#FFFFFF', eob(seg(lt, ax, ax + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + ax, 'pop', { gain: 0.5 });
  }
  // 10 · no one will see you, until Ram comes
  {
    const st = cut(6), rm = Wd('राम', 6) - st;
    add({ id: 'S10', at: st, punch: 0.1, zoom: 0.16, cam: [540, 800], note: 'the grey hut, a nearly invisible outline of Ahalya; at "Ram" a warm glow and RAM text appear in the distance',
      draw(lt, d, t) {
        ashPlace(t, 0, { hutX: 780 }); FX.vignette(0.5);
        unseen({ x: 400, y: feet(1.0, 1300), s: 1.0, t, armR: ARM.chest, eyes: 'closed', mouth: 'flat' }, 0.14);
        eyeSlash(540, 560, 0.9, eob(seg(lt, 0.1, 0.35)) * (1 - seg(lt, rm - 0.1, rm + 0.15)));
        FX.glow(900, 760, 500 * eo(seg(lt, rm, rm + 0.5)), '#FFE08A', 0.6); ash(t, 0.8, 30);
        bigText('राम', 800, 520, 120, '#FFD43B', 0.06, eob(seg(lt, rm, rm + 0.2)));
      } });
    cue(st, 'thud', { gain: 0.4 }); cue(st + rm, 'sparkle', { dur: 1.2 });
  }
  // 11 · thousands of years: day-night cycles over the grey hermitage
  {
    const st = cut(7), yr = Wd('हज़ारों', 7) - st;
    add({ id: 'S11', at: st, punch: 0.05, zoom: 0.1, cam: [540, 860], note: 'time-lapse: sun and moon circle over the grey hermitage, shadows slide, "1000s OF YEARS"',
      draw(lt, d, t) {
        const ph = lt * 1.5, night = 0.5 + 0.5 * Math.sin(ph * TAU);
        ashPlace(t, 0, { mood: night > 0.5 ? 'dark' : 'day', hutX: 800, sunX: 540 + 380 * Math.cos(ph * TAU), sunY: 420 - 200 * Math.sin(ph * TAU) });
        FX.flash('#0B0612', 0.35 * night); ash(t * 2, 1, 50);
        FX.pill('हज़ारों साल', 540, 420, 52, '#55555F', '#FFFFFF', eob(seg(lt, yr, yr + 0.25)));
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 12 · Ram steps inside
  {
    const st = cut(8), rm = Wd('राम', 8) - st;
    add({ id: 'S12', at: st, punch: 0.2, zoom: 0.2, cam: [540, 800], shake: (lt) => (lt > 0.6 ? 10 * Math.max(0, 1 - (lt - 0.6) * 3) : 0), note: 'Ram strides into the grey frame; a ring of colour ripples from his footstep',
      draw(lt, d, t) {
        ashPlace(t, 0); const u = eo(seg(lt, 0, 0.8));
        K.hero(K.RAM, { x: 540, y: feet(lerp(0.95, 1.1, u), 1300), s: lerp(0.95, 1.1, u), t, walk: lt * 6, armR: ARM.down, mouth: 'flat', look: 0.1 });
        const r = seg(lt, 0.6, 1.4); if (r > 0) { ctx.save(); ctx.globalAlpha = 1 - r; ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 16; ctx.beginPath(); ctx.ellipse(540, 1300, 80 + r * 600, 20 + r * 110, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
        ash(t, 0.8, 30);
      } });
    cue(st + rm, 'thud'); cue(st + 0.6, 'slam', { gain: 0.6 });
  }
  // 13 · the grey ash glowed: grey to green bloom
  {
    const st = cut(9), gl = Wd('चमक', 9) - st;
    add({ id: 'S13', at: st, punch: 0.2, zoom: 0.18, cam: [540, 880], note: 'THE SIGNATURE: colour blooms outward from the ground, grey to green, golden glow and sparkles',
      draw(lt, d, t) {
        const k = eo(seg(lt, gl - 0.4, gl + 1.2)); ashPlace(t, k); FX.glow(540, 1100, 900 * k, '#FFE08A', 0.5 * k);
        FX.sparkles(540, 1000, 520, lt, 28, '#FFE08A', k); ash(t, 1 - k, 40);
        FX.flash('#FFFFFF', 0.45 * clamp(1 - Math.abs(lt - gl) * 5));
        FX.glowText('चमक उठी', 540, 440, 110, '#FFE08A', eob(seg(lt, gl, gl + 0.25)), 0.04);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + gl, 'sparkle', { dur: 2.2 }); cue(st + gl, 'pop');
  }
  // 14 · Ahalya appears, shining like moonlight
  {
    const st = cut(10), ap = Wd('प्रकट', 10) - st;
    add({ id: 'S14', at: st, punch: 0.12, zoom: 0.18, cam: [540, 780], note: 'Ahalya fades in, moonlit white glow, calm smile',
      draw(lt, d, t) {
        ashPlace(t, 1, { mood: 'dawn' }); FX.glow(540, 800, 650, '#EAF4FF', 0.55);
        unseen({ x: 540, y: 1500, s: 1.4, t, armR: ARM.chest, mouth: 'smile', eyes: 'n', look: 0.1 }, eio(seg(lt, ap - 0.1, ap + 0.8)));
        FX.sparkles(540, 800, 400, lt, 22, '#EAF4FF'); FX.pill('अहल्या', 540, 340, 62, '#6A8A4A', '#FFFFFF', eob(seg(lt, ap + 0.2, ap + 0.4)));
      } });
    cue(st + ap, 'sparkle', { dur: 1.8 }); cue(st + ap + 0.1, 'pop', { gain: 0.6 });
  }
  // 15 · Ram and Lakshman touch her feet
  {
    const st = cut(11), ft = Wd('छुए', 11) - st;
    add({ id: 'S15', at: st, punch: 0.1, zoom: 0.12, cam: [540, 880], note: 'Ram and Lakshman bow low with folded hands before Ahalya, respectful, gentle glow at her feet',
      draw(lt, d, t) {
        ashPlace(t, 1, { mood: 'dawn' }); const b = eio(seg(lt, ft - 0.5, ft + 0.3));
        K.hero(K.AHALYA, { x: 540, y: feet(1.0, 1290), s: 1.0, t, armR: ARM.bless, mouth: 'smile', look: 0.0 });
        K.hero(K.RAM, { x: 230, y: feet(0.82, 1300) + 50 * b, s: 0.82, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.5 * b, mouth: 'smile', eyes: 'closed', look: 0.7 });
        K.hero(K.LAKSHMAN, { x: 850, y: feet(0.82, 1300) + 50 * b, s: 0.82, t, flip: true, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.5 * b, mouth: 'smile', eyes: 'closed', look: -0.7 });
        FX.glow(540, 1230, 260 * b, '#FFE08A', 0.6 * b); FX.sparkles(540, 1200, 200, lt, 10, '#FFE08A', b);
      } });
    cue(st + ft, 'pop'); cue(st + ft, 'sparkle', { dur: 1.4, gain: 0.5 });
  }
  // 16 · she welcomed them with water and fruit
  {
    const st = cut(12);
    add({ id: 'S16', at: st, punch: 0.1, zoom: 0.14, pan: [30, 0, -30, 0], cam: [540, 820], note: 'Ahalya offers a bowl of fruit and a water pot; Ram receives with folded hands',
      draw(lt, d, t) {
        ashPlace(t, 1, { mood: 'day', hutX: 810, hutS: 0.55 });
        K.hero(K.AHALYA, { x: 300, y: feet(0.95, 1300), s: 0.95, t, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 0.9), mouth: 'smile', look: 0.6 });
        K.hero(K.RAM, { x: 760, y: feet(0.95, 1300), s: 0.95, t, flip: true, armR: ARM.chest, armL: [-0.35, -2.55], mouth: 'smile', look: -0.5 });
        FX.sparkles(300, 800, 260, lt, 10);
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 17 · flowers rained from the sky
  {
    const st = cut(13);
    add({ id: 'S17', at: st, punch: 0.06, zoom: 0.14, cam: [540, 820], note: 'petals rain from above onto the three standing in a bright, full-colour hermitage',
      draw(lt, d, t) {
        ashPlace(t, 1, { mood: 'day' }); FX.glow(540, 500, 700, '#FFFFFF', 0.4);
        K.hero(K.AHALYA, { x: 540, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.bless, mouth: 'smile', eyes: 'closed', look: 0.1 });
        K.hero(K.RAM, { x: 230, y: feet(0.8, 1300), s: 0.8, t, armR: ARM.chest, mouth: 'smile', look: 0.6 });
        K.hero(K.LAKSHMAN, { x: 850, y: feet(0.8, 1300), s: 0.8, t, flip: true, armR: ARM.chest, mouth: 'smile', look: -0.6 });
        petals(t, 1);
      } });
    cue(st, 'sparkle', { dur: 2.4 });
  }
  // 18 · Gautama returns, the family whole
  {
    const st = cut(14), wh = Wd('पूरा', 14) - st;
    add({ id: 'S18', at: st, punch: 0.1, zoom: 0.16, cam: [540, 800], note: 'Gautama and Ahalya reunited, hands folded, warm glow, sparkles on "whole"',
      draw(lt, d, t) {
        ashPlace(t, 1, { mood: 'dawn', hutX: 810, hutS: 0.6 }); FX.glow(540, 800, 600, '#FFE08A', 0.35 + 0.2 * eo(seg(lt, wh, wh + 0.4)));
        const u = eo(seg(lt, 0, 0.8));
        K.hero(K.AHALYA, { x: 360, y: feet(1.0, 1300), s: 1.0, t, armR: ARM.chest, armL: [-0.35, -2.55], mouth: 'smile', look: 0.4 });
        K.hero(K.GAUTAMA, { x: lerp(1000, 740, u), y: feet(1.0, 1300), s: 1.0, t, walk: u < 1 ? lt * 7 : 0, flip: true, armR: ARM.bless, mouth: 'smile', look: -0.4 });
        FX.sparkles(540, 800, 400, lt, 18); petals(t, 0.6, 14);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + wh, 'sparkle', { dur: 1.6 });
  }
  // 19 · Next: the box that five thousand men pulled
  {
    const st = cut(15), bx = Wd('संदूक', 15) - st, mn = Wd('लोग', 15) - st;
    add({ id: 'S19', at: st, punch: 0.15, zoom: 0.14, pan: [-40, 0, 40, 0], cam: [540, 840], note: 'teaser: dark iron box on eight wheels rolling in, "5,000 MEN" pill',
      draw(lt, d, t) {
        PL.sky(t, { mood: 'dusk' }); ctx.fillStyle = '#5B4A3A'; ctx.fillRect(-400, 1060, 1900, 900); FX.vignette(0.4);
        boxCart(lerp(1300, 540, eo(seg(lt, 0, 1.2))), 1090, 1.5 + 0.06 * Math.sin(lt * 3));
        FX.pill('पाँच हज़ार लोग', 540, 470, 90, '#B8323E', '#FFFFFF', eob(seg(lt, mn, mn + 0.25)));
      } });
    cue(st, 'thud', { gain: 0.6 }); cue(st + mn, 'slam', { gain: 0.6 });
  }
  // 20 · PART 10
  {
    const st = at('अगली', 15), pr = Wd('अगली', 15) - st, tn = Wd('फ़ॉलो', 15) - st;
    add({ id: 'S20', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'dusk hermitage, Ram and Lakshman walk on toward Mithila, PART 10 card + FOLLOW pill',
      draw(lt, d, t) {
        ashPlace(t, 1, { mood: 'dusk' }); FX.flash('#000000', 0.45); FX.vignette(0.55);
        K.hero(K.RAM, { x: 380, y: feet(0.75, 1300), s: 0.75, t, walk: lt * 6, armR: ARM.down, mouth: 'smile', look: 0.6 });
        K.hero(K.LAKSHMAN, { x: 230, y: feet(0.75, 1300), s: 0.75, t, walk: lt * 6 + 0.5, armR: ARM.down, mouth: 'smile', look: 0.6 });
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('भाग दस', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, tn + 0.2, tn + 0.4))); }
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + pr, 'slam'); cue(st + tn, 'thud');
  }
  return { shots: S, cues: CUES };
}
