// HINDI copy of ../ep07-maricha-spared/shots.js (anchors + on-screen text in Hindi). EP 7: THE DEMON RAM SPARED. One shot per cut, placed on the narration's words.
// Look: red sky, falling dark ash stopped by a light shield, Maricha flung over a sea; red + black + gold. No blood: the "rain" is smoke and ash.
// Shot: { id, at, cam, zoom, pan, shake, punch, note, draw(lt, d, t) }. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// ---- local props / backdrops (build thread may promote these into the kit) ----
// falling dark ash and smoke streaks; k 0..1 density, below = y below which ash is hidden (e.g. shield), dome = [cx, cy, r] ash stops on this dome
function ashRain(t, k = 1, dome = null) {
  ctx.save();
  const n = Math.round(70 * k);
  for (let i = 0; i < n; i++) {
    const x = rnd(i) * 1300 - 110, sp = 520 + rnd(i + 5) * 520, y = ((t * sp + rnd(i + 9) * 2600) % 2300) - 300, w = 5 + rnd(i + 3) * 9, h = 40 + rnd(i + 7) * 90;
    if (dome) { const dx = x - dome[0], dy = y - dome[1]; if (dx * dx + dy * dy < dome[2] * dome[2] && dy < 0 + 60) continue; }
    ctx.globalAlpha = 0.55 + rnd(i + 2) * 0.35; ctx.fillStyle = i % 3 ? '#140A10' : '#4A3A3E';
    ctx.beginPath(); ctx.ellipse(x - 14, y, w, h, 0.12, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
// dark storm-cloud band that rolls across the top of a red sky
function stormTop(t, h = 520, a = 0.9) {
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < 9; i++) { const x = i * 150 - 60 + Math.sin(t * 0.8 + i) * 30, y = h - 100 + (i % 3) * 40 + Math.sin(t * 1.3 + i * 2) * 14; ctx.fillStyle = i % 2 ? '#1C0C14' : '#2E1220'; ctx.beginPath(); ctx.arc(x, y - 200, 200, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#1C0C14'; ctx.fillRect(-400, -500, 1900, 500 + h - 280);
  ctx.restore();
}
// dome-shaped shield of golden light
function shield(x, y, r, k, t) {
  if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.globalAlpha = clamp(k * 1.2);
  const g = ctx.createRadialGradient(0, 0, r * 0.2, 0, 0, r); g.addColorStop(0, 'rgba(255,224,138,0)'); g.addColorStop(0.8, 'rgba(255,224,138,0.22)'); g.addColorStop(1, 'rgba(255,244,208,0.75)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, r * k, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = '#FFF4D0'; ctx.beginPath(); ctx.arc(0, 0, r * k, Math.PI, 0); ctx.stroke();
  for (let i = 0; i < 8; i++) { const a = Math.PI + (i + 0.5) / 8 * Math.PI; ctx.globalAlpha = 0.4 * (0.5 + 0.5 * Math.sin(t * 6 + i)); ctx.strokeStyle = '#FFD43B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * k * 0.7, Math.sin(a) * r * k * 0.7); ctx.lineTo(Math.cos(a) * r * k, Math.sin(a) * r * k); ctx.stroke(); }
  ctx.restore();
}
// dusk sea with a hot red-gold horizon; horizon at y 900
function sea(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 900); g.addColorStop(0, '#2A0C1C'); g.addColorStop(0.55, '#8E2A2E'); g.addColorStop(1, '#F29A3A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1300);
  FX.glow(540, 900, 520, '#FFD978', 0.8);
  ctx.fillStyle = '#FFE08A'; ctx.beginPath(); ctx.arc(540, 900, 170, Math.PI, 0); ctx.fill();
  const w = ctx.createLinearGradient(0, 900, 0, 2100); w.addColorStop(0, '#9A3A32'); w.addColorStop(0.3, '#3A1A34'); w.addColorStop(1, '#140A1E'); ctx.fillStyle = w; ctx.fillRect(-400, 900, 1900, 1300);
  for (let r = 0; r < 12; r++) { const y = 920 + r * r * 5 + r * 20, a = 0.2 + r * 0.03; ctx.strokeStyle = r % 2 ? `rgba(255,217,120,${a})` : `rgba(255,255,255,${a * 0.5})`; ctx.lineWidth = 4 + r; ctx.beginPath(); for (let x = -40; x <= 1120; x += 40) { const yy = y + Math.sin(x * 0.02 + t * 2 + r) * (4 + r); x === -40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); }
}
// splash ring at (x, y), u 0..1
function splash(x, y, u) {
  if (u <= 0) return;
  ctx.save(); ctx.globalAlpha = clamp(1.4 - u); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 12 * (1 - u * 0.6);
  ctx.beginPath(); ctx.ellipse(x, y, 60 + u * 280, 16 + u * 70, 0, 0, TAU); ctx.stroke();
  for (let i = 0; i < 12; i++) { const a = -Math.PI + i / 11 * Math.PI, r = 40 + u * 240; ctx.fillStyle = '#E8F4FA'; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r, y - Math.sin(-a) * r * 1.4 * (1 - u * 0.5) + u * u * 200, 14 * (1 - u * 0.6), 0, TAU); ctx.fill(); }
  ctx.restore();
}
// glowing astra arrow: bright core, long trailing light
function astra(x, y, rot, s, col = '#FFF4D0', t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  FX.glow(0, 0, 260 * s, col, 0.7);
  ctx.globalAlpha = 0.5; ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-700 * s, -34 * s); ctx.lineTo(-700 * s, 34 * s); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
  ctx.restore(); K.arrow(x, y, rot, s * 1.1, 1);
}
function fireArrow(x, y, rot, s, t) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); FX.glow(0, 0, 240 * s, '#FF6A22', 0.7); ctx.restore();
  K.arrow(x, y, rot, s * 1.1, 1);
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot - Math.PI / 2); FX.flames(130 * s, 0, 140 * s, 230 * s, t, 0.9); ctx.restore();
}
// demon silhouette with red eyes
function marichaHero(o) { K.hero(K.MARICHA, { eyes: 'angry', mouth: 'grin', brow: -1, ...o }); }

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Maricha's dark face in a blood-red-free crimson sky ("LIVE" pill)
  {
    const lv = Wd('जीवित', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.22, cam: [540, 780], shake: (lt) => (lt > lv ? 8 * Math.max(0, 1 - (lt - lv) * 3) : 0), note: 'HOOK: huge Maricha bust, red sky, red eyes, pill "SPARED" on "live"',
      draw(lt, d, t) {
        PL.redSky(t); FX.vignette(0.5);
        marichaHero({ x: 540, y: 1560, s: 1.7, t, armR: ARM.chest, look: 0.2 });
        FX.pill('जीवित छोड़ा', 540, 380, 78, '#C98E1B', '#1E1416', eob(seg(lt, lv, lv + 0.2)));
        FX.flash('#FFD978', 0.4 * clamp(1 - Math.abs(lt - lv) * 5));
      } });
    cue(0.1, 'heartbeat'); cue(lv, 'slam', { gain: 0.7 });
  }
  // 2 · ...years later a golden deer (dark -> gold)
  {
    const st = at('सुनहरा', 0), gd = 0.05;
    add({ id: 'S02', at: st, punch: 0.18, zoom: 0.2, cam: [540, 860], note: 'golden deer bursts into frame in a gold glow, "YEARS LATER" pill',
      draw(lt, d, t) {
        PL.forest(t, {}); FX.flash('#1E1416', 0.35); FX.glow(540, 900, 640, '#FFE08A', 0.7);
        K.deer(540, 1260, 1.5 + 0.05 * eo(seg(lt, 0, 1.5)), null, t, 0);
        FX.sparkles(540, 900, 420, lt, 26); FX.pill('सालों बाद', 540, 420, 56, '#C98E1B', '#1E1416', eob(seg(lt, 0.1, 0.35)));
        FX.flash('#FFFFFF', 0.5 * clamp(1 - lt * 5));
      } });
    cue(st, 'sparkle', { dur: 1.8 }); cue(st + 0.05, 'pop');
  }
  // 3 · six days and nights: the yajna hall, boys on guard
  {
    const st = cut(1), ln = Wd('लक्ष्मण', 1) - st;
    add({ id: 'S03', at: st, punch: 0.06, pan: [-40, 0, 40, 0], zoom: 0.12, cam: [540, 820], note: 'yajna hall, havan burning, Ram and Lakshman stand guard with bows, Vishwamitra seated in prayer',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.7 }); K.havan(540, 1250, 0.9, t, 0.7);
        K.hero(K.PRINCE_RAM, { x: 220, y: feet(0.82, 1300), s: 0.82, kid: 0.2, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.95), mouth: 'flat', brow: -0.5, look: 0.5, noQuiver: true });
        K.hero(K.PRINCE_LAKSHMAN, { x: 860, y: feet(0.82, 1300), s: 0.82, kid: 0.2, t, flip: true, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.95), mouth: 'flat', brow: -0.5, look: 0.5, noQuiver: true });
        FX.pill('छह दिन', 540, 420, 64, '#C98E1B', '#1E1416', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 4 · sun and moon count nights
  {
    const st = at('रात', 1);
    add({ id: 'S04', at: st, punch: 0.1, zoom: 0.16, cam: [540, 800], note: 'sun and moon swap quickly, six tally marks fill; fire keeps burning behind',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1500); g.addColorStop(0, '#1A1038'); g.addColorStop(1, '#6A3A2A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        const n = Math.min(6, Math.floor(lt * 4)), a = lt * 5;
        ctx.save(); ctx.translate(540, 700); for (let i = 0; i < 2; i++) { const an = a + i * Math.PI; ctx.fillStyle = i ? '#EDEAE4' : '#FFD43B'; FX.glow(Math.cos(an) * 300, Math.sin(an) * 300, 160, i ? '#BFD4FF' : '#FFE08A', 0.5); ctx.beginPath(); ctx.arc(Math.cos(an) * 300, Math.sin(an) * 300, 70, 0, TAU); ctx.fill(); } ctx.restore();
        for (let i = 0; i < n; i++) { ctx.fillStyle = '#FFE08A'; ctx.fillRect(250 + i * 100, 1010, 22, 150); }
        K.havan(540, 1250, 0.6, t, 0.8);
      } });
    cue(st, 'whoosh'); for (let i = 0; i < 4; i++) cue(st + 0.2 + i * 0.35, 'tock', { gain: 0.5 });
  }
  // 5 · they never slept
  {
    const st = cut(2);
    add({ id: 'S05', at: st, punch: 0.1, zoom: 0.26, cam: [540, 760], shake: () => 2, note: 'Ram close-up, wide awake, moonlit, eyes scanning the dark, firelight on his face',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.5 }); FX.flash('#0A0C28', 0.55); FX.glow(900, 500, 300, '#BFD4FF', 0.4); FX.vignette(0.5);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1530, s: 1.55, kid: 0.15, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x + 20, y, 0, 1.3), eyes: 'wide', mouth: 'flat', brow: -0.4, look: Math.sin(lt * 2.4) * 0.8, noQuiver: true });
      } });
    cue(st, 'heartbeat'); cue(st + 0.9, 'heartbeat', { gain: 0.7 });
  }
  // 6 · on the sixth night the sky turned red
  {
    const st = cut(3), rd = Wd('लाल', 3) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.12, cam: [540, 800], shake: (lt) => (lt > rd ? 10 * Math.max(0, 1 - (lt - rd) * 2) : 0), note: 'yajna hall, sky floods from night-blue to deep red, pill NIGHT 6',
      draw(lt, d, t) {
        const k = eio(seg(lt, rd - 0.3, rd + 0.5));
        PL.yajnaShala(t, { glow: 0.5 }); FX.flash('#0A0C28', 0.45 * (1 - k)); FX.flash('#B8141E', 0.5 * k); stormTop(t, 380, 0.85 * k);
        K.havan(540, 1250, 0.9, t, 0.6);
        K.hero(K.PRINCE_RAM, { x: 240, y: feet(0.8, 1300), s: 0.8, kid: 0.2, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.9), eyes: 'n', mouth: 'flat', brow: -0.6, look: 0.6, noQuiver: true });
        K.hero(K.PRINCE_LAKSHMAN, { x: 850, y: feet(0.8, 1300), s: 0.8, kid: 0.2, t, flip: true, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.9), eyes: 'n', mouth: 'flat', brow: -0.6, look: 0.6, noQuiver: true });
        FX.pill('छठी रात', 540, 360, 60, '#B8323E', '#FFFFFF', eob(seg(lt, 0.1, 0.35)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + rd, 'alarm', { dur: 1.4, gain: 0.6 }); cue(st + rd + 0.1, 'thud');
  }
  // 7 · Maricha comes
  {
    const st = cut(4);
    add({ id: 'S07', at: st, punch: 0.2, zoom: 0.2, cam: [540, 780], shake: () => 4, note: 'Maricha lunges toward us out of black cloud, name pill',
      draw(lt, d, t) {
        PL.redSky(t); stormTop(t, 420, 0.9); FX.vignette(0.5);
        const u = eo(seg(lt, 0, 0.6));
        marichaHero({ x: 540, y: 1500 + (1 - u) * 90, s: lerp(1.0, 1.55, u), t, armR: ARM.up, armL: [-2.6, -0.2], look: 0.2 });
        FX.pill('मारीच', 540, 330, 60, '#7A5A1A', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + 0.2, 'thud');
  }
  // 8 · Subahu
  {
    const st = at('सुबाहु', 4);
    add({ id: 'S08', at: st, punch: 0.2, zoom: 0.2, cam: [540, 780], shake: () => 4, note: 'Subahu, armoured, charges in from the right, name pill',
      draw(lt, d, t) {
        PL.redSky(t); stormTop(t, 420, 0.9); FX.vignette(0.5);
        const u = eo(seg(lt, 0, 0.6));
        K.hero(K.SUBAHU, { x: 540, y: 1500 + (1 - u) * 90, s: lerp(1.0, 1.55, u), t, flip: true, armR: ARM.point, armL: [-0.6, -0.4], holdR: (x, y) => K.mace(x, y - 60, 0.3, 0.8), eyes: 'angry', mouth: 'grin', brow: -1, look: -0.2 });
        FX.pill('सुबाहु', 540, 330, 60, '#1E3A4A', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + 0.2, 'thud');
  }
  // 9 · demon army
  {
    const st = at('राक्षसों', 4);
    add({ id: 'S09', at: st, punch: 0.06, pan: [60, 0, -60, 0], zoom: 0.12, cam: [540, 860], shake: () => 3, note: 'rank of demon shadows surges forward against a red sky',
      draw(lt, d, t) {
        PL.redSky(t); stormTop(t, 380, 0.9);
        for (let i = 0; i < 6; i++) K.demonShadow(100 + i * 180, 1160 - 70 * Math.abs(Math.sin(lt * 4 + i)), 0.8 + (i % 2) * 0.15, 1, t + i);
        marichaHero({ x: 330, y: feet(0.75, 1230), s: 0.75, t, armR: ARM.up, armL: [-2.6, -0.2] });
        K.hero(K.SUBAHU, { x: 780, y: feet(0.75, 1230), s: 0.75, t, flip: true, armR: ARM.up, armL: [-2.6, -0.2], eyes: 'angry', mouth: 'grin', brow: -1 });
        FX.vignette(0.45);
      } });
    cue(st, 'alarm', { dur: 1.6, gain: 0.6 }); cue(st + 0.3, 'thud', { gain: 0.7 });
  }
  // 10 · dark smoke and ash pour down
  {
    const st = cut(5);
    add({ id: 'S10', at: st, punch: 0.08, pan: [0, -30, 0, 30], zoom: 0.14, cam: [540, 760], note: 'thick ash and black smoke streams from the cloud onto the yajna hall; Vishwamitra keeps chanting',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.6 }); FX.flash('#9A101C', 0.4); stormTop(t, 400, 0.95);
        K.havan(540, 1250, 0.8, t, 0.6);
        K.hero(K.VISHWAMITRA, { x: 540, y: feet(0.7, 1180), s: 0.7, t, armR: ARM.bless, armL: [-0.3, -2.3], eyes: 'closed', mouth: 'flat' });
        ashRain(t, eo(seg(lt, 0, 0.5)) * 1.3); FX.vignette(0.5);
      } });
    cue(st, 'alarm', { dur: 1.8, gain: 0.5 }); cue(st + 0.3, 'whoosh', { gain: 0.5 });
  }
  // 11 · Ram draws his bow
  {
    const st = cut(6);
    add({ id: 'S11', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], shake: () => 2, note: 'Ram low angle, ash falling past him, draws bow, golden light on the arrow',
      draw(lt, d, t) {
        PL.redSky(t); FX.glow(540, 800, 700, '#FFD978', 0.3); const p = eo(seg(lt, 0.1, 0.9));
        K.hero(K.PRINCE_RAM, { x: 480, y: feet(1.05, 1320), s: 1.05, kid: 0.15, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 10, y, 0, 1.1, p * 0.9), eyes: 'angry', mouth: 'flat', brow: -0.8, look: 0.8, noQuiver: true });
        K.arrow(lerp(700, 1000, p), 900, 0, 1, 1); ashRain(t, 0.7);
      } });
    cue(st, 'whoosh'); cue(st + 0.9, 'zip');
  }
  // 12 · one arrow makes a shield of light
  {
    const st = at('ढाल', 6), sh = Wd('ढाल', 6) - st - 0.1;
    add({ id: 'S12', at: st, punch: 0.2, zoom: 0.14, cam: [540, 840], shake: (lt) => (lt > 0 ? 8 * Math.max(0, 1 - lt * 2.5) : 0), note: 'golden dome of light opens over the yajna; the ash slides off it; Ram and Lakshman below',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.7 }); FX.flash('#9A101C', 0.3); stormTop(t, 380, 0.9); K.havan(540, 1250, 0.9, t, 0.8);
        K.hero(K.PRINCE_RAM, { x: 260, y: feet(0.8, 1300), s: 0.8, kid: 0.2, t, armR: ARM.point, armL: [-1.4, 0.1], eyes: 'n', mouth: 'flat', brow: -0.6, noQuiver: true });
        K.hero(K.PRINCE_LAKSHMAN, { x: 830, y: feet(0.8, 1300), s: 0.8, kid: 0.2, t, flip: true, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.9), eyes: 'n', mouth: 'flat', brow: -0.6, noQuiver: true });
        const k = eob(seg(lt, 0, 0.5)); shield(540, 1180, 640, k, t); ashRain(t, 1.1, [540, 1180, 640 * k]);
        FX.sparkles(540, 700, 480, lt, 16);
      } });
    cue(st, 'zip'); cue(st + 0.15, 'slam', { gain: 0.7 }); cue(st + 0.2, 'sparkle', { dur: 1.4 });
  }
  // 13 · Manava astra: glowing arrow
  {
    const st = cut(7), ma = Wd('मानव', 7) - st;
    add({ id: 'S13', at: st, punch: 0.2, zoom: 0.22, cam: [540, 780], shake: () => 3, note: 'extreme close-up: Ram nocks a blazing white-gold astra, name pill MANAVA ASTRA',
      draw(lt, d, t) {
        PL.redSky(t); FX.vignette(0.5); FX.glow(540, 800, 760, '#FFF4D0', 0.4);
        const p = eo(seg(lt, 0, 0.9));
        K.hero(K.PRINCE_RAM, { x: 430, y: 1540, s: 1.6, kid: 0.15, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 20, y, 0, 1.45, p), eyes: 'angry', mouth: 'flat', brow: -0.9, look: 0.9, noQuiver: true });
        astra(lerp(680, 880, p), 850, 0, 1.4, '#FFF4D0', t); FX.sparkles(700, 850, 300, lt * 1.5, 20, '#FFFFFF');
        FX.pill('मानवास्त्र', 540, 330, 56, '#C98E1B', '#1E1416', eob(seg(lt, ma, ma + 0.2)));
      } });
    cue(st, 'whoosh'); cue(st + ma, 'pop'); cue(st + 0.8, 'sparkle', { dur: 1.2 });
  }
  // 14 · aimed at Maricha
  {
    const st = at('मारीच', 7);
    add({ id: 'S14', at: st, punch: 0.15, zoom: 0.2, cam: [540, 770], note: 'Maricha mid-charge, eyes widening, a crosshair of light locks on him',
      draw(lt, d, t) {
        PL.redSky(t); stormTop(t, 380, 0.8); const k = eo(seg(lt, 0, 0.5));
        marichaHero({ x: 540, y: 1520, s: 1.4, t, armR: ARM.up, armL: [-2.6, -0.2], eyes: lt > 0.5 ? 'wide' : 'angry', mouth: lt > 0.5 ? 'o' : 'grin' });
        ctx.save(); ctx.translate(540, 760); ctx.rotate(lt * 2); ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 10; ctx.globalAlpha = k; ctx.beginPath(); ctx.arc(0, 0, 380 - 80 * k, 0, TAU); ctx.stroke(); for (let i = 0; i < 4; i++) { ctx.rotate(TAU / 4); ctx.beginPath(); ctx.moveTo(320, 0); ctx.lineTo(460, 0); ctx.stroke(); } ctx.restore();
      } });
    cue(st, 'heartbeat'); cue(st + 0.5, 'tock');
  }
  // 15 · flung over the ocean: Maricha tumbles across the sky
  {
    const st = cut(8), th = Wd('फेंक', 8) - st;
    add({ id: 'S15', at: st, punch: 0.1, pan: [-100, 0, 100, 0], zoom: 0.1, cam: [540, 800], shake: (lt) => (lt < 0.6 ? 12 * (1 - lt / 0.6) : 0), note: 'Maricha spun like a leaf across the dusk sky over the sea, glowing trail behind him',
      draw(lt, d, t) {
        sea(t); const u = eio(seg(lt, 0.1, d)), x = lerp(120, 960, u), y = 900 - 520 * Math.sin(u * Math.PI);
        ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#FFF4D0'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); for (let k = 0; k <= 12; k++) { const uu = Math.max(0, u - k * 0.03); const xx = lerp(120, 960, uu), yy = 900 - 520 * Math.sin(uu * Math.PI); k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore();
        ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 9); marichaHero({ x: 0, y: -K.FEET * 0.5 * 0.5, s: 0.5, t, armR: ARM.up, armL: [-2.6, -0.2], eyes: 'wide', mouth: 'o' }); ctx.restore();
        FX.streaks(t, 1, 0.4, '#FFFFFF', 7);
      } });
    cue(st, 'whoosh', { gain: 0.8 }); cue(st + 0.1, 'zip');
  }
  // 16 · 100 yojanas label over the wide sea
  {
    const st = at('सौ', 8);
    add({ id: 'S16', at: st, punch: 0.12, pan: [0, 40, 0, -40], zoom: 0.08, cam: [540, 880], note: 'wide dusk ocean, Maricha a tiny speck arcing away, big "100 YOJANAS" text',
      draw(lt, d, t) {
        sea(t); const u = eio(seg(lt, 0, d)), x = lerp(200, 980, u), y = 800 - 380 * Math.sin(u * Math.PI);
        ctx.save(); ctx.translate(x, y); ctx.rotate(lt * 8); marichaHero({ x: 0, y: -K.FEET * 0.5 * 0.2, s: 0.2, t, armR: ARM.up, armL: [-2.6, -0.2], eyes: 'wide', mouth: 'o' }); ctx.restore();
        bigText('सौ योजन', 540, 330, 120, '#FFD43B', 0.0, eob(seg(lt, 0.1, 0.35)));
        FX.pill('समुद्र के पार', 540, 520, 44, '#B8323E', '#FFFFFF', eob(seg(lt, 0.6, 0.85)));
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.1, 'slam', { gain: 0.5 });
  }
  // 17 · Maricha falls into the sea
  {
    const st = cut(9), sp = Wd('गिरा', 9) - st + 0.5;
    add({ id: 'S17', at: st, punch: 0.1, zoom: 0.18, cam: [540, 860], shake: (lt) => (lt > sp ? 12 * Math.max(0, 1 - (lt - sp) * 3) : 0), note: 'Maricha drops into the dark sea, big splash, dusk glow',
      draw(lt, d, t) {
        sea(t); const u = clamp(lt / sp), y = lerp(-200, 1180, u * u);
        if (lt < sp) { ctx.save(); ctx.translate(540, y); ctx.rotate(0.6); marichaHero({ x: 0, y: -K.FEET * 0.4 * 0.4, s: 0.9, t, armR: ARM.up, armL: [-2.6, -0.2], eyes: 'wide', mouth: 'o' }); ctx.restore(); }
        splash(540, 1180, seg(lt, sp, sp + 1.0));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sp, 'thud'); cue(st + sp, 'plop', { gain: 0.8 });
  }
  // 18 · ...alive: head pops up, coughing, floating in the waves
  {
    const st = at('जीवित', 9);
    add({ id: 'S18', at: st, punch: 0.12, zoom: 0.22, cam: [540, 840], note: 'Maricha surfaces gasping in the waves, alive, dazed; pill ALIVE',
      draw(lt, d, t) {
        sea(t); const bob = Math.sin(t * 3) * 14;
        ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 1900, 1500 + 0); ctx.clip();
        marichaHero({ x: 540, y: 1460 + bob + (1 - eo(seg(lt, 0, 0.5))) * 80, s: 1.3, t, armR: ARM.down, eyes: 'closed', mouth: 'o', brow: 0.6, look: 0.1 }); ctx.restore();
        const w = ctx.createLinearGradient(0, 1050, 0, 1500); w.addColorStop(0, 'rgba(58,26,52,0.9)'); w.addColorStop(1, '#140A1E'); ctx.fillStyle = w; ctx.fillRect(-400, 1060 + bob, 1900, 900);
        ctx.strokeStyle = 'rgba(255,217,120,0.5)'; ctx.lineWidth = 8; ctx.beginPath(); for (let x = -40; x <= 1120; x += 40) { const yy = 1060 + bob + Math.sin(x * 0.03 + t * 3) * 12; x === -40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
        FX.pill('जीवित', 540, 330, 78, '#2F8A5A', '#FFFFFF', eob(seg(lt, 0.1, 0.35)));
      } });
    cue(st, 'pop');
  }
  // 19 · Ram showed mercy
  {
    const st = cut(10);
    add({ id: 'S19', at: st, punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Ram lowers his bow, calm, golden light replaces the red sky, "MERCY"',
      draw(lt, d, t) {
        const k = eio(seg(lt, 0, 1.0)); PL.redSky(t); FX.flash('#F2B632', 0.45 * k); FX.glow(540, 800, 760, '#FFE08A', 0.5 * k);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.4, kid: 0.15, t, armR: ARM.chest, armL: [-0.4, -0.4], mouth: 'smile', eyes: 'n', look: 0.2, noQuiver: true });
        FX.sparkles(540, 800, 400, lt, 14); FX.pill('दया', 540, 340, 72, '#C98E1B', '#1E1416', eob(seg(lt, 0.4, 0.65)));
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.6 });
  }
  // 20 · fire arrow for Subahu
  {
    const st = cut(11), fa = Wd('अग्नि', 11) - st;
    add({ id: 'S20', at: st, punch: 0.18, zoom: 0.2, cam: [540, 780], shake: () => 3, note: 'Ram nocks a blazing orange arrow, flame at its tip, Subahu charging in the background',
      draw(lt, d, t) {
        PL.redSky(t); FX.vignette(0.5); stormTop(t, 380, 0.8);
        K.hero(K.SUBAHU, { x: 850, y: feet(0.7, 1240), s: 0.7, t, flip: true, armR: ARM.up, armL: [-2.6, -0.2], eyes: 'angry', mouth: 'grin', brow: -1 });
        const p = eo(seg(lt, 0, 0.7));
        K.hero(K.PRINCE_RAM, { x: 330, y: feet(1.0, 1320), s: 1.0, kid: 0.15, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 10, y, 0, 1.1, p), eyes: 'angry', mouth: 'flat', brow: -0.8, look: 0.9, noQuiver: true });
        fireArrow(lerp(560, 700, p), 880, 0, 1.0, t);
      } });
    cue(st, 'whoosh'); cue(st + fa, 'pop'); cue(st + 1.0, 'zip');
  }
  // 21 · he vanished in flame
  {
    const st = cut(12), hit = 0.35;
    add({ id: 'S21', at: st, punch: 0.3, zoom: 0.2, cam: [540, 800], shake: (lt) => (lt > hit ? 20 * Math.max(0, 1 - (lt - hit) * 2) : 0), note: 'fire arrow hits Subahu, he is swallowed by a pillar of flame and fades to nothing, embers drift',
      draw(lt, d, t) {
        PL.redSky(t); stormTop(t, 380, 0.8);
        const a = clamp(1 - (lt - hit - 0.2) / 0.9);
        if (lt < hit) fireArrow(lerp(-100, 540, eo(lt / hit)), 880, 0, 1.0, t);
        if (a > 0) { ctx.save(); ctx.globalAlpha = a; K.hero(K.SUBAHU, { x: 540, y: feet(1.0, 1320), s: 1.0, t, armR: ARM.up, armL: [-2.6, -0.2], eyes: 'wide', mouth: 'o', brow: 0.8 }); ctx.restore(); }
        const f = eo(seg(lt, hit, hit + 0.5)) * (1 - clamp((lt - 1.4) / 0.8));
        if (f > 0) { FX.glow(540, 900, 900 * f, '#FF8A2A', 0.8); FX.flames(540, 1320, 520 * f, 1100 * f, t, 1); FX.flames(480, 1320, 300 * f, 700 * f, t + 2, 0.9); }
        FX.flash('#FFFFFF', 0.6 * clamp(1 - Math.abs(lt - hit) * 6)); FX.sparkles(540, 800, 420, lt, 18, '#FFB347', clamp(f * 2));
      } });
    cue(st + hit - 0.05, 'slam', { gain: 0.8 }); cue(st + hit, 'thud'); cue(st + hit, 'sparkle', { dur: 1.4, gain: 0.6 });
  }
  // 22 · the demons fled, fire burned on
  {
    const st = cut(13), fl = Wd('अग्नि', 13) - st;
    add({ id: 'S22', at: st, punch: 0.06, pan: [40, 0, -40, 0], zoom: 0.12, cam: [540, 840], note: 'demon shadows scatter away into the clearing sky, sacred fire still burning, sky turns from red to gold',
      draw(lt, d, t) {
        const k = eio(seg(lt, fl - 0.3, fl + 1.0)); PL.yajnaShala(t, { glow: 0.8 }); FX.flash('#9A101C', 0.4 * (1 - k)); stormTop(t, 380, 0.8 * (1 - k));
        for (let i = 0; i < 4; i++) K.demonShadow(lerp(200 + i * 220, (i % 2 ? 1500 : -400), eio(seg(lt, 0, fl))), 1100 - 110 * Math.abs(Math.sin(lt * 4 + i)), 0.7, 1 - clamp((lt - fl) * 2), t + i);
        K.havan(540, 1250, 0.95, t, 0.9); FX.sparkles(540, 800, 420, lt, 14 * k);
        K.hero(K.PRINCE_RAM, { x: 230, y: feet(0.75, 1300), s: 0.75, kid: 0.2, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.85), mouth: 'smile', noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fl, 'sparkle', { dur: 1.6 });
  }
  // 23 · Vishwamitra smiles, blesses the boys; "to Mithila"
  {
    const st = cut(14), mi = Wd('मिथिला', 14) - st;
    add({ id: 'S23', at: st, punch: 0.06, pan: [-30, 0, 30, 0], zoom: 0.12, cam: [540, 820], note: 'dawn light at the hermitage: Vishwamitra blesses Ram and Lakshman, "MITHILA" pill',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dawn' }); FX.glow(540, 700, 800, '#FFE08A', 0.35);
        K.hero(K.VISHWAMITRA, { x: 540, y: feet(0.95, 1310), s: 0.95, t, armR: ARM.bless, armL: [-0.1, -0.1], holdL: (x, y) => K.staff(x, y, 0), mouth: 'smile', eyes: 'n', look: 0.1 });
        K.hero(K.PRINCE_RAM, { x: 190, y: feet(0.72, 1300), s: 0.72, kid: 0.2, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.3, mouth: 'smile', eyes: 'closed', noQuiver: true });
        K.hero(K.PRINCE_LAKSHMAN, { x: 890, y: feet(0.72, 1300), s: 0.72, kid: 0.2, t, flip: true, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.3, mouth: 'smile', eyes: 'closed', noQuiver: true });
        FX.sparkles(540, 800, 420, lt, 14); FX.pill('मिथिला', 540, 330, 64, '#E8742C', '#FFFFFF', eob(seg(lt, mi, mi + 0.2)));
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.6 }); cue(st + mi, 'pop');
  }
  // 24 · the giant bow no king can lift
  {
    const st = cut(15), li = Wd('उठा', 15) - st;
    add({ id: 'S24', at: st, punch: 0.15, zoom: 0.18, cam: [540, 800], shake: () => 3, note: 'huge dark iron bow on a dais in iron-grey light, tiny kings straining and failing to lift it',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1600); g.addColorStop(0, '#14121E'); g.addColorStop(1, '#3A3A48'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        FX.glow(540, 760, 700, '#9FB4C8', 0.35); FX.vignette(0.5);
        ctx.fillStyle = '#26242E'; ctx.fillRect(-400, 1220, 1900, 700);
        ctx.save(); ctx.translate(540, 760); ctx.lineCap = 'round'; ctx.strokeStyle = '#5A5A6A'; ctx.lineWidth = 56; ctx.beginPath(); ctx.arc(0, 0, 460, Math.PI * 0.62, Math.PI * 1.38, true); ctx.stroke();
        ctx.strokeStyle = '#8A8A9A'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, -8, 452, Math.PI * 0.64, Math.PI * 1.36, true); ctx.stroke();
        ctx.strokeStyle = '#C98E1B'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-264, -362 + 90); ctx.lineTo(-264, 362 - 90); ctx.stroke(); ctx.restore();
        for (let i = 0; i < 3; i++) { const dy = Math.max(0, Math.sin(lt * 5 + i * 2)) * 18; K.hero(i % 2 ? K.JANAKA : K.DASHARATHA, { x: 250 + i * 290, y: feet(0.36, 1300) - dy, s: 0.36, t, flip: i % 2 === 0, armR: ARM.up, armL: [-2.75, -0.15], eyes: 'closed', mouth: 'frown', brow: 0.6 }); }
        FX.pill('कोई राजा उठा न सका', 540, 360, 52, '#B8323E', '#FFFFFF', eob(seg(lt, li - 0.2, li + 0.2)));
      } });
    cue(st, 'thud', { gain: 0.8 }); cue(st + li, 'slam', { gain: 0.7 });
  }
  // 25 · PART 8
  {
    const st = at('आगे', 15), pr = Wd('आगे', 15) - st, fr = Wd('फ़ॉलो', 15) - st;
    add({ id: 'S25', at: st, punch: 0.2, zoom: 0.18, cam: [540, 780], note: 'the great iron bow in silhouette, PART 8 card + FOLLOW pill',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1600); g.addColorStop(0, '#14121E'); g.addColorStop(1, '#3A3A48'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        FX.glow(540, 760, 700, '#9FB4C8', 0.3); FX.vignette(0.6);
        ctx.save(); ctx.translate(540, 760); ctx.lineCap = 'round'; ctx.strokeStyle = '#4A4A5A'; ctx.lineWidth = 56; ctx.beginPath(); ctx.arc(0, 0, 460, Math.PI * 0.62, Math.PI * 1.38, true); ctx.stroke(); ctx.restore();
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('भाग आठ', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
