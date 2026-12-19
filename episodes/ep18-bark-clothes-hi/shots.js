// HINDI copy of ../ep18-bark-clothes/shots.js (anchors + on-screen text in Hindi). EP 18: BARK CLOTHES. One shot per cut, placed on the narration's words.
// Look: earth brown + silk pink; a staff spinning over the Sarayu and a sea of cows, then rough brown bark over silk.
// Local props: sarayu (river backdrop), cow, staffProp, silkCloth, barkCloth, cart, TRIJATA / bark outfit configs.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

const QUESTION = 'रेशम या छाल?';
const RAM = K.PRINCE_RAM, LAK = { ...K.PRINCE_LAKSHMAN, quiver: false }, SITA = { ...K.SITA, saree: '#E88AA8', sareeDark: '#B85A78', blouse: '#F2D28A', hair: 'tiara' };
const BARK = { lower: '#7A5A3A', lowerDark: '#5A4026', stole: '#5A4026', stoleDark: '#3E2C1A', border: '#3E2C1A', necklace: false, armband: false, bangles: false, earring: false, hair: 'jata' };
const RAM_B = { ...RAM, ...BARK }, LAK_B = { ...LAK, ...BARK }, SITA_B = { ...SITA, saree: '#7A5A3A', sareeDark: '#5A4026', blouse: '#5A4026', necklace: false, bangles: false, earring: false };
const TRIJATA = { ...K.SAGE, skin: '#B88A64', shade: '#9A6F4C', lower: '#EFE6CF', lowerDark: '#CFC4A8', top: '#EFE6CF', stole: '#B8A070', stoleDark: '#8F7A50', hairCol: '#EDEAE4', beard: '#EDEAE4', beads: '#5A2A18' };

function sarayu(t, o = {}) {   // wide river at golden hour, far bank, near bank
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#F6B87A'); g.addColorStop(0.55, '#FBE0A8'); g.addColorStop(1, '#BFE0E8'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  FX.glow(780, 640, 380, '#FFF1C8', 0.5);
  ctx.fillStyle = '#7A9A5A'; ctx.fillRect(-400, 980, 1900, 70);
  ctx.fillStyle = '#6FB4CC'; ctx.fillRect(-400, 1040, 1900, 360);
  ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 5; for (let i = 0; i < 12; i++) { const x = ((i * 190 + t * 40) % 1500) - 200, y = 1090 + (i % 4) * 70; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 90, y); ctx.stroke(); }
  ctx.fillStyle = '#B8924E'; ctx.fillRect(-400, 1400, 1900, 1200);
  if (o.dune !== false) { ctx.fillStyle = '#C9A25A'; ctx.beginPath(); ctx.ellipse(540, 1420, 700, 50, 0, 0, TAU); ctx.fill(); }
}
function cow(x, y, s = 1, flip = false, bob = 0) {   // y = hoof line
  ctx.save(); ctx.translate(x, y + Math.sin(bob) * 4); ctx.scale(flip ? -s : s, s);
  ctx.lineWidth = 5; ctx.strokeStyle = '#3A2A1C'; ctx.fillStyle = '#F4EBDD';
  for (const lx of [-50, -28, 28, 50]) { ctx.fillRect(lx - 7, -50, 14, 50); ctx.strokeRect(lx - 7, -50, 14, 50); }
  ctx.beginPath(); ctx.roundRect(-70, -130, 140, 90, 30); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#C98A52'; ctx.beginPath(); ctx.ellipse(-20, -100, 26, 18, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F4EBDD'; ctx.beginPath(); ctx.roundRect(54, -150, 56, 56, 18); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E8B8A8'; ctx.fillRect(86, -112, 24, 18);
  ctx.fillStyle = '#3A2A1C'; ctx.beginPath(); ctx.arc(80, -130, 5, 0, TAU); ctx.fill();
  ctx.beginPath(); ctx.moveTo(62, -150); ctx.lineTo(56, -176); ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-70, -110); ctx.quadraticCurveTo(-96, -90, -90, -50); ctx.stroke();
  ctx.restore();
}
function herd(t, n, k, y0 = 1350) {   // a sea of cows spreading toward camera
  for (let i = 0; i < n * k; i++) { const r = rnd(i + 40), row = Math.floor(i / 6), x = 80 + (i % 6) * 180 + (row % 2) * 90 + r * 30, y = y0 + row * 70 + 40; cow(x, y, 0.55 + row * 0.07, i % 3 === 0, t * 3 + i); }
}
function staffProp(x, y, rot = 0, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.strokeStyle = '#6A4220'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 200); ctx.lineTo(0, -240); ctx.stroke(); ctx.restore();
}
function cloth(x, y, w, h, col, dark, kind) {   // silk (smooth folds) or bark (rough strips)
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = col; ctx.strokeStyle = dark; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, kind === 'silk' ? 40 : 6); ctx.fill(); ctx.stroke();
  ctx.lineWidth = 5; for (let i = 1; i < 6; i++) { const xx = -w / 2 + (w * i) / 6; ctx.beginPath(); if (kind === 'silk') { ctx.moveTo(xx, -h / 2 + 10); ctx.quadraticCurveTo(xx + 24, 0, xx, h / 2 - 10); } else { ctx.moveTo(xx, -h / 2); ctx.lineTo(xx + rnd(i) * 30 - 15, -h / 6); ctx.lineTo(xx + rnd(i + 9) * 30 - 15, h / 6); ctx.lineTo(xx, h / 2); } ctx.stroke(); }
  ctx.restore();
}
function cart(x, y, s, t, o = {}) {   // simple wooden chariot, y = ground
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#B8863A'; ctx.strokeStyle = '#6A4220'; ctx.lineWidth = 8; ctx.beginPath(); ctx.roundRect(-190, -250, 380, 190, 20); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#E8B84A'; ctx.fillRect(-190, -250, 380, 28);
  for (const wx of [-110, 110]) { ctx.save(); ctx.translate(wx, -50); ctx.rotate(o.spin || 0); ctx.beginPath(); ctx.arc(0, 0, 60, 0, TAU); ctx.fillStyle = '#8A5A2B'; ctx.fill(); ctx.stroke(); for (let i = 0; i < 6; i++) { ctx.rotate(TAU / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -58); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Trijata face close-up, amazed
  {
    const hd = Wd('झुंड', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.2, cam: [540, 760], shake: (lt) => (lt > hd ? 8 * Math.max(0, 1 - (lt - hd) * 3) : 0), note: 'HOOK: old poor Trijata face fills screen, wide eyes; big text',
      draw(lt, d, t) {
        sarayu(t); FX.flash('#3A1E0A', 0.25); FX.vignette(0.5);
        K.hero(TRIJATA, { x: 540, y: 1680, s: 1.7, t, armR: ARM.down, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0.0 });
        bigText('एक लाठी फेंकी', 540, 290, 84, '#FFD43B', -0.03, eob(seg(lt, 0.05, 0.3)));
        bigText('= गायों का झुंड', 540, 430, 84, '#FFB0C8', 0.03, eob(seg(lt, hd - 0.3, hd - 0.05)));
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(hd, 'pop', { gain: 0.9 });
  }
  // 2 · Ram giving away everything
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.12, zoom: 0.14, cam: [540, 800], note: 'Ram in silk hands out gold; coins fall; people wait with open hands',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.glow(540, 780, 640, '#FFE08A', 0.4);
        K.hero(RAM, { x: 540, y: feet(1.0, 1330), s: 1.0, kid: 0.1, t, armR: ARM.reach, armL: [1.0, 0.4], eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        for (let i = 0; i < 18; i++) { const u = (lt * 0.7 + i / 18) % 1, a = i * 2.4; ctx.beginPath(); ctx.arc(540 + Math.cos(a) * 420 * u, 700 - Math.sin(u * Math.PI) * 200 + u * 300, 20, 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#B98316'; ctx.stroke(); }
        FX.sparkles(540, 700, 440, lt, 14);
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.6 });
  }
  // 3 · old Trijata comes with his staff
  {
    const st = cut(2), sf = Wd('लाठी', 2) - st;
    add({ id: 'S03', at: st, punch: 0.12, pan: [-30, 0, 30, 0], zoom: 0.12, cam: [540, 820], note: 'Trijata walks in, leaning on a staff; Ram waits; TRIJATA pill',
      draw(lt, d, t) {
        sarayu(t, { dune: false }); FX.vignette(0.3);
        const w = eo(seg(lt, 0, 1.2));
        K.hero(RAM, { x: 830, y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.5, noQuiver: true });
        K.hero(TRIJATA, { x: lerp(-60, 300, w), y: feet(0.95, 1330), s: 0.95, t, walk: w < 1 ? lt * 5 : 0, armR: ARM.down, holdR: (x, y) => staffProp(x, y - 60, 0.05, 0.85), eyes: 'n', mouth: 'flat', look: 0.6 });
        FX.pill('त्रिजट', 300, 420, 50, '#8F6A3A', '#FFFFFF', eob(seg(lt, sf - 0.5, sf - 0.3)));
      } });
    cue(st, 'slide', { gain: 0.4 }); cue(st + sf, 'tock');
  }
  // 4 · "throw it as far as you can"
  {
    const st = cut(3), fr = Wd('दूर', 3) - st;
    add({ id: 'S04', at: st, punch: 0.15, zoom: 0.18, cam: [540, 780], note: 'Ram close-up smiling, pointing out over the river; FAR pill',
      draw(lt, d, t) {
        sarayu(t); FX.vignette(0.35);
        K.hero(RAM, { x: 400, y: 1520, s: 1.45, kid: 0.1, t, armR: ARM.point, eyes: 'n', mouth: 'smile', look: 0.9, noQuiver: true });
        FX.pill('जितनी दूर हो सके', 660, 380, 46, '#8F6A3A', '#FFFFFF', eob(seg(lt, fr, fr + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fr, 'pop');
  }
  // 5 · he spun it with all his strength
  {
    const st = cut(4), sp = Wd('घुमाकर', 4) - st;
    add({ id: 'S05', at: st, punch: 0.2, zoom: 0.22, cam: [540, 780], shake: (lt) => (lt > sp + 0.8 ? 8 : 0), note: 'Trijata winds up and spins the staff over his head, face straining',
      draw(lt, d, t) {
        sarayu(t); FX.vignette(0.4);
        K.hero(TRIJATA, { x: 540, y: 1560, s: 1.4, t, armR: ARM.up, eyes: 'angry', mouth: 'o', brow: -0.6, look: 0.2 });
        FX.shockLines(540, 760, 520, clamp((lt - sp - 0.7) * 4) * (1 - clamp((lt - sp - 1.1) * 3)), '#FFE08A');
        staffProp(740, 540, lt * 14, 0.9);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sp + 0.9, 'zip');
  }
  // 6 · flew across the Sarayu (wide)
  {
    const st = cut(5), rv = Wd('सरयू', 5) - st;
    add({ id: 'S06', at: st, punch: 0.1, pan: [-30, 0, 40, 0], zoom: 0.1, cam: [540, 820], note: 'wide: the staff spins in a long arc across the river toward the far bank; SARAYU pill',
      draw(lt, d, t) {
        sarayu(t); FX.vignette(0.3);
        const u = eo(seg(lt, 0, d)), x = lerp(100, 980, u), y = 1000 - Math.sin(u * Math.PI) * 600;
        FX.glow(x, y, 90, '#FFE08A', 0.5); staffProp(x, y, u * 20, 0.7);
        K.hero(TRIJATA, { x: 140, y: feet(0.6, 1500), s: 0.6, t, armR: ARM.up, eyes: 'n', mouth: 'o', look: 0.9 });
        FX.pill('सरयू नदी', 540, 380, 50, '#2F7A9A', '#FFFFFF', eob(seg(lt, rv, rv + 0.2)));
      } });
    cue(st, 'zip', { gain: 0.8 });
  }
  // 7 · every cow up to where it fell: sea of cows
  {
    const st = cut(6), fl = Wd('गिरी', 6) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.1, cam: [540, 860], note: 'the staff lands upright on the far bank; a sea of cows fills the ground in front, EVERY COW pill',
      draw(lt, d, t) {
        sarayu(t); FX.vignette(0.3);
        const k = eo(seg(lt, 0.3, 2.0)); staffProp(940, 960 + eob(seg(lt, fl - 0.3, fl)) * 40, 0.05, 0.7);
        FX.sparkles(940, 840, 140, lt, 8);
        herd(t, 24, k);
        K.hero(RAM, { x: 200, y: feet(0.55, 1330), s: 0.55, kid: 0.1, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.6, noQuiver: true });
        FX.pill('हर गाय', 540, 330, 54, '#C9561C', '#FFFFFF', eob(seg(lt, Wd('हर', 6) - st, Wd('हर', 6) - st + 0.2)));
      } });
    cue(st + fl, 'thud', { gain: 0.8 }); cue(st + fl + 0.2, 'sparkle', { dur: 1.5, gain: 0.5 });
  }
  // 8 · Kaikeyi hands bark clothes
  {
    const st = cut(7), br = Wd('वल्कल', 7) - st;
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Kaikeyi holds out rough bark garments toward Ram in the chamber; cold light',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.flash('#3A2A1A', 0.25); FX.vignette(0.45);
        K.hero(K.KAIKEYI, { x: 290, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.reach, holdR: (x, y) => cloth(x + 100, y + 20, 120, 150, '#7A5A3A', '#3E2C1A', 'bark'), eyes: 'n', mouth: 'flat', look: 0.7 });
        K.hero(RAM, { x: 800, y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.5, noQuiver: true });
        FX.pill('वल्कल वस्त्र', 540, 380, 50, '#7A5A3A', '#FFFFFF', eob(seg(lt, br, br + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + br, 'thud');
  }
  // 9 · rough bark in place of silk (split)
  {
    const st = cut(8), bk = Wd('छाल', 8) - st, sk = Wd('रेशम', 8) - st;
    add({ id: 'S09', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'two cloths side by side: smooth pink silk vs rough brown bark',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, '#6A4A3A'); g.addColorStop(1, '#B8928A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); FX.vignette(0.4);
        const a = eob(seg(lt, bk - 0.2, bk + 0.1)), b = eob(seg(lt, sk - 0.4, sk - 0.1));
        ctx.save(); ctx.translate(540, 900); ctx.scale(1, 1);
        ctx.save(); ctx.translate(-270, 0); ctx.scale(clamp(a), clamp(a)); cloth(0, 0, 400, 620, '#7A5A3A', '#3E2C1A', 'bark'); ctx.restore();
        ctx.save(); ctx.translate(270, 0); ctx.scale(clamp(b), clamp(b)); cloth(0, 0, 400, 620, '#F0A0BC', '#B85A78', 'silk'); FX.glow(0, 0, 360, '#FFE0EC', 0.25); ctx.restore();
        ctx.restore();
        FX.pill('छाल', 270, 480, 56, '#7A5A3A', '#FFFFFF', a); FX.pill('रेशम', 810, 480, 56, '#C8587E', '#FFFFFF', b);
      } });
    cue(st + bk, 'thud'); cue(st + sk, 'pop');
  }
  // 10 · Ram and Lakshman put them on at once: outfits switch
  {
    const st = cut(9), sw = 0.9;
    add({ id: 'S10', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'Ram and Lakshman in a flash of light change from silk to bark, calm faces',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.vignette(0.35);
        const b = lt > sw;
        K.hero(b ? LAK_B : LAK, { x: 240, y: feet(1.0, 1340), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.5, noQuiver: true });
        K.hero(b ? RAM_B : RAM, { x: 800, y: feet(1.0, 1340), s: 1.0, kid: 0.1, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.5, noQuiver: true });
        FX.flash('#FFFFFF', 0.6 * clamp(1 - Math.abs(lt - sw) * 6)); FX.sparkles(540, 800, 420, lt, 12, '#FFE08A', clamp(1 - Math.abs(lt - sw) * 2));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + sw, 'pop'); cue(st + sw, 'sparkle', { dur: 1.2, gain: 0.5 });
  }
  // 11 · Sita did not know how
  {
    const st = cut(10), nv = Wd('कभी', 10) - st;
    add({ id: 'S11', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Sita in pink silk close-up, holding a bark garment, puzzled and unsure',
      draw(lt, d, t) {
        PL.palaceChamber(t, {}); FX.vignette(0.4);
        K.hero(SITA, { x: 540, y: 1520, s: 1.5, t, armR: ARM.reach, holdR: (x, y) => cloth(x + 20, y + 30, 110, 150, '#7A5A3A', '#3E2C1A', 'bark'), headTilt: 0.2, eyes: 'wide', mouth: 'o', brow: 0.7, look: -0.4 });
        FX.pill('?', 800, 420, 70, '#C8587E', '#FFFFFF', eob(seg(lt, nv, nv + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + nv, 'pop');
  }
  // 12 · the court gasped
  {
    const st = cut(11), gp = Wd('सन्न', 11) - st;
    add({ id: 'S12', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], shake: (lt) => (lt > gp ? 8 * Math.max(0, 1 - (lt - gp) * 3) : 0), note: 'row of shocked court faces (king, sage, queens), mouths open',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.vignette(0.45);
        const f = [[K.KING_DASHARATHA_OLD, 160], [K.VASHISHTHA, 400], [K.KAUSALYA, 680], [K.SUMITRA, 920]];
        f.forEach(([c, x], i) => K.hero(c, { x, y: feet(0.72, 1330), s: 0.72, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'wide', mouth: 'o', brow: 0.9, look: i % 2 ? -0.4 : 0.4 }));
        FX.shockLines(540, 800, 560, clamp((lt - gp) * 4) * (1 - clamp((lt - gp - 0.5) * 3)), '#FFFFFF');
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + gp, 'slam', { gain: 0.6 });
  }
  // 13 · chariot rolls out
  {
    const st = cut(12), ro = Wd('निकल', 12) - st;
    add({ id: 'S13', at: st, punch: 0.1, pan: [30, 0, -30, 0], zoom: 0.1, cam: [540, 840], note: 'palace gates; Ram, Sita (both in bark) and Lakshman stand in a chariot rolling toward camera',
      draw(lt, d, t) {
        PL.ayodhya(t, {}); FX.vignette(0.3);
        const u = eo(seg(lt, 0.1, d)), s = lerp(0.6, 1.0, u), y = lerp(1180, 1400, u);
        cart(540, y, s, t, { spin: lt * 10 });
        K.hero(LAK_B, { x: 400, y: y - 230 * s - K.FEET * 0.5 * s + K.FEET * 0.0, s: 0.5 * s, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.2, noQuiver: true });
        K.hero(RAM_B, { x: 540, y: y - 230 * s - K.FEET * 0.5 * s, s: 0.5 * s, kid: 0.1, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: true });
        K.hero(SITA_B, { x: 680, y: y - 230 * s - K.FEET * 0.5 * s, s: 0.5 * s, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.2 });
      } });
    cue(st, 'slide', { gain: 0.5 }); cue(st + ro, 'whoosh', { dur: 2, gain: 0.5 });
  }
  // 14 · END CARD: the city runs after it
  {
    const st = cut(13), pr = Wd('आगे', 13) - st, fr = Wd('फ़ॉलो', 13) - st;
    add({ id: 'S14', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], pan: [-30, 0, 30, 0], note: 'chariot small ahead, a crowd of citizens running after it; question pill, PART 19, FOLLOW pill',
      draw(lt, d, t) {
        PL.ayodhya(t, {}); FX.flash('#2A1A0A', 0.3); FX.vignette(0.5);
        cart(820, 1120, 0.4, t, { spin: lt * 12 });
        const cs = [K.KAUSALYA, K.SUMITRA, K.KING_DASHARATHA_OLD, K.VASHISHTHA, K.HUNTER, K.KAIKEYI, K.SAGE];
        for (let i = 0; i < 12; i++) { const c = cs[i % cs.length], row = i % 3, x = 80 + i * 70 + Math.sin(lt * 6 + i) * 6; K.hero(c, { x: x % 900 + 80, y: feet(0.34 + row * 0.08, 1260 + row * 110), s: 0.34 + row * 0.08, t, walk: lt * 9 + i, flip: true, armR: ARM.reach, eyes: 'wide', mouth: 'o', look: -0.4 }); }
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { FX.pill(QUESTION, 540, 300, 36, '#7A5A3A', '#FFFFFF', k); bigText('भाग १९', 540, 450, 110, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
