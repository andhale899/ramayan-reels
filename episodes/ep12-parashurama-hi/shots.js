// HINDI copy of ../ep12-parashurama/shots.js (anchors + on-screen text in Hindi). EP 12: PARASHURAMA CHALLENGES RAM. One shot per cut, placed on the narration's words.
// Look: storm grey + saffron, lightning flashes, a glinting axe, a face-off of two bows. Local props: lightning, rain, axe, stormRoad, mountain.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// ---- local props / places ----
function lightning(x, y, len, seed, a = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts = [[x, y]]; let px = x, py = y; for (let i = 0; i < 9; i++) { px += (rnd(seed + i) - 0.5) * 150; py += len / 9; pts.push([px, py]); }
  for (const [w, col] of [[26, 'rgba(255,224,138,0.35)'], [10, '#FFFFFF']]) { ctx.beginPath(); pts.forEach(([a1, b1], i) => (i ? ctx.lineTo(a1, b1) : ctx.moveTo(a1, b1))); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke(); }
  ctx.restore();
}
function rain(t, a = 0.5) {
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#C9D4E8'; ctx.lineWidth = 4;
  for (let i = 0; i < 46; i++) { const x = ((i * 97 + t * 500) % 1500) - 200, y = ((i * 211 + t * 1500) % 2300) - 200; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 36, y + 110); ctx.stroke(); }
  ctx.restore();
}
function stormRoad(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#1A1626'); g.addColorStop(0.55, '#4A3A4E'); g.addColorStop(0.85, '#C9742C'); g.addColorStop(1, '#E8A24A');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  for (let i = 0; i < 5; i++) { const x = ((i * 380 + t * 40) % 2000) - 400; ctx.beginPath(); ctx.ellipse(x, 280 + (i % 3) * 170, 360, 80, 0, 0, TAU); ctx.fillStyle = 'rgba(30,24,44,0.75)'; ctx.fill(); }
  ctx.fillStyle = '#3A2A24'; ctx.fillRect(-400, 1240, 1900, 1200);
  ctx.beginPath(); ctx.moveTo(380, 1240); ctx.lineTo(700, 1240); ctx.lineTo(1100, 1800); ctx.lineTo(0, 1800); ctx.closePath(); ctx.fillStyle = '#7A5A3A'; ctx.fill();
  if (o.trees !== false) for (const [x, h] of [[90, 640], [980, 700], [240, 520], [860, 480]]) { ctx.fillStyle = '#16120F'; ctx.fillRect(x - 18, 1240 - h, 36, h); ctx.beginPath(); ctx.arc(x, 1240 - h, 120, 0, TAU); ctx.fillStyle = '#1E2A22'; ctx.fill(); }
}
function mountain(t) {
  const g = ctx.createLinearGradient(0, -300, 0, 1400); g.addColorStop(0, '#3A2A58'); g.addColorStop(0.6, '#E8864A'); g.addColorStop(1, '#F6C27A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1900);
  FX.glow(540, 1000, 420, '#FFE08A', 0.5);
  ctx.fillStyle = '#5A3A4A'; ctx.beginPath(); ctx.moveTo(-100, 1300); ctx.lineTo(300, 760); ctx.lineTo(560, 1050); ctx.lineTo(820, 640); ctx.lineTo(1200, 1300); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2E1E34'; ctx.fillRect(-400, 1260, 1900, 1200);
}
function axe(x, y, rot = 0, s = 1, glint = 0) {   // grip at x, y; blade up
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.strokeStyle = '#6A4220'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 180); ctx.lineTo(0, -300); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, -300); ctx.quadraticCurveTo(190, -330, 160, -150); ctx.quadraticCurveTo(110, -230, 8, -190); ctx.closePath(); ctx.fillStyle = '#C9D0D8'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#3A3F48'; ctx.stroke();
  if (glint > 0) { ctx.globalAlpha = glint; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(150, -270); ctx.lineTo(166, -230); ctx.lineTo(206, -214); ctx.lineTo(166, -198); ctx.lineTo(150, -160); ctx.lineTo(134, -198); ctx.lineTo(96, -214); ctx.lineTo(134, -230); ctx.closePath(); ctx.fill(); }
  ctx.restore();
}
function pillBig(text, x, y, size, col, k) { FX.pill(text, x, y, size, col, '#FFFFFF', k); }

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const bolt = (lt, t0, a = 1) => clamp(1 - (lt - t0) * 4) * (lt > t0 ? a : 0);

  // 1 · HOOK: Parashurama looms, axe glints
  {
    const tw = Wd('इक्कीस', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 760], shake: (lt) => (lt > tw ? 8 * Math.max(0, 1 - (lt - tw) * 3) : 0), note: 'HOOK: stormy sky, Parashurama low angle with axe, glow "21" on "twenty"',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); FX.vignette(0.5); rain(t, 0.35);
        K.hero(K.PARASHURAMA, { x: 540, y: 1500, s: 1.6, t, armR: [0.3, 0.3], holdR: (x, y) => axe(x + 10, y - 10, 0.1, 1.2, 0.5 + 0.5 * Math.sin(lt * 8)), eyes: 'angry', mouth: 'flat', brow: -1, look: 0.1, noQuiver: true });
        FX.glowText('इक्कीस बार', 830, 470, 110, '#FFB347', eob(seg(lt, tw, tw + 0.22)), 0.08);
        lightning(180, -100, 700, 3, bolt(lt, tw)); FX.flash('#FFFFFF', 0.45 * bolt(lt, tw));
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(tw, 'slam', { gain: 0.8 });
  }
  // 2 · ...now he wanted Ram: Ram turns
  {
    const st = at('अब', 0);
    add({ id: 'S02', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Ram bust looks up, calm, name pill',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); FX.vignette(0.4); rain(t, 0.3);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.35, kid: 0.1, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1), eyes: 'n', mouth: 'flat', look: 0.4, noQuiver: true });
        pillBig('राम', 540, 360, 70, '#2F6EC4', eob(seg(lt, Wd('राम', 0) - st, Wd('राम', 0) - st + 0.2)));
      } });
    cue(st, 'thud');
  }
  // 3 · storm hits the road home: procession small
  {
    const st = cut(1);
    add({ id: 'S03', at: st, punch: 0.1, pan: [-40, 0, 40, 0], zoom: 0.1, cam: [540, 840], shake: () => 4, note: 'procession of Ram, Seeta, Dasharatha trudges down the road under wind and rain',
      draw(lt, d, t) {
        stormRoad(t); rain(t, 0.5); FX.vignette(0.3);
        K.hero(K.DASHARATHA, { x: 250, y: feet(0.6, 1330), s: 0.6, t, walk: lt * 7, armR: ARM.down, eyes: 'sad', mouth: 'frown' });
        K.hero(K.PRINCE_RAM, { x: 540, y: feet(0.65, 1360), s: 0.65, kid: 0.1, t, walk: lt * 7 + 1, armR: ARM.down, noQuiver: true, mouth: 'flat' });
        K.hero(K.BRIDE_SITA, { x: 760, y: feet(0.6, 1330), s: 0.6, t, walk: lt * 7 + 2, armR: ARM.down, mouth: 'flat' });
        lightning(900, -100, 800, 7, bolt(lt, 0.6, 0.9)); FX.flash('#FFFFFF', 0.3 * bolt(lt, 0.6));
      } });
    cue(st, 'whoosh', { dur: 2.5, gain: 0.6 }); cue(st + 0.6, 'thud');
  }
  // 4 · trees fell
  {
    const st = cut(2), fl = Wd('गिर', 2) - st;
    add({ id: 'S04', at: st, punch: 0.15, zoom: 0.12, cam: [540, 800], shake: (lt) => 6 + (lt > fl ? 10 : 0), note: 'a tall tree topples across the sky; lightning',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); rain(t, 0.5);
        const k = eio(seg(lt, fl - 0.2, fl + 0.7));
        ctx.save(); ctx.translate(300, 1240); ctx.rotate(k * 1.3); ctx.fillStyle = '#16120F'; ctx.fillRect(-24, -760, 48, 760); ctx.beginPath(); ctx.arc(0, -760, 170, 0, TAU); ctx.fillStyle = '#1E2A22'; ctx.fill(); ctx.restore();
        lightning(780, -100, 900, 11, bolt(lt, fl + 0.5)); FX.flash('#FFFFFF', 0.5 * bolt(lt, fl + 0.5)); FX.vignette(0.5);
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.7 }); cue(st + fl + 0.5, 'slam', { gain: 0.8 });
  }
  // 5 · a sage blocks the path (silhouette against lightning)
  {
    const st = cut(3), bk = Wd('रोक', 3) - st;
    add({ id: 'S05', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], note: 'dark silhouette of Parashurama steps onto the road, axe raised, lightning behind',
      draw(lt, d, t) {
        stormRoad(t); rain(t, 0.45); FX.flash('#000000', 0.25);
        const u = eo(seg(lt, 0.1, bk + 0.4));
        FX.silhouette(() => K.hero(K.PARASHURAMA, { x: 540, y: feet(1.0, 1330) + (1 - u) * 60, s: lerp(0.7, 1.0, u), t, armR: [0.6, 0.9], holdR: (x, y) => axe(x + 10, y - 10, 0.1, 1.0), noQuiver: true }), '#0B0612', 0.92);
        lightning(540, -100, 760, 5, bolt(lt, bk)); FX.flash('#FFFFFF', 0.4 * bolt(lt, bk));
        axe(800, 980, 0.3, 1.0, 0.8 * seg(lt, bk, bk + 0.4));
      } });
    cue(st, 'whoosh'); cue(st + bk, 'slam', { gain: 0.8 });
  }
  // 6 · it was Parashurama, furious
  {
    const st = cut(4), fu = Wd('क्रोधित', 4) - st;
    add({ id: 'S06', at: st, punch: 0.25, zoom: 0.26, cam: [540, 760], shake: (lt) => 4 + (lt > fu ? 12 : 0), note: 'Parashurama extreme close-up, angry, name pill, red glow',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); FX.flash('#5A0A10', 0.3); FX.vignette(0.55); rain(t, 0.3);
        K.hero(K.PARASHURAMA, { x: 540, y: 1560, s: 1.85, t, armR: ARM.down, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1, noQuiver: true });
        pillBig('परशुराम', 540, 330, 58, '#C9561C', eob(seg(lt, Wd('परशुराम', 4) - st, Wd('परशुराम', 4) - st + 0.2)));
        FX.shockLines(540, 800, 520, clamp((lt - fu) * 4) * (1 - clamp((lt - fu - 0.4) * 3)), '#FFB347');
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + fu, 'thud');
  }
  // 7 · you broke Shiva's bow
  {
    const st = cut(5), br = Wd('तोड़ा', 5) - st, sm = Wd('चढ़ाओ', 5) - st;
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.16, cam: [540, 800], note: 'Parashurama points at Ram; broken bow halves on the ground glow; then points to his own bow',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); rain(t, 0.3);
        K.hero(K.PARASHURAMA, { x: 270, y: feet(1.0, 1320), s: 1.0, t, armR: ARM.point, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.8, noQuiver: true });
        K.hero(K.PRINCE_RAM, { x: 830, y: feet(0.85, 1320), s: 0.85, kid: 0.1, t, flip: true, armR: ARM.down, noQuiver: true, mouth: 'flat', look: 0.5 });
        const k = eob(seg(lt, br, br + 0.25)); ctx.save(); ctx.globalAlpha = clamp(k); K.bow(700, 1290, 1.2, 0.8, 0); K.bow(930, 1300, -1.7, 0.8, 0); ctx.restore();
        FX.glow(810, 1260, 300 * clamp(k), '#9FC4E8', 0.35 * clamp(k));
        FX.pill('शिव का धनुष', 700, 520, 44, '#6A8AA8', '#FFFFFF', eob(seg(lt, br + 0.1, br + 0.3)));
        FX.flash('#FFFFFF', 0.3 * bolt(lt, sm));
      } });
    cue(st, 'whoosh'); cue(st + br, 'slam', { gain: 0.6 }); cue(st + sm, 'slam', { gain: 0.6 });
  }
  // 8 · Dasharatha begs
  {
    const st = cut(6), bg = Wd('विनती', 6) - st;
    add({ id: 'S08', at: st, punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Dasharatha on his knees-level close-up, folded hands, pleading; Parashurama ignores him',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); FX.vignette(0.45); rain(t, 0.35);
        K.hero(K.PARASHURAMA, { x: 860, y: feet(0.9, 1320), s: 0.9, t, flip: true, armR: ARM.down, eyes: 'angry', mouth: 'flat', brow: -1, look: -0.5, noQuiver: true });
        K.hero(K.DASHARATHA, { x: 360, y: 1500, s: 1.3, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.3 * eo(seg(lt, bg - 0.1, bg + 0.4)), eyes: 'sad', mouth: 'frown', brow: 0.9, look: 0.5 });
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + bg, 'heartbeat');
  }
  // 9 · holds out Vishnu's bow
  {
    const st = cut(7), vb = Wd('विष्णु', 7) - st, dr = Wd('साहस', 7) - st;
    add({ id: 'S09', at: st, punch: 0.2, zoom: 0.2, cam: [540, 800], note: 'a golden glowing bow held out toward camera by Parashurama, VISHNU\'S BOW pill; lightning on "dare"',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); rain(t, 0.3);
        K.hero(K.PARASHURAMA, { x: 400, y: feet(1.2, 1330), s: 1.2, t, armR: ARM.point, holdR: (x, y) => { FX.glow(x + 120, y, 420, '#FFD43B', 0.55); K.bow(x + 90, y, 0, 1.5, 0); }, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.9, noQuiver: true });
        FX.sparkles(620, 940, 300, lt, 16);
        FX.pill('विष्णु का धनुष', 540, 520, 56, '#C9961A', '#FFFFFF', eob(seg(lt, vb, vb + 0.2)));
        lightning(160, -100, 700, 17, bolt(lt, dr, 0.9)); FX.flash('#FFFFFF', 0.4 * bolt(lt, dr));
      } });
    cue(st, 'whoosh'); cue(st + vb, 'pop'); cue(st + vb + 0.1, 'sparkle', { dur: 1.5 }); cue(st + dr, 'slam', { gain: 0.7 });
  }
  // 10 · Ram smiled
  {
    const st = cut(8), sm = Wd('मुस्कुराए', 8) - st;
    add({ id: 'S10', at: st, punch: 0.15, zoom: 0.24, cam: [540, 760], note: 'Ram close-up, calm confident smile, storm behind',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); FX.vignette(0.35); FX.glow(540, 760, 500, '#7FB0FF', 0.3); rain(t, 0.25);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1520, s: 1.55, kid: 0.1, t, armR: ARM.reach, eyes: 'n', mouth: lt > sm ? 'smile' : 'flat', look: 0.1, noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sm, 'pop');
  }
  // 11 · Ram takes the bow (hands meet)
  {
    const st = at('ले', 8);
    add({ id: 'S11', at: st, punch: 0.2, zoom: 0.16, cam: [540, 820], note: 'Ram takes the glowing bow from Parashurama, light flashes across the gap',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); rain(t, 0.25);
        const k = eo(seg(lt, 0, 0.5));
        K.hero(K.PARASHURAMA, { x: 250, y: feet(0.95, 1320), s: 0.95, t, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -1, look: 0.8, noQuiver: true });
        K.hero(K.PRINCE_RAM, { x: 830, y: feet(0.95, 1320), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.6, noQuiver: true });
        const bx = lerp(430, 640, k); FX.glow(bx, 900, 380, '#FFD43B', 0.5); K.bow(bx, 900, 0, 1.3, 0);
        FX.flash('#FFFFFF', 0.4 * bolt(lt, 0.45)); FX.sparkles(bx, 900, 220, lt, 12);
      } });
    cue(st, 'whoosh'); cue(st + 0.45, 'slam', { gain: 0.7 });
  }
  // 12 · strung in one move (zoom on bow, string snaps taut)
  {
    const st = cut(9), sn = Wd('चढ़ा', 9) - st;
    add({ id: 'S12', at: st, punch: 0.3, zoom: 0.24, cam: [540, 780], shake: (lt) => (lt > sn ? 16 * Math.max(0, 1 - (lt - sn) * 3) : 0), note: 'Ram bends the huge bow, string snaps taut, shock lines',
      draw(lt, d, t) {
        indigo(t); FX.vignette(0.4);
        const k = eob(seg(lt, 0, sn + 0.3));
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.45, kid: 0.1, t, armR: ARM.bowHold, armL: [-1.45, 0.05], holdR: (x, y) => { FX.glow(x, y, 400, '#FFD43B', 0.5); K.bow(x + 10, y, 0, 1.6, 0.2 * k); }, eyes: 'n', mouth: 'flat', brow: -0.6, look: 0.8, noQuiver: true });
        FX.shockLines(540, 800, 520, clamp((lt - sn) * 5) * (1 - clamp((lt - sn - 0.4) * 3)), '#FFE08A'); FX.flash('#FFFFFF', 0.45 * bolt(lt, sn));
      } });
    cue(st, 'whoosh'); cue(st + sn, 'zip'); cue(st + sn, 'slam', { gain: 0.7 });
  }
  // 13 · sets an arrow
  {
    const st = cut(10), ar = Wd('बाण', 10) - st, sk = Wd('प्रहार', 10) - st;
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], pan: [-20, 0, 20, 0], note: 'Ram draws, glowing arrow aimed at Parashurama (right); "WHERE TO STRIKE?" on strike',
      draw(lt, d, t) {
        indigo(t); FX.vignette(0.35);
        const p = eo(seg(lt, ar - 0.2, ar + 0.7));
        K.hero(K.PRINCE_RAM, { x: 380, y: feet(1.15, 1330), s: 1.15, kid: 0.1, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.4, p * 0.9), eyes: 'n', mouth: 'flat', brow: -0.7, look: 0.8, noQuiver: true });
        K.arrow(lerp(560, 820, p * 0.9), 900, 0, 1.2, 1);
        K.hero(K.PARASHURAMA, { x: 900, y: feet(0.7, 1330), s: 0.7, t, flip: true, armR: ARM.down, eyes: 'wide', mouth: 'o', brow: 0.6, look: -0.8, noQuiver: true });
        FX.glow(640, 900, 300, '#7FB0FF', 0.4 * p);
        FX.glowText('?', 880, 480, 200, '#FFE08A', eob(seg(lt, sk, sk + 0.2)), 0.08);
      } });
    cue(st, 'whoosh'); cue(st + ar, 'slide', { gain: 0.6 }); cue(st + sk, 'thud');
  }
  // 14 · Parashurama's power drains (light flows from him to Ram)
  {
    const st = cut(11);
    add({ id: 'S14', at: st, punch: 0.1, zoom: 0.14, cam: [540, 800], note: 'golden light streams from Parashurama (stooping) into Ram, axe lowers',
      draw(lt, d, t) {
        stormRoad(t, { trees: false }); FX.flash('#000000', 0.25); rain(t, 0.15);
        const k = eo(seg(lt, 0.1, d));
        K.hero(K.PARASHURAMA, { x: 250, y: feet(0.95 - 0.04 * k, 1320), s: 0.95, t, armR: ARM.down, holdR: (x, y) => axe(x, y - 10, 0.3 + k * 0.9, 0.9), headTilt: 0.3 * k, eyes: k > 0.5 ? 'sad' : 'wide', mouth: 'o', look: 0.7, noQuiver: true });
        K.hero(K.PRINCE_RAM, { x: 830, y: feet(0.95, 1320), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1, 0.5), eyes: 'n', mouth: 'flat', look: 0.6, noQuiver: true });
        for (let i = 0; i < 14; i++) { const u = ((lt * 0.9 + i / 14) % 1), x = lerp(330, 780, u), y = 900 - Math.sin(u * Math.PI) * 140 + Math.sin(i * 3 + lt * 4) * 30; FX.glow(x, y, 44, '#FFD43B', 0.8 * k); }
        FX.glow(830, 850, 360 * k, '#FFD43B', 0.35 * k);
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.8 }); cue(st + 0.3, 'heartbeat', { dur: 2, gain: 0.5 });
  }
  // 15 · he saw Vishnu in him (Ram glows as Vishnu aura, discus)
  {
    const st = cut(12), vs = Wd('विष्णु', 12) - st;
    add({ id: 'S15', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], note: 'Ram radiant blue aura with a faint discus and conch halo behind him; Parashurama bows in awe',
      draw(lt, d, t) {
        mountain(t); FX.glow(540, 760, 800, '#7FB0FF', 0.45); FX.vignette(0.3);
        const k = eo(seg(lt, vs - 0.1, vs + 0.6));
        ctx.save(); ctx.globalAlpha = k * 0.9; K.discus(540, 600, 1.6, t, 1); ctx.restore();
        K.hero(K.PRINCE_RAM, { x: 640, y: 1500, s: 1.35, kid: 0.1, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1, 0), eyes: 'n', mouth: 'smile', look: 0.1, noQuiver: true });
        K.hero(K.PARASHURAMA, { x: 200, y: feet(0.7, 1320), s: 0.7, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.35 * k, eyes: 'closed', mouth: 'flat', look: 0.8, noQuiver: true });
        FX.sparkles(540, 760, 460, lt, 24);
      } });
    cue(st + vs, 'sparkle', { dur: 2, gain: 0.8 }); cue(st + vs, 'pop');
  }
  // 16 · worlds given up (arrow flies, glowing lotus worlds vanish) - gentle, no gore
  {
    const st = at('त्याग', 12);
    add({ id: 'S16', at: st, punch: 0.2, zoom: 0.16, cam: [540, 800], note: 'Ram releases the glowing arrow into the sky; Parashurama\'s glowing worlds (small bright orbs) fade into stars',
      draw(lt, d, t) {
        indigo(t); FX.vignette(0.3);
        K.hero(K.PRINCE_RAM, { x: 360, y: feet(1.05, 1330), s: 1.05, kid: 0.1, t, armR: ARM.point, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.3, 0), eyes: 'n', mouth: 'flat', look: 0.8, noQuiver: true });
        const f = eo(seg(lt, 0.1, 0.8)); K.arrow(lerp(560, 1300, f), lerp(900, 380, f), -0.4, 1.2, 1);
        for (let i = 0; i < 9; i++) { const u = seg(lt, 0.5 + i * 0.05, d); FX.glow(560 + (i % 3) * 190, 330 + Math.floor(i / 3) * 150, 52 * (1 - u * 0.8), '#FFE08A', 0.9 * (1 - u)); }
        FX.sparkles(800, 380, 300, lt, 18);
      } });
    cue(st, 'zip'); cue(st + 0.5, 'sparkle', { dur: 1.8, gain: 0.7 });
  }
  // 17 · bows and leaves for Mahendra
  {
    const st = cut(13), mh = Wd('महेंद्र', 13) - st;
    add({ id: 'S17', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.12, cam: [540, 840], note: 'Parashurama folds hands to Ram then walks away toward a mountain at sunset, MAHENDRA pill',
      draw(lt, d, t) {
        mountain(t);
        const w = eio(seg(lt, 0.8, d));
        K.hero(K.PARASHURAMA, { x: lerp(260, 640, w), y: feet(lerp(0.9, 0.55, w), 1330), s: lerp(0.9, 0.55, w), t, flip: w > 0, walk: w > 0 ? lt * 8 : 0, armR: w > 0 ? ARM.down : ARM.chest, armL: w > 0 ? [-0.1, -0.1] : [-0.35, -2.55], holdL: (x, y) => axe(x, y, 0, 0.6), eyes: 'n', mouth: 'flat', look: 0.4, noQuiver: true });
        FX.pill('महेंद्र पर्वत', 540, 400, 46, '#7A2A10', '#FFFFFF', eob(seg(lt, mh, mh + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + mh, 'pop');
  }
  // 18 · joyful return home (Ayodhya celebration)
  {
    const st = at('सालों', 14) - 0.0;
    add({ id: 'S18', at: st, punch: 0.1, pan: [40, 0, -40, 0], zoom: 0.1, cam: [540, 800], note: 'bright Ayodhya, Dasharatha beams and Ram stands tall with flowers; YEARS LATER pill',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.glow(540, 760, 700, '#FFE08A', 0.35);
        K.hero(K.KING_DASHARATHA_OLD, { x: 300, y: feet(0.95, 1310), s: 0.95, t, armR: [1.3, 0.6], mouth: 'smile', look: 0.6 });
        K.hero(K.PRINCE_RAM, { x: 780, y: feet(0.95, 1310), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.down, mouth: 'smile', look: 0.6, noQuiver: true });
        FX.sparkles(540, 700, 480, lt, 20); FX.pill('सालों बाद', 540, 360, 56, '#E8742C', '#FFFFFF', eob(seg(lt, 0.1, 0.35)));
      } });
    cue(st, 'sparkle', { dur: 1.8, gain: 0.7 });
  }
  // 19 · crown Ram
  {
    const st = at('राजा', 14);
    add({ id: 'S19', at: st, punch: 0.12, zoom: 0.18, cam: [540, 780], note: 'golden crown descends over Ram, throne hall glowing',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.glow(540, 700, 640, '#FFE08A', 0.45);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.35, kid: 0.1, t, armR: ARM.chest, mouth: 'smile', look: 0.1, noQuiver: true });
        const u = eo(seg(lt, 0.1, 0.8)); const y = lerp(120, 420, u); ctx.save(); ctx.translate(540, y); ctx.fillStyle = '#F2B632'; ctx.strokeStyle = '#B98316'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-120, 70); ctx.lineTo(-130, -30); ctx.lineTo(-60, 20); ctx.lineTo(0, -70); ctx.lineTo(60, 20); ctx.lineTo(130, -30); ctx.lineTo(120, 70); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
        FX.sparkles(540, 420, 300, lt, 16);
      } });
    cue(st, 'sparkle', { dur: 1.6 });
  }
  // 20 · but one maid was not smiling (dark window, shadowed figure in the corner)
  {
    const st = cut(15), md = Wd('दासी', 15) - st, sl = Wd('मुस्कुरा', 15) - st;
    add({ id: 'S20', at: st, punch: 0.15, zoom: 0.2, cam: [540, 780], shake: () => 2, note: 'festive hall, crowd glow; Manthara alone in a dark corner, frowning, red eye-glint on smiling',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.glow(300, 700, 500, '#FFE08A', 0.3);
        K.hero(K.SUMITRA, { x: 220, y: feet(0.62, 1300), s: 0.62, t, armR: ARM.chest, mouth: 'smile', eyes: 'closed' });
        K.hero(K.KAUSALYA, { x: 440, y: feet(0.62, 1300), s: 0.62, t, armR: ARM.chest, mouth: 'smile', eyes: 'closed' });
        const k = eo(seg(lt, md - 0.1, md + 0.4)); FX.flash('#000000', 0.45 * k);
        K.hero(K.MANTHARA, { x: 800, y: feet(0.95, 1320), s: 0.95, t, armR: ARM.hip, eyes: 'angry', mouth: 'frown', brow: -0.7, look: -0.7 });
        FX.pill('एक दासी', 800, 420, 50, '#6B4A2A', '#FFFFFF', eob(seg(lt, md, md + 0.2)));
        FX.vignette(0.6 * k + 0.2);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + md, 'heartbeat'); cue(st + sl, 'thud', { gain: 0.7 });
  }
  // 21 · PART 13
  {
    const st = at('आगे', 15), pr = Wd('आगे', 15) - st, fr = Wd('फ़ॉलो', 15) - st;
    add({ id: 'S21', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Manthara in shadow watching, PART 13 card + FOLLOW pill',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#000000', 0.6); FX.vignette(0.65);
        K.hero(K.MANTHARA, { x: 540, y: feet(0.95, 1320), s: 0.95, t, armR: ARM.hip, eyes: 'angry', mouth: 'frown', brow: -0.7, look: 0.2 });
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('भाग तेरह', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  function indigo(t) {
    const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, '#1A1626'); g.addColorStop(0.6, '#5A3A4A'); g.addColorStop(1, '#C9742C'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
    ctx.save(); ctx.translate(540, 800); ctx.rotate(t * 0.1); ctx.globalAlpha = 0.12; ctx.fillStyle = '#FFB347'; for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, -1800); ctx.lineTo(70, -1800); ctx.fill(); } ctx.restore();
  }
  return { shots: S, cues: CUES };
}
