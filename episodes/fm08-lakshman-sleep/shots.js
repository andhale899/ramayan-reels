// FAMOUS MOMENT fm08: WHO SLEPT FOR LAKSHMAN (folk tale). One to three cuts per line, placed on the narration's words.
// Look: moonlit blue + silver. Signature visual: a ribbon of silver-blue light (his sleep) that leaves Lakshman,
// crosses the sky with the goddess of sleep and settles on Urmila.
// Local: NIDRA (goddess), MEGHNAD, ribbon(), goddess(), lying(), sleeper(), bed(), grove(), chamber(), season().
import { ctx, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Wd } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
// goddess of sleep: deep indigo saree with silver, crescent tiara
const NIDRA = { ...K.SITA, skin: '#E9CBBB', shade: '#CBA998', saree: '#2E2A8C', sareeDark: '#C9D3F0', blouse: '#AEB9DE', hair: 'tiara' };
// Meghnad: Ravan's son, one head, younger (no grey, thin moustache), armoured
const MEGHNAD = { ...K.RAVAN, skin: '#B47C55', shade: '#935F3E', lower: '#1F4A52', lowerDark: '#14343A', cape: '#5A1638', tenHeads: false, necklace: true, anklet: true };

// one shot per narration cut: at = start, key = time of the key word; draw(lt, d, t, w)
function add(at, key, o, draw) {
  const w = key - at;
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.12, zoom: o.zoom ?? 0.08, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(at + (at ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(at + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E4E8A', size = 58) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
// English words run wider than Hindi: shrink and pull towards the centre so nothing leaves the frame
const word = (lt, w, text, x, y, size = 120, col = '#FFD040') => {
  ctx.font = `900 ${size}px Inter`; const wide = ctx.measureText(text).width, k = Math.min(1, 820 / wide), half = wide * k / 2;
  FX.glowText(text, clamp(x, 100 + half, 980 - half), y, size * k, col, eob(seg(lt, w - 0.05, w + 0.2)));
};
const endFade = (lt, d) => FX.flash('#000000', 0.55 * eio(seg(lt, d - 1.4, d)));

const ell = (x, y, rx, ry, c, rot = 0) => { ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, TAU); ctx.fill(); };
const poly = (pts, c) => { ctx.fillStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.fill(); };
const line = (pts, c, w) => { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
const sky = (top, low, hz = 1300) => { const g = ctx.createLinearGradient(0, -200, 0, hz); g.addColorStop(0, top); g.addColorStop(1, low); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); };
const stars = (n = 45) => { for (let i = 0; i < n; i++) ell(rnd(i) * 1080, rnd(i + 5) * 900, 3.5, 3.5, '#FFF8E8'); };
function moon(x, y, r) {
  FX.glow(x, y, r * 2.6, '#DCEBFF', 0.75); ell(x, y, r, r, '#FFF8DC');
  for (const [dx, dy, k] of [[-0.35, -0.2, 0.18], [0.3, 0.25, 0.14], [0.15, -0.45, 0.09]]) ell(x + dx * r, y + dy * r, k * r, k * r, '#EFE4BC');
}
// bright moonlit forest night; ground from y 1260
function grove(t, o = {}) {
  sky('#24458F', '#86B4E4'); stars();
  if (o.moon) moon(o.moon[0], o.moon[1], o.moon[2]);
  for (const [x, y, s, k] of [[40, 1180, 1.1, 0], [330, 1150, 0.7, 1], [760, 1160, 0.75, 0], [1060, 1200, 1.15, 1]]) PL.tree(x, y, s, ['#2F6E72', '#26595F', '#3C8482'], '#3A2E38', k);
  poly([[-400, 1270], [280, 1220], [780, 1260], [1500, 1215], [1500, 2400], [-400, 2400]], '#3E7A6E');
  poly([[-400, 1420], [500, 1370], [1500, 1440], [1500, 2400], [-400, 2400]], '#2F6258');
}

// ---------- the ribbon of sleep: cubic bezier P (4 points), drawn from u0 to u1 ----------
const bez = (P, u) => [0, 1].map((k) => (1 - u) ** 3 * P[0][k] + 3 * (1 - u) ** 2 * u * P[1][k] + 3 * (1 - u) * u * u * P[2][k] + u ** 3 * P[3][k]);
function ribbon(P, u0, u1, t, w = 1) {
  if (u1 - u0 <= 0.01) return;
  const N = 48, path = (ph, amp) => Array.from({ length: N + 1 }, (_, i) => { const u = lerp(u0, u1, i / N), [x, y] = bez(P, u); return [x, y + Math.sin(u * 16 - t * 5 + ph) * amp * w]; });
  ctx.save();
  ctx.globalAlpha = 0.35; line(path(0, 14), '#8FD0FF', 70 * w);
  ctx.globalAlpha = 0.9; line(path(0, 18), '#8FC8FF', 26 * w); line(path(2.2, 24), '#E8F2FF', 12 * w); line(path(4.2, 20), '#FFFFFF', 6 * w);
  ctx.restore();
  const [hx, hy] = bez(P, u1);
  FX.glow(hx, hy, 110 * w, '#CFE8FF', 0.9); FX.sparkles(hx, hy, 110 * w, t, 10, '#FFFFFF', 1);
}

function goddess(o) {   // moonlit glow BEHIND her, stars on the saree, crescent above the tiara
  const s = o.s ?? 1, x = o.x, y = o.y;
  FX.glow(x, y - 230 * s, 520 * s, '#E4EEFF', 0.75);
  hero(NIDRA, { armL: [-0.3, -0.25], eyes: 'closed', mouth: 'smile', look: 0, ...o, extraHeads: () => {
    for (let i = 0; i < 16; i++) { const px = (rnd(i + 21) - 0.5) * (70 + i * 10), py = -20 + i * 28, k = 5 + rnd(i) * 5; poly([[px, py - k * 2], [px + k * 0.6, py - k * 0.6], [px + k * 2, py], [px + k * 0.6, py + k * 0.6], [px, py + k * 2], [px - k * 0.6, py + k * 0.6], [px - k * 2, py], [px - k * 0.6, py - k * 0.6]], '#E8EEFF'); }
    ctx.fillStyle = '#F4F8FF'; ctx.beginPath(); ctx.arc(0, -592, 36, -0.15 * Math.PI, 1.15 * Math.PI); ctx.quadraticCurveTo(0, -568, 36 * Math.cos(-0.15 * Math.PI), -592 + 36 * Math.sin(-0.15 * Math.PI)); ctx.fill();
  } });
}

function lying(c, x, y, s, t, o = {}) {   // x, y = hips; head to the left
  ctx.save(); ctx.translate(x, y); ctx.rotate(-Math.PI / 2);
  hero(c, { x: 0, y: 0, s, t: 0, eyes: 'closed', mouth: 'smile', armR: [-0.12, -0.15], armL: [0.12, 0.1], look: 0, ...o });
  ctx.restore();
}
function bed(x, y, w = 1000) {   // x, y = mattress top centre
  for (const sd of [-1, 1]) { poly([[x + sd * w / 2 - 26, y - (sd < 0 ? 230 : 120)], [x + sd * w / 2 + 26, y - (sd < 0 ? 230 : 120)], [x + sd * w / 2 + 26, y + 190], [x + sd * w / 2 - 26, y + 190]], '#8A5A2B'); ell(x + sd * w / 2, y - (sd < 0 ? 240 : 130), 34, 34, '#F2B632'); }
  poly([[x - w / 2, y + 40], [x + w / 2, y + 40], [x + w / 2, y + 110], [x - w / 2, y + 110]], '#A86E36');
  poly([[x - w / 2, y], [x + w / 2, y], [x + w / 2, y + 46], [x - w / 2, y + 46]], '#E9E2F4');
  line([[x - w / 2, y + 46], [x + w / 2, y + 46]], '#F2B632', 10);
}
// Urmila asleep: pillow, Urmila, blanket. headX = where her head is; y = mattress top
function sleeper(headX, y, s, t) {
  const x = headX + 428 * s, hy = y - 92 * s, br = Math.sin(t * 2.2) * 5 * s;
  ell(headX - 20 * s, y - 34 * s, 130 * s, 56 * s, '#FFF1D8');
  lying(K.URMILA, x, hy, s, t);
  const x0 = x - 270 * s, x1 = x + 500 * s;
  ctx.fillStyle = '#3F55B0'; ctx.beginPath(); ctx.moveTo(x0, y + 30); ctx.quadraticCurveTo(x0 - 10, hy - 140 * s - br, x0 + 150 * s, hy - 150 * s - br); ctx.quadraticCurveTo(x, hy - 165 * s, x1, hy - 80 * s); ctx.lineTo(x1, y + 30); ctx.closePath(); ctx.fill();
  line([[x0 + 4, y + 10], [x0 + 2, hy - 70 * s], [x0 + 60 * s, hy - 136 * s - br]], '#F2B632', 16 * s);
  for (let i = 0; i < 7; i++) ell(x0 + (110 + i * 95) * s, hy - 30 * s + (i % 2) * 70 * s, 9 * s, 9 * s, '#E8EEFF');
}
function chamber(t, o = {}) { PL.palaceChamber(t, { night: true, ...o }); FX.flash('#8FA8FF', 0.08); FX.glow(540, 900, 750, '#DCE6FF', 0.28); }
// the view through the chamber window as seasons and moons pass
function season(k, t, wx = 540) {
  ctx.save(); ctx.beginPath(); ctx.moveTo(wx - 180, 892); ctx.lineTo(wx - 180, 430); ctx.arc(wx, 430, 180, Math.PI, 0); ctx.lineTo(wx + 180, 892); ctx.closePath(); ctx.clip();
  const m = k % 4, cols = [['#2A4A9A', '#F0A8C8'], ['#1E3A78', '#5AA0D8'], ['#3A2A6A', '#E8964A'], ['#3A5A90', '#DCEBFF']][m];
  sky(cols[0], cols[1], 900); moon(wx + lerp(-110, 110, (t * 0.9) % 1), 400 - Math.sin(((t * 0.9) % 1) * Math.PI) * 60, 56);
  for (let i = 0; i < 34; i++) {
    const p = (t * (m === 1 ? 1.5 : 0.5) + rnd(i)) % 1, px = wx - 180 + rnd(i + 2) * 360 + (m === 1 ? 0 : Math.sin(p * 9 + i) * 20), py = 250 + p * 650;
    if (m === 1) line([[px, py], [px - 10, py + 44]], '#CFE8FF', 5); else ell(px, py, m === 3 ? 8 : 14, m === 3 ? 8 : 8, ['#FFC0DC', '', '#F2A030', '#FFFFFF'][m], p * 8 + i);
  }
  ctx.restore();
  for (let k2 = -1; k2 <= 1; k2++) line([[wx + k2 * 95, 250], [wx + k2 * 95, 900]], '#C98E1B', 5);
}

const drawHand = (x, y, c) => { ell(x, y, 29, 29, '#1E1416'); ell(x, y, 23, 23, c); };
// Lakshman on guard: bow held upright at his side
const holdBow = (s = 1) => (x, y) => K.bow(x, y, 0, s);
const guard = (o) => hero(K.LAKSHMAN, { noQuiver: false, armR: [0.9, 0.5], holdR: holdBow(1), eyes: 'wide', mouth: 'flat', ...o });
// Lakshman with the bow fully drawn, arrow on the string, aiming right
const aim = (o, pull = 3.9) => hero(K.LAKSHMAN, { noQuiver: false, armR: ARM.bowHold, armL: [1.5, 2.9], eyes: 'wide', mouth: 'flat', look: 0.5, holdR: (x, y) => { K.bow(x, y, 0, 1, pull); K.arrow(x + 40, y, 0.074, 1.8, 0.6); drawHand(x - pull * 120, y, K.LAKSHMAN.skin); }, ...o });
const namaskar = { armR: [0.35, -2.55], armL: [-0.35, 2.55] };
// Ram and Sita asleep on leaf beds, small, behind the guard
function restingPair(t) {
  for (const [hx, y, c] of [[90, 1160, K.RAM], [90, 1340, K.SITA]]) {
    const s = 0.55, x = hx + 428 * s;
    poly([[hx - 50, y], [hx + 520, y - 8], [hx + 550, y + 30], [hx - 60, y + 34]], '#6FAE5A');
    ell(hx, y - 18, 66, 30, '#F4E3C3'); lying(c, x, y - 56, s, t);
    poly([[x - 235 * s, y + 4], [x - 215 * s, y - 118], [x + 440 * s, y - 104], [x + 485 * s, y + 8]], c === K.RAM ? '#3E8E6A' : '#7A4A8A');
    line([[x - 235 * s, y + 4], [x - 215 * s, y - 118]], '#F2B632', 10);
  }
}
const cloudSeat = (x, y, s, col) => { for (const [dx, dy, r] of [[-170, 20, 90], [-60, -10, 120], [70, 0, 110], [180, 25, 80], [0, 40, 130]]) ell(x + dx * s, y + dy * s, r * s, r * 0.6 * s, col); };
function meghnad(x, y, s, t, o = {}) {
  hero(MEGHNAD, { x, y, s, t, flip: true, armR: ARM.bowHold, armL: [1.5, 2.9], eyes: 'angry', mouth: 'grin', brow: -1, look: 0.5, holdR: (hx, hy) => { K.bow(hx, hy, 0, 1, 3.4); K.arrow(hx + 40, hy, 0.074, 1.7); drawHand(hx - 408, hy, MEGHNAD.skin); }, extraHeads: () => { line([[-34, -402], [0, -410], [34, -402]], '#1E1416', 7); }, ...o });
}
function storm(t) {
  PL.sky(t, { mood: 'storm' }); FX.flash('#2A1A60', 0.25);
  if (Math.sin(t * 7) > 0.35) { line([[170, -40], [110, 250], [210, 300], [120, 640]], '#FFF8E0', 14); line([[980, 60], [900, 300], [970, 340], [900, 600]], '#FFF8E0', 10); }
}

export function buildShots() {
  // ---- line 0: the hook
  add(0, Wd('not', 0), { punch: 0.08, zoom: 0.08, cam: [540, 850], shake: (lt) => 8 * (1 - clamp(lt / 0.5)), hit: 'slam', note: 'HOOK: Lakshman draws his bow at night, eyes wide, the moon behind' }, (lt, d, t, w) => {
    grove(t, { moon: [240, 640, 170] });
    aim({ x: 405, y: 1225, s: 1.24, t, look: 0.15 }, lerp(2.2, 3.9, eo(clamp(lt / 0.5))));
    FX.glowText('14 YEARS', 540, 310, 110, '#BFE8FF', 0.8 + 0.2 * eob(clamp(lt / 0.25)));
    word(lt, w, 'NO SLEEP!', 540, 420, 128);
  });
  add(Wd('because', 0) - 0.08, Wd('slept', 0), { zoom: 0.14, cam: [540, 950], hit: 'sparkle', note: 'Urmila asleep on a palace bed as the silver ribbon of sleep pours onto her' }, (lt, d, t, w) => {
    chamber(t); bed(640, 1160, 1200); sleeper(230, 1160, 1.12, t);
    ribbon([[1150, 330], [700, 420], [820, 830], [440, 990]], 0, eo(clamp(lt / Math.max(0.7, d * 0.6))), t);
    nm(lt, 0.15, 'URMILA', 270, 720, '#BF5A1C');
    word(lt, w, 'HIS SLEEP?', 540, 330, 112, '#BFE8FF');
  });
  // ---- line 1: the first night
  add(cut(1), Wd('first', 1), { pan: [-30, 0, 30, 0], hit: 'tock', note: 'first night in the forest: Lakshman with his bow, Ram and Sita asleep' }, (lt, d, t, w) => {
    grove(t, { moon: [850, 480, 100] });
    restingPair(t);
    guard({ x: lerp(690, 715, clamp(lt / d)), y: feet(0.8, 1440), s: 0.8, t, walk: lt * 5, look: 0.6 });
    word(lt, w, 'FIRST NIGHT', 430, 340, 124);
  });
  add(Wd('took', 1) - 0.08, Wd('guarded', 1), { zoom: 0.14, cam: [540, 850], hit: 'pop', note: 'closer: he raises the bow and watches the dark' }, (lt, d, t, w) => {
    grove(t, { moon: [190, 520, 110] });
    const lk = Math.sin(lt * 2.4) * 0.6;
    guard({ x: 440, y: 1220, s: 1.15, t, armR: [lerp(0.6, 1.05, eo(clamp(lt / 0.5))), 0.5], look: lk });
    word(lt, w, 'ON GUARD', 540, 340, 140);
  });
  // ---- line 2: the goddess arrives
  add(cut(2), Wd('Then', 2), { zoom: 0.1, cam: [540, 850], hit: 'sparkle', note: 'silver light pours from the sky in front of the startled Lakshman' }, (lt, d, t, w) => {
    grove(t, { moon: [780, 470, 110] });
    const u = eo(clamp(lt / Math.max(0.6, d)));
    ribbon([[980, -100], [500, 200], [1000, 600], [760, 1000]], 0, u, t, 1.3);
    guard({ x: 280, y: feet(0.86, 1440), s: 0.86, t, look: 0.8, mouth: 'o', brow: 0.6 });
    word(lt, w, 'WHO?', 340, 380, 130, '#BFE8FF');
  });
  add(Wd('came', 2) - 0.6, Wd('came', 2), { zoom: 0.1, cam: [540, 820], hit: 'sparkle', note: 'the goddess of sleep stands in moonlight' }, (lt, d, t, w) => {
    grove(t);
    const y = lerp(760, 880, eo(clamp(lt / 0.7)));
    cloudSeat(540, y + 500, 1.3, '#C9D8F8');
    FX.sparkles(540, 800, 480, t, 18, '#FFFFFF', 0.9);
    goddess({ x: 540, y, s: 1.0, t, armR: ARM.bless });
    nm(lt, w, 'SLEEP GODDESS', 540, 1190, '#2E2A8C', 66);
  });
  // ---- line 3: the request
  add(cut(3), Wd('Please', 3), { zoom: 0.12, cam: [540, 880], hit: 'tock', note: 'Lakshman folds his hands before the goddess' }, (lt, d, t, w) => {
    grove(t);
    goddess({ x: 800, y: feet(0.82, 1390), s: 0.82, t, eyes: 'n', look: -0.7, flip: false });
    hero(K.LAKSHMAN, { x: 290, y: feet(0.9, 1450), s: 0.9, t, ...namaskar, noQuiver: false, eyes: 'n', mouth: Math.sin(t * 12) > 0 ? 'o' : 'smile', look: 0.8, headTilt: 0.08 });
    K.bow(100, 1200, -0.12, 1.0);
    word(lt, w, 'GODDESS!', 400, 370, 124, '#BFE8FF');
  });
  add(Wd('for', 3) + 0.15, Wd('fourteen', 3), { zoom: 0.14, cam: [540, 880], hit: 'slam', note: 'close-up: Lakshman, eyes wide and firm, fourteen moons lighting up round him' }, (lt, d, t, w) => {
    sky('#1B2F74', '#6A90D0'); FX.glow(540, 900, 600, '#CFE0FF', 0.5);
    for (let i = 0; i < 14; i++) { const a = Math.PI * (0.93 + i / 13 * 1.14), x = 540 + Math.cos(a) * 430, y = 900 + Math.sin(a) * 390, on = seg(lt, i * 0.07, i * 0.07 + 0.15);
      ell(x, y, 38, 38, on > 0 ? '#FFF6D0' : '#33509A'); if (on > 0) ell(x + 14, y - 8, 28, 28, '#33509A'); }
    hero(K.LAKSHMAN, { x: 540, y: 1540, s: 1.35, t, noQuiver: false, ...namaskar, eyes: 'wide', mouth: 'flat', brow: -0.3, look: 0 });
    word(lt, w, '14 YEARS', 540, 330, 140);
  });
  // ---- line 4: the condition
  add(cut(4), Wd('someone', 4), { zoom: 0.14, cam: [540, 850], hit: 'tock', note: 'close-up: the goddess raises a hand: someone else must take it' }, (lt, d, t, w) => {
    sky('#141E5A', '#5468B8'); stars();
    goddess({ x: 540, y: 1520, s: 1.35, t, eyes: 'n', armR: [0.5, 2.5], mouth: Math.sin(t * 11) > 0 ? 'o' : 'smile' });
    word(lt, w, 'SOMEONE ELSE?', 540, 320, 130, '#BFE8FF');
  });
  add(Wd('take', 4) - 0.08, Wd('sleep', 4), { zoom: 0.1, cam: [540, 870], hit: 'sparkle', note: 'the ribbon of sleep leaves Lakshman and gathers in the goddess hands' }, (lt, d, t, w) => {
    grove(t);
    goddess({ x: 830, y: feet(0.8, 1390), s: 0.8, t, armR: [-0.4, -0.4], armL: [-1.25, -0.5] });
    hero(K.LAKSHMAN, { x: 250, y: feet(0.86, 1440), s: 0.86, t, noQuiver: false, armR: ARM.chest, eyes: 'wide', mouth: 'o', look: 0.8 });
    ribbon([[290, 1160], [420, 760], [560, 1220], [645, 980]], 0, eo(clamp(lt / Math.max(0.7, d * 0.75))), t);
    word(lt, w, 'YOUR SLEEP', 540, 370, 116);
  });
  // ---- line 5: ask Urmila
  add(cut(5), Wd('wife', 5), { zoom: 0.1, cam: [540, 850], hit: 'pop', note: 'Lakshman points far away to the city of Ayodhya' }, (lt, d, t, w) => {
    grove(t);
    ctx.save(); ctx.beginPath(); ctx.arc(700, 670, 300, 0, TAU); ctx.clip(); ctx.translate(700, 700); ctx.scale(0.55, 0.55); ctx.translate(-540, -880); PL.ayodhya(t); ctx.restore();
    ctx.strokeStyle = '#E4EEFF'; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(700, 670, 305, 0, TAU); ctx.stroke();
    hero(K.LAKSHMAN, { x: 260, y: feet(0.82, 1450), s: 0.82, t, noQuiver: false, armR: [2.0, 0.15], eyes: 'n', mouth: Math.sin(t * 12) > 0 ? 'o' : 'smile', look: 0.8 });
    word(lt, w, 'AYODHYA', 540, 300, 124);
  });
  add(Wd('said', 5) + 0.2, Wd('Urmila', 5), { zoom: 0.12, cam: [540, 850], hit: 'sparkle', note: 'vision: Urmila waiting with a lamp at her window' }, (lt, d, t, w) => {
    chamber(t);
    hero(K.URMILA, { x: 540, y: 1470, s: 1.2, t, armR: [0.55, 1.7], armL: ARM.chest.map((v) => -v), eyes: 'n', mouth: 'smile', look: 0.1,
      holdR: (x, y) => { FX.glow(x, y - 70, 130, '#FFB84D', 0.8); FX.flames(x, y - 30, 50, 90, t, 1); ell(x, y - 16, 56, 26, '#B8652A'); line([[x - 56, y - 30], [x + 56, y - 30]], '#F2B632', 10); } });
    nm(lt, w, 'URMILA', 540, 320, '#BF5A1C', 72);
  });
  // ---- line 6: the goddess goes to Urmila
  add(cut(6), Wd('palace', 6), { zoom: 0.08, cam: [540, 850], hit: 'sparkle', note: 'the goddess flies over the forest towards the palace, trailing the ribbon' }, (lt, d, t, w) => {
    sky('#1E3A88', '#7FA8E0'); stars(); moon(240, 600, 120);
    for (const [x, h] of [[760, 330], [880, 450], [1000, 300]]) { poly([[x - 55, 1500], [x + 55, 1500], [x + 45, 1500 - h], [x, 1420 - h], [x - 45, 1500 - h]], '#E8B84A'); for (let k = 0; k < 3; k++) ell(x, 1540 - h + k * 90, 14, 22, '#FFF3B0'); }
    for (let i = 0; i < 9; i++) PL.tree(i * 85 - 40, 1420 + (i % 2) * 30, 0.6, ['#2F6E72', '#26595F', '#3C8482'], '#3A2E38', i % 2);
    poly([[-400, 1440], [1500, 1420], [1500, 2400], [-400, 2400]], '#2F6258');
    const u = eio(clamp(lt / Math.max(0.8, d))), x = lerp(260, 640, u), y = lerp(990, 820, u) + Math.sin(t * 3) * 15;
    ribbon([[-300, 1250], [100, 750], [x - 300, y + 250], [x - 20, y + 60]], 0, 1, t);
    goddess({ x, y, s: 0.72, t, armR: ARM.reach, look: 0.8 });
    word(lt, w, 'TO URMILA', 540, 320, 108);
  });
  add(Wd('Urmila', 6) - 0.08, Wd('not', 6), { zoom: 0.14, cam: [540, 870], hit: 'slam', note: 'Urmila steps up to the goddess at once, no hesitation' }, (lt, d, t, w) => {
    chamber(t);
    goddess({ x: 810, y: feet(0.82, 1420), s: 0.82, t, eyes: 'n', armR: [-0.4, -0.6], armL: [-1.0, -0.8], look: -0.7 });
    ribbon([[1200, 500], [1000, 900], [760, 760], [650, 1060]], 0, 1, t, 0.8);
    const k = eo(clamp(lt / 0.5));
    hero(K.URMILA, { x: lerp(190, 320, k), y: feet(0.9, 1440), s: 0.9, t, walk: lt < 0.5 ? lt * 12 : null, armR: ARM.reach, armL: ARM.chest.map((v) => -v), eyes: 'wide', mouth: 'smile', look: 0.8 });
    word(lt, w, 'YES, AT ONCE!', 540, 340, 132);
  });
  // ---- line 7: give me all of it
  add(cut(7), Wd('Give', 7), { zoom: 0.14, cam: [540, 880], hit: 'tock', note: 'close-up: Urmila, hand on heart, speaks' }, (lt, d, t, w) => {
    chamber(t); FX.glow(540, 880, 560, '#FFE0B0', 0.45);
    hero(K.URMILA, { x: 540, y: 1540, s: 1.4, t, armR: ARM.chest, eyes: 'n', mouth: Math.sin(t * 11) > 0 ? 'o' : 'smile', look: 0 });
    nm(lt, w, 'URMILA', 540, 340, '#BF5A1C', 70);
  });
  add(Wd('of', 7) - 0.08, Wd('his', 7), { zoom: 0.1, cam: [540, 870], hit: 'sparkle', note: 'Urmila opens both hands and the whole ribbon flows to her' }, (lt, d, t, w) => {
    chamber(t);
    hero(K.URMILA, { x: 380, y: feet(1.0, 1440), s: 1.0, t, armR: ARM.reach, armL: [-0.5, 2.2], eyes: 'closed', mouth: 'smile', look: 0.4 });
    const u = eo(clamp(lt / Math.max(0.7, d * 0.7)));
    ribbon([[1200, 380], [560, 520], [1100, 1060], [730, 1030]], 0, u, t, 1.2);
    FX.sparkles(730, 1000, 200, t, 14, '#FFFFFF', seg(lt, 0.4, 0.9));
    word(lt, w, 'ALL OF IT!', 540, 320, 132, '#BFE8FF');
  });
  // ---- line 8: fourteen years
  add(cut(8), Wd('fourteen', 8), { zoom: 0.08, cam: [540, 900], hit: 'tock', note: 'Urmila sleeps; moons and seasons race past the window' }, (lt, d, t, w) => {
    chamber(t); season(Math.floor(lt / 0.45), lt); bed(640, 1160, 1200); sleeper(230, 1160, 1.12, t);
    ribbon([[-100, 830], [300, 850], [250, 960], [470, 990]], 0, 1, t, 0.6);
    word(lt, w, '14 YEARS ASLEEP', 540, 320, 104);
  });
  add(Wd('for', 8) - 0.08, Wd('years', 8), { zoom: 0.14, cam: [540, 950], hit: 'sparkle', note: 'close-up: her peaceful sleeping face in silver light' }, (lt, d, t, w) => {
    chamber(t, { windowX: 760 }); season(2 + Math.floor(lt / 0.6), lt + 1, 760); bed(900, 1160, 1600); sleeper(450, 1160, 1.5, t);
    FX.sparkles(760, 900, 260, t, 10, '#FFFFFF', 0.8);
    word(lt, w, 'SHE SLEPT', 400, 340, 120, '#BFE8FF');
  });
  add(Wd('so', 8) - 0.08, Wd('awake', 8), { zoom: 0.12, cam: [540, 850], hit: 'pop', note: 'Lakshman awake in the forest through rain, bow in hand' }, (lt, d, t, w) => {
    grove(t, { moon: [860, 470, 90] });
    guard({ x: 440, y: feet(1.0, 1460), s: 1.0, t, look: Math.sin(lt * 2) * 0.5 });
    ctx.save(); ctx.globalAlpha = 0.55; for (let i = 0; i < 50; i++) { const p = (lt * 1.6 + rnd(i)) % 1, x = rnd(i + 2) * 1200, y = p * 1600;
      if (Math.abs(x - 445) > 100 || y < 780 || y > 1010) line([[x, y], [x - 14, y + 55]], '#DCEBFF', 5); } ctx.restore();
    word(lt, w, 'HE STAYED AWAKE', 540, 340, 100);
  });
  // ---- line 9: Meghnad
  add(cut(9), Wd('Meghnad', 9), { zoom: 0.1, cam: [540, 830], hit: 'slam', shake: (lt) => 5, note: 'Meghnad in a storm sky draws his bow' }, (lt, d, t, w) => {
    storm(t);
    cloudSeat(560, 1550, 1.5, '#4A3260');
    meghnad(620, feet(1.05, 1500), 1.05, t);
    nm(lt, w, 'MEGHNAD', 540, 285, '#5A1638', 72);
  });
  add(Wd('could', 9) - 0.08, Wd('beaten', 9), { zoom: 0.08, cam: [540, 850], hit: 'slam', shake: (lt) => 6, note: 'face off: Lakshman below aims up at Meghnad on his cloud' }, (lt, d, t, w) => {
    storm(t);
    poly([[-400, 1400], [400, 1340], [900, 1420], [1500, 1380], [1500, 2400], [-400, 2400]], '#3A2848');
    cloudSeat(790, 1030, 1.05, '#4A3260');
    meghnad(790, feet(0.62, 1010), 0.62, t);
    aim({ x: 290, y: feet(0.82, 1480), s: 0.82, t });
    word(lt, w, 'WHO CAN WIN?', 400, 320, 108);
  });
  add(Wd('had', 9) - 0.08, Wd('slept', 9), { zoom: 0.14, cam: [540, 880], hit: 'ding', note: 'close-up: Lakshman, wide awake, full draw' }, (lt, d, t, w) => {
    storm(t); FX.glow(540, 880, 600, '#CFE0FF', 0.55);
    aim({ x: 500, y: 1540, s: 1.35, t, look: 0.25, brow: -0.4 });
    word(lt, w, 'AWAKE 14 YEARS!', 540, 330, 104, '#BFE8FF');
  });
  // ---- line 10: the shared victory
  add(cut(10), Wd('victory', 10), { zoom: 0.08, cam: [540, 850], hit: 'slam', note: 'Lakshman raises his bow in victory as the storm clears' }, (lt, d, t, w) => {
    sky('#3A5AB0', '#FFD08A'); FX.glow(540, 900, 750, '#FFF0B0', 0.65);
    poly([[-400, 1420], [500, 1360], [1500, 1430], [1500, 2400], [-400, 2400]], '#5A8A5E');
    const k = eob(seg(lt, 0, 0.5));
    hero(K.LAKSHMAN, { x: 470, y: feet(0.95, 1440), s: 0.95, t, noQuiver: false, armR: [lerp(1.2, 2.75, k), 0.15], armL: [-0.6, -2.0], holdR: holdBow(0.8), eyes: 'n', mouth: 'grin', look: 0.1 });
    for (let i = 0; i < 40; i++) { const p = (lt * 0.5 + rnd(i)) % 1; ell(rnd(i + 2) * 1080, p * 1300 - 60, 13, 8, i % 2 ? '#FF9A1E' : '#FFF1D0', p * 9 + i); }
    word(lt, w, 'VICTORY!', 400, 330, 150);
  });
  add(Wd('Urmila', 10) - 0.08, Wd('Urmila', 10), { zoom: 0.1, cam: [540, 850], hit: 'sparkle', note: 'Urmila face glows in the moon beside him' }, (lt, d, t, w) => {
    grove(t);
    FX.glow(750, 700, 520, '#E4EEFF', 0.8); ell(750, 700, 272, 272, '#FFF8DC');
    ctx.save(); ctx.beginPath(); ctx.arc(750, 700, 258, 0, TAU); ctx.clip(); sky('#A8C4F4', '#FFF1D8', 1000); hero(K.URMILA, { x: 750, y: 1300, s: 1.35, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: -0.6 }); ctx.restore();
    ribbon([[640, 960], [560, 1180], [420, 900], [300, 1200]], 0, eo(clamp(lt / 0.8)), t, 0.6);
    guard({ x: 270, y: feet(0.82, 1450), s: 0.82, t, eyes: 'n', mouth: 'smile', look: 0.8, armR: [0.5, 0.4] });
    word(lt, w, 'HERS TOO!', 540, 320, 112);
  });
  // ---- line 11: calm end card
  add(cut(11), Wd('next', 11), { punch: 0.06, zoom: 0.08, cam: [540, 850], note: 'quiet moonlit chamber: Urmila asleep' }, (lt, d, t, w) => {
    chamber(t); bed(640, 1160, 1200); sleeper(230, 1160, 1.12, t);
    ribbon([[1150, 500], [800, 760], [660, 820], [460, 990]], 0, 1, t, 0.6);
    nm(lt, w, 'SECRETS OF RAMAYAN', 540, 320, '#2E2A8C', 60);
  });
  add(Wd('secret', 11) - 0.08, Wd('Ramayan', 11), { punch: 0, zoom: 0.05, cam: [540, 850], note: 'calm end card: Lakshman and Urmila under the moon, subscribe pill, slow fade' }, (lt, d, t, w) => {
    grove(t, { moon: [540, 470, 140] });
    guard({ x: 300, y: feet(0.86, 1420), s: 0.86, t, eyes: 'n', mouth: 'smile', look: 0.7, armR: [0.4, 0.4], armL: [-0.1, -0.1], holdR: null });
    K.bow(90, 1170, -0.1, 0.95);
    hero(K.URMILA, { x: 780, y: feet(0.86, 1420), s: 0.86, t, ...namaskar, eyes: 'closed', mouth: 'smile', look: -0.6 });
    ribbon([[360, 1100], [470, 880], [620, 1260], [720, 1100]], 0, 1, t, 0.5);
    FX.pill('Follow for the next secret', 540, 1210, 52, '#C9561C', '#FFFFFF', eo(seg(lt, 0.2, 0.7))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
