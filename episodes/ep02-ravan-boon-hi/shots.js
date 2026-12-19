// HINDI copy of ../ep02-ravan-boon/shots.js (anchors + on-screen text in Hindi). EP 2: RAVAN BOON AND THE FIRE RITUAL. One shot per cut, placed on the narration's words.
// Look: epic and dark at first (low red/violet skies, hard shakes, weapons shattering), then heaven gold, milky ocean blue, palace/fire orange.
// Shot: { id, at, cam, zoom, pan, shake, punch, note, draw(lt, d, t) }. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

function cross(x, y, s, a) {   // red X stamp
  if (a <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + (1 - a) * 0.8), s * (1 + (1 - a) * 0.8)); ctx.globalAlpha = a; ctx.lineCap = 'round'; ctx.strokeStyle = '#1E1416'; ctx.lineWidth = 46;
  ctx.beginPath(); ctx.moveTo(-90, -90); ctx.lineTo(90, 90); ctx.moveTo(90, -90); ctx.lineTo(-90, 90); ctx.stroke(); ctx.strokeStyle = '#E02B3C'; ctx.lineWidth = 30; ctx.stroke(); ctx.restore();
}
function spiritWisp(x, y, s, t) {   // a pale ghostly flame-figure
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = 0.85;
  FX.glow(0, -60, 260, '#CFE8FF', 0.6);
  ctx.fillStyle = '#E8F4FF'; ctx.beginPath(); ctx.moveTo(-70, 120); ctx.bezierCurveTo(-110, -20 + Math.sin(t * 3) * 10, -60, -160, 0, -230); ctx.bezierCurveTo(60, -160, 110, -20, 70, 120); ctx.quadraticCurveTo(40, 80 + Math.sin(t * 5) * 14, 0, 130); ctx.quadraticCurveTo(-40, 80 - Math.sin(t * 5) * 14, -70, 120); ctx.fill();
  ctx.fillStyle = '#1E2A44'; for (const e of [-1, 1]) { ctx.beginPath(); ctx.ellipse(e * 28, -90, 12, 22, 0, 0, TAU); ctx.fill(); }
  ctx.beginPath(); ctx.ellipse(0, -30, 16, 24, 0, 0, TAU); ctx.fill(); ctx.restore();
}
function scrollCard(x, y, w, h, lines, lt, strike = null) {   // the boon on parchment
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = '#F2E2B0'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#8A5A2B'; ctx.stroke();
  for (const sd of [-1, 1]) { ctx.fillStyle = '#B8742F'; ctx.beginPath(); ctx.roundRect(-w / 2 - 20, sd * (h / 2) - 22, w + 40, 44, 22); ctx.fill(); }
  ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach(([txt, t0, col], i) => { const k = eob(seg(lt, t0, t0 + 0.2)); if (k <= 0) return; ctx.save(); ctx.translate(0, -h / 2 + 90 + i * 105); ctx.scale(k, k); ctx.fillStyle = col || '#3A2410'; ctx.fillText(txt, 0, 0); ctx.restore(); });
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Ravan, ten heads, divine weapons shatter against him
  {
    const hits = [[0.35, 160, 700, 'arrow'], [0.85, 940, 820, 'mace'], [1.3, 120, 960, 'discus'], [1.75, 960, 640, 'arrow'], [2.15, 100, 780, 'arrow']];
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.12, cam: [540, 760], shake: (lt) => { let m = 0; for (const h of hits) if (lt > h[0]) m = Math.max(m, 18 * Math.max(0, 1 - (lt - h[0]) * 4)); return m; },
      note: 'HOOK: Ravan unmoved, divine weapons fly in from all sides and shatter into shards',
      draw(lt, d, t) {
        PL.redSky(t); PL.sky(t, { mood: 'storm', scroll: 0 }); FX.flash('#3A0E1E', 0.55);
        FX.sparkles(540, 800, 500, lt, 12, '#FF7A5A');
        const k = eob(seg(lt, 0.0, 0.3));
        K.hero(K.RAVAN, { x: 540, y: 1300, s: 0.92, t, heads: k, armR: [0.6, -2.0], armL: [-0.6, 2.0], mouth: 'grin', eyes: 'angry' });
        hits.forEach(([h, sx, sy, kind], i) => {
          const u = clamp((lt - (h - 0.32)) / 0.32), tx = 540 + (sx < 540 ? -30 : 30), ty = 900 + (i % 3) * 60 - 30;
          if (u > 0 && u < 1) { const x = lerp(sx, tx, eo(u)), y = lerp(sy, ty, eo(u)), ang = Math.atan2(ty - sy, tx - sx); if (kind === 'arrow') K.arrow(x, y, ang, 1, 1); else if (kind === 'mace') K.mace(x, y, ang + Math.PI / 2, 0.9); else K.discus(x, y, 0.7, t); }
          if (lt > h) { const uu = (lt - h) / 0.55; FX.shards(tx, ty, uu, '#FFE08A', 14, 420); FX.flash('#FFFFFF', 0.45 * (1 - clamp((lt - h) * 7))); FX.rings(tx, ty, lt - h, '#FFFFFF', 1, sx < 540 ? Math.PI : 0); }
        });
        FX.vignette(0.45);
      } });
    cue(0.05, 'alarm', { dur: 1.5, gain: 0.6 }); hits.forEach(([h]) => { cue(h, 'slam', { gain: 0.7 }); cue(h, 'thud', { gain: 0.6 }); });
  }
  // 2 · years of fierce prayer: Ravan in a ring of fire, sun and moon swing past
  {
    const st = cut(1);
    add({ id: 'S02', at: st, punch: 0.05, zoom: 0.18, cam: [540, 800], note: 'Ravan eyes closed in a ring of fire, day and night cycle by, flames flicker',
      draw(lt, d, t) {
        const night = 0.5 + 0.5 * Math.sin(lt * 4);
        PL.forest(t, { dark: 1 }); FX.flash('#1A0E3A', 0.35 + 0.3 * night); FX.flash('#FFB84D', 0.25 * (1 - night));
        circ(540 + Math.cos(lt * 2.0) * 420, 360 - Math.sin(lt * 2.0) * 120, 80, night > 0.5 ? '#F4F1FF' : '#FFD36B');
        for (const sd of [-1, 1]) { FX.flames(540 + sd * 300, 1250, 260, 520, t + sd, 1); FX.flames(540 + sd * 180, 1270, 200, 300, t + sd * 2, 0.9); }
        K.hero(K.RAVAN, { x: 540, y: 1280, s: 0.95, t, heads: 1, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'flat', brow: 0 });
        FX.glow(540, 780, 360, '#FF9A2E', 0.25);
        function circ(x, y, r, c) { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'sizzle', { dur: 2.2, gain: 0.5 });
  }
  // 3 · Brahma grants the boon
  {
    const st = at('ब्रह्मा', 1);
    add({ id: 'S03', at: st, punch: 0.2, shake: (lt) => 8 * Math.max(0, 1 - lt * 2), zoom: 0.1, cam: [540, 800], pan: [40, 0, -40, 0], note: 'heaven gold, Brahma large with blessing hand, Ravan small and smug before him',
      draw(lt, d, t) {
        PL.heaven(t, {});
        K.hero(K.BRAHMA, { x: 700, y: feet(1.0, 1280), s: 1.0, t, flip: true, armR: ARM.bless, armL: [-0.3, -0.2], mouth: 'smile' });
        K.hero(K.RAVAN, { x: 250, y: feet(0.62, 1280), s: 0.62, t, heads: 1, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'grin' });
        const g = eob(seg(lt, 0.4, 0.8)); FX.glow(430, 700, 340 * g, '#FFFFFF', 0.7); FX.sparkles(430, 760, 260, lt, 16);
        FX.flash('#FFFFFF', 0.6 * (1 - clamp(lt * 5)));
      } });
    cue(st, 'slam', { gain: 0.6 }); cue(st + 0.3, 'sparkle', { dur: 1.8 });
  }
  // 4 · no god, no demon (cross stamps)
  {
    const st = cut(2), g = Wd('देवता', 2) - st, dm = Wd('दानव', 2) - st;
    add({ id: 'S04', at: st, punch: 0.06, zoom: 0.1, cam: [540, 800], note: 'devas row and a demon shadow, red X stamps land on "god" and "demon"',
      draw(lt, d, t) {
        PL.heaven(t, { palaceX: 540 });
        K.devaRow(270, 1280, 0.46, t, { n: 3, gap: 190 * 0.62 + 40 });
        cross(270, 760, 1.3, eob(seg(lt, g, g + 0.15)));
        K.demonShadow(790, 1000, 0.8, 1, t);
        cross(790, 760, 1.3, eob(seg(lt, dm, dm + 0.15)));
      } });
    cue(st, 'whoosh'); cue(st + g, 'slam', { gain: 0.6 }); cue(st + dm, 'slam', { gain: 0.6 });
  }
  // 5 · no spirit could ever destroy him
  {
    const st = at('आत्मा', 2), sp = Wd('आत्मा', 2) - st;
    add({ id: 'S05', at: st, punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'pale spirit wisp, X stamp, Ravan shadow looms huge behind',
      draw(lt, d, t) {
        PL.redSky(t); FX.flash('#000000', 0.35);
        FX.silhouette(() => K.hero(K.RAVAN, { x: 540, y: 1500, s: 1.7, t, heads: 1, armR: ARM.hip, armL: [-0.6, -2.0] }), '#0B0612', 0.85);
        spiritWisp(540, 760 + Math.sin(lt * 3) * 16, 1.6, t);
        cross(540, 760, 1.7, eob(seg(lt, 0.6, 0.8)));
      } });
    cue(st, 'whoosh'); cue(st + 0.6, 'slam', { gain: 0.7 });
  }
  // 6 · in his pride he left out one word (the boon scroll)
  {
    const st = cut(3), ow = Wd('एक', 3) - st;
    add({ id: 'S06', at: st, punch: 0.08, zoom: 0.18, cam: [540, 760], note: 'parchment boon list: GODS, DEMONS, SPIRITS ticked; blank line blinks at "one word"; Ravan laughs below',
      draw(lt, d, t) {
        PL.redSky(t); FX.flash('#000000', 0.25);
        scrollCard(540, 640, 800, 640, [['देवता से नहीं', 0.1, '#3A2410'], ['दानव से नहीं', 0.45, '#3A2410'], ['आत्मा से नहीं', 0.8, '#3A2410']], lt);
        const b = lt > ow ? (Math.sin(lt * 14) > 0 ? 1 : 0.35) : 0; ctx.save(); ctx.globalAlpha = b; ctx.fillStyle = '#B8323E'; ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.fillText('किसी ______ से नहीं?', 540, 640 - 320 + 90 + 3 * 105 + 18); ctx.restore();
        K.hero(K.RAVAN, { x: 540, y: 1560, s: 0.9, t, heads: 1, armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'grin', eyes: 'angry' });
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'tock'); cue(st + 0.45, 'tock'); cue(st + 0.8, 'tock'); cue(st + ow, 'alarm', { dur: 1, gain: 0.6 });
  }
  // 7 · HUMANS. (slam) + "too weak"
  {
    const st = cut(4);
    add({ id: 'S07', at: st, punch: 0.4, shake: (lt) => 20 * Math.max(0, 1 - lt * 2), zoom: 0.12, cam: [540, 700], note: 'gold HUMANS word slams in over the boon scroll, one empty line fills',
      draw(lt, d, t) {
        PL.redSky(t); FX.flash('#000000', 0.3);
        scrollCard(540, 640, 800, 640, [['देवता से नहीं', 0, '#3A2410'], ['दानव से नहीं', 0, '#3A2410'], ['आत्मा से नहीं', 0, '#3A2410']], 9);
        ctx.fillStyle = '#B8323E'; ctx.font = '900 54px Inter'; ctx.textAlign = 'center'; ctx.fillText('किसी ______ से नहीं?', 540, 640 - 320 + 90 + 3 * 105 + 18);
        bigText('मनुष्य', 540, 1000, 190, '#FFD43B', -0.06, eob(seg(lt, 0.08, 0.3)));
        FX.shockLines(540, 1000, 380, clamp((lt - 0.1) * 5) * (1 - clamp((lt - 0.6) * 3)), '#FFE08A');
        FX.flash('#FFFFFF', 0.5 * (1 - clamp(lt * 7)));
      } });
    cue(st + 0.05, 'slam'); cue(st + 0.05, 'thud');
  }
  {
    const st = Wd('कमज़ोर', 5) - 0.4;
    add({ id: 'S08', at: st, punch: 0.06, zoom: 0.16, cam: [540, 820], pan: [0, -30, 0, 20], note: 'Ravan towers over a tiny human, flicks him away like an ant',
      draw(lt, d, t) {
        PL.lanka(t);
        const f = eo(seg(lt, 0.7, 1.1));
        K.hero(K.RAVAN, { x: 380, y: feet(0.95, 1340), s: 0.95, t, heads: 1, armR: lt > 0.7 ? [1.5 + f * 0.6, 0.2] : [0.9, 0.9], armL: [-0.3, -0.3], mouth: 'grin', eyes: 'angry', look: 0.8 });
        const hx = lerp(760, 1100, f), hy = 1230 - f * 360 - Math.sin(f * Math.PI) * 100;
        K.hero(K.LAKSHMAN, { x: hx, y: feet(0.28, hy + 60) , s: 0.28, t, armR: lt > 0.7 ? ARM.up : ARM.down, armL: lt > 0.7 ? [-2.7, -0.2] : [-0.1, -0.1], eyes: 'wide', mouth: 'o', noQuiver: true, look: -0.8 });
        if (lt > 0.7) FX.rings(640, 1000, lt - 0.7, '#FFFFFF', 2, 0);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.75, 'zip'); cue(st + 0.9, 'boing', { gain: 0.5 });
  }
  // 9 · terrorized heaven and earth: Ravan stomps through heaven
  {
    const st = cut(6);
    add({ id: 'S09', at: st, punch: 0.15, shake: (lt) => 10 + 8 * Math.sin(lt * 14), zoom: 0.2, cam: [540, 820], note: 'Ravan roars through heaven, red tint, devas scatter',
      draw(lt, d, t) {
        PL.heaven(t, {}); FX.flash('#8E1E2E', 0.35);
        const f = lt * 2;
        for (let i = 0; i < 3; i++) K.hero(K.DEVAS[i], { x: lerp(160 + i * 130, -150 + i * 90, clamp(f - 0.3)), y: feet(0.42, 1260), s: 0.42, t, walk: lt * 14, run: true, flip: true, armR: ARM.up, armL: [-2.5, -0.3], eyes: 'wide', mouth: 'shout' });
        K.hero(K.RAVAN, { x: lerp(700, 640, eo(seg(lt, 0, d))), y: feet(0.95, 1320), s: 0.95, t, heads: 1, armR: ARM.up, armL: [-2.5, -0.2], mouth: 'shout', eyes: 'angry' });
        FX.shockLines(670, 800, 500, 0.5, '#FFE08A');
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + 0.2, 'alarm', { dur: 2, gain: 0.6 });
  }
  // 10 · the gods were desperate
  {
    const st = at('देवता', 6);
    add({ id: 'S10', at: st, punch: 0.05, zoom: 0.16, cam: [540, 800], pan: [0, 0, 0, 20], note: 'devas huddle, hands raised, begging, golden clouds drift',
      draw(lt, d, t) { PL.heaven(t, {}); K.devaRow(540, 1290, 0.52, t, { n: 5, gap: 190, raise: true }); FX.sparkles(540, 600, 440, lt, 10); } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 11 · they went to Vishnu (devas walk toward the camera across the clouds)
  {
    const st = cut(7);
    add({ id: 'S11', at: st, punch: 0.04, pan: [-60, 0, 60, 0], zoom: 0.08, cam: [540, 800], note: 'devas walk right across golden clouds, palace shining ahead',
      draw(lt, d, t) {
        PL.heaven(t * 2.5, { palaceX: 760 });
        const x0 = lerp(-120, 480, eio(seg(lt, 0, d)));
        for (let i = 0; i < 5; i++) K.hero(K.DEVAS[i], { x: x0 + i * 130 - 200 + 300, y: feet(0.5 + (i % 2) * 0.03, 1290 + (i % 2) * 10), s: 0.5, t, walk: lt * 8 + i, armR: ARM.chest, armL: [-0.4, -0.5], eyes: 'n', mouth: 'flat' });
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 1.8, gain: 0.5 });
  }
  // 12 · Vishnu on Shesha (milky ocean)
  {
    const st = at('लेटे', 7);
    add({ id: 'S12', at: st, punch: 0.04, zoom: 0.25, cam: [520, 1000], pan: [0, 0, -30, -20], note: 'ocean of milk, Vishnu rests on Shesha, slow push-in',
      draw(lt, d, t) { PL.milkOcean(t, {}); K.vishnuOnShesha(540, 1190 + Math.sin(t * 1.2) * 6, 1.0, t); FX.sparkles(540, 800, 400, lt, 12, '#BFD8FF'); FX.pill('पालनहार विष्णु', 540, 420, 44, '#2F6EC4', '#FFFFFF', eob(seg(lt, 0.3, 0.55))); } });
    cue(st, 'sparkle', { dur: 2, gain: 0.6 }); cue(st + 0.1, 'whoosh', { gain: 0.5 });
  }
  // 13 · Vishnu rises and speaks
  {
    const st = cut(8);
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.14, cam: [540, 780], note: 'Vishnu standing in blue light, four arms with conch and discus',
      draw(lt, d, t) {
        PL.milkOcean(t, { moonX: 540 }); FX.glow(540, 760, 700, '#7FB0FF', 0.45);
        const k = eob(seg(lt, 0.0, 0.5));
        K.hero(K.VISHNU, { x: 540, y: feet(1.0 * (0.8 + 0.2 * k), 1250), s: 1.0 * (0.8 + 0.2 * k), t, armR: ARM.bless, armL: [-0.3, -0.2], mouth: 'smile', eyes: 'n' });
        FX.sparkles(540, 700, 380, lt, 16, '#CFE8FF');
      } });
    cue(st, 'slam', { gain: 0.5 }); cue(st + 0.1, 'sparkle', { dur: 1.8 });
  }
  // 14 · "I will be born as a man": a light falls toward Earth
  {
    const st = at('जन्म', 8);
    add({ id: 'S14', at: st, punch: 0.1, pan: [0, 80, 0, -80], cam: [540, 800], zoom: 0.1, note: 'a blazing orb of light falls through clouds toward the earth, streaks',
      draw(lt, d, t) {
        PL.sky(t, { scroll: 0, mood: 'sunset' });
        ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 16; i++) { const x = rnd(i) * 1100 - 20, y = (((lt * 1400 * (0.6 + rnd(i + 3))) + rnd(i + 5) * 2000) % 2400) - 300; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 220); ctx.stroke(); } ctx.restore();
        const y = lerp(200, 1000, eio(seg(lt, 0, d)));
        FX.glow(540, y, 420, '#FFFFFF', 0.7); FX.glow(540, y, 220, '#7FB0FF', 0.9); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(540, y, 60, 0, TAU); ctx.fill();
        FX.sparkles(540, y - 60, 220, lt * 2, 14, '#CFE8FF');
      } });
    cue(st, 'slide', { dur: 1.8 }); cue(st + 0.1, 'whoosh');
  }
  // 15 · far below, in golden Ayodhya
  {
    const st = cut(9);
    add({ id: 'S15', at: st, punch: 0.03, pan: [0, 160, 0, -80], zoom: 0.08, cam: [540, 800], note: 'camera tilts down from clouds onto golden Ayodhya, name pill',
      draw(lt, d, t) { PL.ayodhya(t, {}); FX.sparkles(540, 700, 500, lt, 14); FX.pill('अयोध्या', 540, 420, 64, '#E8742C', '#FFFFFF', eob(seg(lt, 0.9, 1.15))); } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.3, 'sparkle', { dur: 2, gain: 0.5 });
  }
  // 16 · Dasharatha: wealth, armies, fame
  {
    const st = cut(10);
    add({ id: 'S16', at: st, punch: 0.06, pan: [60, 0, -60, 0], zoom: 0.1, cam: [540, 800], note: 'throne hall: King Dasharatha stands proud, coins glitter, guards flank him',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, {});
        for (const sd of [-1, 1]) K.hero(sd < 0 ? K.PRINCE_LAKSHMAN : K.PRINCE_RAM, { x: 540 + sd * 330, y: feet(0.6, 1290), s: 0.6, kid: 0.2, t, armR: ARM.down, noQuiver: true, mouth: 'flat' });
        K.hero(K.DASHARATHA, { x: 540, y: feet(0.82, 1300), s: 0.82, t, armR: ARM.hip, armL: [-0.6, -2.0], mouth: 'smile', eyes: 'n' });
        FX.sparkles(540, 800, 520, lt, 24);
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'sparkle', { dur: 1.8 });
  }
  // 17 · but no son: the empty cradle
  {
    const st = at('सेना', 10);
    add({ id: 'S17', at: st, punch: 0.08, zoom: 0.2, cam: [540, 880], note: 'Dasharatha alone with an empty cradle, head bowed, lights dim',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true }); FX.vignette(0.55);
        K.cradle(310, 1290, 0.8, t, []);
        K.hero(K.DASHARATHA, { x: 760, y: feet(0.9, 1300), s: 0.9, t, flip: true, armR: ARM.chest, armL: [-0.4, -2.4], headTilt: -0.1, eyes: 'sad', mouth: 'frown', look: 0.5, brow: 0.7 });
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.3, 'heartbeat', { gain: 0.7 });
  }
  // 18 · Rishyashringa walks in to light the fire
  {
    const st = cut(11);
    add({ id: 'S18', at: st, punch: 0.05, pan: [-40, 0, 40, 0], zoom: 0.08, cam: [540, 820], note: 'yajna hall: young sage Rishyashringa walks to the altar, unlit',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.05 }); K.havan(540, 1260, 1.0, t, 0);
        const u = eio(seg(lt, 0, 1.6));
        K.hero(K.RISHYASHRINGA, { x: lerp(-100, 280, u), y: feet(0.9, 1300), s: 0.9, t, walk: u < 1 ? lt * 8 : null, armR: ARM.chest, armL: [-0.4, -0.5], eyes: 'n', mouth: 'smile', look: 0.6 });
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 19 · a great sacred fire is lit
  {
    const st = at('जलाई', 11), g0 = 0.1;
    add({ id: 'S19', at: st, punch: 0.1, zoom: 0.22, cam: [540, 900], shake: (lt) => 2 + lt * 3, note: 'fire catches and swells in the altar, sage raises ladle',
      draw(lt, d, t) {
        const k = eo(seg(lt, g0, 1.4));
        PL.yajnaShala(t, { glow: k }); K.havan(540, 1260, 1.15, t, k);
        K.hero(K.RISHYASHRINGA, { x: 220, y: feet(0.9, 1300), s: 0.9, t, armR: [1.9, 0.4], armL: [-0.4, -0.5], eyes: 'closed', mouth: 'smile', look: 0.6 });
        FX.sparkles(540, 800, 300 * k, lt, 18, '#FFB84D');
      } });
    cue(st, 'sizzle', { dur: 2, gain: 0.7 }); cue(st + 0.3, 'whoosh');
  }
  // 20 · the chants rose, the flames roared
  {
    const st = cut(12);
    add({ id: 'S20', at: st, punch: 0.2, zoom: 0.25, cam: [540, 880], shake: (lt) => 8 + lt * 4, note: 'fire at full roar, rings of chanting, sparks everywhere',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 1 }); K.havan(540, 1280, 1.5, t, 1);
        FX.rings(540, 760, lt, '#FFE08A', 3, -Math.PI / 2); FX.rings(540, 760, lt + 0.3, '#FFB84D', 3, Math.PI / 2);
        FX.sparkles(540, 700, 480, lt * 2, 28, '#FFB84D');
      } });
    cue(st, 'slam', { gain: 0.6 }); cue(st + 0.1, 'sizzle', { dur: 2.2 });
  }
  // 21 · out of the fire steps a blazing figure
  {
    const st = cut(13), e = Wd('निकला', 13) - st;
    add({ id: 'S21', at: st, punch: 0.1, zoom: 0.14, cam: [540, 800], shake: (lt) => 6, note: 'silhouette in the fire steps out and ignites into the fire being',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 1 }); K.havan(540, 1280, 1.3, t, 1);
        const u = eo(seg(lt, 0.2, d)), y = lerp(1300, 1230, u);
        FX.silhouette(() => K.hero(K.FIRE_BEING, { x: 540, y: y - K.FEET * 1.0, s: 1.0, t }), '#2A0A00', 1 - clamp((lt - e) * 2));
        ctx.save(); ctx.globalAlpha = clamp((lt - e + 0.2) * 2); K.fireBeing(540, y, 1.0, t, { pot: false }); ctx.restore();
        FX.flash('#FFE08A', 0.5 * clamp(1 - Math.abs(lt - e) * 4));
      } });
    cue(st, 'alarm', { dur: 1.4, gain: 0.5 }); cue(st + e, 'slam', { gain: 0.6 }); cue(st + e, 'sparkle', { dur: 1.6 });
  }
  // 22 · holding a golden pot
  {
    const st = cut(14);
    add({ id: 'S22', at: st, punch: 0.25, zoom: 0.2, cam: [540, 700], pan: [0, 60, 0, -20], note: 'tight on the golden pot glowing in the fire being\'s hands',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 1 }); FX.glow(540, 700, 700, '#FF9A2E', 0.4);
        K.fireBeing(540, 1560, 1.4, t, { armR: [0.9, 1.6], armL: [-0.9, -1.6], pot: false, hero: { holdR: null } });
        K.pot(540, 860, 1.3, 1, t); FX.sparkles(540, 640, 260, lt, 14);
      } });
    cue(st, 'slam', { gain: 0.5 }); cue(st + 0.1, 'sparkle', { dur: 1.4 });
  }
  // 23 · "Give this to your queens": the fire being offers the pot to the king
  {
    const st = cut(15);
    add({ id: 'S23', at: st, punch: 0.06, pan: [40, 0, -40, 0], zoom: 0.1, cam: [540, 820], note: 'two-shot: fire being offers the pot, Dasharatha receives with folded hands',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.7 }); K.havan(540, 1240, 0.8, t, 0.8);
        K.fireBeing(260, 1290, 0.88, t, { armR: [1.35, 0.2], armL: [-0.4, -0.3], pot: true });
        K.hero(K.DASHARATHA, { x: 800, y: feet(0.88, 1290), s: 0.88, t, flip: true, armR: armMix(ARM.chest, ARM.reach, eo(seg(lt, 0.8, 1.5))), armL: [-0.4, -2.4], eyes: 'wide', mouth: 'o', look: -0.5 });
        FX.sparkles(540, 700, 380, lt, 12);
      } });
    cue(st, 'whoosh'); cue(st + 0.5, 'sparkle', { dur: 1.6 });
  }
  // 24 · what was inside? the lid lifts, light spills out
  {
    const st = cut(16), wh = Wd('अंदर', 16) - st;
    add({ id: 'S24', at: st, punch: 0.1, zoom: 0.25, cam: [540, 700], shake: (lt) => 4, note: 'golden pot centre, lid lifts, rays burst out, big ?',
      draw(lt, d, t) {
        FX.flash('#1A0A00', 1); FX.glow(540, 700, 1000, '#FF9A2E', 0.4);
        const o = eo(seg(lt, 0.2, 0.9));
        ctx.save(); ctx.translate(540, 900); ctx.rotate(t * 0.2); ctx.globalAlpha = 0.35 * o; ctx.fillStyle = '#FFE08A'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, -1500); ctx.lineTo(60, -1500); ctx.fill(); } ctx.restore();
        K.pot(540, 1100, 1.7, 1, t);
        FX.glowText('?', 540, 480 - o * 20, 280, '#FFE08A', eob(seg(lt, 0.5, 0.8)));
        FX.sparkles(540, 800, 420, lt, 24);
      } });
    cue(st, 'whoosh'); cue(st + 0.4, 'pop'); cue(st + 0.5, 'sparkle', { dur: 1.6 });
  }
  // 25 · why one queen got it twice: three queens, one hand reaches
  {
    const st = at('रानी', 16), tw = Wd('दो', 16) - st;
    add({ id: 'S25', at: st, punch: 0.08, pan: [-40, 0, 40, 0], zoom: 0.12, cam: [540, 800], note: 'queens\' chamber at night, three queens round a glowing pot on a stand',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true });
        K.hero(K.KAUSALYA, { x: 200, y: feet(0.78, 1300), s: 0.78, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.8 });
        K.hero(K.KAIKEYI, { x: 880, y: feet(0.78, 1300), s: 0.78, t, flip: true, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.8 });
        K.hero(K.SUMITRA, { x: 540, y: feet(0.86, 1330), s: 0.86, t, armR: armMix(ARM.down, ARM.reach, eo(seg(lt, 0, 0.8))), eyes: 'wide', mouth: 'o', look: 0.2 });
        K.pot(540, 900, 0.7, 1, t);
        FX.glowText('x2', 540, 1010 - 0, 110, '#FFE08A', eob(seg(lt, tw, tw + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tw, 'pop');
  }
  // 26 · PART 3 card
  {
    const st = at('आगे', 16), pr = Wd('आगे', 16) - st, th = Wd('फ़ॉलो', 16) - st;
    add({ id: 'S26', at: st, punch: 0.2, zoom: 0.18, cam: [540, 760], note: 'glowing pot on black, PART 3 card + FOLLOW pill',
      draw(lt, d, t) {
        FX.flash('#0A0402', 1); FX.glow(540, 800, 800, '#FF9A2E', 0.3); rays();
        K.pot(540, 1000, 1.4, 1, t); FX.sparkles(540, 780, 360, lt, 18);
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('अंदर क्या था?', 540, 330, 120, '#FFD43B', -0.04, k); FX.pill('अगले भाग के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, th + 0.2, th + 0.4))); }
        function rays() { ctx.save(); ctx.translate(540, 800); ctx.rotate(t * 0.15); ctx.globalAlpha = 0.12; ctx.fillStyle = '#FFE08A'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-60, -1500); ctx.lineTo(60, -1500); ctx.fill(); } ctx.restore(); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + th, 'thud');
  }
  return { shots: S, cues: CUES };
}
