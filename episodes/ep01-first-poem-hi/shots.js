// HINDI copy of ../ep01-first-poem/shots.js (anchors + on-screen text in Hindi). EP 1: HOW THE RAMAYAN BEGAN, the first poem. One shot per cut, placed on the narration's words.
// Look: warm dawn/dusk riverbank, gold-on-indigo verse cards, slow pans and push-ins (calm), one hard shake at the curse.
// Shot: { id, at, cam, zoom, pan, shake, punch, note, draw(lt, d, t) }. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;   // y for a person standing on the ground line

function heart(x, y, s, col, a = 1) {
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath();
  ctx.moveTo(0, 14); ctx.bezierCurveTo(-34, -12, -22, -40, 0, -22); ctx.bezierCurveTo(22, -40, 34, -12, 0, 14); ctx.fill(); ctx.restore();
}
function indigo(top = '#140E34', bot = '#3A2A6E', glowCol = '#FFD36B', gx = 540, gy = 760) {   // gold-on-indigo verse card backdrop
  const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, top); g.addColorStop(1, bot); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
  FX.glow(gx, gy, 900, glowCol, 0.3);
}
function rays(t, col = '#FFE08A', a = 0.12, x = 540, y = 760, n = 14) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.12); ctx.globalAlpha = a; ctx.fillStyle = col;
  for (let i = 0; i < n; i++) { ctx.rotate(TAU / n); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, -1800); ctx.lineTo(70, -1800); ctx.fill(); }
  ctx.restore();
}
function ravanEyes(x, y, s, k, a) {   // glowing red eyes at each of the ten heads of K.RAVAN drawn at (x, y, s)
  const order = [-4, 5, -3, 4, -2, 3, -1, 2, 1, 0];
  ctx.save(); ctx.globalAlpha = a;
  for (const i of order) {
    const d = Math.abs(i), sd = Math.sign(i), hx = i === 0 ? 0 : sd * (d * 92 - (sd > 0 ? 46 : 0)) * k, hy = -428 + (i === 0 ? 0 : d * 12), r = (i === 0 ? 64 : 60 * (1 - d * 0.05)) * s;
    for (const e of [-1, 1]) { const ex = x + hx * s + e * r * 0.38 + (i === 0 ? 0 : sd * r * 0.2), ey = y + hy * s - r * 0.06; FX.glow(ex, ey, r * 0.55, '#FF3B3B', 0.9); ctx.fillStyle = '#FFD0C0'; ctx.beginPath(); ctx.ellipse(ex, ey, r * 0.16, r * 0.06, e * 0.25, 0, TAU); ctx.fill(); }
  }
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: an arrow, slow motion, flying straight at the reader out of a dark gold void
  {
    const nt = at('जन्म', 0);
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.1, cam: [540, 800], shake: (lt) => 3 + lt * 3, note: 'HOOK: slow-motion arrow close-up flying toward the viewer, zoom lines, gold trail',
      draw(lt, d, t) {
        indigo('#0A0618', '#2A1A4A', '#FF9A3C', 540, 800);
        const u = Math.pow(clamp(lt / nt), 1.6);   // slow-mo: eases in slowly, then rushes
        ctx.save(); ctx.translate(540, 800); ctx.globalAlpha = 0.25 + u * 0.35; ctx.strokeStyle = '#FFE08A'; ctx.lineCap = 'round';
        for (let i = 0; i < 30; i++) { const an = rnd(i) * TAU, r0 = 180 + rnd(i + 4) * 200 + u * 260, r1 = r0 + 140 + u * 560; ctx.lineWidth = 3 + rnd(i + 2) * 5; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r0, Math.sin(an) * r0); ctx.lineTo(Math.cos(an) * r1, Math.sin(an) * r1); ctx.stroke(); }
        ctx.restore();
        FX.sparkles(540, 800, 420, lt * 0.5, 16);
        for (let g = 3; g >= 0; g--) {   // motion-blur ghosts
          const uu = Math.max(0, u - g * 0.05), s = lerp(0.42, 2.6, eo(uu)) , x = lerp(250, 760, eo(uu)), y = lerp(520, 960, eo(uu));
          ctx.save(); ctx.globalAlpha = g ? 0.18 : 1; K.arrow(x, y, 0.55 + uu * 0.1, s, g ? 0 : 1); ctx.restore();
        }
        FX.flash('#FFFFFF', 0.35 * clamp(1 - Math.abs(lt - nt) * 6));
      } });
    cue(0.05, 'whoosh', { gain: 0.9 }); cue(0.9, 'slide', { dur: 1.4 }); cue(nt, 'slam', { gain: 0.8 });
  }
  // 2 · the first verse glows on a gold-on-indigo card
  {
    const st = nt0(), rise = (i) => eob(seg(i, 0.05, 0.4));
    function nt0() { return at('जन्म', 0); }
    add({ id: 'S02', at: st, punch: 0.18, zoom: 0.14, cam: [540, 760], note: 'the first shloka glows on the card, rays turning',
      draw(lt, d, t) {
        indigo(); rays(t); FX.sparkles(540, 700, 480, lt, 22);
        FX.glowText('मा निषाद', 540, 560, 118, '#FFE08A', rise(lt));
        FX.glowText('प्रतिष्ठां त्वमगमः', 540, 720, 78, '#FFD36B', rise(lt - 0.25));
        FX.glowText('शाश्वतीः समाः', 540, 840, 56, '#FFC24A', rise(lt - 0.5));
        FX.pill('पहला श्लोक', 540, 1010, 40, '#E8742C', '#FFFFFF', eob(seg(lt, 0.7, 0.95)));
      } });
    cue(st, 'sparkle', { dur: 2.2 }); cue(st + 0.1, 'pop');
  }
  // 3 · Valmiki, bust, at dawn (calm push-in)
  {
    const st = cut(1);
    add({ id: 'S03', at: st, punch: 0.05, zoom: 0.2, cam: [420, 760], pan: [40, 0, -20, 0], note: 'Valmiki bust at dawn, hermitage behind, slow push',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dawn', hutX: 840 });
        K.hero(K.VALMIKI, { x: 420, y: 1440, s: 1.45, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.4 });
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'sparkle', { dur: 1.2, gain: 0.6 });
  }
  // 4 · the wandering sage Narada walks in with his veena
  {
    const st = at('पूछा', 1), arr = Math.min(2.0, 0.0);
    add({ id: 'S04', at: st, punch: 0.06, pan: [60, 0, -80, 0], cam: [540, 800], zoom: 0.08, note: 'wide: Narada walks in from the right with his veena, Valmiki waits',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dawn', hutX: 150, hutS: 0.5 });
        K.hero(K.VALMIKI, { x: 290, y: feet(0.86, 1260), s: 0.86, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.6 });
        const u = eio(seg(lt, 0, Math.min(d, 2.2)));
        K.hero(K.NARADA, { x: lerp(1250, 780, u), y: feet(0.86, 1260), s: 0.86, flip: true, t, walk: u < 1 ? lt * 8 : null, armR: ARM.bless, armL: [-0.5, -1.2], holdL: (x, y) => K.veena(x + 20, y - 30, 0.15, 0.8), eyes: 'n', mouth: 'smile' });
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 1.6, gain: 0.5 });
  }
  // 5 · Valmiki asks (two-shot, hand raised)
  {
    const st = cut(2), al = Wd('संसार', 2) - st;
    add({ id: 'S05', at: st, punch: 0.08, pan: [-40, 20, 40, 0], cam: [540, 800], zoom: 0.14, note: 'two-shot, Valmiki raises a hand to ask, question mark pops on "alive"',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dawn', hutX: 880, hutS: 0.5, sunX: 780 });
        K.hero(K.VALMIKI, { x: 330, y: feet(0.95, 1270), s: 0.95, t, armR: armMix(ARM.bless, ARM.up, 0.5), eyes: 'wide', mouth: 'o', look: 0.7, brow: 0.8 });
        K.hero(K.NARADA, { x: 760, y: feet(0.95, 1270), s: 0.95, flip: true, t, armR: ARM.chest, armL: [-0.5, -1.2], holdL: (x, y) => K.veena(x + 20, y - 30, 0.15, 0.8), eyes: 'n', mouth: 'flat', look: 0.4 });
        FX.glowText('?', 330, 330 - Math.sin(lt * 4) * 8, 150, '#FFE08A', eob(seg(lt, al, al + 0.25)));
      } });
    cue(st, 'whoosh'); cue(st + al, 'pop');
  }
  // 6 · the perfect man: a glowing "?" over a golden void, the two sages tiny below
  {
    const st = at('पूर्ण', 2);
    add({ id: 'S06', at: st, punch: 0.1, pan: [0, 70, 0, -60], cam: [540, 760], zoom: 0.2, note: 'glowing ? over gold void, camera tilts up, sages tiny below',
      draw(lt, d, t) {
        indigo('#2A1A5A', '#B8782A', '#FFE08A', 540, 600); rays(t, '#FFF1B8', 0.14, 540, 600);
        FX.sparkles(540, 600, 520, lt, 26);
        FX.glowText('?', 540, 600, 420, '#FFE08A', eob(seg(lt, 0.0, 0.5)) * (1 + Math.sin(t * 5) * 0.03));
        K.hero(K.VALMIKI, { x: 300, y: feet(0.5, 1260), s: 0.5, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.6 });
        K.hero(K.NARADA, { x: 440, y: feet(0.5, 1260), s: 0.5, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile' });
      } });
    cue(st, 'sparkle', { dur: 1.8 }); cue(st + 0.05, 'pop');
  }
  // 7 · Narada smiles (bust)
  {
    const st = cut(3), yes = Wd('हाँ', 3) - st;
    add({ id: 'S07', at: st, punch: 0.1, zoom: 0.25, cam: [560, 760], note: 'Narada bust, warm smile, "YES" glows',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'day', hutX: 120, hutS: 0.5 });
        K.hero(K.NARADA, { x: 560, y: 1480, s: 1.5, t, flip: true, armR: ARM.chest, armL: [-0.4, -0.4], eyes: lt < yes ? 'closed' : 'n', mouth: 'smile', look: 0.2 });
        FX.glowText('हाँ।', 330, 520, 120, '#FFE08A', eob(seg(lt, yes, yes + 0.2)), -0.08);
      } });
    cue(st, 'whoosh'); cue(st + yes, 'pop', { gain: 0.8 });
  }
  // 8 · "His name is Ram": Ram in a ring of gold rays
  {
    const st = at('उनका', 3), nm = Wd('राम', 3) - st;
    add({ id: 'S08', at: st, punch: 0.3, shake: (lt) => 10 * Math.max(0, 1 - (lt - nm) * 3) * (lt > nm ? 1 : 0), cam: [540, 800], zoom: 0.1, note: 'RAM reveal in golden rays, name pill',
      draw(lt, d, t) {
        PL.sky(t, { scroll: lt * 50 }); FX.glow(540, 760, 800, '#FFE08A', 0.45); rays(t, '#FFF1B8', 0.2, 540, 780, 16);
        const k = eob(seg(lt, 0.05, 0.45));
        K.hero(K.RAM, { x: 540, y: feet(1.0, 1280), s: 1.0 * (0.7 + 0.3 * k), t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1), eyes: 'n', mouth: 'smile', look: 0.2 });
        FX.sparkles(540, 800, 380, lt, 18);
        FX.pill('राम', 540, 360, 74, '#E8742C', '#FFFFFF', eob(seg(lt, nm, nm + 0.2)));
        FX.flash('#FFFFFF', 0.6 * (1 - clamp(lt * 5)));
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + 0.05, 'sparkle', { dur: 1.6 });
  }
  // 9 · by the Tamasa river (wide, cranes fly across)
  {
    const st = cut(4);
    add({ id: 'S09', at: st, punch: 0.04, pan: [100, 0, -100, 0], cam: [540, 800], zoom: 0.06, note: 'wide Tamasa riverbank, two cranes glide across, TAMASA RIVER pill',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'day', hutX: 930, hutS: 0.45, sunX: 220 });
        const x = lerp(-150, 900, eio(seg(lt, 0, d)));
        K.crane(x, 640 + Math.sin(lt * 2) * 20, 0.6, { pose: 'fly', flap: 0.5 + 0.5 * Math.sin(lt * 7), t });
        K.crane(x - 190, 700 + Math.sin(lt * 2 + 1) * 20, 0.55, { pose: 'fly', flap: 0.5 + 0.5 * Math.sin(lt * 7 + 1.4), t });
        FX.pill('तमसा नदी', 540, 360, 46, '#2F8FC0', '#FFFFFF', eob(seg(lt, 0.4, 0.65)));
      } });
    cue(st, 'whoosh', { gain: 0.6 }); cue(st + 0.2, 'slide', { dur: 1.6, gain: 0.4 });
  }
  // 10 · Valmiki watches two cranes dancing in love
  {
    const st = at('वाल्मीकि', 4);
    add({ id: 'S10', at: st, punch: 0.06, pan: [0, 0, -30, -20], cam: [600, 700], zoom: 0.16, note: 'two cranes dancing close, hearts float, Valmiki watches from the bank',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'day', hut: false, sunX: 800, sunY: 330 });
        const w = 0.5 + 0.5 * Math.sin(lt * 5);
        K.crane(390, 800 - Math.abs(Math.sin(lt * 4)) * 40, 1.05, { flap: w, t });
        K.crane(770, 800 - Math.abs(Math.sin(lt * 4 + 1.5)) * 40, 1.05, { flap: 1 - w, flip: true, t });
        for (let i = 0; i < 4; i++) { const ph = (lt * 0.5 + i / 4) % 1; heart(580 + Math.sin(ph * 9 + i) * 60, 520 - ph * 260, 1.3 - ph * 0.4, i % 2 ? '#F08FAE' : '#E8789C', 1 - ph); }
        K.hero(K.VALMIKI, { x: 120, y: feet(0.62, 1260), s: 0.62, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.7 });
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.6 }); cue(st + 0.1, 'pop', { gain: 0.5 });
  }
  // 11 · the hunter's arrow strikes the male crane (flash, the bird falls, no blood)
  {
    const st = cut(5), hit = Wd('लगा', 5) - st + 0.05;
    add({ id: 'S11', at: st, punch: 0.04, shake: (lt) => (lt > hit ? 22 * Math.max(0, 1 - (lt - hit) * 3) : 0), cam: [560, 800], zoom: 0.1, note: 'hunter aims from reeds, arrow flies, flash, male crane falls',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'day', hut: false, sunX: 240 });
        const u = clamp((lt - hit) / 0.9), fall = eo(u);
        K.crane(800, lerp(760, 1090, u * u) + (lt < hit ? Math.sin(lt * 4) * 12 : 0), 0.95, { fall, flap: lt < hit ? 0.7 : 0, t, flip: true });
        K.crane(560, lt < hit ? 790 : lerp(790, 540, eo(clamp((lt - hit) / 0.6))), 0.85, { pose: lt < hit ? 'stand' : 'fly', flap: lt < hit ? 0.3 : 0.5 + 0.5 * Math.sin(lt * 14), t, flip: true });
        const pull = clamp(lt / (hit - 0.15)), shot = clamp((lt - (hit - 0.28)) / 0.28);
        K.hero(K.HUNTER, { x: 170, y: feet(0.82, 1270), s: 0.82, t, armR: ARM.point, holdR: (x, y) => K.bow(x + 20, y, 0, 0.8, lt < hit - 0.28 ? pull * 0.9 : 0), armL: [-1.3, 0.2], eyes: 'n', mouth: 'flat', brow: -0.6, look: 0.9 });
        if (lt > hit - 0.28 && lt < hit) K.arrow(lerp(300, 770, shot), lerp(870, 790, shot), -0.05, 0.85, 1);
        if (lt > hit) { FX.flash('#FFFFFF', 0.7 * (1 - clamp((lt - hit) * 6))); FX.shards(770, 790, clamp((lt - hit) / 0.5), '#FFFFFF', 12, 260); FX.rings(770, 790, lt - hit, '#FFE08A', 2, -Math.PI / 2); }
        for (let i = 0; i < 18; i++) { const x = 40 + rnd(i) * 1000, y = 1110 + rnd(i + 3) * 40; ctx.strokeStyle = '#3E7A48'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.sin(t + i) * 8, y - 80 - rnd(i) * 40); ctx.stroke(); }
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + hit - 0.2, 'zip'); cue(st + hit, 'thud'); cue(st + hit, 'slam', { gain: 0.6 });
  }
  // 12 · the mate circles his body, crying (dusk, sad)
  {
    const st = cut(6);
    add({ id: 'S12', at: st, punch: 0.05, zoom: 0.18, cam: [540, 880], note: 'dusk: fallen crane on the bank, mate circles above in sorrow',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hut: false, sunX: 800, sunY: 520 });
        K.crane(540, 1170, 1.0, { fall: 1.15, flap: 0, t, flip: false });
        const a = lt * 2.6, x = 540 + Math.cos(a) * 330, y = 760 + Math.sin(a) * 110;
        K.crane(x, y, 0.7, { pose: 'fly', flap: 0.5 + 0.5 * Math.sin(lt * 9), flip: Math.sin(a + Math.PI / 2) < 0 ? false : true, t, call: 1 });
        FX.rings(x, y, lt, '#FFFFFF', 2, -0.6);
        FX.vignette(0.5);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.3, 'alarm', { dur: 1.6, gain: 0.35 });
  }
  // 13 · Valmiki's grief (bust, shake)
  {
    const st = cut(7);
    add({ id: 'S13', at: st, punch: 0.12, zoom: 0.22, cam: [500, 800], shake: (lt) => 3 + lt * 6, note: 'Valmiki bust, grief rising, dusk',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hut: false, sunX: 220, sunY: 480 });
        FX.vignette(0.55);
        K.hero(K.VALMIKI, { x: 500, y: 1500, s: 1.6, t, armR: ARM.chest, eyes: 'sad', mouth: 'frown', look: 0.2, brow: 0.6 });
        FX.glow(500, 800, 360, '#FFE08A', clamp(lt * 0.6) * 0.5);
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'heartbeat', { gain: 0.8 });
  }
  // 14 · it bursts out as a curse (rings from the mouth), the hunter below
  {
    const st = at('बनकर', 7);
    add({ id: 'S14', at: st, punch: 0.15, shake: (lt) => 12 * Math.max(0, 1 - lt * 1.5), pan: [-30, 0, 30, 0], cam: [540, 800], zoom: 0.12, note: 'Valmiki points, sound rings burst out, hunter cowers',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hut: false, sunX: 160, sunY: 520 });
        K.hero(K.VALMIKI, { x: 300, y: feet(0.95, 1270), s: 0.95, t, armR: ARM.point, eyes: 'angry', mouth: 'shout', brow: -0.8, look: 0.8 });
        FX.rings(420, 620, lt, '#FFE08A', 4, 0);
        K.hero(K.HUNTER, { x: 820, y: feet(0.82, 1270), s: 0.82, t, flip: true, armR: ARM.up, armL: [-2.5, -0.2], eyes: 'wide', mouth: 'o', look: -0.8, noQuiver: false });
      } });
    cue(st, 'slam', { gain: 0.8 }); cue(st + 0.1, 'alarm', { dur: 1.4, gain: 0.5 });
  }
  // 15 · "Hunter, you killed a bird in love": angry close-up
  {
    const st = cut(8);
    add({ id: 'S15', at: st, punch: 0.12, zoom: 0.18, cam: [480, 780], shake: () => 4, note: 'Valmiki angry bust, red dusk',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dark', hut: false });
        FX.flash('#D62839', 0.15);
        K.hero(K.VALMIKI, { x: 480, y: 1500, s: 1.65, t, armR: ARM.point, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.6 });
        FX.rings(560, 720, lt, '#FFE08A', 3, 0);
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'alarm', { dur: 1.2, gain: 0.5 });
  }
  // 16 · "May you never find peace": storm gathers over the fleeing hunter
  {
    const st = at('तुझे', 8);
    add({ id: 'S16', at: st, punch: 0.1, pan: [0, 0, -50, 0], cam: [540, 800], zoom: 0.12, note: 'dark storm clouds, lightning flashes, hunter stumbles away',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dark', hut: false });
        ctx.save(); ctx.globalAlpha = 0.9; for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#1A1228' : '#2A1E3C'; ctx.beginPath(); ctx.ellipse(120 + i * 130 + Math.sin(t + i) * 20, 280 + (i % 3) * 70, 200, 90, 0, 0, TAU); ctx.fill(); } ctx.restore();
        const fl = Math.sin(lt * 17) > 0.85 ? 0.5 : 0; FX.flash('#FFFFFF', fl);
        const hx = lerp(820, 300, eio(seg(lt, 0, d)));
        K.hero(K.HUNTER, { x: hx, y: feet(0.8, 1270), s: 0.8, t, flip: true, walk: lt * 9, armR: ARM.up, armL: [-2.2, -0.3], eyes: 'wide', mouth: 'o', look: -0.5 });
        K.hero(K.VALMIKI, { x: 930, y: feet(0.7, 1270), s: 0.7, t, flip: true, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -0.8 });
        FX.vignette(0.6);
      } });
    cue(st, 'alarm', { dur: 1.8 }); cue(st + 0.5, 'thud', { gain: 0.8 }); cue(st + 1.4, 'thud', { gain: 0.6 });
  }
  // 17 · he froze: the sorrow had become verse (words orbit his head)
  {
    const st = cut(9);
    add({ id: 'S17', at: st, punch: 0.12, zoom: 0.2, cam: [540, 760], note: 'Valmiki frozen, wide-eyed, glowing verse words orbit his head',
      draw(lt, d, t) {
        indigo('#1A1038', '#4A3A7A', '#FFD36B', 540, 700);
        FX.sparkles(540, 700, 450, lt, 18);
        K.hero(K.VALMIKI, { x: 540, y: 1490, s: 1.55, t: 0, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.1 });
        const words = ['मा', 'निषाद', 'प्रतिष्ठां', 'त्वम्', 'अगमः'];
        words.forEach((w, i) => { const a = lt * 1.3 + i * TAU / 5, x = 540 + Math.cos(a) * 380, y = 640 + Math.sin(a) * 110 - (i % 2) * 40; FX.glowText(w, x, y, 44 + Math.sin(a) * 6, '#FFE08A', eob(seg(lt, 0.2 + i * 0.12, 0.45 + i * 0.12)) * (0.6 + 0.4 * Math.sin(a + 1.5) ** 2)); });
      } });
    cue(st, 'whoosh'); cue(st + 0.15, 'sparkle', { dur: 1.8 });
  }
  // 18 · SHOKA becomes SHLOKA (typographic transformation)
  {
    const st = cut(10), bc = Wd('बन', 10) - st, sh = Wd('श्लोक', 10) - st, po = Wd('कविता', 10) - st;
    add({ id: 'S18', at: st, punch: 0.06, zoom: 0.18, cam: [540, 780], note: 'SHOKA (grief, blue shaking) turns into SHLOKA (gold burst)',
      draw(lt, d, t) {
        indigo('#10102E', '#2A2A62', '#6FA8FF', 540, 640);
        const turn = eio(seg(lt, sh - 0.1, sh + 0.25));
        if (turn > 0) { ctx.globalAlpha = turn; FX.glow(540, 900, 720, '#FFD36B', 0.5); rays(t, '#FFE08A', 0.18, 540, 900); ctx.globalAlpha = 1; FX.sparkles(540, 900, 420, lt, 26); }
        const sx = Math.sin(lt * 40) * 6 * (1 - turn);
        bigText('शोक', 540 + sx, 520, 170, '#7FB0FF', -0.03, eob(seg(lt, 0.05, 0.3)));
        FX.pill('दुख', 540, 650, 44, '#2F4A8A', '#FFFFFF', eob(seg(lt, 0.3, 0.5)));
        if (lt > bc) { ctx.save(); ctx.strokeStyle = '#FFE08A'; ctx.lineWidth = 16; ctx.lineCap = 'round'; const a = eo(seg(lt, bc, bc + 0.25)); ctx.beginPath(); ctx.moveTo(540, 720); ctx.lineTo(540, 720 + 120 * a); ctx.moveTo(500, 770 + 80 * a); ctx.lineTo(540, 840 + 50 * a); ctx.lineTo(580, 770 + 80 * a); ctx.stroke(); ctx.restore(); }
        FX.glowText('श्लोक', 540, 1000, 170, '#FFE08A', eob(seg(lt, sh, sh + 0.25)), 0.03);
        FX.pill('कविता', 540, 1130, 44, '#E8742C', '#FFFFFF', eob(seg(lt, po, po + 0.2)));
        FX.flash('#FFE08A', 0.5 * clamp(1 - (lt - sh) * 5) * (lt > sh ? 1 : 0));
      } });
    cue(st, 'whoosh'); cue(st + sh, 'slam', { gain: 0.8 }); cue(st + sh, 'sparkle', { dur: 1.6 });
  }
  // 19 · Brahma appears in a column of light
  {
    const st = cut(11), ap = 0.25;
    add({ id: 'S19', at: st, punch: 0.3, shake: (lt) => 14 * Math.max(0, 1 - lt * 1.6), zoom: 0.1, cam: [540, 800], note: 'column of golden light, Brahma appears with three extra faces, shock lines',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hut: false });
        const k = eob(seg(lt, ap, ap + 0.5));
        ctx.save(); ctx.globalAlpha = 0.5 * k; const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#FFF1B8'); g.addColorStop(1, 'rgba(255,241,184,0)'); ctx.fillStyle = g; ctx.fillRect(540 - 260 * k, -300, 520 * k, 1600); ctx.restore();
        FX.glow(540, 700, 700, '#FFE08A', 0.5 * k);
        K.hero(K.BRAHMA, { x: 540, y: lerp(feet(0.95, 1180), feet(0.95, 1280), eo(seg(lt, ap, ap + 0.6))), s: 0.95 * (0.6 + 0.4 * k), t, heads: k, armR: ARM.bless, holdL: (x, y) => K.lotus(x, y + 30, 0.6), mouth: 'smile', look: 0 });
        FX.shockLines(540, 700, 480, clamp((lt - ap) * 4) * (1 - clamp((lt - 0.8) * 2)), '#FFE08A');
        FX.sparkles(540, 760, 400, lt, 20);
        FX.pill('सृष्टिकर्ता ब्रह्मा', 540, 1180, 42, '#E8742C', '#FFFFFF', eob(seg(lt, 1.0, 1.25)));
        FX.flash('#FFFFFF', 0.7 * (1 - clamp(lt * 5)));
      } });
    cue(st, 'slam', { gain: 0.8 }); cue(st + 0.15, 'sparkle', { dur: 2 });
  }
  // 20 · "That rhythm was my gift": Brahma bust, a ball of light in his palm
  {
    const st = cut(12), gf = Wd('वरदान', 12) - st;
    add({ id: 'S20', at: st, punch: 0.1, zoom: 0.2, cam: [540, 760], note: 'Brahma bust speaks; glowing light rests in his open palm on "gift"',
      draw(lt, d, t) {
        indigo('#2A1A5A', '#C8822E', '#FFE08A', 540, 760); rays(t, '#FFF1B8', 0.14, 540, 780);
        K.hero(K.BRAHMA, { x: 540, y: 1430, s: 1.32, t, armR: [1.25, 0.9], mouth: lt > gf ? 'smile' : 'flat', eyes: 'n', look: 0.2 });
        const k = eob(seg(lt, gf, gf + 0.3)); FX.glow(790, 960, 150 * k, '#FFFFFF', 0.9); FX.sparkles(790, 940, 130, lt, 8);
      } });
    cue(st, 'whoosh'); cue(st + gf, 'sparkle', { dur: 1.4 });
  }
  // 21 · "Use it to tell Ram's story": Valmiki bows, a vision of Ram in the sky
  {
    const st = at('इससे', 12);
    add({ id: 'S21', at: st, punch: 0.08, pan: [0, 40, 0, -30], cam: [540, 760], zoom: 0.14, note: 'Valmiki folds hands and bows, Brahma points to a glowing vision of Ram above',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dusk', hut: false });
        const v = eob(seg(lt, 0.3, 0.8)); ctx.save(); ctx.globalAlpha = 0.9 * v; FX.glow(540, 330, 330 * v, '#FFE08A', 0.8); ctx.restore();
        ctx.save(); ctx.globalAlpha = v; K.hero(K.RAM, { x: 540, y: 330 - K.FEET * 0.34 + 150, s: 0.34 * v, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1), mouth: 'smile', noQuiver: true }); ctx.restore();
        K.hero(K.BRAHMA, { x: 780, y: feet(0.88, 1270), s: 0.88, t, flip: true, armR: ARM.up, armL: [-0.3, -0.2], mouth: 'smile' });
        K.hero(K.VALMIKI, { x: 300, y: feet(0.88, 1270), s: 0.88, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.12 * eo(seg(lt, 0.2, 0.7)), eyes: 'closed', mouth: 'smile', look: 0.6 });
        FX.sparkles(540, 400, 260, lt, 14);
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'sparkle', { dur: 1.8 });
  }
  // 22 · as long as mountains stand
  {
    const st = cut(13);
    add({ id: 'S22', at: st, punch: 0.04, pan: [0, 120, 0, -60], cam: [540, 800], zoom: 0.1, note: 'tall snow mountains at sunrise, camera tilts up',
      draw(lt, d, t) {
        PL.sky(t, { scroll: lt * 30 }); FX.glow(780, 1050, 520, '#FFE8A0', 0.5);
        ctx.fillStyle = '#6A4A8A'; ctx.beginPath(); ctx.moveTo(-300, 1500); ctx.lineTo(140, 760); ctx.lineTo(380, 1060); ctx.lineTo(640, 560); ctx.lineTo(930, 1000); ctx.lineTo(1100, 820); ctx.lineTo(1500, 1500); ctx.fill();
        ctx.fillStyle = '#8F6CB0'; ctx.beginPath(); ctx.moveTo(-300, 1500); ctx.lineTo(0, 980); ctx.lineTo(260, 1200); ctx.lineTo(520, 900); ctx.lineTo(800, 1220); ctx.lineTo(1100, 1000); ctx.lineTo(1500, 1500); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(640, 560); ctx.lineTo(560, 690); ctx.lineTo(620, 670); ctx.lineTo(660, 740); ctx.lineTo(700, 660); ctx.lineTo(740, 700); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(140, 760); ctx.lineTo(80, 860); ctx.lineTo(140, 840); ctx.lineTo(200, 880); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#4A2E6A'; ctx.fillRect(-300, 1180, 1900, 800);
      } });
    cue(st, 'whoosh', { gain: 0.6 });
  }
  // 23 · and rivers flow: the river runs, verses ride the current
  {
    const st = at('और', 13);
    add({ id: 'S23', at: st, punch: 0.05, pan: [-120, 0, 120, 0], cam: [540, 800], zoom: 0.1, note: 'river flowing, glowing verse words drift along the current',
      draw(lt, d, t) {
        PL.hermitage(t * 3, { mood: 'day', hut: false, sunX: 540, sunY: 360 });
        const ws = ['मा निषाद', 'शोक', 'श्लोक', 'रामायण'];
        ws.forEach((w, i) => { const x = ((i * 330 - lt * 260) % 1400 + 1400) % 1400 - 160; FX.glowText(w, x, 1010 + (i % 2) * 70, 52, '#FFE08A', 1); });
        FX.sparkles(540, 1000, 520, lt, 20);
      } });
    cue(st, 'slide', { dur: 2.2, gain: 0.5 });
  }
  // 24 · twenty four thousand verses: a counter and flying palm-leaf pages
  {
    const st = cut(14), tw = Wd('चौबीस', 14) - st;
    add({ id: 'S24', at: st, punch: 0.08, pan: [20, 0, -20, 0], cam: [540, 800], zoom: 0.12, note: 'Valmiki writes at dawn; counter runs up to 24,000, pages fly',
      draw(lt, d, t) {
        PL.hermitage(t, { mood: 'dawn', hutX: 840, hutS: 0.55 });
        K.hero(K.VALMIKI, { x: 300, y: feet(0.95, 1270), s: 0.95, t, armR: [1.2 + Math.sin(lt * 10) * 0.12, 0.5], armL: [-0.6, -1.0], eyes: 'n', mouth: 'smile', look: 0.6, holdR: (x, y) => { ctx.save(); ctx.translate(x + 20, y); ctx.rotate(-0.3); ctx.fillStyle = '#E8D5A0'; ctx.fillRect(-70, -26, 140, 52); ctx.strokeStyle = '#8A5A2B'; ctx.lineWidth = 4; ctx.strokeRect(-70, -26, 140, 52); ctx.restore(); } });
        for (let i = 0; i < 10; i++) { const ph = (lt * 0.7 + i / 10) % 1, x = 420 + ph * 600 + Math.sin(ph * 9 + i) * 40, y = 760 - ph * 380 + Math.sin(i) * 80; ctx.save(); ctx.translate(x, y); ctx.rotate(ph * 4 + i); ctx.globalAlpha = Math.sin(ph * Math.PI); ctx.fillStyle = '#F2E2B0'; ctx.fillRect(-40, -14, 80, 28); ctx.strokeStyle = '#B8924E'; ctx.lineWidth = 3; ctx.strokeRect(-40, -14, 80, 28); ctx.restore(); }
        const n = Math.round(24000 * eo(seg(lt, tw - 0.2, d - 0.2)));
        FX.glowText(n.toLocaleString(), 640, 330, 130, '#FFE08A', eob(seg(lt, tw - 0.3, tw)));
        FX.pill('श्लोक', 640, 440, 40, '#E8742C', '#FFFFFF', eob(seg(lt, tw + 0.1, tw + 0.3)));
      } });
    cue(st, 'whoosh'); cue(st + tw, 'sparkle', { dur: 2 });
  }
  // 25 · his story begins: a glowing page, ink turns red
  {
    const st = cut(15), dm = Wd('राक्षस', 15) - st;
    add({ id: 'S25', at: st, punch: 0.08, zoom: 0.24, cam: [540, 700], note: 'close on a glowing palm-leaf page, a red stain spreads at "demon"',
      draw(lt, d, t) {
        indigo('#14102A', '#3A2A52', '#FFD36B', 540, 640);
        ctx.save(); ctx.translate(540, 640); ctx.rotate(-0.03);
        ctx.fillStyle = '#F2E2B0'; ctx.beginPath(); ctx.roundRect(-380, -330, 760, 660, 24); ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#8A5A2B'; ctx.stroke();
        for (let i = 0; i < 7; i++) { ctx.strokeStyle = '#6B4A22'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-320, -240 + i * 80); ctx.lineTo(-320 + 640 * eo(seg(lt, i * 0.1, 0.5 + i * 0.1)), -240 + i * 80); ctx.stroke(); }
        const r = eo(seg(lt, dm - 0.1, dm + 0.9)); if (r > 0) { ctx.globalAlpha = 0.8; FX.glow(60, 20, 700 * r, '#8E1E2E', 0.9); ctx.globalAlpha = 1; }
        ctx.restore();
        FX.sparkles(540, 640, 450, lt, 14);
      } });
    cue(st, 'whoosh'); cue(st + dm, 'alarm', { dur: 1.6, gain: 0.6 });
  }
  // 26 · a demon no god could kill: ten-headed silhouette rises
  {
    const st = at('राक्षस', 15);
    add({ id: 'S26', at: st, punch: 0.2, shake: (lt) => 6 + lt * 4, zoom: 0.14, cam: [540, 760], note: 'red sky, Ravan silhouette rises, ten pairs of red eyes light up',
      draw(lt, d, t) {
        PL.redSky(t);
        const u = eo(seg(lt, 0.0, 1.0)), y = lerp(1560, 1290, u);
        FX.silhouette(() => K.hero(K.RAVAN, { x: 540, y, s: 1.15, t, heads: 1, armR: ARM.hip, armL: [-0.6, -2.0] }), '#0B0612', 1);
        ravanEyes(540, y, 1.15, 1, clamp((lt - 0.7) * 3));
        FX.vignette(0.5);
      } });
    cue(st, 'whoosh'); cue(st + 0.5, 'thud'); cue(st + 0.8, 'alarm', { dur: 1.6 });
  }
  // 27 · who was he? PART 2 (cliffhanger)
  {
    const st = cut(16), two = Wd('फ़ॉलो', 16) - st, pr = Wd('कौन', 16) - st;
    add({ id: 'S27', at: st, punch: 0.1, zoom: 0.2, cam: [540, 760], pan: [0, 0, 0, -30], note: 'ten red eyes in the dark, PART 2 card + FOLLOW pill',
      draw(lt, d, t) {
        FX.flash('#0B0612', 1); PL.redSky(t); FX.flash('#000000', 0.55);
        FX.silhouette(() => K.hero(K.RAVAN, { x: 540, y: 1290, s: 1.15, t, heads: 1, armR: ARM.hip, armL: [-0.6, -2.0] }), '#05030A', 1);
        ravanEyes(540, 1290, 1.15, 1, 0.8 + 0.2 * Math.sin(t * 9));
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('वो कौन था?', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('अगले भाग के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, two + 0.3, two + 0.5))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + two, 'thud');
  }
  return { shots: S, cues: CUES };
}
