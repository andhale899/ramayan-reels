// HINDI copy of ../ep11-bow-breaks/shots.js (anchors + on-screen text in Hindi). EP 11: THE BOW BREAKS AND FOUR WEDDINGS. One shot per cut, placed on the narration words.
// Look: wedding red + gold, shockwave rings, falling marigold petals, a giant iron-grey bow that snaps, four couples in one frame.
// Local props: giantBow, ring, petals, bolt, faller, king palettes, mandap.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// Shiva bow: iron-grey with gold bands, drawn horizontal (tips at x +-330). pull 0..1 bends it, u 0..1 = snapped in the middle and flying apart.
function giantBow(x, y, s = 1, rot = 0, { pull = 0, u = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
  const d = 60 + pull * 70, pt = (t) => [(1 - t) * (1 - t) * -330 + t * t * 330, 2 * (1 - t) * t * 2 * d];
  for (const sd of [-1, 1]) {
    ctx.save();
    if (u > 0) { ctx.translate(sd * u * 170, u * 120 + u * u * 80); ctx.translate(0, d); ctx.rotate(sd * u * 0.7); ctx.translate(0, -d); }
    for (const [w, col] of [[30, '#3A3E48'], [10, '#C9A12A']]) {
      ctx.beginPath(); for (let i = 0; i <= 12; i++) { const [px, py] = pt(sd < 0 ? i / 24 : 0.5 + i / 24); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
      ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
    }
    const [tx, ty] = pt(sd < 0 ? 0 : 1); ctx.beginPath(); ctx.arc(tx, ty, 20, 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill();
    const [mx, my] = pt(0.5); ctx.beginPath(); ctx.arc(mx, my, 16, 0, TAU); ctx.fillStyle = '#E8742C'; ctx.globalAlpha = u > 0 ? 1 : 0; ctx.fill(); ctx.globalAlpha = 1;
    ctx.restore();
  }
  if (u < 0.05) { ctx.beginPath(); ctx.moveTo(-330, 0); ctx.quadraticCurveTo(0, -pull * 170, 330, 0); ctx.lineWidth = 6; ctx.strokeStyle = '#F4EDE0'; ctx.stroke(); }
  else { ctx.globalAlpha = clamp(1 - u * 1.4); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 330, 0); ctx.bezierCurveTo(sd * 250, -90 * u * 3, sd * 160, 70, sd * 90, 20 - u * 80); ctx.lineWidth = 6; ctx.strokeStyle = '#F4EDE0'; ctx.stroke(); } ctx.globalAlpha = 1; }
  ctx.restore();
}
// expanding shockwave ring, u 0..1
function ring(x, y, u, col = '#FFFFFF', r = 1100, w = 40) {
  if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = (1 - u) * 0.9; ctx.strokeStyle = col; ctx.lineWidth = w * (1 - u) + 6; ctx.beginPath(); ctx.arc(x, y, eo(u) * r, 0, TAU); ctx.stroke(); ctx.restore();
}
// falling marigold + rose petals across the frame
function petals(t, n = 40, a = 1) {
  ctx.save(); ctx.globalAlpha = a; const cols = ['#F2A01E', '#E8742C', '#C8283C', '#FFD43B'];
  for (let i = 0; i < n; i++) {
    const ph = (t * (0.18 + rnd(i) * 0.2) + rnd(i + 4)) % 1, x = rnd(i + 9) * 1200 - 60 + Math.sin(t * 2 + i) * 50, y = -80 + ph * 1500, r = 12 + rnd(i + 2) * 12;
    ctx.save(); ctx.translate(x, y); ctx.rotate(t * 2 + i); ctx.fillStyle = cols[i % 4]; ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.55, 0, 0, TAU); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
function bolt(x, y, a) {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.lineJoin = 'miter'; ctx.beginPath(); ctx.moveTo(x, y);
  [[-60, 130], [50, 250], [-80, 400], [40, 540], [-30, 700], [20, 860]].forEach(([dx, dy]) => ctx.lineTo(x + dx, y + dy));
  ctx.lineWidth = 34; ctx.strokeStyle = '#B9A8FF'; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#FFFFFF'; ctx.stroke(); ctx.restore();
}
// a person knocked flat: rotates about the feet. dir +-1, u 0..1 how far down
function faller(cfg, fx, fy, s, u, dir, o = {}) {
  ctx.save(); ctx.translate(fx, fy); ctx.rotate(dir * 1.45 * eob(clamp(u)) * 1);
  K.hero(cfg, { x: 0, y: -K.FEET * s, s, t: o.t || 0, armR: ARM.up, armL: [-2.4, -0.2], eyes: u > 0.6 ? 'closed' : 'wide', mouth: 'o', noQuiver: true, look: 0 });
  ctx.restore();
}
const KINGS = [
  { ...K.DASHARATHA, lower: '#2B6A9A', lowerDark: '#1E4E74', stole: '#E8742C', stoleDark: '#BF5A1C', hairCol: '#2A2020', beard: '#3A2E2A', mustache: '#3A2E2A', brow: '#2A2020', skin: '#C99070', shade: '#AA7454' },
  { ...K.DASHARATHA, lower: '#7A3A9A', lowerDark: '#582A70', stole: '#F2B632', stoleDark: '#C9961A', hairCol: '#4A3A30', beard: '#5A4A40', mustache: '#5A4A40', skin: '#DDAA80', shade: '#BF8C62' },
  { ...K.DASHARATHA, lower: '#2F8A5A', lowerDark: '#1F6A42', stole: '#C8283C', stoleDark: '#931E2C', hairCol: '#1E1416', beard: '#2A2020', mustache: '#2A2020', skin: '#B88460', shade: '#9A6C4A' },
  { ...K.DASHARATHA, lower: '#C8283C', lowerDark: '#931E2C', stole: '#2B6A9A', stoleDark: '#1E4E74', hairCol: '#8A857C', beard: '#9A958C', mustache: '#9A958C', skin: '#E0B088', shade: '#C2926C' },
];
const hall = (t) => PL.ayodhyaCourt(t, { throne: false });
function mandap(t) {   // wedding canopy with a sacred fire, drawn behind couples; fire at (540,1180)
  ctx.save(); ctx.fillStyle = '#7A1E2A'; ctx.fillRect(-400, -400, 1900, 2800);
  const g = ctx.createLinearGradient(0, 100, 0, 1300); g.addColorStop(0, '#9A2234'); g.addColorStop(1, '#F2D28A'); ctx.fillStyle = g; ctx.fillRect(-400, 100, 1900, 1300);
  for (const x of [90, 990]) { ctx.fillStyle = '#C98E1B'; ctx.fillRect(x - 26, 260, 52, 1040); for (let k = 0; k < 5; k++) { ctx.fillStyle = '#E8B84A'; ctx.fillRect(x - 36, 330 + k * 190, 72, 18); } }
  ctx.fillStyle = '#E8742C'; ctx.beginPath(); ctx.moveTo(30, 260); ctx.lineTo(1050, 260); ctx.lineTo(1050, 190); ctx.lineTo(540, 80); ctx.lineTo(30, 190); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#F2B632'; for (let k = 0; k < 11; k++) { ctx.beginPath(); ctx.moveTo(30 + k * 93, 260); ctx.lineTo(76 + k * 93, 340); ctx.lineTo(122 + k * 93, 260); ctx.fill(); }
  for (let k = 0; k < 9; k++) { const x = 130 + k * 100; ctx.fillStyle = k % 2 ? '#FFD43B' : '#E8742C'; ctx.beginPath(); ctx.arc(x, 380 + Math.sin(t * 2 + k) * 8, 22, 0, TAU); ctx.fill(); }
  ctx.fillStyle = '#B01E32'; ctx.fillRect(-400, 1290, 1900, 900); ctx.restore();
  FX.glow(540, 1180, 220, '#FFB84D', 0.5); FX.flames(540, 1250, 150, 190, t, 1);
}
function nameTag(text, x, y, col, k) { FX.pill(text, x, y, 40, col, '#FFFFFF', k); }
const RAMC = K.PRINCE_RAM, LAKC = K.PRINCE_LAKSHMAN;

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;

  // 1 · HOOK: Ram strains, bow bends tighter and tighter, shaking
  {
    const sd = Wd('आवाज़', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.1, zoom: 0.25, cam: [540, 800], shake: (lt) => 4 + lt * 6, note: 'HOOK: Ram close-up drawing the giant bow, string taut, rumble builds',
      draw(lt, d, t) {
        hall(t); FX.flash('#4A0A1A', 0.3); FX.vignette(0.5);
        const p = eio(clamp(lt / Math.max(0.5, sd)));
        K.hero(RAMC, { x: 460, y: 1500, s: 1.5, t, armR: ARM.draw, armL: [-1.4, 0.1], eyes: 'n', mouth: 'flat', brow: -0.5, look: 0.5, holdR: (x, y) => giantBow(x + 80, y, 0.75, 0.0, { pull: 0.3 + p * 0.7 }) });
        FX.glow(540, 760, 500, '#FFE08A', 0.2 * p);
      } });
    cue(0.05, 'heartbeat'); cue(sd - 0.3, 'tock');
  }
  // 2 · ...the sound knocked people to the ground: shockwave, kings tumble
  {
    const st = at('आवाज़', 0), kn = Wd('गिर', 0) - st;
    add({ id: 'S02', at: st, punch: 0.3, zoom: 0.14, cam: [540, 820], shake: (lt) => 26 * Math.max(0, 1 - lt * 1.6), note: 'shockwave ring from the centre; four kings tumble backwards, petals burst',
      draw(lt, d, t) {
        hall(t); FX.glow(540, 700, 700, '#FFE08A', 0.35);
        const u = clamp((lt - 0.05) / 0.9);
        [[200, 0.62, 1], [880, 0.62, -1], [90, 0.5, 1], [990, 0.5, -1]].forEach(([x, s, dir], i) => faller(KINGS[i], x, 1260 + (i > 1 ? -20 : 0), s, clamp((lt - 0.15 - i * 0.08) / 0.5), dir, { t }));
        ring(540, 700, clamp(lt / 0.9), '#FFFFFF'); ring(540, 700, clamp((lt - 0.2) / 0.9), '#FFE08A');
        FX.shockLines(540, 700, 520, clamp(1 - lt * 1.4), '#FFE08A'); petals(t, 26, clamp(lt * 2));
        FX.flash('#FFFFFF', 0.7 * clamp(1 - lt * 5));
      } });
    cue(st, 'slam'); cue(st + 0.1, 'thud'); cue(st + kn, 'whoosh', { gain: 0.6 });
  }
  // 3 · five thousand men had pulled it in (big number)
  {
    const st = cut(1), fv = Wd('पाँच', 1) - st;
    add({ id: 'S03', at: st, punch: 0.12, zoom: 0.12, pan: [-60, 0, 60, 0], cam: [540, 840], note: 'giant iron bow on a wheeled chest, rows of tiny men straining on ropes, huge 5,000',
      draw(lt, d, t) {
        hall(t); FX.flash('#2A2A30', 0.25);
        ctx.fillStyle = '#4A4F5A'; ctx.fillRect(100, 1130, 880, 90); ctx.fillStyle = '#C9A12A'; ctx.fillRect(100, 1130, 880, 18);
        for (const x of [220, 540, 860]) { ctx.beginPath(); ctx.arc(x, 1250, 62, 0, TAU); ctx.fillStyle = '#2A2A30'; ctx.fill(); ctx.beginPath(); ctx.arc(x, 1250, 22, 0, TAU); ctx.fillStyle = '#C9A12A'; ctx.fill(); }
        giantBow(540, 1070, 1.45, 0, { pull: 0 });
        for (let i = 0; i < 9; i++) K.hero(KINGS[i % 4], { x: 90 + i * 112, y: feet(0.34, 1290), s: 0.34, t, walk: lt * 4 + i, armR: ARM.reach, armL: [1.0, 0.3], noQuiver: true, mouth: 'frown', eyes: 'n', look: 0.3 });
        bigText('पाँच हज़ार', 540, 480, 130, '#FFD43B', -0.05, eob(seg(lt, fv, fv + 0.25)));
        FX.pill('आदमी इसे खींचने में', 540, 690, 48, '#B8323E', '#FFFFFF', eob(seg(lt, fv + 0.2, fv + 0.45)));
      } });
    cue(st, 'thud'); cue(st + fv, 'slam', { gain: 0.8 });
  }
  // 4 · Ram lifted it like a toy
  {
    const st = cut(2), tj = Wd('खिलौने', 2) - st;
    add({ id: 'S04', at: st, punch: 0.15, zoom: 0.14, cam: [540, 780], note: 'Ram steps forward and lifts the giant bow overhead with one hand; kings stare with wide eyes',
      draw(lt, d, t) {
        hall(t); FX.glow(540, 700, 600, '#FFE08A', 0.3);
        K.hero(KINGS[0], { x: 160, y: feet(0.6, 1280), s: 0.6, t, armR: ARM.chest, eyes: 'wide', mouth: 'o', noQuiver: true });
        K.hero(KINGS[2], { x: 920, y: feet(0.6, 1280), s: 0.6, t, flip: true, armR: ARM.chest, eyes: 'wide', mouth: 'o', noQuiver: true });
        const u = eo(seg(lt, 0.1, 1.0));
        K.hero(RAMC, { x: 540, y: feet(0.95, 1300), s: 0.95, t, armR: armMix([0.4, 0.2], ARM.up, u), armL: ARM.down, eyes: 'n', mouth: 'smile', look: 0.2, holdR: (x, y) => giantBow(x, y - 20, 0.7, 0.0, {}) });
        FX.pill('एक हाथ से', 540, 330, 56, '#2F6EC4', '#FFFFFF', eob(seg(lt, tj - 0.2, tj + 0.05))); FX.sparkles(540, 700, 380, lt, 14);
      } });
    cue(st, 'whoosh'); cue(st + 1.0, 'thud', { gain: 0.8 }); cue(st + tj, 'pop');
  }
  // 5 · He strung it
  {
    const st = cut(3);
    add({ id: 'S05', at: st, punch: 0.12, zoom: 0.2, cam: [540, 880], shake: () => 3, note: 'close on the bow tip pinned under Ram foot, hand loops the string over the tip, gold glint',
      draw(lt, d, t) {
        hall(t); FX.vignette(0.4);
        const u = eo(seg(lt, 0.1, 1.2));
        giantBow(540, 1000, 1.5, 0, { pull: u * 0.4 });
        K.hero(RAMC, { x: 330, y: 1500, s: 1.3, t, armR: [1.2 + u * 0.3, 0.9], armL: ARM.point, eyes: 'n', mouth: 'flat', brow: -0.4, look: 0.7 });
        FX.sparkles(850, 1000, 160, lt * 2, 10);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 1.2, 'tock');
  }
  // 6 · He pulled: bow bends to the limit, white flicker
  {
    const st = at('खींचा', 3);
    add({ id: 'S06', at: st, punch: 0.25, zoom: 0.3, cam: [540, 820], shake: (lt) => 6 + lt * 22, note: 'extreme close-up of the bow bending past limit, cracks of light, world goes quiet then trembles',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.flash('#000000', 0.45);
        const p = eio(clamp(lt / d));
        giantBow(540, 900, 2.0, 0, { pull: 0.6 + p * 0.8 });
        FX.glow(540, 900, 260 + p * 300, '#FFFFFF', 0.25 + p * 0.45); FX.shockLines(540, 900, 560, p * 0.8, '#FFFFFF');
      } });
    cue(st, 'heartbeat'); cue(st + 0.3, 'tock');
  }
  // 7 · CRACK!
  {
    const st = at('कड़ाक', 4);
    add({ id: 'S07', at: st, punch: 0.4, zoom: 0.1, cam: [540, 840], shake: (lt) => 34 * Math.max(0, 1 - lt * 1.4), note: 'white flash, bow snaps in two and flies apart, shards, CRACK text',
      draw(lt, d, t) {
        hall(t); FX.flash('#201028', 0.55); const u = clamp(lt / 0.7);
        giantBow(540, 880, 1.4, 0, { pull: 0.4 * (1 - u), u });
        FX.shards(540, 900, clamp(lt / 1.0), '#FFE08A', 22, 640); ring(540, 900, clamp(lt / 0.9), '#FFFFFF');
        FX.glowText('कड़ाक!', 540, 420, 200, '#FFD43B', eob(seg(lt, 0.05, 0.28)), -0.05);
        FX.flash('#FFFFFF', 0.9 * clamp(1 - lt * 6));
      } });
    cue(st, 'slam', { gain: 1 }); cue(st + 0.05, 'thud');
  }
  // 8 · a roar like thunder
  {
    const st = at('गड़गड़ाहट', 4);
    add({ id: 'S08', at: st, punch: 0.25, zoom: 0.14, cam: [540, 760], shake: (lt) => 20 * Math.max(0, 1 - lt * 1.2), note: 'storm sky over the palace, lightning bolt, sound rings roll outward',
      draw(lt, d, t) {
        const g = ctx.createLinearGradient(0, -300, 0, 1400); g.addColorStop(0, '#1A1038'); g.addColorStop(1, '#6A4A6A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        FX.smoke(300, 300, 400, 1, '#2A1840', 0.8); FX.smoke(800, 250, 400, 1, '#2A1840', 0.8);
        bolt(560, 150, clamp(1 - lt * 2.2) + 0.5 * (Math.sin(lt * 40) > 0.6 ? 1 : 0) * clamp(1 - lt));
        PL.ayodhya(t, {}); FX.flash('#201040', 0.6);
        ring(540, 1000, clamp(lt / 1.2), '#FFFFFF'); ring(540, 1000, clamp((lt - 0.25) / 1.2), '#B9A8FF'); FX.rings(540, 1000, lt, '#FFFFFF', 3, -Math.PI / 2);
        FX.flash('#B9A8FF', 0.5 * clamp(1 - lt * 4));
      } });
    cue(st, 'alarm', { dur: 1.2, gain: 0.5 }); cue(st + 0.1, 'thud', { gain: 0.9 });
  }
  // 9 · the hall fell flat
  {
    const st = cut(5), fl = Wd('गिर', 5) - st;
    add({ id: 'S09', at: st, punch: 0.1, zoom: 0.1, pan: [-40, 0, 40, 0], cam: [540, 840], note: 'wide hall: rows of kings and courtiers lying flat, dizzy sparkles and petals drifting down',
      draw(lt, d, t) {
        hall(t); FX.flash('#2A0A18', 0.2);
        const rows = [[130, 1130, 0.45, 1], [330, 1160, 0.45, -1], [540, 1120, 0.4, 1], [740, 1160, 0.45, -1], [950, 1130, 0.45, 1], [230, 1260, 0.6, -1], [850, 1260, 0.6, 1], [540, 1290, 0.65, 1]];
        rows.forEach(([x, y, s, dir], i) => faller(KINGS[i % 4], x, y, s, clamp((lt - 0.1 - i * 0.06) / 0.4), dir, { t }));
        FX.sparkles(540, 1100, 460, lt * 1.2, 16, '#FFFFFF', 0.8); petals(t, 22, 0.9);
        FX.pill('सब गिर पड़े', 540, 420, 54, '#B8323E', '#FFFFFF', eob(seg(lt, fl, fl + 0.2)));
      } });
    cue(st, 'thud'); cue(st + fl, 'thud', { gain: 0.7 });
  }
  // 10 · only four stood
  {
    const st = cut(6), ids = [['जनक', K.JANAKA, '#2F8A5A', 'जनक'], ['विश्वामित्र', K.VISHWAMITRA, '#C9561C', 'विश्वामित्र'], ['राम', RAMC, '#2F6EC4', 'राम'], ['लक्ष्मण', LAKC, '#E8742C', 'लक्ष्मण']];
    add({ id: 'S10', at: st, punch: 0.15, zoom: 0.1, cam: [540, 820], note: 'four figures standing in a row among fallen kings, name pills pop above them one by one',
      draw(lt, d, t) {
        hall(t); FX.flash('#2A0A18', 0.15);
        [[90, 0.34, 1], [990, 0.34, -1]].forEach(([x, s, dir], i) => faller(KINGS[i], x, 1295, s, 1, dir, { t }));
        ids.forEach(([w, c, col, name], i) => {
          const x = 150 + i * 260, k = Wd(w, 6) - st;
          K.hero(c, { x, y: feet(0.66, 1290), s: 0.66, t, armR: i === 1 ? ARM.bless : ARM.down, armL: ARM.down, eyes: 'n', mouth: 'smile', look: i < 2 ? 0.4 : -0.4, flip: i > 1, noQuiver: true });
          nameTag(name, x, 470 + (i % 2) * 70, col, eob(seg(lt, k, k + 0.2)));
        });
        FX.glow(540, 800, 600, '#FFE08A', 0.2);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); ids.forEach(([w]) => cue(Wd(w, 6) - 0.05, 'pop', { gain: 0.6 }));
  }
  // 11 · Janaka wept with joy
  {
    const st = cut(7), pr = Wd('वचन', 7) - st;
    add({ id: 'S11', at: st, punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Janaka bust, hands folded, tears of joy, warm glow',
      draw(lt, d, t) {
        hall(t); FX.glow(540, 760, 700, '#FFE08A', 0.4);
        K.hero(K.JANAKA, { x: 540, y: 1500, s: 1.4, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'smile', look: 0.2, headTilt: 0.2 });
        for (let i = 0; i < 6; i++) { const ph = (lt * 0.9 + i / 6) % 1; ctx.beginPath(); ctx.arc(480 + (i % 2) * 120, 640 + ph * 220, 9, 0, TAU); ctx.fillStyle = 'rgba(160,220,255,' + (1 - ph) + ')'; ctx.fill(); }
        FX.sparkles(540, 760, 360, lt, 16); FX.pill('वचन पूरा', 540, 300, 56, '#2F8A5A', '#FFFFFF', eob(seg(lt, pr, pr + 0.2)));
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.6 }); cue(st + pr, 'pop');
  }
  // 12 · Sita is yours
  {
    const st = at('सीता', 7);
    add({ id: 'S12', at: st, punch: 0.15, zoom: 0.2, cam: [540, 800], note: 'Sita in her red-gold bridal saree steps into golden light, shy smile; Ram looks across',
      draw(lt, d, t) {
        hall(t); FX.glow(540, 760, 800, '#FFE08A', 0.55); FX.vignette(0.3);
        K.hero(K.BRIDE_SITA, { x: 340, y: 1480, s: 1.3, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.6 });
        K.hero(RAMC, { x: 800, y: 1450, s: 1.1, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.7 });
        FX.pill('सीता', 340, 330, 60, '#C8202E', '#FFFFFF', eob(seg(lt, 0.15, 0.4))); FX.sparkles(540, 760, 460, lt, 20); petals(t, 14, 0.8);
      } });
    cue(st, 'sparkle', { dur: 1.8 }); cue(st + 0.1, 'pop');
  }
  // 13 · riders raced to Ayodhya
  {
    const st = cut(8);
    add({ id: 'S13', at: st, punch: 0.1, zoom: 0.1, cam: [540, 860], shake: () => 4, note: 'two messengers sprinting along the road toward Ayodhya domes, speed streaks, dust',
      draw(lt, d, t) {
        PL.ayodhya(t * 2, {}); FX.streaks(t, 1, 0.45, '#FFFFFF', 10);
        const u = eio(seg(lt, 0, d));
        const hs = { ...K.HUNTER, band: '#C8283C', quiver: false };
        K.hero(hs, { x: lerp(60, 520, u), y: feet(0.6, 1290), s: 0.6, t, run: true, walk: lt * 14, armR: [0.9, 0.5], armL: [-0.9, -0.4], eyes: 'n', mouth: 'o', look: 0.5, noQuiver: true });
        K.hero(hs, { x: lerp(-120, 330, u), y: feet(0.52, 1290), s: 0.52, t, run: true, walk: lt * 14 + 1.5, armR: [0.9, 0.5], armL: [-0.9, -0.4], eyes: 'n', mouth: 'o', look: 0.5, noQuiver: true });
        FX.glowText('अयोध्या', 560, 420, 110, '#FFD43B', eob(seg(lt, 0.4, 0.7)), -0.03);
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'zip', { gain: 0.6 }); cue(st + 1.3, 'zip', { gain: 0.6 });
  }
  // 14 · Dasharatha arrives with Bharat and Shatrughna
  {
    const st = cut(9), bh = Wd('भरत', 9) - st, sh = Wd('शत्रुघ्न', 9) - st;
    add({ id: 'S14', at: st, punch: 0.08, zoom: 0.12, pan: [30, 0, -30, 0], cam: [540, 820], note: 'Dasharatha strides in flanked by Bharat (green) and Shatrughna (purple), joyful reunion with Ram offscreen',
      draw(lt, d, t) {
        hall(t); FX.glow(540, 760, 700, '#FFE08A', 0.3);
        const u = eo(seg(lt, 0, 1.2));
        K.hero(K.BHARAT, { x: lerp(-60, 210, u), y: feet(0.72, 1295), s: 0.72, t, walk: lt * 8, armR: ARM.down, mouth: 'smile', look: 0.6, noQuiver: true });
        K.hero(K.SHATRUGHNA, { x: lerp(1140, 870, u), y: feet(0.72, 1295), s: 0.72, t, flip: true, walk: lt * 8 + 1, armR: ARM.down, mouth: 'smile', look: 0.6, noQuiver: true });
        K.hero(K.DASHARATHA, { x: 540, y: feet(0.95, 1305), s: 0.95, t, armR: ARM.bless, armL: [-1.4, 0.2], mouth: 'smile', eyes: 'n', look: 0.2 });
        nameTag('भरत', 210, 540, '#2F8A5A', eob(seg(lt, bh, bh + 0.2))); nameTag('शत्रुघ्न', 870, 540, '#7A3A9A', eob(seg(lt, sh, sh + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + bh, 'pop', { gain: 0.6 }); cue(st + sh, 'pop', { gain: 0.6 });
  }
  // 15 · Janaka three other daughters
  {
    const st = cut(10), th = Wd('तीन', 10) - st;
    add({ id: 'S15', at: st, punch: 0.1, zoom: 0.1, cam: [540, 820], note: 'Janaka gestures with open hand; three young women glide in with glow: Urmila orange, Mandavi green, Shrutakirti purple',
      draw(lt, d, t) {
        hall(t); FX.glow(540, 760, 800, '#FFE08A', 0.35);
        K.hero(K.JANAKA, { x: 540, y: feet(0.95, 1300), s: 0.95, t, armR: [1.3, 0.8], armL: [-1.3, -0.8], mouth: 'smile', eyes: 'n', look: 0.2 });
        [[K.URMILA, 160, '#E8742C', 'उर्मिला'], [K.MANDAVI, 360, '#2F8A5A', 'मांडवी'], [K.SHRUTAKIRTI, 920, '#7A3A9A', 'श्रुतकीर्ति']].forEach(([c, x, col], i) => {
          const k = eob(seg(lt, th + i * 0.3, th + i * 0.3 + 0.3));
          if (k > 0) { ctx.save(); ctx.globalAlpha = clamp(k); K.hero(c, { x: i === 1 ? 800 : x, y: feet(0.7, 1295), s: 0.7, t, flip: i > 0, armR: ARM.chest, mouth: 'smile', eyes: 'n', look: 0.5 });
 ctx.restore(); FX.sparkles(i === 1 ? 800 : x, 900, 160, lt, 8, '#FFE08A', k); }
        });
        FX.pill('तीन और बेटियाँ', 540, 380, 54, '#9B2C6E', '#FFFFFF', eob(seg(lt, th, th + 0.25)));
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.6 }); cue(st + th, 'pop'); cue(st + th + 0.3, 'pop', { gain: 0.6 }); cue(st + th + 0.6, 'pop', { gain: 0.6 });
  }
  // couple shot helper: groom + bride, joined hands, fire behind, petals, pill
  const couple = (id, st, groom, bride, gname, pillText, col, o = {}) => {
    add({ id, at: st, punch: 0.12, zoom: 0.18, cam: [540, 820], pan: o.pan || [20, 0, -20, 0], note: `${gname} wedding: couple side by side before the sacred fire, petals falling, pill ${pillText}`,
      draw(lt, d, t) {
        mandap(t); FX.glow(540, 800, 650, col, 0.25);
        K.hero(groom, { x: 330, y: feet(1.0, 1290), s: 1.0, t, armR: ARM.beg, armL: [-0.3, -0.3], eyes: 'n', mouth: 'smile', look: 0.6, noQuiver: true });
        K.hero(bride, { x: 760, y: feet(0.92, 1290), s: 0.92, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.6 });
        FX.pill(pillText, 540, 380, 58, col, '#FFFFFF', eob(seg(lt, 0.15, 0.4))); FX.sparkles(540, 800, 420, lt, 16); petals(t, 30, 1);
      } });
  };
  // 16 · Sita for Ram
  { const st = cut(11); couple('S16', st, RAMC, K.BRIDE_SITA, 'Sita-Ram', 'सीता + राम', '#C8202E'); cue(st, 'sparkle', { dur: 2, gain: 0.6 }); cue(st + 0.2, 'pop'); }
  // 17 · Urmila for Lakshman
  { const st = at('उर्मिला', 11); couple('S17', st, LAKC, K.URMILA, 'Urmila-Lakshman', 'उर्मिला + लक्ष्मण', '#E8742C', { pan: [-20, 0, 20, 0] }); cue(st, 'pop'); cue(st + 0.1, 'sparkle', { dur: 1.4, gain: 0.5 }); }
  // 18 · Mandavi for Bharat
  { const st = cut(12); couple('S18', st, K.BHARAT, K.MANDAVI, 'Mandavi-Bharat', 'मांडवी + भरत', '#2F8A5A'); cue(st, 'pop'); cue(st + 0.1, 'sparkle', { dur: 1.4, gain: 0.5 }); }
  // 19 · Shrutakirti for Shatrughna
  { const st = at('श्रुतकीर्ति', 12); couple('S19', st, K.SHATRUGHNA, K.SHRUTAKIRTI, 'Shrutakirti-Shatrughna', 'श्रुतकीर्ति + शत्रुघ्न', '#7A3A9A', { pan: [-20, 0, 20, 0] }); cue(st, 'pop'); cue(st + 0.1, 'sparkle', { dur: 1.4, gain: 0.5 }); }
  // 20 · four couples, one wedding frame
  {
    const st = cut(13), fb = Wd('चार', 13) - st, fs = Wd('बहनें', 13) - st, wd = Wd('विवाह', 13) - st;
    add({ id: 'S20', at: st, punch: 0.15, zoom: 0.1, cam: [540, 800], note: 'all four couples in one frame around the sacred fire, golden ring pulses, petals pour down, ONE WEDDING pill',
      draw(lt, d, t) {
        mandap(t); FX.glow(540, 800, 800, '#FFE08A', 0.3);
        const pairs = [[RAMC, K.BRIDE_SITA, 140, 330], [LAKC, K.URMILA, 330, 520], [K.BHARAT, K.MANDAVI, 640, 780], [K.SHATRUGHNA, K.SHRUTAKIRTI, 830, 960]];
        pairs.forEach(([g, b, gx, bx], i) => { const k = eob(seg(lt, 0.1 + i * 0.25, 0.4 + i * 0.25)); ctx.save(); ctx.globalAlpha = clamp(k); K.hero(g, { x: i < 2 ? gx - 20 : gx - 40, y: feet(0.52, 1290), s: 0.52, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.6, noQuiver: true });
 K.hero(b, { x: i < 2 ? bx - 20 : bx - 40, y: feet(0.48, 1290), s: 0.48, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.6 }); ctx.restore(); });
        ring(540, 900, clamp((lt - wd) / 1.0), '#FFD43B', 900, 30); petals(t * 1.3, 44, 1); FX.sparkles(540, 780, 500, lt, 22);
        FX.pill('चार भाई', 300, 400, 50, '#2F6EC4', '#FFFFFF', eob(seg(lt, fb, fb + 0.2))); FX.pill('चार बहनें', 780, 400, 50, '#C8202E', '#FFFFFF', eob(seg(lt, fs, fs + 0.2)));
        FX.glowText('एक विवाह', 540, 560, 100, '#FFE08A', eob(seg(lt, wd, wd + 0.25)), 0);
      } });
    cue(st, 'sparkle', { dur: 2.4 }); cue(st + fb, 'pop'); cue(st + fs, 'pop'); cue(st + wd, 'slam', { gain: 0.6 });
  }
  // 21 · the sky turned black
  {
    const st = cut(14);
    add({ id: 'S21', at: st, punch: 0.15, zoom: 0.12, cam: [540, 780], shake: (lt) => (lt > 1 ? 4 : 0), note: 'wedding procession small on a road, sky drains from blue to black, cold wind, petals blown away',
      draw(lt, d, t) {
        const k = eio(seg(lt, 0.1, 1.5));
        PL.ayodhya(t, {});
        ctx.save(); ctx.globalAlpha = 0.85 * k; const g = ctx.createLinearGradient(0, -300, 0, 1400); g.addColorStop(0, '#0B0612'); g.addColorStop(1, '#3A2A4A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); ctx.restore();
        ctx.fillStyle = '#6A4A2A'; ctx.beginPath(); ctx.moveTo(480, 1000); ctx.lineTo(600, 1000); ctx.lineTo(1000, 1300); ctx.lineTo(80, 1300); ctx.fill();
        [[RAMC, 420], [K.BRIDE_SITA, 540], [LAKC, 660]].forEach(([c, x], i) => K.hero(c, { x, y: feet(0.34 + i * 0.0, 1180), s: 0.34, t, walk: lt * 3 + i, armR: ARM.down, eyes: 'n', mouth: 'flat', noQuiver: true, look: 0.2 }));
        FX.vignette(0.3 + 0.4 * k); petals(t * 2, 14, 1 - k);
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 1.0, 'heartbeat');
  }
  // 22 · axe-wielding sage blocks the road
  {
    const st = at('कुल्हाड़ी', 14), ax = Wd('कुल्हाड़ी', 14) - st;
    add({ id: 'S22', at: st, punch: 0.3, zoom: 0.22, cam: [540, 780], shake: (lt) => 6 + 14 * Math.max(0, 1 - lt * 2), note: 'Parashurama looms low-angle on the dark road, axe on shoulder with a glint, eyes blazing',
      draw(lt, d, t) {
        ctx.fillStyle = '#0B0612'; ctx.fillRect(-400, -400, 1900, 2800); const g = ctx.createRadialGradient(540, 700, 80, 540, 700, 800); g.addColorStop(0, '#5A2A3A'); g.addColorStop(1, '#0B0612'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
        bolt(250, 100, 0.8 * clamp(1 - lt * 2.5));
        const u = eo(seg(lt, 0, 0.5));
        K.hero(K.PARASHURAMA, { x: 540, y: 1500 + (1 - u) * 90, s: lerp(1.2, 1.55, u), t, armR: ARM.up, armL: ARM.down, eyes: 'angry', mouth: 'flat', brow: -1, look: 0.1, holdR: (x, y) => { ctx.save(); ctx.translate(x + 30, y - 40); ctx.rotate(0.35); ctx.fillStyle = '#6A4A2A'; ctx.fillRect(-9, -90, 18, 520); ctx.beginPath(); ctx.moveTo(9, -90); ctx.lineTo(150, -150); ctx.lineTo(150, 10); ctx.lineTo(9, -30); ctx.closePath(); ctx.fillStyle = '#C8D0DC'; ctx.fill(); ctx.restore(); FX.sparkles(x + 130, y - 110, 70, lt * 2, 6, '#FFFFFF'); } });
        FX.glowText('कुल्हाड़ी', 840, 480, 100, '#FF6A4A', eob(seg(lt, ax, ax + 0.2)), 0.08);
      } });
    cue(st, 'slam', { gain: 0.8 }); cue(st + 0.2, 'thud'); cue(st + 0.6, 'heartbeat');
  }
  // 23 · PART 12
  {
    const st = at('आगे', 14), pr = Wd('आगे', 14) - st, fr = Wd('फ़ॉलो', 14) - st;
    add({ id: 'S23', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Parashurama silhouette blocks the dark road, PART 12 card + FOLLOW pill',
      draw(lt, d, t) {
        ctx.fillStyle = '#0B0612'; ctx.fillRect(-400, -400, 1900, 2800); FX.glow(540, 700, 700, '#C8283C', 0.25);
        K.hero({ ...K.PARASHURAMA, skin: '#3A2A3A', shade: '#2A1E2A', lower: '#1A1220', lowerDark: '#120C18', top: '#1A1220', stole: '#2A1E2A', stoleDark: '#120C18' }, { x: 540, y: feet(1.0, 1300), s: 1.0, t, armR: ARM.up, armL: ARM.down, eyes: 'angry', mouth: 'flat', brow: -1, look: 0.1 });
        FX.vignette(0.6);
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('भाग बारह', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  return { shots: S, cues: CUES };
}
