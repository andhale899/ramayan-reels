// HINDI copy of ../ep04-two-mantras/shots.js (anchors + on-screen text in Hindi). EP 4: TWO SECRET WORDS (Bala and Atibala). One shot per cut, placed on the narration's words.
// Look: Sarayu river at dawn, teal + gold, glowing Sanskrit-like light ribbons that flow into the boys; ends in a silent dark forest.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const TEAL = '#1FA8A0', GOLD = '#FFD36A';

// NEW PROP (for the kit): glowing Sanskrit-like light ribbons. Curved bands of tiny glyph strokes flowing from (x0,y0) to (x1,y1); u 0..1 = how far they have travelled.
function ribbons(x0, y0, x1, y1, u, t, n = 5, col = GOLD) {
  if (u <= 0) return;
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const ph = i / n, amp = 120 + rnd(i) * 90, off = (i - (n - 1) / 2) * 46;
    for (let k = 0; k < 46; k++) {
      const p = k / 46, head = u * 1.15 - p * 0.25; if (head < 0 || head > 1) continue;
      const q = clamp(head), x = lerp(x0, x1, q) + Math.sin(q * 7 + t * 2 + ph * TAU) * amp * (1 - q * 0.7) + off * (1 - q),
        y = lerp(y0, y1, q) + Math.cos(q * 5 + t * 2 + ph * 4) * amp * 0.5 * (1 - q);
      const a = (1 - p) * (q < 0.9 ? 1 : (1 - q) * 10);
      ctx.globalAlpha = clamp(a); ctx.strokeStyle = col; ctx.shadowColor = col; ctx.shadowBlur = 18; ctx.lineWidth = 6;
      const g = Math.floor(rnd(i * 50 + k) * 4);   // a tiny devanagari-ish glyph: headline bar + stem / hook
      ctx.beginPath(); ctx.moveTo(x - 14, y - 10); ctx.lineTo(x + 14, y - 10);
      if (g === 0) { ctx.moveTo(x, y - 10); ctx.lineTo(x, y + 14); }
      if (g === 1) { ctx.moveTo(x - 8, y - 10); ctx.lineTo(x - 8, y + 12); ctx.moveTo(x + 8, y - 10); ctx.lineTo(x + 8, y + 12); }
      if (g === 2) { ctx.moveTo(x, y - 10); ctx.quadraticCurveTo(x - 14, y + 4, x, y + 14); }
      if (g === 3) { ctx.moveTo(x - 10, y + 12); ctx.lineTo(x, y - 10); ctx.lineTo(x + 10, y + 12); }
      ctx.stroke();
    }
  }
  ctx.restore();
}
// red "no" cross drawn over something at x,y
function cross(x, y, r, k) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.lineCap = 'round'; ctx.lineWidth = 26; ctx.strokeStyle = '#1E1416'; ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.moveTo(-r * 0.7, -r * 0.7); ctx.lineTo(r * 0.7, r * 0.7); ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#E04A3A'; ctx.stroke(); ctx.restore(); }
// NEW PLACE (for the kit): a silent, dark forest with glowing eyes between the trunks (no birds)
function silentForest(t, o = {}) {
  PL.forest(t, { dark: 1, scroll: o.scroll || 0 }); FX.flash('#06141A', 0.45);
  FX.glow(540, 700, 800, TEAL, 0.12);
  for (const [x, y] of o.eyes || []) { const b = 0.6 + 0.4 * Math.sin(t * 3 + x); for (const dx of [-16, 16]) { ctx.beginPath(); ctx.ellipse(x + dx, y, 9, 6, 0, 0, TAU); ctx.fillStyle = `rgba(255,70,50,${b})`; ctx.shadowColor = '#FF3A2A'; ctx.shadowBlur = 18; ctx.fill(); ctx.shadowBlur = 0; } }
}
function bird(x, y, s, mute = 0) { // tiny still bird, beak shut, with a faint "..." when mute > 0
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#E8B84A'; ctx.beginPath(); ctx.ellipse(0, 0, 70, 52, 0, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(-58, -34, 34, 0, TAU); ctx.fill();
  ctx.fillStyle = '#C98E1B'; ctx.beginPath(); ctx.moveTo(-88, -36); ctx.lineTo(-116, -28); ctx.lineTo(-88, -24); ctx.fill(); ctx.beginPath(); ctx.moveTo(60, -10); ctx.lineTo(130, 20); ctx.lineTo(56, 24); ctx.fill();
  ctx.fillStyle = '#1E1416'; ctx.beginPath(); ctx.arc(-66, -40, 6, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#6A4A2A'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-10, 48); ctx.lineTo(-10, 80); ctx.moveTo(14, 48); ctx.lineTo(14, 80); ctx.stroke();
  ctx.restore();
  if (mute > 0) { ctx.save(); ctx.globalAlpha = mute; ctx.fillStyle = '#FFFFFF'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x - 160 - i * 40 * s, y - 80 * s - i * 26, 11, 0, TAU); ctx.fill(); } ctx.restore(); }
}
// river dawn backdrop with teal tint
function sarayu(t, o = {}) { PL.hermitage(t, { mood: 'dawn', hut: false, sunX: o.sunX ?? 820, sunY: o.sunY ?? 520 }); FX.flash('#0E6A70', 0.2); FX.glow(o.sunX ?? 820, o.sunY ?? 520, 700, GOLD, 0.35); }

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const RAM = (o) => K.hero(K.PRINCE_RAM, { noQuiver: true, kid: 0.2, ...o });
  const LAK = (o) => K.hero(K.PRINCE_LAKSHMAN, { noQuiver: true, kid: 0.2, ...o });

  // 1 · HOOK: two boys at dawn, ribbons swirl round them, "2 WORDS"
  {
    const tw = Wd('गुप्त', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.2, cam: [540, 800], shake: (lt) => (lt > tw ? 8 * Math.max(0, 1 - (lt - tw) * 3) : 0), note: 'HOOK: Ram and Lakshman glow at dawn on the riverbank, gold glyph ribbons swirl in, "2 WORDS" pops on "secret"',
      draw(lt, d, t) {
        sarayu(t); FX.flash('#000000', 0.15);
        RAM({ x: 380, y: feet(1.0, 1310), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.0), mouth: 'smile', look: 0.5 });
        LAK({ x: 700, y: feet(1.0, 1310), s: 1.0, t, flip: true, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.0), mouth: 'smile', look: 0.5 });
        ribbons(540, 160, 540, 800, eo(seg(lt, 0.1, 1.6)), t, 6); FX.sparkles(540, 820, 420, lt, 20);
        FX.glowText('दो मंत्र', 540, 340, 150, GOLD, eob(seg(lt, tw, tw + 0.22)), 0.06);
      } });
    cue(0.1, 'sparkle', { dur: 2, gain: 0.7 }); cue(tw, 'slam', { gain: 0.7 });
  }
  // 2 · never felt hunger (empty bowl with a cross)
  {
    const st = at('भूख', 0), x = Wd('भूख', 0) - st;
    add({ id: 'S02', at: st, punch: 0.1, zoom: 0.16, cam: [540, 800], note: 'Ram bust holds a full bowl, a big red cross slams over it',
      draw(lt, d, t) {
        sarayu(t, { sunX: 300 });
        RAM({ x: 540, y: 1510, s: 1.35, t, armR: ARM.beg, holdR: (hx, hy) => K.bowl(hx, hy - 20, 1.1), mouth: 'smile', look: 0.2 });
        cross(780, 760, 150, eob(seg(lt, x + 0.2, x + 0.45))); FX.pill('भूख नहीं', 540, 380, 64, '#1FA8A0', '#FFFFFF', eob(seg(lt, x, x + 0.2)));
      } });
    cue(st + x + 0.2, 'slam', { gain: 0.7 });
  }
  // 3 · or tiredness (boys striding tirelessly)
  {
    const st = at('थकान', 0);
    add({ id: 'S03', at: st, punch: 0.08, pan: [-50, 0, 50, 0], zoom: 0.12, cam: [540, 860], note: 'boys stride fast along the riverbank, speed streaks, no sweat',
      draw(lt, d, t) {
        sarayu(t); FX.streaks(t, 1, 0.3, '#FFFFFF', 7);
        RAM({ x: 360, y: feet(0.85, 1300), s: 0.85, t, walk: lt * 11, armR: ARM.down, mouth: 'smile', look: 0.7 });
        LAK({ x: 700, y: feet(0.85, 1300), s: 0.85, t, walk: lt * 11 + 1, armR: ARM.down, mouth: 'smile', look: 0.7 });
        FX.pill('थकान नहीं', 540, 420, 56, '#1FA8A0', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 4 · Dasharatha refused at once
  {
    const st = cut(1), rf = Wd('मना', 1) - st;
    add({ id: 'S04', at: st, punch: 0.2, zoom: 0.2, cam: [540, 780], shake: (lt) => (lt > rf ? 10 * Math.max(0, 1 - (lt - rf) * 3) : 3), note: 'Dasharatha on the throne hall, palm raised in a firm STOP, "REFUSED"',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.vignette(0.4);
        K.hero(K.DASHARATHA, { x: 540, y: 1500, s: 1.5, t, armR: ARM.up, armL: [-0.3, -0.3], eyes: 'angry', mouth: 'flat', brow: -0.6, look: 0.1 });
        FX.pill('इनकार', 540, 330, 80, '#B8323E', '#FFFFFF', eob(seg(lt, rf, rf + 0.2)));
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + rf, 'thud');
  }
  // 5 · take my army (soldiers behind the king)
  {
    const st = cut(2), ar = Wd('सेना', 2) - st;
    add({ id: 'S05', at: st, punch: 0.1, pan: [30, 0, -30, 0], zoom: 0.14, cam: [540, 820], note: 'Dasharatha sweeps an arm toward a rank of soldiers: "TAKE MY ARMY"',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false });
        for (let i = 0; i < 4; i++) { const k = eob(seg(lt, ar + i * 0.08, ar + 0.3 + i * 0.08)); if (k > 0) K.hero(K.BHARAT, { x: 640 + i * 150, y: feet(0.5, 1250) + 0, s: 0.5 * k, t, flip: true, armR: ARM.up, holdR: (x, y) => K.staff(x, y, 0), mouth: 'flat', look: -0.5, noQuiver: true }); }
        K.hero(K.DASHARATHA, { x: 300, y: feet(0.95, 1300), s: 0.95, t, armR: ARM.point, armL: [-0.3, -0.3], eyes: 'n', mouth: 'o', look: 0.8 });
        FX.pill('मेरी सेना', 540, 420, 64, '#E8742C', '#FFFFFF', eob(seg(lt, ar, ar + 0.2)));
      } });
    cue(st, 'whoosh'); cue(st + ar, 'pop');
  }
  // 6 · not my boy (king shields young Ram)
  {
    const st = at('पर', 2), by = Wd('बेटे', 2) - st;
    add({ id: 'S06', at: st, punch: 0.15, zoom: 0.2, cam: [540, 800], note: 'king pulls young Ram behind him protectively; "NOT MY BOY"',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false, windowX: 300 }); FX.glow(740, 900, 420, '#7FB0FF', 0.3);
        RAM({ x: 760, y: feet(0.75, 1320), s: 0.75, t, flip: true, armR: ARM.chest, mouth: 'flat', eyes: 'wide', look: -0.4 });
        K.hero(K.DASHARATHA, { x: 400, y: feet(1.15, 1330), s: 1.15, t, armR: [0.9, 0.3], armL: [-0.9, -0.4], eyes: 'angry', mouth: 'frown', brow: -0.8, look: 0.2 });
        FX.glowText('मेरा बेटा नहीं', 540, 340, 100, '#FFE08A', eob(seg(lt, by - 0.1, by + 0.15)), 0.04);
      } });
    cue(st, 'thud', { gain: 0.7 }); cue(st + by, 'slam', { gain: 0.6 });
  }
  // 7 · Vishwamitra's fury
  {
    const st = cut(3), fu = Wd('क्रोध', 3) - st;
    add({ id: 'S07', at: st, punch: 0.25, zoom: 0.28, cam: [540, 760], shake: (lt) => 4 + (lt > fu ? 12 * Math.max(0, 1 - (lt - fu) * 3) : 0), note: 'extreme close-up Vishwamitra, eyes blazing, red-gold fury rays',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, '#3A0E10'); g.addColorStop(1, '#8A3A12'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        ctx.save(); ctx.translate(540, 800); ctx.rotate(t * 0.15); ctx.globalAlpha = 0.18; ctx.fillStyle = '#FFB04A'; for (let i = 0; i < 12; i++) { ctx.rotate(TAU / 12); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-80, -1800); ctx.lineTo(80, -1800); ctx.fill(); } ctx.restore();
        K.hero(K.VISHWAMITRA, { x: 540, y: 1560, s: 1.8, t, armR: ARM.up, armL: [-0.2, -0.2], eyes: 'angry', mouth: 'grin', brow: -1, look: 0 });
        FX.shockLines(540, 700, 480, clamp((lt - fu) * 4) * (1 - clamp((lt - fu - 0.5) * 2)), '#FFD36A'); FX.vignette(0.5);
      } });
    cue(st, 'slam', { gain: 0.8 }); cue(st + fu, 'thud');
  }
  // 8 · the whole court froze
  {
    const st = cut(4);
    add({ id: 'S08', at: st, punch: 0.06, zoom: 0.1, cam: [540, 840], note: 'wide court freezes: king, sage, ministers stand rigid, colours desaturate into teal',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.flash('#0A3A44', 0.35 * eo(seg(lt, 0.1, 0.6)));
        K.hero(K.DASHARATHA, { x: 250, y: feet(0.8, 1300), s: 0.8, t: 0, armR: ARM.chest, armL: [-0.4, -0.4], eyes: 'wide', mouth: 'o' });
        K.hero(K.VISHWAMITRA, { x: 800, y: feet(0.8, 1300), s: 0.8, t: 0, flip: true, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -1 });
        K.hero(K.VASHISHTHA, { x: 540, y: feet(0.6, 1230), s: 0.6, t: 0, armR: ARM.down, mouth: 'flat', eyes: 'n' });
        FX.vignette(0.5);
      } });
    cue(st, 'heartbeat');
  }
  // 9 · wise Vashishtha spoke softly
  {
    const st = cut(5);
    add({ id: 'S09', at: st, punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Vashishtha bust in soft teal-gold light, gentle raised hand, calm',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.3 }); FX.glow(540, 760, 700, TEAL, 0.35); FX.glow(540, 760, 500, GOLD, 0.2);
        K.hero(K.VASHISHTHA, { x: 540, y: 1510, s: 1.4, t, armR: ARM.bless, armL: [-0.15, -0.15], mouth: 'smile', eyes: 'n', look: 0.1 });
        FX.sparkles(540, 760, 380, lt, 12);
      } });
    cue(st, 'sparkle', { dur: 1.5, gain: 0.5 });
  }
  // 10 · let him go, the sage will protect him
  {
    const st = cut(6), sg = Wd('ऋषि', 6) - st;
    add({ id: 'S10', at: st, punch: 0.06, pan: [-30, 0, 30, 0], zoom: 0.12, cam: [540, 820], note: 'two-shot: Vashishtha reassures Dasharatha, gestures to the sage; the king softens',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false });
        K.hero(K.DASHARATHA, { x: 260, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.chest, armL: [-0.4, -0.4], eyes: lt > sg ? 'n' : 'sad', mouth: lt > sg ? 'smile' : 'frown', look: 0.6 });
        K.hero(K.VASHISHTHA, { x: 820, y: feet(0.9, 1300), s: 0.9, t, flip: true, armR: lt > sg ? ARM.point : ARM.bless, mouth: 'smile', look: -0.5 });
        FX.glow(540, 800, 500, TEAL, 0.2);
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 11 · the king gave in
  {
    const st = cut(7), gv = Wd('मान', 7) - st;
    add({ id: 'S11', at: st, punch: 0.1, zoom: 0.18, cam: [540, 800], note: 'Dasharatha lowers his head and blesses young Ram, hand on his head, Lakshman beside',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false, windowX: 800 });
        RAM({ x: 420, y: feet(0.85, 1320), s: 0.85, t, armR: ARM.chest, armL: [-0.35, -2.4], eyes: 'closed', mouth: 'smile', look: 0.3 });
        LAK({ x: 700, y: feet(0.85, 1320), s: 0.85, t, flip: true, armR: ARM.chest, armL: [-0.35, -2.4], eyes: 'closed', mouth: 'smile' });
        K.hero(K.DASHARATHA, { x: 270, y: feet(1.1, 1330), s: 1.1, t, armR: ARM.bless, armL: [-0.2, -0.2], headTilt: 0.35 * eo(seg(lt, gv, gv + 0.5)), eyes: 'closed', mouth: 'frown', look: 0.6 });
      } });
    cue(st + gv, 'pop');
  }
  // 12 · left at dawn (walking out of Ayodhya)
  {
    const st = at('चल', 7);
    add({ id: 'S12', at: st, punch: 0.05, pan: [60, 0, -60, 0], zoom: 0.1, cam: [540, 880], note: 'dawn: Vishwamitra leads, the two princes follow along a road leaving Ayodhya, sun rising',
      draw(lt, d, t) {
        PL.ayodhya(t * 2, {}); FX.flash('#E8742C', 0.18); FX.glow(240, 620, 600, GOLD, 0.4);
        const x = lerp(250, 800, eio(seg(lt, 0, d)));
        K.hero(K.VISHWAMITRA, { x: x + 260, y: feet(0.7, 1290), s: 0.7, t, walk: lt * 8, armR: ARM.down, holdL: (a, b) => K.staff(a, b, 0), mouth: 'flat', look: 0.6 });
        RAM({ x: x + 40, y: feet(0.62, 1290), s: 0.62, t, walk: lt * 9, armR: ARM.down, holdR: (a, b) => K.bow(a, b, 0, 0.6), mouth: 'smile', look: 0.6 });
        LAK({ x: x - 100, y: feet(0.6, 1290), s: 0.6, t, walk: lt * 9 + 1, armR: ARM.down, mouth: 'smile', look: 0.6 });
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 13 · Sarayu riverbank
  {
    const st = cut(8), sr = Wd('सरयू', 8) - st;
    add({ id: 'S13', at: st, punch: 0.04, pan: [-60, 0, 60, 0], zoom: 0.1, cam: [540, 860], note: 'wide Sarayu riverbank, sage turns and stops, raises a hand; the boys halt behind',
      draw(lt, d, t) {
        sarayu(t); FX.pill('सरयू नदी', 540, 360, 56, '#1FA8A0', '#FFFFFF', eob(seg(lt, sr, sr + 0.2)));
        K.hero(K.VISHWAMITRA, { x: 700, y: feet(0.85, 1300), s: 0.85, t, flip: true, armR: ARM.up, holdL: (a, b) => K.staff(a, b, 0), eyes: 'n', mouth: 'flat', look: -0.6 });
        RAM({ x: 320, y: feet(0.7, 1300), s: 0.7, t, armR: ARM.down, mouth: 'smile', look: 0.7 });
        LAK({ x: 150, y: feet(0.66, 1300), s: 0.66, t, armR: ARM.down, mouth: 'smile', look: 0.7 });
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + sr, 'pop');
  }
  // 14 · sip the water
  {
    const st = cut(9);
    add({ id: 'S14', at: st, punch: 0.1, zoom: 0.18, cam: [540, 800], note: 'the boys sip river water from cupped hands, golden shimmer on the surface',
      draw(lt, d, t) {
        sarayu(t, { sunX: 540, sunY: 460 });
        RAM({ x: 320, y: feet(1.0, 1320), s: 1.0, t, armR: [0.9, 2.2 + 0.2 * Math.sin(lt * 3)], mouth: 'smile', eyes: 'closed', look: 0.3 });
        LAK({ x: 760, y: feet(1.0, 1320), s: 1.0, t, flip: true, armR: [0.9, 2.2], mouth: 'smile', eyes: 'closed', look: 0.3 });
        FX.sparkles(540, 1000, 380, lt, 16, TEAL);
      } });
    cue(st, 'sparkle', { dur: 1.5, gain: 0.5 });
  }
  // 15 · I will teach you two secrets
  {
    const st = at('तुम्हें', 9), tw = Wd('दो', 9) - st;
    add({ id: 'S15', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Vishwamitra bust, hand raised in teaching, two fingers of gold light, "2 SECRETS"',
      draw(lt, d, t) {
        sarayu(t, { sunX: 820, sunY: 380 }); FX.glow(540, 760, 560, GOLD, 0.3);
        K.hero(K.VISHWAMITRA, { x: 540, y: 1510, s: 1.5, t, armR: ARM.bless, armL: [-0.2, -0.2], eyes: 'n', mouth: 'smile', look: 0.2 });
        FX.glowText('दो रहस्य', 540, 340, 100, GOLD, eob(seg(lt, tw, tw + 0.2)), 0.04);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + tw, 'pop');
  }
  // 16 · Bala and Atibala (two glowing names)
  {
    const st = cut(10), at2 = Wd('अतिबला', 10) - st;
    add({ id: 'S16', at: st, punch: 0.3, zoom: 0.2, cam: [540, 760], shake: (lt) => (lt < 0.3 ? 10 * (1 - lt / 0.3) : lt > at2 ? 8 * Math.max(0, 1 - (lt - at2) * 3) : 0), note: 'dark teal night-glow: BALA slams in, then ATIBALA, glyph ribbons sparkle round the words',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, '#06232B'); g.addColorStop(1, '#0E4A52'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        ctx.save(); ctx.translate(540, 800); ctx.rotate(t * 0.1); ctx.globalAlpha = 0.12; ctx.fillStyle = GOLD; for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, -1800); ctx.lineTo(70, -1800); ctx.fill(); } ctx.restore();
        FX.glowText('बला', 540, 560, 230, GOLD, eob(seg(lt, 0.05, 0.3)), -0.04);
        FX.glowText('अतिबला', 540, 900, 190, '#8FFFF0', eob(seg(lt, at2, at2 + 0.25)), 0.04);
        ribbons(100, 1200, 980, 300, (lt * 0.6) % 1, t, 3); FX.sparkles(540, 740, 420, lt, 18);
      } });
    cue(st, 'slam', { gain: 0.8 }); cue(st + at2, 'slam', { gain: 0.8 });
  }
  // 17 · ribbons of sacred light flow into the boys
  {
    const st = cut(11), fl = Wd('समा', 11) - st;
    add({ id: 'S17', at: st, punch: 0.1, zoom: 0.2, cam: [540, 820], note: 'SIGNATURE: gold glyph ribbons pour from the sky and the sage into both boys, their bodies glow gold-teal',
      draw(lt, d, t) {
        sarayu(t, { sunX: 540, sunY: 480 });
        const u = eo(seg(lt, 0.1, d - 0.2));
        FX.glow(540, 960, 520 * (0.4 + u), GOLD, 0.5 * u);
        RAM({ x: 360, y: feet(1.0, 1330), s: 1.0, t, armR: ARM.chest, armL: [-0.35, -2.4], eyes: 'closed', mouth: 'smile' });
        LAK({ x: 720, y: feet(1.0, 1330), s: 1.0, t, flip: true, armR: ARM.chest, armL: [-0.35, -2.4], eyes: 'closed', mouth: 'smile' });
        K.hero(K.VISHWAMITRA, { x: 540, y: feet(0.55, 1000), s: 0.55, t, armR: ARM.bless, armL: [-0.3, 2.2], eyes: 'closed', mouth: 'flat' });
        ribbons(540, 1000, 360, 940, u, t, 5); ribbons(540, 1000, 720, 940, u, t + 1, 5); ribbons(250, 100, 540, 900, u, t + 2, 4); ribbons(830, 100, 540, 900, u, t + 3, 4);
        FX.sparkles(540, 940, 380, lt, 22);
      } });
    cue(st, 'sparkle', { dur: 3, gain: 0.8 }); cue(st + fl, 'pop');
  }
  // 18 · hunger and thirst cannot touch them
  {
    const st = cut(12), th = Wd('प्यास', 12) - st;
    add({ id: 'S18', at: st, punch: 0.1, zoom: 0.14, cam: [540, 800], note: 'glowing boys stand firm; a bowl and a water pot bounce off a golden shield of light, crossed out',
      draw(lt, d, t) {
        sarayu(t); FX.glow(540, 900, 600, GOLD, 0.3);
        RAM({ x: 380, y: feet(0.95, 1320), s: 0.95, t, armR: ARM.bowHold, holdR: (a, b) => K.bow(a, b, 0, 0.9), mouth: 'smile', look: 0.4 });
        LAK({ x: 700, y: feet(0.95, 1320), s: 0.95, t, flip: true, armR: ARM.bowHold, holdR: (a, b) => K.bow(a, b, 0, 0.9), mouth: 'smile', look: 0.4 });
        ctx.save(); ctx.globalAlpha = 0.35; ctx.strokeStyle = GOLD; ctx.lineWidth = 12; ctx.beginPath(); ctx.ellipse(540, 900, 430, 560, 0, 0, TAU); ctx.stroke(); ctx.restore();
        const b = eo(seg(lt, 0.3, 0.8)); K.bowl(lerp(100, 220, b) - 20 * Math.max(0, lt - 0.9), 420 - 80 * Math.max(0, lt - 0.9), 1.0);
        cross(160, 420, 110, eob(seg(lt, 0.8, 1.05)));
        const w = eo(seg(lt, th - 0.2, th + 0.2)); K.kamandal(lerp(980, 860, w), 420, 1.2); cross(920, 420, 110, eob(seg(lt, th + 0.2, th + 0.45)));
      } });
    cue(st + 0.9, 'slam', { gain: 0.6 }); cue(st + th + 0.2, 'slam', { gain: 0.6 });
  }
  // 19 · tiredness never slowed them
  {
    const st = cut(13);
    add({ id: 'S19', at: st, punch: 0.06, pan: [-70, 0, 70, 0], zoom: 0.12, cam: [540, 880], note: 'time-lapse march: sun arcs across the sky over the boys striding forward, no sweat, gold afterimages',
      draw(lt, d, t) {
        sarayu(t * 3, { sunX: lerp(160, 920, lt / d), sunY: 560 - 260 * Math.sin(Math.PI * lt / d) }); FX.streaks(t, 1, 0.3, '#FFFFFF', 8);
        const w = lt * 12;
        RAM({ x: 360, y: feet(0.9, 1310), s: 0.9, t, walk: w, armR: ARM.down, mouth: 'smile', look: 0.7 });
        LAK({ x: 700, y: feet(0.9, 1310), s: 0.9, t, walk: w + 1, armR: ARM.down, mouth: 'smile', look: 0.7 });
        FX.sparkles(540, 900, 460, lt, 12, TEAL);
      } });
    cue(st, 'whoosh', { gain: 0.6 });
  }
  // 20 · deeper in, a silent forest
  {
    const st = cut(14);
    add({ id: 'S20', at: st, punch: 0.05, pan: [60, 0, -60, 0], zoom: 0.1, cam: [540, 860], note: 'the three enter a dark, dense forest; sage ahead, boys small beside him, mist closing in',
      draw(lt, d, t) {
        silentForest(t, { scroll: lt * 180 }); FX.smoke(540, 1250, 520, 0.8, '#0E2A30', 0.4);
        const x = lerp(220, 640, eio(seg(lt, 0, d)));
        K.hero(K.VISHWAMITRA, { x: x + 250, y: feet(0.62, 1300), s: 0.62, t, walk: lt * 7, armR: ARM.down, holdL: (a, b) => K.staff(a, b, 0), mouth: 'flat', look: 0.6 });
        RAM({ x: x + 30, y: feet(0.55, 1300), s: 0.55, t, walk: lt * 8, armR: ARM.down, holdR: (a, b) => K.bow(a, b, 0, 0.55), mouth: 'flat', look: 0.6 });
        LAK({ x: x - 100, y: feet(0.53, 1300), s: 0.53, t, walk: lt * 8 + 1, armR: ARM.down, mouth: 'flat', look: 0.6 });
        FX.vignette(0.55);
      } });
    cue(st, 'heartbeat');
  }
  // 21 · not one bird sang
  {
    const st = cut(15);
    add({ id: 'S21', at: st, punch: 0.1, zoom: 0.2, cam: [540, 800], note: 'close on a still bird on a branch, beak shut, three muted dots; stillness, silence',
      draw(lt, d, t) {
        silentForest(t, {}); FX.vignette(0.6);
        ctx.strokeStyle = '#2E1F18'; ctx.lineWidth = 34; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-100, 1020); ctx.quadraticCurveTo(540, 980, 1200, 1040); ctx.stroke();
        bird(560, 940, 1.5, eo(seg(lt, 0.3, 0.7)));
        FX.pill('सन्नाटा', 540, 460, 60, '#0E4A52', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
      } });
    cue(st, 'tock', { gain: 0.6 });
  }
  // 22 · "this forest belongs to her" (glowing eyes + giant shadow)
  {
    const st = cut(16), he = Wd('उसका', 16) - st;
    add({ id: 'S22', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], shake: (lt) => (lt > he ? 10 * Math.max(0, 1 - (lt - he) * 3) : 2), note: 'dark forest, pairs of red eyes light up between the trunks, tiny three figures below',
      draw(lt, d, t) {
        const k = eo(seg(lt, 0.2, he + 0.2));
        silentForest(t, { eyes: [[260, 760 + 0], [820, 700], [540, 600]].slice(0, 1 + Math.floor(k * 3)) });
        K.demonShadow(540, 1000, 1.5, 0.35 * k, t);
        K.hero(K.VISHWAMITRA, { x: 540, y: feet(0.5, 1300), s: 0.5, t, armR: ARM.down, holdL: (a, b) => K.staff(a, b, 0), mouth: 'flat' });
        RAM({ x: 400, y: feet(0.42, 1300), s: 0.42, t, armR: ARM.down, mouth: 'flat' }); LAK({ x: 270, y: feet(0.4, 1300), s: 0.4, t, armR: ARM.down, mouth: 'flat' });
        FX.vignette(0.6);
      } });
    cue(st, 'alarm', { dur: 1.2, gain: 0.5 }); cue(st + he, 'slam', { gain: 0.7 });
  }
  // 23 · PART 5
  {
    const st = at('आगे', 16), pr = Wd('आगे', 16) - st, fr = Wd('फ़ॉलो', 16) - st;
    add({ id: 'S23', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'dark forest with the red eyes closing in, PART 5 card + FOLLOW pill',
      draw(lt, d, t) {
        silentForest(t, { eyes: [[260, 760], [820, 700], [540, 600], [140, 560], [940, 560]] }); FX.vignette(0.65);
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('कौन थी वो?', 540, 380, 120, GOLD, -0.04, k); FX.pill('अगले भाग के लिए फ़ॉलो करें', 540, 1150, 40, '#1FA8A0', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
