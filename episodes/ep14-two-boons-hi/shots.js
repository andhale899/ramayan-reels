// HINDI copy of ../ep14-two-boons/shots.js (anchors + on-screen text in Hindi). EP 14: THE TWO BOONS. One shot per cut, placed on the narration's words.
// Look: crimson + midnight blue night palace; a gold-tinted flashback of Kaikeyi steering a war chariot through arrows. Local props: warChariot, arrowRain, nightHall, boonOrb, endCard.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// ---- local props / places ----
function nightHall(t, o = {}) {   // midnight blue palace chamber, crimson accents
  PL.palaceChamber(t, { night: true }); FX.flash('#0A1030', o.dark ?? 0.5);
  ctx.fillStyle = '#2A1830'; ctx.fillRect(-400, 1240, 1900, 1200);
}
function battleSky(t, a = 1) {   // flashback sky: storm of dusk, gold + crimson
  const g = ctx.createLinearGradient(0, -300, 0, 1400); g.addColorStop(0, '#2A0A2A'); g.addColorStop(0.55, '#B8323E'); g.addColorStop(1, '#F2B632'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1900);
  for (let i = 0; i < 4; i++) { const x = ((i * 420 + t * 70) % 1900) - 400; ctx.beginPath(); ctx.ellipse(x, 220 + i * 110, 340, 70, 0, 0, TAU); ctx.fillStyle = 'rgba(40,10,40,0.6)'; ctx.fill(); }
  ctx.fillStyle = '#3A1A2A'; ctx.fillRect(-400, 1240, 1900, 1200);
}
function arrowRain(t, a = 1) {   // arrows streaking past (small, harmless streaks)
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const u = ((t * 1.6 + rnd(i) * 3) % 1), x = 1300 - u * 1700 - rnd(i + 9) * 200, y = 200 + rnd(i + 4) * 800 + u * 260; ctx.strokeStyle = '#F4E3C3'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 130, y - 36); ctx.stroke(); ctx.fillStyle = '#C9D0D8'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 24, y - 14); ctx.lineTo(x + 24, y + 8); ctx.fill(); }
  ctx.restore();
}
function warChariot(x, y, s, t, run = 1) {   // y = ground; chariot body faces left; two horses ahead; kept simple
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const bob = Math.sin(t * 14) * 6 * run;
  for (const hx of [-330, -460]) { ctx.save(); ctx.translate(hx, bob * (hx < -400 ? -1 : 1)); ctx.fillStyle = '#F1EADB'; ctx.beginPath(); ctx.ellipse(0, -170, 110, 52, 0, 0, TAU); ctx.fill(); ctx.fillRect(-80, -150, 14, 150 + Math.sin(t * 14 + hx) * 24); ctx.fillRect(60, -150, 14, 150 - Math.sin(t * 14 + hx) * 24); ctx.beginPath(); ctx.moveTo(-90, -190); ctx.lineTo(-170, -260); ctx.lineTo(-120, -170); ctx.fillStyle = '#F1EADB'; ctx.fill(); ctx.restore(); }
  ctx.strokeStyle = '#6A3A1A'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-300, -120); ctx.lineTo(-40, -150); ctx.stroke();
  ctx.fillStyle = '#B8323E'; ctx.fillRect(-80, -170, 330, 90); ctx.fillStyle = '#F2B632'; ctx.fillRect(-80, -180, 330, 16);
  ctx.save(); ctx.translate(90, -50); ctx.rotate(t * 8 * run); ctx.beginPath(); ctx.arc(0, 0, 70, 0, TAU); ctx.lineWidth = 12; ctx.strokeStyle = '#C98E1B'; ctx.stroke(); for (let i = 0; i < 6; i++) { ctx.rotate(TAU / 6); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(70, 0); ctx.lineWidth = 8; ctx.stroke(); } ctx.restore();
  ctx.restore();
}
function boonOrb(x, y, r, label, a, t) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = clamp(a); FX.glow(x, y, r * 2, '#FFD43B', 0.5); ctx.beginPath(); ctx.arc(x, y, r * (0.95 + Math.sin(t * 5) * 0.04), 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#B98316'; ctx.stroke(); ctx.restore();
  FX.pill(label, x, y, 40, '#8A1E2E', '#FFFFFF', clamp(a));
}
function endCard(lt, pr, fr, q, n) {   // comment-question pill above PART n, then FOLLOW pill
  const k = eob(seg(lt, pr, pr + 0.2));
  FX.pill(q, 540, 330, 40, '#8A1E2E', '#FFFFFF', eob(seg(lt, 0.15, 0.4)));
  if (k > 0) { bigText('भाग ' + n, 540, 480, 120, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#B8323E', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Kaikeyi face close-up in flashback gold + arrows, then hard stare
  {
    const tw = Wd('आज', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 760], shake: (lt) => (lt > tw ? 8 * Math.max(0, 1 - (lt - tw) * 3) : 0), note: 'HOOK: Kaikeyi face close-up, gold flashback behind turning to cold night, hook text',
      draw(lt, d, t) {
        const k = eo(seg(lt, tw - 0.1, tw + 0.3));
        battleSky(t); arrowRain(t, 0.5 * (1 - k)); ctx.save(); ctx.globalAlpha = k; nightHall(t); ctx.restore(); FX.vignette(0.5);
        K.hero(K.KAIKEYI, { x: 540, y: 1520, s: 1.7, t, armR: ARM.chest, eyes: 'angry', mouth: k > 0.5 ? 'frown' : 'flat', brow: -0.7, look: 0.1 });
        bigText('उसने जान बचाई थी', 540, 330, 76, '#FFFFFF', 0, eob(seg(lt, 0.1, 0.3)));
        bigText('अब माँगी कीमत', 540, 440, 62, '#FFB347', 0, eob(seg(lt, tw - 0.1, tw + 0.1)));
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(tw, 'slam', { gain: 0.8 });
  }
  // 2 · Dasharatha finds her on the floor
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.1, zoom: 0.14, cam: [540, 820], pan: [-30, 0, 30, 0], note: 'dark room: Kaikeyi on the bare floor, Dasharatha rushes in from the right',
      draw(lt, d, t) {
        nightHall(t, { dark: 0.55 }); FX.vignette(0.5);
        ctx.save(); ctx.translate(300, 1280); ctx.rotate(1.45); ctx.translate(-300, -1280);
        K.hero(K.KAIKEYI, { x: 300, y: feet(0.95, 1290), s: 0.95, t, armR: ARM.down, eyes: 'closed', mouth: 'frown' }); ctx.restore();
        const u = eo(seg(lt, 0, 1.4));
        K.hero(K.KING_DASHARATHA_OLD, { x: lerp(1050, 760, u), y: feet(0.95, 1320), s: 0.95, t, flip: true, walk: u < 1 ? lt * 9 : 0, armR: ARM.beg, eyes: 'sad', mouth: 'o', brow: 0.8, look: -0.7 });
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 3 · tell me and it is done (Dasharatha pleading close-up)
  {
    const st = cut(2);
    add({ id: 'S03', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Dasharatha close-up, gentle and pleading',
      draw(lt, d, t) {
        nightHall(t, { dark: 0.45 }); FX.glow(540, 760, 560, '#F2B632', 0.25); FX.vignette(0.45);
        K.hero(K.KING_DASHARATHA_OLD, { x: 540, y: 1500, s: 1.5, t, armR: ARM.beg, headTilt: 0.15, eyes: 'sad', mouth: 'o', brow: 0.9, look: 0.1 });
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 4 · swear by Ram ... he swore
  {
    const st = cut(3), rm = Wd('राम', 3) - st, sw = Wd('कसम', 4) - st;
    add({ id: 'S04', at: st, punch: 0.2, zoom: 0.16, cam: [540, 800], note: 'Kaikeyi (sitting up, cold) faces the king; SWEAR BY RAM pill; king raises a hand on "swore"',
      draw(lt, d, t) {
        nightHall(t, { dark: 0.5 }); FX.vignette(0.5);
        K.hero(K.KAIKEYI, { x: 270, y: feet(1.05, 1320), s: 1.05, t, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -0.6, look: 0.8 });
        K.hero(K.KING_DASHARATHA_OLD, { x: 810, y: feet(1.05, 1320), s: 1.05, t, flip: true, armR: lt > sw - 0.2 ? ARM.up : ARM.beg, eyes: 'sad', mouth: 'frown', brow: 0.8, look: -0.6 });
        FX.pill('राम की कसम', 540, 400, 54, '#8A1E2E', '#FFFFFF', eob(seg(lt, rm - 0.2, rm + 0.1)));
        FX.flash('#FFFFFF', 0.25 * clamp(1 - (lt - sw) * 4) * (lt > sw ? 1 : 0));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + rm, 'pop'); cue(st + sw, 'thud', { gain: 0.8 });
  }
  // 5 · remember the war (flashback begins)
  {
    const st = cut(5), wr = Wd('युद्ध', 5) - st;
    add({ id: 'S05', at: st, punch: 0.2, zoom: 0.14, cam: [540, 800], note: 'FLASHBACK: sky of gold and crimson, gods in the clouds above, demon shadows below; WAR OF GODS AND DEMONS pill',
      draw(lt, d, t) {
        battleSky(t); FX.glow(540, 500, 700, '#FFE08A', 0.35);
        K.devaRow(540, 520, 0.5, t, {});
        for (let i = 0; i < 4; i++) K.demonShadow(160 + i * 260, 1280, 0.6, 0.8, t + i);
        arrowRain(t, 0.7); FX.vignette(0.45);
        FX.pill('देव-असुर युद्ध', 540, 260, 44, '#8A1E2E', '#FFFFFF', eob(seg(lt, wr, wr + 0.2)));
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.6 }); cue(st + wr, 'slam', { gain: 0.6 });
  }
  // 6 · she drove the chariot through arrows
  {
    const st = cut(6), sv = Wd('बचाई', 6) - st;
    add({ id: 'S06', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], shake: () => 6, note: 'Kaikeyi steers a war chariot through streaking arrows, king slumped behind',
      draw(lt, d, t) {
        battleSky(t); arrowRain(t * 1.5, 0.9);
        warChariot(800, 1300, 1.0, t);
        K.hero(K.KING_DASHARATHA_OLD, { x: 870, y: feet(0.7, 1180), s: 0.7, t, armR: ARM.down, eyes: 'closed', mouth: 'flat', headTilt: 0.4 });
        K.hero(K.KAIKEYI, { x: 680, y: feet(0.9, 1190), s: 0.9, t, armR: ARM.bowHold, eyes: 'angry', mouth: 'flat', brow: -0.6, look: -0.8 });
        FX.streaks(t, -1, 0.35, '#F4E3C3');
        FX.pill('जान बचाई', 540, 380, 50, '#B8323E', '#FFFFFF', eob(seg(lt, sv, sv + 0.2)));
      } });
    cue(st, 'whoosh', { dur: 2.5, gain: 0.6 }); cue(st + sv, 'pop');
  }
  // 7 · two boons, I want them now
  {
    const st = cut(7), bn = Wd('वरदान', 7) - st, nw = Wd('अभी', 7) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'back in the night hall: two glowing orbs (BOON) hover between Kaikeyi and the king; flash on "now"',
      draw(lt, d, t) {
        nightHall(t, { dark: 0.45 }); FX.vignette(0.5);
        K.hero(K.KAIKEYI, { x: 220, y: feet(0.9, 1320), s: 0.9, t, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -0.5, look: 0.9 });
        K.hero(K.KING_DASHARATHA_OLD, { x: 860, y: feet(0.9, 1320), s: 0.9, t, flip: true, armR: ARM.chest, eyes: 'wide', mouth: 'o', brow: 0.8, look: -0.7 });
        boonOrb(430, 640 + Math.sin(t * 3) * 14, 90, 'वरदान १', eob(seg(lt, bn, bn + 0.25)), t);
        boonOrb(650, 640 + Math.sin(t * 3 + 1) * 14, 90, 'वरदान २', eob(seg(lt, bn + 0.15, bn + 0.4)), t);
        FX.flash('#FFE08A', 0.3 * clamp(1 - (lt - nw) * 4) * (lt > nw ? 1 : 0));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + bn, 'pop'); cue(st + bn + 0.15, 'pop'); cue(st + nw, 'slam', { gain: 0.6 });
  }
  // 8 · first: crown Bharat
  {
    const st = cut(8), br = Wd('भरत', 8) - st;
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.18, cam: [540, 780], note: 'Bharat close-up with a golden crown descending; BOON 1 pill',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.flash('#0A1030', 0.45); FX.glow(540, 700, 600, '#FFE08A', 0.35);
        K.hero(K.BHARAT, { x: 540, y: 1500, s: 1.4, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0.1 });
        const u = eo(seg(lt, br - 0.2, br + 0.6)); ctx.save(); ctx.translate(540, lerp(120, 430, u)); ctx.fillStyle = '#F2B632'; ctx.strokeStyle = '#B98316'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-120, 70); ctx.lineTo(-130, -30); ctx.lineTo(-60, 20); ctx.lineTo(0, -70); ctx.lineTo(60, 20); ctx.lineTo(130, -30); ctx.lineTo(120, 70); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        FX.pill('वरदान १', 540, 280, 50, '#8A1E2E', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + br, 'sparkle', { dur: 1.2 });
  }
  // 9 · second: Ram to the forest, fourteen years
  {
    const st = cut(9), rm = Wd('राम', 9) - st, fy = Wd('चौदह', 9) - st;
    add({ id: 'S09', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], note: 'Ram walks away into a dark forest, shrinking; BOON 2 pill and glow 14 YEARS',
      draw(lt, d, t) {
        PL.forest(t, {}); FX.flash('#0A1030', 0.55); FX.vignette(0.55);
        const u = eio(seg(lt, rm, d));
        K.hero(K.PRINCE_RAM, { x: lerp(540, 540, u), y: feet(lerp(1.0, 0.5, u), 1320), s: lerp(1.0, 0.5, u), kid: 0.1, t, walk: lt * 7, flip: false, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.1, noQuiver: true });
        FX.pill('वरदान २', 540, 280, 50, '#8A1E2E', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
        FX.glowText('14 YEARS', 540, 480, 130, '#FFB347', eob(seg(lt, fy, fy + 0.25)), 0.04);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fy, 'slam', { gain: 0.8 });
  }
  // 10 · the king cries out and falls
  {
    const st = cut(10), fl = Wd('गिर', 10) - st;
    add({ id: 'S10', at: st, punch: 0.25, zoom: 0.18, cam: [540, 800], shake: (lt) => (lt > fl ? 12 * Math.max(0, 1 - (lt - fl) * 3) : 3), note: 'Dasharatha clutches chest, cries out, tilts and drops to the floor; Kaikeyi stands unmoved',
      draw(lt, d, t) {
        nightHall(t, { dark: 0.5 }); FX.vignette(0.55);
        K.hero(K.KAIKEYI, { x: 830, y: feet(0.95, 1320), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'angry', mouth: 'flat', brow: -0.5, look: -0.6 });
        const k = eio(seg(lt, fl - 0.3, fl + 0.5));
        ctx.save(); ctx.translate(360, 1300); ctx.rotate(k * 1.4); ctx.translate(-360, -1300);
        K.hero(K.KING_DASHARATHA_OLD, { x: 360, y: feet(1.0, 1320), s: 1.0, t, armR: ARM.chest, eyes: k > 0.5 ? 'closed' : 'wide', mouth: 'o', brow: 0.9, headTilt: k * 0.3, look: 0.3 }); ctx.restore();
        FX.shockLines(360, 880, 420, clamp((lt - fl + 0.3) * 4) * (1 - clamp((lt - fl) * 3)), '#F4E3C3');
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fl, 'thud', { gain: 1 });
  }
  // 11 · all night, silent: window moon, still figures
  {
    const st = cut(11);
    add({ id: 'S11', at: st, punch: 0.0, pan: [30, 0, -30, 0], zoom: 0.12, cam: [540, 820], note: 'still night: king lies on a couch, Kaikeyi seated apart facing away; big moon in the window',
      draw(lt, d, t) {
        nightHall(t, { dark: 0.35 }); FX.glow(540, 520, 520, '#DCE6FF', 0.3); FX.vignette(0.55);
        ctx.save(); ctx.translate(300, 1290); ctx.rotate(1.5); ctx.translate(-300, -1290);
        K.hero(K.KING_DASHARATHA_OLD, { x: 300, y: feet(0.8, 1300), s: 0.8, t, armR: ARM.down, eyes: 'closed', mouth: 'frown' }); ctx.restore();
        K.hero(K.KAIKEYI, { x: 800, y: feet(0.85, 1320), s: 0.85, t, flip: true, armR: ARM.hip, eyes: 'angry', mouth: 'flat', look: 0.9 });
      } });
    cue(st, 'tock', { gain: 0.6 });
  }
  // 12 · at dawn, Ram summoned
  {
    const st = cut(12), dn = Wd('भोर', 12) - st;
    add({ id: 'S12', at: st, punch: 0.15, zoom: 0.14, cam: [540, 800], note: 'sunrise through the arch in the palace, light rising; Ram walking in smiling',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false }); const k = eo(seg(lt, dn - 0.2, dn + 0.8)); FX.flash('#0A1030', 0.4 * (1 - k)); FX.glow(540, 700, 700 * (0.4 + k), '#FFB84D', 0.5 * k); FX.vignette(0.35);
        K.hero(K.PRINCE_RAM, { x: 540, y: feet(1.05, 1320), s: 1.05, kid: 0.1, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        FX.pill('भोर', 540, 330, 56, '#E8742C', '#FFFFFF', eob(seg(lt, dn, dn + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + dn, 'sparkle', { dur: 1.4, gain: 0.7 });
  }
  // 13 · no idea why: PART 15 end card
  {
    const st = at('कुछ', 13), pr = Wd('आगे', 13) - st, fr = Wd('फ़ॉलो', 13) - st;
    add({ id: 'S13', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Ram unaware, calm, close-up; question pill + PART 15 + FOLLOW',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false }); FX.flash('#0A1030', 0.3); FX.glow(540, 760, 600, '#FFB84D', 0.35); FX.vignette(0.5);
        K.hero(K.PRINCE_RAM, { x: 540, y: feet(0.95, 1320), s: 0.95, kid: 0.1, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        endCard(lt, pr, fr, 'वचन या बेटा?', 15);
      } });
    cue(st, 'thud'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
