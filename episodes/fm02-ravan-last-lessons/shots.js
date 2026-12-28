// Famous moment (Hindi): Ravan's three last lessons to Lakshman (popular retelling, not in Valmiki).
// Look: dusk purple + ember orange + gold. Local: battlefield(), recline() (Ravan propped on a broken chariot),
// kneel() (Lakshman at his feet), lamp, cloud, box, lesson(). No blood; Ravan is always awake or resting, never dead.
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
function add(at, o, draw) {
  S.push({ id: 'S' + String(S.length + 1).padStart(2, '0'), at, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.1, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw });
  cue(at + (at ? 0 : 0.1), 'whoosh', { gain: 0.4 });
}
function shot(i, key, o, draw) { const st = cut(i), w = Wd(key, i) - st; add(st, o, (lt, d, t) => draw(lt, d, t, w)); }
const pop = (lt, w) => eob(seg(lt, w, w + 0.22));
const big = (lt, w, text, x, y, size = 140, col = '#FFD23F') => FX.glowText(text, x, y, size, col, pop(lt, w));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
const RAVAN1 = { ...K.RAVAN, tenHeads: false, brow: 0 };
const VIBHISHAN = { ...K.RAVAN, tenHeads: false, brow: 0, armor: false, cape: null, lower: '#2F6E5A', lowerDark: '#1F5042', stole: '#F2D28A', stoleDark: '#C9A85A', hair: 'hcrown', tilak: true, necklace: true };
const HANDS = { armR: [0.35, 2.55], armL: [-0.35, -2.55] };

const poly = (pts, fill) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); };
const disc = (x, y, r, fill) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill(); };
const stroke = (pts, col, w) => { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); };
function backdrop(top, mid, low) {
  const g = ctx.createLinearGradient(0, 0, 0, 1400); g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, low);
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
}
function embers(t, n = 22) { for (let i = 0; i < n; i++) { const u = (t * (0.08 + rnd(i) * 0.1) + rnd(i + 2)) % 1; disc(rnd(i + 5) * 1080 + Math.sin(t + i) * 20, 1350 - u * 1100, 3 + rnd(i + 7) * 4, `rgba(255,${150 + (i % 3) * 30},60,${1 - u})`); } }
function wheel(x, y, r, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU * 0.86); ctx.strokeStyle = '#6A3E22'; ctx.lineWidth = r * 0.16; ctx.stroke();
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU * 0.86; stroke([[0, 0], [Math.cos(a) * r, Math.sin(a) * r]], '#8A5A2B', r * 0.08); }
  disc(0, 0, r * 0.18, '#B98316'); ctx.restore();
}
function battlefield(t, o = {}) {   // dusk battlefield: sunset, far banners, ground (no bodies)
  backdrop('#2C1A4A', '#8A3E6A', '#F28C3C');
  disc(o.sunX ?? 800, 930, 130, '#FFC45A'); FX.glow(o.sunX ?? 800, 930, 420, '#FFB04A', 0.5);
  poly([[-400, 1100], [120, 960], [420, 1060], [700, 980], [1000, 1070], [1500, 990], [1500, 1200], [-400, 1200]], '#4A2450');
  for (let i = 0; i < 6; i++) { const x = 60 + i * 200 + rnd(i) * 60, y = 1120, lean = (rnd(i + 3) - 0.5) * 80; stroke([[x, y], [x + lean, y - 200]], '#2A142E', 9); poly([[x + lean, y - 200], [x + lean + 70 + Math.sin(t * 3 + i) * 8, y - 180], [x + lean, y - 150]], '#5A2040'); }
  poly([[-400, 1130], [1500, 1110], [1500, 2400], [-400, 2400]], '#5A2E3A');
  poly([[-400, 1300], [1500, 1270], [1500, 2400], [-400, 2400]], '#46222E');
  embers(t);
}
function chariot(x, y, s) {   // broken chariot the king rests against
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-210, 40], [-190, -270], [-90, -330], [40, -250], [90, 40]], '#6A3428');
  poly([[-190, -270], [-90, -330], [40, -250], [20, -225], [-90, -295], [-180, -240]], '#C98E1B');
  disc(-70, -150, 40, '#C98E1B'); disc(-70, -150, 18, '#8E1E2E');
  wheel(-190, -30, 120, 0.4); ctx.restore();
}
// upper body of a character, cut at the waist (used for reclining and kneeling poses)
function torso(c, x, y, s, rot, o, flip = false) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.rect(-900, -1100, 1800, 1100 - 40 * s); ctx.clip();
  hero(c, { ...o, x: 0, y: 0, s, flip }); ctx.restore();
}
// Ravan propped up, legs stretched out to the right. (x, y) = hips
function recline(t, x, y, s, o = {}) {
  torso(RAVAN1, x, y, s, o.rot ?? -0.42, { t, eyes: 'sad', mouth: 'flat', look: 0.5, armR: [0.75, 0.35], armL: [-0.15, -0.1], ...o });
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const leg = (dy, col, knee) => {
    stroke([[0, -20 + dy], [200, -80 + dy + knee], [390, 35 + dy]], '#1E1416', 82); stroke([[0, -20 + dy], [200, -80 + dy + knee], [390, 35 + dy]], col, 72);
    poly([[372, 0 + dy], [418, -4 + dy], [440, 66 + dy], [386, 66 + dy]], K.P.ravShade); stroke([[368, 16 + dy], [412, 8 + dy]], K.P.gold, 10);
  };
  leg(-14, K.P.ravRobeDark, -10); leg(30, K.P.ravRobe, 50);
  poly([[-95, -62], [70, -80], [110, 40], [-90, 60]], K.P.ravRobe); stroke([[-86, -52], [68, -70]], K.P.gold, 22); stroke([[-86, 54], [104, 36]], K.P.gold, 8);
  ctx.restore();
}
// scene: chariot + reclining Ravan on the ground, hips at (x, y)
function fallen(t, x, y, s, o = {}) { chariot(x - 190 * s, y + 20 * s, s); recline(t, x, y, s, o); }
// Lakshman on his knees, hands joined, facing left (towards Ravan); (x, g) = knees on ground
function kneel(t, x, g, s, o = {}) {
  torso(K.LAKSHMAN, x, g - 80 * s, s, -0.05, { t, eyes: 'n', mouth: 'flat', look: 0.6, ...HANDS, ...o }, true);
  ctx.save(); ctx.translate(x, g - 80 * s); ctx.scale(s, s);
  poly([[-80, -55], [75, -55], [110, 75], [-160, 80], [-170, 35], [-85, 10]], K.P.saffron);
  stroke([[-160, 74], [106, 70]], K.P.yellow, 14); stroke([[-80, 12], [50, 45]], K.P.saffronDark, 8);
  poly([[105, 45], [165, 60], [160, 82], [100, 82]], K.P.lakShade);
  ctx.restore();
}
const speak = (t) => (Math.sin(t * 13) > 0 ? 'o' : 'flat');
// Ravan close-up, resting against the chariot
function ravanClose(t, o = {}) { FX.glow(540, 880, 520, '#FFC45A', 0.3); chariot(330, 1420, 1.7); recline(t, 720, 1490, 1.45, { rot: -0.3, look: 0, ...o }); }
// lesson number card: big numeral + short phrase
function lesson(lt, n, phrase, w = 0) {
  big(lt, w, n, 540, 420, 230);
  if (phrase) big(lt, w + 0.15, phrase, 540, 610, 92, '#FFF4DC');
}
function lamp(t, x, y, s, lit) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (lit > 0) { FX.glow(0, -90, 330, '#FFB84D', 0.8 * lit); FX.flames(0, -20, 90 * lit, 190 * lit, t, 1); }
  ctx.beginPath(); ctx.moveTo(-150, -20); ctx.quadraticCurveTo(0, 150, 150, -20); ctx.closePath(); ctx.fillStyle = '#B8742F'; ctx.fill();
  stroke([[-150, -20], [150, -20]], '#FFD36B', 16); poly([[-60, 65], [60, 65], [90, 110], [-90, 110]], '#8A5A2B');
  ctx.restore();
}
function cloud(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [dx, dy, r] of [[-120, 20, 90], [0, -30, 130], [130, 10, 100], [20, 50, 110]]) disc(dx, dy, r, '#1A0E26');
  for (const sd of [-1, 1]) { disc(sd * 45, -20, 20, '#FF5A3A'); stroke([[sd * 80, -62], [sd * 20, -40]], '#FF5A3A', 10); }
  ctx.restore();
}
function box(t, x, y, s) {   // locked, glowing secret box
  FX.glow(x, y - 40, 420 * s, '#FFD36B', 0.75);
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  poly([[-230, -90], [230, -90], [210, 150], [-210, 150]], '#7A3A22'); poly([[-240, -90], [-200, -190], [200, -190], [240, -90]], '#9C5A30');
  for (const bx of [-160, 160]) stroke([[bx, -185], [bx, 145]], '#F2B632', 24);
  stroke([[-235, -90], [235, -90]], '#FFE08A', 16);
  ctx.beginPath(); ctx.arc(0, -55, 48, Math.PI, 0); ctx.strokeStyle = '#D9D4C8'; ctx.lineWidth = 22; ctx.stroke();
  poly([[-70, -55], [70, -55], [70, 55], [-70, 55]], '#F2B632'); disc(0, -8, 18, '#3A1E14'); poly([[-8, -8], [8, -8], [12, 34], [-12, 34]], '#3A1E14');
  ctx.restore(); FX.sparkles(x, y - 80, 330 * s, t, 14);
}
const vanara = (t, x, y, s, o = {}) => hero({ ...K.HANUMAN, hair: 'bald', necklace: false, ...(o.c || {}) }, { x, y, s, t, armR: ARM.up, armL: [-2.75, -0.15], eyes: 'n', mouth: 'grin', ...o });

export function buildShots() {
  // ---- line 0: the arrow, then "learn from him" ----
  shot(0, 'shot', { punch: 0.06, zoom: 0.08, cam: [540, 800], shake: (lt) => 16 * (1 - clamp(lt / 0.4)), note: 'HOOK: Ram has released the golden arrow, flying at ten-headed Ravan' }, (lt, d, t, w) => {
    battlefield(t, { sunX: 820 }); FX.vignette(0.3);
    hero(K.RAVAN, { x: 770, y: feet(0.56, 1300), s: 0.56, t, flip: true, armR: [0.9, 1.2], eyes: 'wide', mouth: 'shout', look: 0.5 });
    hero(K.RAM, { x: 210, y: feet(1.0, 1340), s: 1.0, t, noQuiver: false, armR: ARM.bowHold, armL: [1.5, 0.9], eyes: 'n', mouth: 'flat', look: 0.6, holdR: (x, y) => K.bow(x, y, 0.72, 1.15, 0) });
    const u = clamp(0.3 + 0.7 * lt / (w + 0.25)), ax = lerp(470, 790, u), ay = lerp(620, 900, u), a = Math.atan2(280, 320);
    FX.glow(ax, ay, 190, '#FFE08A', 0.9); K.arrow(ax, ay, a, 1.3, 1); FX.sparkles(ax - 90, ay - 70, 130, t, 10);
    const b = seg(lt, w + 0.2, w + 0.55); if (b > 0) { FX.glow(790, 900, 180 + 340 * b, '#FFF6D0', 1 - 0.5 * b); FX.shockLines(790, 900, 80 + 160 * b, 1 - b, '#FFE08A'); }
    FX.shockLines(520, 640, 40 + 140 * clamp(lt / 0.35), 1 - clamp(lt / 0.35), '#FFF6D0');
    big(lt, w, 'Arrow!', 760, 430, 150);
  });
  add(Wd('then', 0) - 0.08, { zoom: 0.1, note: 'Ram points; Lakshman turns towards the fallen Ravan' }, (lt, d, t) => {
    const turn = Wd('brother', 0) - (Wd('then', 0) - 0.08), w = Wd('learn', 0) - (Wd('then', 0) - 0.08);
    battlefield(t); FX.vignette(0.3);
    fallen(t, 810, 1215, 0.46);
    hero(K.RAM, { x: 190, y: feet(0.8, 1320), s: 0.8, t, armR: ARM.point, eyes: 'n', mouth: 'flat', look: 0.6 });
    hero(K.LAKSHMAN, { x: lerp(510, 560, eo(seg(lt, turn, d))), y: feet(0.77, 1325), s: 0.77, t, flip: lt < turn, walk: lt > turn + 0.15 ? lt * 7 : null, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.6 });
    big(lt, w, 'Learn from him', 540, 340, 112);
  });
  // ---- line 1: a great scholar ----
  shot(1, 'Ravan', { zoom: 0.12, cam: [540, 820], note: 'Ravan the scholar with a manuscript, folk tale pill' }, (lt, d, t, w) => {
    backdrop('#2C1A4A', '#6A2E5E', '#E0742C'); FX.glow(540, 850, 620, '#FFC45A', 0.4); embers(t);
    hero(RAVAN1, { x: 540, y: 1520, s: 1.45, t, armR: [0.6, 1.9], armL: [-0.6, -1.9], eyes: 'n', mouth: 'smile', look: 0.1 });
    poly([[300, 1150], [780, 1150], [780, 1270], [300, 1270]], '#F2DDA8'); for (let k = 0; k < 3; k++) stroke([[340, 1180 + k * 32], [740, 1180 + k * 32]], '#8A5A2B', 7);
    for (const x of [330, 750]) disc(x, 1210, 12, '#8E1E2E');
    FX.pill('Folk tale', 540, 330, 52, '#6A3A8A', '#FFFFFF', pop(lt, 0));
  });
  add(Wd('was', 1) - 0.08, { zoom: 0.14, cam: [540, 820], note: 'ten heads light up, palm leaves float: scholar' }, (lt, d, t) => {
    const w = Wd('scholar', 1) - (Wd('was', 1) - 0.08);
    backdrop('#1E1238', '#4A2058', '#B8522C'); FX.glow(540, 850, 700, '#FFD36B', 0.5); embers(t);
    hero(K.RAVAN, { x: 540, y: 1330, s: 1.0, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0, heads: eo(seg(lt, 0, 0.6)) });
    for (let i = 0; i < 6; i++) { const x = 90 + i * 180, y = 600 + (i % 2) * 560 + Math.sin(t * 2 + i) * 18; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(i * 2) * 0.3); poly([[-70, -28], [70, -28], [70, 28], [-70, 28]], '#F2DDA8'); stroke([[-48, -6], [48, -6]], '#8A5A2B', 6); stroke([[-48, 12], [30, 12]], '#8A5A2B', 6); ctx.restore(); }
    big(lt, w, 'Great scholar', 540, 420, 130);
  });
  // ---- line 2: at his head, silence ----
  shot(2, 'stood', { zoom: 0.12, cam: [480, 900], note: 'Lakshman walks up and stands by Ravan\'s head' }, (lt, d, t, w) => {
    battlefield(t); FX.vignette(0.3);
    fallen(t, 640, 1225, 0.82, { eyes: 'closed', look: -0.2 });
    const u = eo(seg(lt, 0, w + 0.4));
    hero(K.LAKSHMAN, { x: lerp(20, 250, u), y: feet(0.9, 1350), s: 0.9, t, walk: u < 0.98 ? lt * 8 : null, armR: ARM.chest, eyes: 'n', mouth: 'flat', look: 0.7 });
  });
  add(Wd('head', 2) - 0.08, { zoom: 0.18, cam: [540, 840], note: 'Ravan close-up: he stays silent, turns his face away' }, (lt, d, t) => {
    const w = Wd('Silence', 2) - (Wd('head', 2) - 0.08);
    battlefield(t, { sunX: 200 }); ravanClose(t, { eyes: 'closed', look: -0.8 });
    big(lt, w, '...silence', 540, 400, 130, '#E8D8FF');
  });
  // ---- line 3: Ram's advice ----
  shot(3, 'Lakshman', { zoom: 0.14, cam: [540, 820], note: 'Ram close-up, teaching, raised hand' }, (lt, d, t, w) => {
    battlefield(t, { sunX: 540 }); FX.glow(540, 870, 520, '#FFE9A0', 0.4); FX.vignette(0.3);
    hero(K.RAM, { x: 500, y: 1520, s: 1.45, t, armR: ARM.bless, eyes: 'n', mouth: lt < d - 0.2 ? speak(t) : 'smile', look: 0.2 });
    big(lt, w, 'Want wisdom?', 540, 400, 110);
  });
  add(Wd('student', 3) - 0.08, { zoom: 0.16, cam: [700, 1100], note: 'insert: the teacher\'s feet glow' }, (lt, d, t) => {
    const w = Wd('teacher', 3) - (Wd('student', 3) - 0.08);
    battlefield(t, { sunX: 300 }); FX.vignette(0.35);
    FX.glow(830, 1220, 340, '#FFE08A', 0.8);
    recline(t, 120, 1190, 1.45, { rot: -0.7, armR: [0.2, 0.1] });
    FX.sparkles(830, 1190, 220, t, 14);
    big(lt, w, "Teacher's feet", 540, 420, 112);
  });
  // ---- line 4: at his feet ----
  shot(4, 'feet', { zoom: 0.14, cam: [620, 960], note: 'Lakshman kneels at Ravan\'s feet, hands joined' }, (lt, d, t, w) => {
    battlefield(t); FX.vignette(0.3);
    fallen(t, 390, 1225, 0.85);
    const u = eo(seg(lt, 0, w + 0.4));
    kneel(t, 870, lerp(1180, 1290, u), 0.85, { eyes: u > 0.9 ? 'closed' : 'n' });
    FX.glow(720, 1220, 180, '#FFE08A', 0.5 * u);
  });
  add(Wd('and', 4) - 0.08, { zoom: 0.18, cam: [540, 850], note: 'Ravan opens his eyes and speaks' }, (lt, d, t) => {
    const w = Wd('spoke', 4) - (Wd('and', 4) - 0.08);
    battlefield(t, { sunX: 200 }); ravanClose(t, { eyes: lt < w ? 'closed' : 'n', mouth: lt < w ? 'flat' : speak(t), look: 0.6 });
    if (lt > w) FX.rings(640, 900, t, '#FFE08A', 3, 0);
    big(lt, w, 'He speaks!', 540, 400, 140);
  });
  // ---- line 5: lesson 1 ----
  shot(5, 'First', { zoom: 0.1, cam: [540, 850], note: 'lesson 1: numeral over Ravan' }, (lt, d, t, w) => {
    battlefield(t, { sunX: 200 }); ravanClose(t, { eyes: 'n', mouth: speak(t) }); lesson(lt, '1', '', w);
  });
  add(Wd('Do', 5) - 0.08, { zoom: 0.16, cam: [540, 950], note: 'lesson 1: a lamp is lit at once' }, (lt, d, t) => {
    backdrop('#2C1A4A', '#7A3460', '#E0742C'); embers(t);
    const lit = eo(seg(lt, 0.25, 0.55)); lamp(t, 540, 1130, 1.5, lit);
    const tx = lerp(860, 600, eo(seg(lt, 0, 0.25))), away = lerp(0, 220, eo(seg(lt, 0.6, 1.1)));
    stroke([[tx + 330 + away, 700], [tx + away, 950]], '#8A5A2B', 18); FX.flames(tx + away, 960, 46, 84, t, 1); stroke([[tx + 420 + away, 640], [tx + 280 + away, 740]], K.P.lakSkin, 80);
    lesson(lt, '1', 'Do good now', 0);
  });
  add(Wd('Keep', 5) - 0.08, { zoom: 0.08, cam: [540, 950], note: 'lesson 1: a dark cloud is pushed away' }, (lt, d, t) => {
    backdrop('#2C1A4A', '#8A3E6A', '#F28C3C'); embers(t);
    const u = eo(seg(lt, 0.1, d)), x = lerp(500, 830, u);
    cloud(x, 1000, 1.25);
    hero(RAVAN1, { x: lerp(110, 250, u), y: feet(1.0, 1330), s: 1.0, t, armR: [1.2, 0.3], armL: [0.9, 0.7], eyes: 'n', mouth: 'flat', look: 0.6 });
    lesson(lt, '1', 'Delay the bad', 0);
  });
  // ---- line 6: lesson 2 ----
  shot(6, 'Second', { zoom: 0.1, cam: [540, 850], note: 'lesson 2: numeral over Ravan' }, (lt, d, t, w) => {
    battlefield(t, { sunX: 200 }); ravanClose(t, { eyes: 'n', mouth: speak(t) }); lesson(lt, '2', '', w);
  });
  add(Wd('your', 6) - 0.08, { zoom: 0.14, cam: [540, 950], note: 'lesson 2: tiny monkey, giant shadow' }, (lt, d, t) => {
    backdrop('#3A2250', '#B8522C', '#F2A04A'); FX.glow(540, 1000, 600, '#FFD36B', 0.6);
    poly([[-400, 1240], [1500, 1240], [1500, 2400], [-400, 2400]], '#46222E');
    const g = eo(seg(lt, 0.1, 0.9)), s = lerp(0.36, 1.0, g);
    FX.silhouette(() => vanara(t, 600, feet(s, 1250), s), '#24102C', 0.9);
    vanara(t, 250, feet(0.36, 1270), 0.36, { look: 0.5 });
    lesson(lt, '2', 'No enemy is small', 0);
  });
  // ---- line 7: the vanaras and Lanka ----
  shot(7, 'monkeys', { zoom: 0.14, cam: [540, 850], shake: () => 3, note: 'the vanara army cheers' }, (lt, d, t, w) => {
    battlefield(t); FX.vignette(0.3);
    [[150, 0.62], [930, 0.66], [370, 0.8], [720, 0.84]].forEach(([x, s], i) => vanara(t, x, feet(s, 1280 + i * 15) - Math.abs(Math.sin(t * 7 + i * 1.7)) * 45, s, { look: i % 2 ? -0.4 : 0.4 }));
    big(lt, w, 'Monkey army', 540, 420, 130);
  });
  add(Wd('lost', 7) - 0.08, { zoom: 0.16, cam: [540, 850], shake: () => 4, note: 'Lanka burns, vanaras on the shore' }, (lt, d, t) => {
    const w = Wd('kingdom', 7) - (Wd('lost', 7) - 0.08);
    PL.lanka(t); FX.flash('#FF5A1E', 0.16);
    [[200, 160, 260], [400, 200, 360], [580, 180, 420], [760, 220, 330], [930, 150, 250]].forEach(([x, wd, h], i) => FX.flames(x, 1080 - (i % 2) * 60, wd, h, t + i, 0.95));
    FX.glow(540, 850, 700, '#FF8A2A', 0.45); embers(t, 40);
    FX.silhouette(() => { for (let i = 0; i < 3; i++) vanara(t, 180 + i * 360, feet(0.45, 1380) - Math.abs(Math.sin(t * 7 + i)) * 30, 0.45); }, '#1A0A1E', 1);
    big(lt, w, 'Lanka lost', 540, 420, 140, '#FFB04A');
  });
  // ---- line 8: lesson 3 ----
  shot(8, 'Third', { zoom: 0.1, cam: [540, 850], note: 'lesson 3: numeral over Ravan' }, (lt, d, t, w) => {
    battlefield(t, { sunX: 200 }); ravanClose(t, { eyes: 'n', mouth: speak(t) }); lesson(lt, '3', '', w);
  });
  add(Wd('your', 8) - 0.08, { zoom: 0.16, cam: [540, 950], note: 'lesson 3: locked glowing box' }, (lt, d, t) => {
    backdrop('#1E1238', '#4A2058', '#A8482C'); embers(t);
    box(t, 540, lerp(940, 1040, eob(seg(lt, 0, 0.3))), 1.25);
    lesson(lt, '3', 'Guard secrets', 0);
  });
  // ---- line 9: the secret ----
  shot(9, 'own', { zoom: 0.18, cam: [540, 850], note: 'Ravan close-up, rueful' }, (lt, d, t, w) => {
    battlefield(t, { sunX: 820 }); FX.flash('#1E1238', 0.3); ravanClose(t, { eyes: 'sad', mouth: speak(t), look: -0.4 });
    big(lt, w, 'My secret...', 540, 400, 120, '#FFB04A');
  });
  add(Wd('told', 9) - 0.08, { zoom: 0.14, cam: [540, 850], note: 'Vibhishan whispers the secret to Ram' }, (lt, d, t) => {
    const w = Wd('Ram', 9) - (Wd('told', 9) - 0.08);
    backdrop('#1E1238', '#6A2E5E', '#E0742C'); FX.glow(540, 850, 500, '#FFC45A', 0.35); embers(t);
    const lean = eo(seg(lt, 0, 0.6));
    hero(K.RAM, { x: 760, y: 1500, s: 1.2, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.3 });
    hero(VIBHISHAN, { x: lerp(220, 350, lean), y: 1500, s: 1.2, t, armR: [1.35, 2.15], eyes: 'n', mouth: speak(t), look: 0.8, headTilt: 0.14 * lean });
    FX.rings(530, 960, t, '#FFF4DC', 3, 0);
    big(lt, 0.1, 'Vibhishan', 340, 420, 80, '#FFF4DC'); big(lt, w, 'Ram', 790, 420, 100);
  });
  // ---- line 10: which lesson? ----
  const cards = (lt, y) => ['1', '2', '3'].forEach((n, i) => {
    const k = pop(lt, i * 0.18); if (k <= 0) return;
    ctx.save(); ctx.translate(220 + i * 320, y + Math.sin(lt * 4 + i * 2) * 10); ctx.scale(k, k);
    disc(0, 0, 128, '#F2B632'); disc(0, 0, 108, '#3A1E5A'); FX.glowText(n, 0, 8, 150, '#FFD23F'); ctx.restore();
  });
  shot(10, 'next', { zoom: 0.08, cam: [540, 850], note: 'which lesson: 1 2 3' }, (lt, d, t, w) => {
    backdrop('#2C1A4A', '#8A3E6A', '#F28C3C'); embers(t);
    cards(lt, 720);
    fallen(t, 540, 1240, 0.68);
  });
  add(Wd('secret', 10) - 0.08, { punch: 0.06, zoom: 0.06, cam: [540, 850], note: 'calm end card: 1 2 3, subscribe pill, slow fade' }, (lt, d, t) => {
    battlefield(t); FX.vignette(0.45);
    fallen(t, 430, 1240, 0.66); kneel(t, 850, 1290, 0.66, { eyes: 'closed' });
    cards(lt + 1, 480);
    FX.pill('Follow for the next secret', 540, 760, 50, '#D9651E', '#FFFFFF', eo(seg(lt, 0.3, 0.8)));
    endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
