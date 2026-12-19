// HINDI copy of ../ep28-anasuya-gift/shots.js (anchors + on-screen text in Hindi). EP 28: ANASUYA GIFT. One shot per cut, placed on the words of the narration.
// Look: moonlit white + rose. Signature visual: a glowing garland of never-fading flowers, petals drifting, in Atri's moonlit hermitage.
// Local: ANASUYA, ATRI, moonBg, garland, hutS, petals.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const ANASUYA = { ...K.SITA, skin: '#E6BC98', shade: '#CAA07C', saree: '#F4EEF2', sareeDark: '#CDBFCB', blouse: '#C8607E', hair: 'braid', hairCol: '#BDB8C0', bindi: false, necklace: false, anklet: false };
const ATRI = { ...K.SAGE, skin: '#CFA07A', hairCol: '#E8E4DC' };
const ROSE = '#F2A8C0';

function moonBg(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#1B2548'); g.addColorStop(0.55, '#6A6A9A'); g.addColorStop(1, '#E4C4D8');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  const mx = o.moonX ?? 800, my = o.moonY ?? 420;
  FX.glow(mx, my, 420, '#FFFFFF', 0.35); ctx.beginPath(); ctx.arc(mx, my, 110, 0, TAU); ctx.fillStyle = '#FFF8F0'; ctx.fill();
  for (let i = 0; i < 26; i++) { ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.4 * Math.sin(t * 2 + i)})`; ctx.fillRect(rnd(i) * 1080, rnd(i + 5) * 700, 5, 5); }
  ctx.fillStyle = '#2C3A4A'; ctx.beginPath(); ctx.moveTo(-100, 1100); ctx.lineTo(200, 860); ctx.lineTo(520, 1060); ctx.lineTo(860, 820); ctx.lineTo(1200, 1100); ctx.closePath(); ctx.fill();
  if (o.hut !== false) hutS(o.hutX ?? 820, 1180, 0.8);
  ctx.fillStyle = '#26382E'; ctx.fillRect(-400, 1260, 1900, 1200);
  ctx.fillStyle = '#34503E'; ctx.fillRect(-400, 1260, 1900, 14);
}
function hutS(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#5A4A3A'; ctx.fillRect(-120, -140, 240, 150);
  ctx.beginPath(); ctx.moveTo(-170, -130); ctx.lineTo(0, -300); ctx.lineTo(170, -130); ctx.closePath(); ctx.fillStyle = '#8A6A3A'; ctx.fill();
  ctx.fillStyle = '#FFD88A'; ctx.fillRect(-26, -90, 52, 100); ctx.restore();
}
function garland(x, y, w, t, a = 1, glow = 1) {   // hanging loop of flowers, centre x
  ctx.save(); ctx.globalAlpha = a;
  if (glow) FX.glow(x, y + w * 0.25, w * 0.9, '#FFD0E4', 0.45);
  for (let i = 0; i <= 22; i++) {
    const u = i / 22, px = x - w / 2 + u * w, py = y + Math.sin(u * Math.PI) * w * 0.38;
    ctx.fillStyle = i % 3 === 0 ? '#FFFFFF' : i % 3 === 1 ? ROSE : '#FFD27A'; ctx.beginPath(); ctx.arc(px, py, 20 + Math.sin(t * 4 + i) * 2, 0, TAU); ctx.fill();
    ctx.fillStyle = '#4E9A6A'; ctx.beginPath(); ctx.ellipse(px, py + 20, 12, 6, 0.5, 0, TAU); ctx.fill();
  }
  ctx.restore();
}
function petals(t, a = 1, n = 18) {
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) { const ph = (t * 0.18 + rnd(i)) % 1, x = rnd(i + 3) * 1100 + Math.sin(t * 2 + i) * 40, y = -50 + ph * 1500; ctx.fillStyle = i % 2 ? ROSE : '#FFFFFF'; ctx.beginPath(); ctx.ellipse(x, y, 14, 8, t * 2 + i, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function jar(x, y, s, t) {   // small glowing jar of cream
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); FX.glow(0, -40, 130, '#FFE8F0', 0.5);
  ctx.fillStyle = '#F2E4EC'; ctx.beginPath(); ctx.roundRect(-50, -70, 100, 80, 24); ctx.fill(); ctx.fillStyle = '#C8607E'; ctx.fillRect(-56, -88, 112, 24); ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: Anasuya close-up, glowing garland
  {
    const nf = Wd('कभी', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 780], note: 'HOOK: Anasuya face close-up, soft smile, garland glow, big text',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.vignette(0.35);
        K.hero(ANASUYA, { x: 540, y: 1520, s: 1.65, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
        garland(540, 1000, 700, t, eo(seg(lt, 0.2, 0.7)));
        petals(t, 0.9);
        FX.glowText('कभी फीका नहीं', 540, 330, 130, '#FFD0E4', eob(seg(lt, 0.15, 0.4)), 0);
      } });
    cue(0.1, 'sparkle', { dur: 1.6, gain: 0.5 }); cue(nf, 'pop', { gain: 0.6 });
  }
  // 2 · Sita and Ram sent to the forest
  {
    const st = cut(1), rm = Wd('राम', 1) - st;
    add({ id: 'S02', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 840], note: 'Ram and Sita walking along the forest path in dusk, Lakshman behind',
      draw(lt, d, t) {
        PL.forest(t, { scroll: t * 80 }); FX.vignette(0.35);
        K.hero(K.LAKSHMAN, { x: 230, y: feet(0.85, 1340), s: 0.85, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', noQuiver: true });
        K.hero(K.SITA, { x: 520, y: feet(0.95, 1360), s: 0.95, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat' });
        K.hero(K.RAM, { x: 800, y: feet(1.0, 1380), s: 1.0, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', noQuiver: true });
        FX.pill('निर्वासित राजकुमार', 540, 420, 50, '#4E9A6A', '#FFFFFF', eob(seg(lt, rm, rm + 0.25)));
      } });
    cue(st, 'whoosh', { gain: 0.4 });
  }
  // 3 · hermitage of Atri
  {
    const st = cut(2), at = Wd('अत्रि', 2) - st;
    add({ id: 'S03', at: st, punch: 0.15, pan: [20, 0, -20, 0], zoom: 0.12, cam: [540, 860], note: 'moonlit hermitage hut, Atri outside, three visitors arrive',
      draw(lt, d, t) {
        moonBg(t, { hutX: 780 }); FX.vignette(0.35);
        K.hero(ATRI, { x: 960, y: feet(0.9, 1330), s: 0.9, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.4 });
        K.hero(K.SITA, { x: 260, y: feet(0.8, 1360), s: 0.8, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.4 });
        K.hero(K.RAM, { x: 100, y: feet(0.85, 1380), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4, noQuiver: true });
        FX.pill('ऋषि अत्रि', 760, 460, 52, '#6A6AA0', '#FFFFFF', eob(seg(lt, at, at + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + at, 'pop');
  }
  // 4 · Anasuya famous for prayer
  {
    const st = cut(3), pr = Wd('तपस्या', 3) - st;
    add({ id: 'S04', at: st, punch: 0.15, zoom: 0.2, cam: [540, 800], note: 'Anasuya at prayer, eyes closed, golden-white glow rings',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.glow(540, 800, 600, '#FFF4E0', 0.4); FX.vignette(0.35);
        K.hero(ANASUYA, { x: 540, y: 1500, s: 1.5, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'smile', look: 0 });
        FX.rings(540, 800, t, '#FFF4E0', 3, 0); FX.sparkles(540, 800, 400, t, 14, '#FFE8F0', eo(seg(lt, pr - 0.3, pr)));
        FX.pill('अनसूया', 540, 330, 56, '#C8607E', '#FFFFFF', eob(seg(lt, Wd('अनसूया', 3) - st, Wd('अनसूया', 3) - st + 0.2)));
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.5 });
  }
  // 5 · drought: dry land, then a river and fruit
  {
    const st = cut(4), ri = Wd('नदी', 4) - st, fr = Wd('फल', 4) - st;
    add({ id: 'S05', at: st, punch: 0.15, pan: [-20, 0, 20, 0], zoom: 0.1, cam: [540, 860], note: 'cracked dry ground turns green, a blue river flows, fruit appear on the branch',
      draw(lt, d, t) {
        const k = eo(seg(lt, fr - 0.3, ri + 0.6));
        const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#C89A5A'); g.addColorStop(1, '#F2D8A8'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
        ctx.fillStyle = `rgb(${Math.round(lerp(150, 70, k))},${Math.round(lerp(110, 140, k))},${Math.round(lerp(70, 80, k))})`; ctx.fillRect(-400, 1100, 1900, 1400);
        ctx.strokeStyle = 'rgba(60,40,20,0.5)'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(i * 130, 1150); ctx.lineTo(i * 130 + 60, 1250); ctx.lineTo(i * 130 + 20, 1350); ctx.stroke(); }
        ctx.fillStyle = '#3E8CC0'; ctx.beginPath(); ctx.moveTo(300, 1100); ctx.quadraticCurveTo(540, 1180 + 40 * Math.sin(t * 3), 800, 1100); ctx.lineTo(800 + 120 * k, 1900); ctx.lineTo(300 - 120 * k, 1900); ctx.closePath(); ctx.globalAlpha = k; ctx.fill(); ctx.globalAlpha = 1;
        PL.tree(180, 1130, 1.1, ['#5A7A3A', '#4A6A2E', '#6A8A44'], '#5E3A22');
        for (let i = 0; i < 4; i++) { ctx.fillStyle = '#E8742C'; ctx.beginPath(); ctx.arc(120 + i * 50, 640 + (i % 2) * 40, 18 * k, 0, TAU); ctx.fill(); }
        K.hero(ANASUYA, { x: 800, y: feet(0.85, 1340), s: 0.85, t, flip: true, armR: ARM.up, eyes: 'closed', mouth: 'smile' });
        FX.pill('नदी बह निकली', 540, 420, 52, '#3E8CC0', '#FFFFFF', eob(seg(lt, ri, ri + 0.25)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ri, 'pop', { gain: 0.6 });
  }
  // 6 · Sita bows, Anasuya's eyes fill with love
  {
    const st = cut(5), ey = Wd('आँखें', 5) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.14, cam: [540, 820], note: 'Sita bows with folded hands to Anasuya, who looks at her with love',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.vignette(0.35);
        const k = eo(seg(lt, 0, 0.7));
        K.hero(K.SITA, { x: 320, y: feet(1.0, 1360 + 20 * k), s: 1.0, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.35 * k, eyes: 'closed', mouth: 'smile' });
        K.hero(ANASUYA, { x: 780, y: feet(1.05, 1360), s: 1.05, t, flip: true, armR: ARM.bless, eyes: lt > ey ? 'n' : 'n', mouth: 'smile', look: -0.4 });
        FX.sparkles(780, 800, 200, t, 10, ROSE, eo(seg(lt, ey, ey + 0.3)));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + ey, 'sparkle', { dur: 1.2, gain: 0.5 });
  }
  // 7 · you chose hardship over a palace
  {
    const st = cut(6), pa = Wd('महल', 6) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.18, cam: [540, 800], note: 'Anasuya close-up speaking warmly; a small golden palace fades behind',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.vignette(0.35);
        ctx.save(); ctx.globalAlpha = 0.55 * (1 - eo(seg(lt, pa, pa + 0.8))); ctx.fillStyle = '#E8C060'; ctx.fillRect(100, 640, 300, 180); ctx.beginPath(); ctx.moveTo(80, 640); ctx.lineTo(250, 520); ctx.lineTo(420, 640); ctx.fill(); ctx.restore();
        K.hero(ANASUYA, { x: 640, y: 1520, s: 1.55, t, flip: true, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: -0.3 });
        FX.pill('महल नहीं, कठिनाई', 540, 330, 46, '#C8607E', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'whoosh', { gain: 0.3 });
  }
  // 8 · she gave a gift
  {
    const st = cut(7), gi = Wd('उपहार', 7) - st;
    add({ id: 'S08', at: st, punch: 0.2, zoom: 0.16, cam: [540, 800], note: 'Anasuya holds out a glowing wrapped gift toward the viewer',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.glow(540, 900, 600, '#FFE8F0', 0.4); FX.vignette(0.35);
        K.hero(ANASUYA, { x: 540, y: 1500, s: 1.5, t, armR: ARM.reach, armL: [-1.2, -0.3], eyes: 'n', mouth: 'smile', look: 0 });
        const k = eob(seg(lt, gi - 0.1, gi + 0.3));
        FX.glowText('उपहार', 540, 380, 130, '#FFD0E4', k, 0); FX.sparkles(540, 1000, 300, t, 14, '#FFE8F0', k);
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + gi, 'slam', { gain: 0.6 });
  }
  // 9 · garland, jewels, cream
  {
    const st = cut(8), ga = Wd('माला', 8) - st, je = Wd('गहने', 8) - st, cr = Wd('लेप', 8) - st;
    add({ id: 'S09', at: st, punch: 0.15, zoom: 0.1, cam: [540, 860], note: 'a rose-lit altar cloth: garland, then a necklace, then a cream jar appear one by one',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.vignette(0.35);
        ctx.fillStyle = '#F4EEF2'; ctx.beginPath(); ctx.roundRect(120, 1130, 840, 90, 30); ctx.fill();
        garland(540, 640, 700, t, eo(seg(lt, ga - 0.1, ga + 0.3)));
        ctx.save(); ctx.globalAlpha = eo(seg(lt, je - 0.1, je + 0.3)); FX.glow(250, 1020, 160, '#FFE08A', 0.5); ctx.strokeStyle = '#F2C230'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(250, 1040, 70, 0.1, Math.PI - 0.1); ctx.stroke(); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#E04A6A'; ctx.beginPath(); ctx.arc(200 + i * 25, 1090 + Math.sin(i / 4 * Math.PI) * 28, 11, 0, TAU); ctx.fill(); } ctx.restore();
        ctx.save(); ctx.globalAlpha = eo(seg(lt, cr - 0.1, cr + 0.3)); jar(830, 1130, 1.6, t); ctx.restore();
        petals(t, 0.7, 10);
      } });
    cue(st + ga, 'pop'); cue(st + je, 'pop'); cue(st + cr, 'pop');
  }
  // 10 · never fade
  {
    const st = cut(9), nf = Wd('फीका', 9) - st;
    add({ id: 'S10', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'garland glows steadily while the moon wheels; flowers stay fresh; NEVER FADE',
      draw(lt, d, t) {
        moonBg(t, { hut: false, moonX: lerp(900, 300, lt / d) }); FX.vignette(0.35);
        garland(540, 760, 760, t, 1);
        garland(540, 760 + 250, 640, t * 1.3, 0.8, 0);
        FX.pill('कभी फीका नहीं', 540, 420, 80, '#C8607E', '#FFFFFF', eob(seg(lt, nf - 0.1, nf + 0.2)));
        petals(t, 0.9, 14);
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.5 }); cue(st + nf, 'slam', { gain: 0.5 });
  }
  // 11 · wear them, shine beside Ram
  {
    const st = cut(10), sh = Wd('चमको', 10) - st;
    add({ id: 'S11', at: st, punch: 0.15, zoom: 0.16, cam: [540, 820], note: 'Sita wearing the garland glows beside Ram; shine rays',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); const k = eo(seg(lt, sh - 0.3, sh + 0.4)); FX.glow(360, 900, 520 * k + 100, '#FFE8F0', 0.55 * k); FX.vignette(0.35);
        K.hero(K.RAM, { x: 760, y: feet(1.05, 1380), s: 1.05, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.4, noQuiver: true });
        K.hero(K.SITA, { x: 360, y: feet(1.1, 1380), s: 1.1, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
        garland(360, 920, 260, t, 1, 0);
        FX.sparkles(360, 900, 300, t, 16, '#FFFFFF', k);
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + sh, 'sparkle', { dur: 1.2, gain: 0.6 });
  }
  // 12 · asked for her story
  {
    const st = cut(11);
    add({ id: 'S12', at: st, punch: 0.1, zoom: 0.14, cam: [540, 830], note: 'Anasuya and Sita seated close under the moon; Anasuya gently asks',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.vignette(0.35);
        K.hero(K.SITA, { x: 300, y: feet(1.0, 1380), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.4 });
        K.hero(ANASUYA, { x: 780, y: feet(1.05, 1380), s: 1.05, t, flip: true, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: -0.4 });
        FX.pill('तुम्हारी कहानी?', 540, 420, 56, '#C8607E', '#FFFFFF', eob(seg(lt, 0.3, 0.55)));
      } });
    cue(st, 'tock');
  }
  // 13 · found in a furrow
  {
    const st = cut(12), fu = Wd('लकीर', 12) - st;
    add({ id: 'S13', at: st, punch: 0.15, pan: [20, 0, -20, 0], zoom: 0.12, cam: [540, 880], note: 'a ploughed field, a king with a plough finds a golden glow in the furrow',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#F6C890'); g.addColorStop(1, '#FBE6C0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
        ctx.fillStyle = '#7A5230'; ctx.fillRect(-400, 1100, 1900, 1400);
        ctx.strokeStyle = '#5A3A20'; ctx.lineWidth = 16; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-100, 1250 + i * 90); ctx.quadraticCurveTo(540, 1220 + i * 90, 1200, 1260 + i * 90); ctx.stroke(); }
        const k = eo(seg(lt, fu - 0.3, fu + 0.4)); FX.glow(540, 1330, 360 * k + 40, '#FFE08A', 0.8 * k); FX.sparkles(540, 1300, 260, t, 12, '#FFFFFF', k);
        K.hero(K.JANAKA, { x: 280, y: feet(0.85, 1340), s: 0.85, t, armR: ARM.reach, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0.6 });
        FX.pill('हल की लकीर में मिली', 700, 460, 50, '#8A5A2B', '#FFFFFF', eob(seg(lt, fu, fu + 0.25)));
      } });
    cue(st, 'whoosh', { gain: 0.3 }); cue(st + fu, 'sparkle', { dur: 1.4, gain: 0.6 });
  }
  // 14 · baby lifted from the earth
  {
    const st = cut(13), ea = Wd('धरती', 13) - st;
    add({ id: 'S14', at: st, punch: 0.1, zoom: 0.16, cam: [540, 800], note: 'Janaka lifts a glowing baby from the earth, warm gold light',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#F6C890'); g.addColorStop(1, '#FBE6C0'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
        ctx.fillStyle = '#7A5230'; ctx.fillRect(-400, 1260, 1900, 1200);
        FX.glow(540, 800, 520, '#FFE08A', 0.5); FX.vignette(0.3);
        const k = eo(seg(lt, 0, 1.0));
        K.hero(K.JANAKA, { x: 540, y: 1520, s: 1.5, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0 });
        K.baby(540, lerp(1330, 1000, k), 1.3, '#E8742C', '#E8BC92', t);
        FX.sparkles(540, 1000, 300, t, 14, '#FFFFFF', 1);
      } });
    cue(st, 'sparkle', { dur: 2, gain: 0.5 });
  }
  // 15 · raised as a king's daughter
  {
    const st = cut(14), ki = Wd('बेटी', 14) - st;
    add({ id: 'S15a', at: st, punch: 0.1, zoom: 0.14, cam: [540, 840], note: 'Janaka with little Sita on his arm, palace garden, gold light',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'day', hut: false }); FX.glow(540, 800, 500, '#FFE08A', 0.35); FX.vignette(0.3);
        K.hero(K.JANAKA, { x: 380, y: feet(1.15, 1400), s: 1.15, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.3 });
        K.hero(K.SITA, { x: 760, y: feet(0.55, 1400), s: 0.55, t, flip: true, armR: ARM.wave, eyes: 'n', mouth: 'smile', look: -0.3 });
        FX.pill('राजा की बेटी', 540, 420, 52, '#E8A12E', '#FFFFFF', eob(seg(lt, ki - 0.1, ki + 0.2)));
        FX.sparkles(760, 1000, 200, t, 8, '#FFE08A', 0.9);
      } });
    cue(st, 'tock'); cue(st + ki, 'pop');
  }
  // 15 · Anasuya listens, smiles
  {
    const st = cut(15);
    add({ id: 'S15', at: st, punch: 0.1, zoom: 0.18, cam: [540, 790], note: 'Anasuya close-up listening, a tear of joy, soft smile, rose glow',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.glow(540, 800, 520, ROSE, 0.25); FX.vignette(0.35);
        K.hero(ANASUYA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1, headTilt: 0.12 });
        FX.sparkles(540, 800, 300, t, 10, ROSE, 0.9); petals(t, 0.6, 8);
      } });
    cue(st, 'tock');
  }
  // 16 · dawn blessing, warning
  {
    const st = cut(16), wa = Wd('सावधान', 16) - st;
    add({ id: 'S16', at: st, punch: 0.1, pan: [-20, 0, 20, 0], zoom: 0.1, cam: [540, 850], note: 'sunrise at the hermitage; Atri and Anasuya bless the three; hands raised',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'day', hutX: 880 }); FX.glow(240, 380, 500, '#FFD890', 0.35); FX.vignette(0.25);
        K.hero(ATRI, { x: 790, y: feet(0.85, 1340), s: 0.85, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.4 });
        K.hero(ANASUYA, { x: 960, y: feet(0.85, 1340), s: 0.85, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.4 });
        K.hero(K.RAM, { x: 100, y: feet(0.85, 1380), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.4, noQuiver: true });
        K.hero(K.SITA, { x: 340, y: feet(0.8, 1380), s: 0.8, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.4 });
        FX.pill('जंगली जानवरों से सावधान', 540, 420, 44, '#B8742F', '#FFFFFF', eob(seg(lt, wa - 0.1, wa + 0.2)));
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.4 }); cue(st + wa, 'tock');
  }
  // 17 · into the Dandaka forest, something waiting
  {
    const st = cut(17), wt = Wd('इंतज़ार', 17) - st;
    add({ id: 'S17', at: st, punch: 0.15, pan: [-30, 0, 30, 0], zoom: 0.14, cam: [540, 820], note: 'dark forest ahead, the three small at the left, two glowing eyes in the trees',
      draw(lt, d, t) {
        PL.forest(t, { dark: 1, scroll: t * 40 }); FX.vignette(0.65);
        K.hero(K.RAM, { x: 130, y: feet(0.7, 1400), s: 0.7, t, walk: lt * 4, armR: ARM.down, eyes: 'wide', mouth: 'flat', look: 0.8, noQuiver: true });
        K.hero(K.SITA, { x: 330, y: feet(0.66, 1400), s: 0.66, t, walk: lt * 4, armR: ARM.down, eyes: 'wide', mouth: 'flat', look: 0.8 });
        const k = eo(seg(lt, wt - 0.5, wt));
        ctx.save(); ctx.globalAlpha = k; for (const [ex, ey] of [[760, 720], [840, 720]]) { FX.glow(ex, ey, 60, '#E0302A', 0.8); ctx.fillStyle = '#FF4A3A'; ctx.beginPath(); ctx.ellipse(ex, ey, 18, 10, 0, 0, TAU); ctx.fill(); } ctx.restore();
        FX.pill('दंडकवन', 540, 400, 54, '#2E5A3E', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.5 }); cue(st + wt, 'thud', { gain: 0.5 });
  }
  // 18 · end card
  {
    const st = cut(18);
    add({ id: 'S18', at: st, punch: 0, zoom: 0.08, cam: [540, 860], note: 'calm end card: Sita and Anasuya smiling in moonlight, glowing garland, follow pill',
      draw(lt, d, t) {
        moonBg(t, { hut: false }); FX.vignette(0.3);
        const k = eo(seg(lt, 0, 1.0));
        K.hero(K.SITA, { x: 380, y: feet(1.0, 1380), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
        K.hero(ANASUYA, { x: 720, y: feet(1.0, 1380), s: 1.0, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.3 });
        garland(380, 940, 260, t, 1, 0); petals(t, 0.8, 12);
        FX.pill('क्या आप पहनेंगे?', 540, 360, 44, '#6A6AA0', '#FFFFFF', eo(seg(lt, 0.3, 0.8)));
        FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1150, 40, '#C8607E', '#FFFFFF', eo(seg(lt, 0.8, 1.4)));
      } });
    cue(st, 'sparkle', { dur: 2.4, gain: 0.35 });
  }
  return { shots: S, cues: CUES };
}
