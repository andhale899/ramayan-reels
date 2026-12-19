// HINDI copy of ../ep05-tataka/shots.js (anchors + on-screen text in Hindi). EP 5: TATAKA, THE GIANT DEMONESS. One shot per cut, placed on the narration's words.
// Look: sickly green + dust brown, a dust storm, a giant shadow over tiny princes, rocks raining. Tataka falls to one glowing arrow (no gore).
// Shot: { id, at, cam, zoom, pan, shake, punch, note, draw(lt, d, t) }. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const BEAUTY = { ...K.TATAKA, skin: '#E6B48A', shade: '#C99670', horn: false, brow: 0, eyeCol: undefined, lower: '#2F8A8A', lowerDark: '#1E6A6A' };
const mix = (a, b, k) => { const p = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(lerp(p(a, i), p(b, i), k)).toString(16).padStart(2, '0')).join(''); };

// local props / places
function dustForest(t, o = {}) {
  PL.forest(t, { dark: o.dark ?? 0, scroll: o.scroll || 0 });
  FX.flash('#7A8A2A', o.green ?? 0.32); FX.flash('#5A3A1A', o.brown ?? 0.18);
}
function dustHaze(lt, a = 0.6, col = '#9A7A4A') { for (let i = 0; i < 7; i++) { const x = ((i * 330 + lt * 260 * (1 + i * 0.1)) % 1700) - 300; FX.smoke(x, 1000 + (i % 3) * 120, 300, 1, col, a * 0.5); } }
function rock(x, y, r, rot = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath();
  for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU, rr = r * (0.82 + 0.3 * rnd(i * 7 + Math.round(r))); ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); }
  ctx.closePath(); ctx.fillStyle = '#6A5A48'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#2A2018'; ctx.stroke();
  ctx.beginPath(); ctx.arc(-r * 0.25, -r * 0.25, r * 0.35, 0, TAU); ctx.fillStyle = '#8A7860'; ctx.fill(); ctx.restore();
}
function petals(lt, n = 40, a = 1) {
  for (let i = 0; i < n; i++) { const x = (rnd(i) * 1200 - 60 + Math.sin(lt * 2 + i) * 40), y = ((lt * (120 + rnd(i + 5) * 120) + rnd(i + 9) * 1600) % 1700) - 200; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(lt * 2 + i); ctx.beginPath(); ctx.ellipse(0, 0, 22, 11, 0, 0, TAU); ctx.fillStyle = i % 2 ? '#F7A8C4' : '#FFE08A'; ctx.fill(); ctx.restore(); }
}
function giantShadow(x, y, s, a, t) { FX.silhouette(() => K.hero(K.TATAKA, { x, y, s, t, armR: ARM.up, armL: [-2.7, -0.2] }), '#0E0A06', a); }

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const prince = (c, o) => K.hero(c, { kid: 0.2, ...o });

  // 1 · HOOK: giant Tataka looms over two tiny princes
  {
    const th = Wd('हज़ार', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.1, zoom: 0.1, cam: [540, 800], shake: (lt) => (lt > th ? 10 * Math.max(0, 1 - (lt - th) * 3) : 3), note: 'HOOK: huge Tataka behind, tiny Ram and Lakshman in front; "x1000" slams in',
      draw(lt, d, t) {
        dustForest(t); dustHaze(lt, 0.5);
        K.hero(K.TATAKA, { x: 540, y: feet(1.15, 1330), s: 1.15, t, armR: ARM.hip, armL: [-0.6, -0.2], eyes: 'angry', mouth: 'grin', brow: -1 });
        FX.vignette(0.5);
        prince(K.PRINCE_RAM, { x: 330, y: feet(0.5, 1320), s: 0.5, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.5), mouth: 'flat', look: 0.4 });
        prince(K.PRINCE_LAKSHMAN, { x: 750, y: feet(0.5, 1320), s: 0.5, t, flip: true, armR: ARM.down, mouth: 'flat', look: -0.4 });
        FX.glowText('x1000', 720, 330, 150, '#C8E06A', eob(seg(lt, th, th + 0.22)), 0.06);
      } });
    cue(0, 'thud', { gain: 0.8 }); cue(th, 'slam');
  }
  // 2 · ...and Ram did not want to fight her
  {
    const st = at('राम', 0);
    add({ id: 'S02', at: st, punch: 0.12, zoom: 0.2, cam: [540, 780], note: 'Ram bust, worried; the giant shadow of Tataka falls across him',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 }); FX.vignette(0.45);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.3, kid: 0.2, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1), eyes: 'sad', mouth: 'frown', look: 0.3, brow: 0.6 });
        giantShadow(540, feet(2.2, 1700), 2.2, 0.35 * eo(seg(lt, 0, 0.8)), t);
      } });
    cue(st, 'heartbeat');
  }
  // 3 · beautiful yaksha
  {
    const st = cut(1), ob = Wd('कभी', 1) - st;
    add({ id: 'S03', at: st, punch: 0.08, zoom: 0.14, cam: [540, 800], note: 'soft gold flashback: Tataka as a beautiful yaksha in teal, sparkles',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1800); g.addColorStop(0, '#FFE9B0'); g.addColorStop(1, '#8FD0B0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        FX.glow(540, 760, 700, '#FFFFFF', 0.5); FX.sparkles(540, 800, 480, lt, 20);
        K.hero(BEAUTY, { x: 540, y: feet(1.05, 1310), s: 1.05, t, armR: ARM.chest, armL: [-0.4, -0.4], mouth: 'smile', eyes: 'n', look: 0.2 });
        FX.pill('यक्षिणी', 540, 380, 64, '#2F8A8A', '#FFFFFF', eob(seg(lt, ob, ob + 0.2)));
      } });
    cue(st, 'sparkle', { dur: 2 });
  }
  // 4 · the curse transforms her
  {
    const st = cut(2), cs = Wd('श्राप', 2) - st;
    add({ id: 'S04', at: st, punch: 0.2, zoom: 0.18, cam: [540, 800], shake: (lt) => (lt > cs ? 6 : 0), note: 'curse: green lightning swirl, skin darkens, horns grow, she towers up',
      draw(lt, d, t) {
        const k = eio(seg(lt, cs, cs + 1.2));
        const g = ctx.createLinearGradient(0, -300, 0, 1800); g.addColorStop(0, mix('#8FD0B0', '#1E2A14', k)); g.addColorStop(1, mix('#FFE9B0', '#4A3A1A', k)); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        const c = { ...K.TATAKA, skin: mix(BEAUTY.skin, K.TATAKA.skin, k), shade: mix(BEAUTY.shade, K.TATAKA.shade, k), lower: mix(BEAUTY.lower, K.TATAKA.lower, k), horn: k > 0.5, brow: k > 0.5 ? -1 : 0, eyeCol: k > 0.5 ? K.TATAKA.eyeCol : undefined };
        const s = lerp(1.0, 1.25, k);
        K.hero(c, { x: 540, y: feet(s, 1290), s, t, armR: k > 0.4 ? ARM.up : ARM.chest, armL: k > 0.4 ? [-2.7, -0.2] : [-0.4, -0.4], mouth: k > 0.5 ? 'grin' : 'o', eyes: k > 0.5 ? 'angry' : 'n' });
        FX.smoke(540, 900, 460, k, '#2A5A1A', 0.8);
        if (lt > cs) FX.shockLines(540, 800, 520, clamp(1 - (lt - cs) * 1.2) * 0.8, '#C8E06A');
        FX.flash('#C8E06A', 0.5 * clamp(1 - Math.abs(lt - cs) * 5));
      } });
    cue(st + cs - 0.1, 'slam', { gain: 0.8 }); cue(st + cs, 'alarm', { dur: 1.2, gain: 0.5 });
  }
  // 5 · princes and sage enter her forest
  {
    const st = cut(3);
    add({ id: 'S05', at: st, punch: 0.04, pan: [50, 0, -50, 0], zoom: 0.08, cam: [540, 880], note: 'dark forest, Vishwamitra leads, Ram and Lakshman follow, walking',
      draw(lt, d, t) {
        dustForest(t, { dark: 1, scroll: lt * 140 }); FX.vignette(0.4);
        K.hero(K.VISHWAMITRA, { x: 750, y: feet(0.8, 1290), s: 0.8, t, flip: true, walk: lt * 7, armR: ARM.down, armL: [-0.1, -0.1], holdL: (x, y) => K.staff(x, y, 0), mouth: 'flat', look: -0.4 });
        prince(K.PRINCE_RAM, { x: 480, y: feet(0.7, 1300), s: 0.7, t, flip: true, walk: lt * 8, armR: ARM.down, mouth: 'flat', look: -0.4 });
        prince(K.PRINCE_LAKSHMAN, { x: 240, y: feet(0.7, 1300), s: 0.7, t, flip: true, walk: lt * 8 + 1, armR: ARM.down, mouth: 'flat', look: -0.4 });
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 6 · the ground shook
  {
    const st = cut(4), sh = Wd('काँप', 4) - st - 0.1;
    add({ id: 'S06', at: st, punch: 0.3, zoom: 0.14, cam: [540, 820], shake: (lt) => 10 + (lt > sh ? 16 : 0), note: 'ground shakes: pebbles jump, dust billows, a huge shadow rises far behind the trees',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 }); dustHaze(lt, 0.7);
        giantShadow(540, feet(1.3, 1100), 1.3, 0.55 * eo(seg(lt, 0.2, d)), t);
        for (let i = 0; i < 9; i++) rock(100 + i * 110, 1280 - Math.abs(Math.sin(lt * 12 + i * 2)) * 60, 16 + (i % 3) * 8, i);
        FX.pill('अचानक', 540, 420, 80, '#7A5A1A', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
      } });
    cue(st, 'thud', { gain: 0.9 }); cue(st + 0.5, 'thud'); cue(st + 1, 'thud');
  }
  // 7 · Vishwamitra: she is evil
  {
    const st = cut(5);
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.24, cam: [540, 770], shake: () => 3, note: 'Vishwamitra close-up, stern, pointing off-screen, green dust',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 }); FX.vignette(0.5);
        K.hero(K.VISHWAMITRA, { x: 480, y: 1520, s: 1.7, t, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -1, look: 0.7 });
        FX.pill('दुष्ट', 830, 480, 80, '#B8323E', '#FFFFFF', eob(seg(lt, 0.45, 0.65)));
      } });
    cue(st, 'slam', { gain: 0.6 });
  }
  // 8 · strike her
  {
    const st = at('मारो', 5);
    add({ id: 'S08', at: st, punch: 0.15, zoom: 0.18, cam: [540, 780], note: 'Ram bust, bow in hand, torn: looks at the sage',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 }); dustHaze(lt, 0.4);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.3, kid: 0.2, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1), eyes: 'n', mouth: 'flat', look: -0.6, brow: 0.3 });
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 9 · Ram hesitates, she was a woman
  {
    const st = cut(6), wm = Wd('स्त्री', 6) - st;
    add({ id: 'S09', at: st, punch: 0.1, zoom: 0.2, cam: [540, 790], note: 'Ram slowly lowers his bow, eyes sad; "A WOMAN" pill; giant shadow behind',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 }); FX.vignette(0.5); giantShadow(800, feet(1.4, 1300), 1.4, 0.3, t);
        const u = eio(seg(lt, 0.2, 1.0));
        K.hero(K.PRINCE_RAM, { x: 420, y: feet(1.05, 1310), s: 1.05, kid: 0.2, t, armR: armMix(ARM.bowHold, ARM.down, u), holdR: (x, y) => K.bow(x, y, lerp(0, 0.9, u), 1.0), eyes: 'sad', mouth: 'frown', look: 0.4, brow: 0.8 });
        FX.pill('एक स्त्री', 700, 460, 72, '#5A6A2A', '#FFFFFF', eob(seg(lt, wm, wm + 0.2)));
      } });
    cue(st, 'heartbeat'); cue(st + wm, 'tock');
  }
  // 10 · Tataka roars, hurls rocks
  {
    const st = cut(7), rs = Wd('चट्टानें', 7) - st;
    add({ id: 'S10', at: st, punch: 0.3, zoom: 0.2, cam: [540, 800], shake: (lt) => 8 + (lt > rs ? 10 : 0), note: 'Tataka roars with both arms raised, giant rocks fly at the camera',
      draw(lt, d, t) {
        dustForest(t, { dark: 1, green: 0.4 }); dustHaze(lt, 0.5);
        K.hero(K.TATAKA, { x: 540, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.up, armL: [-2.7, -0.2], eyes: 'angry', mouth: 'o', brow: -1 });
        const k = eo(seg(lt, rs - 0.3, d));
        for (let i = 0; i < 6; i++) { const sx = 540 + (i - 2.5) * 40, ex = 100 + i * 170; rock(lerp(sx, ex, k), lerp(480, 1000 + (i % 2) * 150, k * k), lerp(20, 110 + (i % 3) * 25, k), lt * 4 + i); }
      } });
    cue(st, 'alarm', { dur: 1.4, gain: 0.6 }); cue(st + rs, 'thud', { gain: 0.9 });
  }
  // 11 · Ram's arrows turn rocks to dust
  {
    const st = cut(8), ar = Wd('बाणों', 8) - st;
    add({ id: 'S11', at: st, punch: 0.25, pan: [40, 0, -40, 0], zoom: 0.12, cam: [540, 820], shake: (lt) => (lt > ar ? 8 : 2), note: 'Ram fires several arrows; each rock bursts into brown dust shards',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 }); dustHaze(lt, 0.4);
        prince(K.PRINCE_RAM, { x: 260, y: feet(0.95, 1310), s: 0.95, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 10, y, 0, 1.0, 0.5), eyes: 'angry', mouth: 'flat', look: 0.8, brow: -0.6 });
        for (let i = 0; i < 3; i++) {
          const u = clamp((lt - ar - i * 0.25) / 0.5), bx = 620 + i * 130, by = 760 + i * 120;
          if (u <= 0) { rock(bx, by - 120 * (1 - clamp((lt - ar + 0.6 - i * 0.25) / 0.6)), 70, i); continue; }
          if (u < 1) K.arrow(lerp(380, bx, eo(Math.min(1, u * 2))), lerp(1000, by, eo(Math.min(1, u * 2))), -0.3 + i * 0.1, 0.7, 0.6);
          FX.shards(bx, by, u, '#A08A66', 12, 200); FX.smoke(bx, by, 150, u, '#8A6A3A', 0.6 * (1 - u));
        }
      } });
    cue(st + ar, 'zip'); cue(st + ar + 0.25, 'pop'); cue(st + ar + 0.5, 'zip'); cue(st + ar + 0.75, 'pop');
  }
  // 12 · she vanishes in the dust
  {
    const st = cut(9), vn = Wd('ओझल', 9) - st;
    add({ id: 'S12', at: st, punch: 0.1, zoom: 0.16, cam: [540, 800], note: 'Tataka dissolves into a swirling dust cloud, only red eyes left glowing',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 });
        const a = 1 - eio(seg(lt, vn - 0.2, vn + 0.9));
        ctx.save(); ctx.globalAlpha = a; K.hero(K.TATAKA, { x: 540, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.up, armL: [-2.7, -0.2], eyes: 'angry', mouth: 'grin', brow: -1 }); ctx.restore();
        FX.smoke(540, 800, 520, seg(lt, vn - 0.3, vn + 0.8), '#8A6A3A', 0.9); dustHaze(lt, 0.7);
        const ey = clamp((lt - vn) / 0.5) * (1 - clamp((lt - vn - 1) / 0.4)); if (ey > 0) { FX.glow(490, 640, 50, '#E0302A', ey); FX.glow(590, 640, 50, '#E0302A', ey); }
      } });
    cue(st + vn - 0.1, 'whoosh'); cue(st + vn, 'sizzle');
  }
  // 13 · cannot see her, but could hear her
  {
    const st = cut(10), hr = Wd('सुन', 10) - st;
    add({ id: 'S13', at: st, punch: 0.06, zoom: 0.2, cam: [540, 780], note: 'Ram in thick dust, eyes closed, listening; sound rings ripple in',
      draw(lt, d, t) {
        dustForest(t, { dark: 1, brown: 0.35 }); dustHaze(lt, 0.9, '#B09060'); FX.vignette(0.55);
        const cl = clamp((lt - hr + 0.3) / 0.3);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.3, kid: 0.2, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1), eyes: cl > 0.5 ? 'closed' : 'wide', mouth: 'flat', look: 0.1, brow: -0.3 });
        if (lt > hr - 0.1) FX.rings(880, 620, lt - hr, '#FFE08A', 3, 0);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + hr, 'tock');
  }
  // 14 · he shot by sound
  {
    const st = cut(11);
    add({ id: 'S14', at: st, punch: 0.2, zoom: 0.24, cam: [540, 770], shake: () => 2, note: 'Ram, eyes shut, draws the bow fully toward the dust, arrowhead starts to glow',
      draw(lt, d, t) {
        dustForest(t, { dark: 1, brown: 0.3 }); dustHaze(lt, 0.8, '#B09060'); FX.vignette(0.55);
        const p = eo(seg(lt, 0, d * 0.9));
        K.hero(K.PRINCE_RAM, { x: 420, y: feet(1.1, 1310), s: 1.1, kid: 0.2, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 10, y, 0, 1.1, p), eyes: 'closed', mouth: 'flat', look: 0.8, brow: -0.5 });
        FX.glow(700, 840, 200 * p, '#FFE08A', 0.7 * p); FX.rings(920, 700, lt, '#FFE08A', 2, 0);
      } });
    cue(st, 'zip', { gain: 0.3 });
  }
  // 15 · one glowing arrow flies
  {
    const st = cut(12), fl = Wd('उड़ा', 12) - st;
    add({ id: 'S15', at: st, punch: 0.3, pan: [-40, 0, 40, 0], zoom: 0.16, cam: [540, 800], shake: (lt) => (lt > fl ? 8 * Math.max(0, 1 - (lt - fl) * 3) : 0), note: 'a single long glowing arrow streaks across the dust, trailing light',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 }); dustHaze(lt, 0.8, '#B09060'); FX.vignette(0.5);
        const u = eo(seg(lt, fl - 0.15, fl + 0.5)), x = lerp(100, 1000, u);
        FX.glow(x, 800, 360, '#FFF0B0', 0.8 * u); K.arrow(x, 800, 0, 1.6, 1); FX.streaks(t, 1, 0.5 * u, '#FFF0B0', 7);
        FX.flash('#FFFFFF', 0.7 * clamp(1 - Math.abs(lt - fl - 0.5) * 6));
      } });
    cue(st + fl - 0.1, 'zip'); cue(st + fl + 0.4, 'slam', { gain: 0.8 });
  }
  // 16 · Tataka fell (soft light, no gore)
  {
    const st = Wd('गिर', 12) - 0.3;
    add({ id: 'S16', at: st, punch: 0.15, zoom: 0.12, cam: [540, 800], note: 'dust clears; Tataka topples slowly backward in a column of white-gold light, no wound shown',
      draw(lt, d, t) {
        dustForest(t, { dark: 1 }); FX.glow(540, 760, 900, '#FFFFFF', 0.5 * eo(seg(lt, 0, 0.6)));
        const f = eio(seg(lt, 0.1, 1.4));
        ctx.save(); ctx.translate(540, 1280); ctx.rotate(-f * 1.45); ctx.translate(-540, -1280);
        K.hero(K.TATAKA, { x: 540, y: feet(1.15, 1280), s: 1.15, t, armR: armMix(ARM.up, ARM.down, f), armL: [-0.6, -0.3], eyes: 'closed', mouth: 'o', brow: 0 }); ctx.restore();
        FX.sparkles(540, 800, 520, lt, 22); FX.flash('#FFFFFF', 0.4 * clamp(1 - lt * 3));
      } });
    cue(st, 'thud', { gain: 0.9 }); cue(st + 0.2, 'sparkle', { dur: 1.5 });
  }
  // 17 · the curse was over: her spirit turns golden and rises
  {
    const st = cut(13);
    add({ id: 'S17', at: st, punch: 0.08, zoom: 0.14, cam: [540, 780], note: 'dust lifts, sun breaks through, her spirit returns to a golden yaksha figure rising in light; forest turns green',
      draw(lt, d, t) {
        const k = eio(seg(lt, 0, d));
        PL.forest(t, { dark: 0 }); FX.flash('#FFE9B0', 0.2 + 0.3 * k);
        const u = eo(seg(lt, 0.2, d));
        ctx.save(); ctx.globalAlpha = 0.85 * (1 - clamp((lt - d + 0.4) / 0.4)); K.hero(BEAUTY, { x: 540, y: feet(0.95, 1290) - u * 200, s: 0.95, t, armR: ARM.bless, armL: [-0.3, -2.2], eyes: 'closed', mouth: 'smile' }); ctx.restore();
        FX.glow(540, 780, 650, '#FFE08A', 0.5); FX.sparkles(540, 780, 520, lt, 26);
      } });
    cue(st, 'sparkle', { dur: 1.8 });
  }
  // 18 · gods shower flowers
  {
    const st = cut(14);
    add({ id: 'S18', at: st, punch: 0.08, pan: [0, 20, 0, -20], zoom: 0.1, cam: [540, 840], note: 'sky: devas in a row cheering, flower petals rain down over the princes below',
      draw(lt, d, t) {
        PL.sky(t, {}); K.devaRow(540, 560, 0.62, t, {}); FX.glow(540, 560, 600, '#FFE08A', 0.3);
        petals(lt, 40);
        prince(K.PRINCE_RAM, { x: 330, y: feet(0.6, 1320), s: 0.6, t, armR: ARM.chest, mouth: 'smile', look: 0.2, noQuiver: true });
        prince(K.PRINCE_LAKSHMAN, { x: 750, y: feet(0.6, 1320), s: 0.6, t, flip: true, armR: ARM.down, mouth: 'smile', look: -0.2, noQuiver: true });
        petals(lt + 3, 20, 0.9);
      } });
    cue(st, 'sparkle', { dur: 2 });
  }
  // 19 · Vishwamitra offers the divine weapons
  {
    const st = cut(15), dv = Wd('दिव्य', 15) - st;
    add({ id: 'S19', at: st, punch: 0.15, zoom: 0.16, cam: [540, 790], note: 'night sky rays; Vishwamitra blesses Ram; glowing weapons (discus, mace) hover between them',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, '#1A1038'); g.addColorStop(1, '#6A4A2A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        ctx.save(); ctx.translate(540, 800); ctx.rotate(t * 0.1); ctx.globalAlpha = 0.14; ctx.fillStyle = '#FFE08A'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, -1800); ctx.lineTo(70, -1800); ctx.fill(); } ctx.restore();
        K.hero(K.VISHWAMITRA, { x: 260, y: feet(0.85, 1300), s: 0.85, t, armR: ARM.bless, armL: [-0.1, -0.1], holdL: (x, y) => K.staff(x, y, 0), mouth: 'smile', eyes: 'n', look: 0.6 });
        K.hero(K.PRINCE_RAM, { x: 830, y: feet(0.85, 1300), s: 0.85, kid: 0.2, t, flip: true, armR: ARM.chest, mouth: 'smile', look: -0.3, noQuiver: true });
        const k = eob(seg(lt, dv, dv + 0.3)); if (k > 0) { FX.glow(540, 620, 260, '#FFE08A', 0.6 * k); K.discus(430, 640, 0.6 * k, t, 1); K.mace(660, 660, 0.3, 0.8 * k); FX.sparkles(540, 640, 300, lt, 14); }
      } });
    cue(st + dv, 'sparkle', { dur: 1.5 });
  }
  // 20 · one could end the world
  {
    const st = cut(16), wd = Wd('दुनिया', 16) - st;
    add({ id: 'S20', at: st, punch: 0.3, zoom: 0.24, cam: [540, 760], shake: (lt) => 4 + (lt > wd ? 14 * Math.max(0, 1 - (lt - wd) * 2) : 0), note: 'one huge blazing weapon grows in the dark and shakes the frame; a cracked glowing globe behind',
      draw(lt, d, t) {
        const g = ctx.createRadialGradient(540, 700, 40, 540, 700, 1100); g.addColorStop(0, '#FFF0B0'); g.addColorStop(0.35, '#C8561C'); g.addColorStop(1, '#14080A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        const k = eo(seg(lt, 0.1, wd + 0.2));
        K.discus(540, 700, 1.1 + 0.7 * k, t, 1); FX.shockLines(540, 700, 520, clamp((lt - wd) * 4) * (1 - clamp((lt - wd - 0.5) * 2)), '#FFE08A'); FX.vignette(0.4);
        FX.flash('#FFFFFF', 0.5 * clamp(1 - Math.abs(lt - wd) * 6));
      } });
    cue(st, 'alarm', { dur: 1.4, gain: 0.5 }); cue(st + wd, 'slam');
  }
  // 21 · PART 6
  {
    const st = at('आगे', 16), pr = Wd('आगे', 16) - st, fr = Wd('फ़ॉलो', 16) - st;
    add({ id: 'S21', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Ram and Vishwamitra before a glowing weapon; PART 6 card + FOLLOW pill',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, '#14080A'); g.addColorStop(1, '#5A2A18'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        FX.glow(540, 820, 560, '#FFB04A', 0.5); FX.vignette(0.6);
        K.hero(K.PRINCE_RAM, { x: 540, y: feet(0.9, 1310), s: 0.9, kid: 0.2, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.1, noQuiver: true });
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('आगे क्या?', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('अगले भाग के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam');
  }
  return { shots: S, cues: CUES };
}
