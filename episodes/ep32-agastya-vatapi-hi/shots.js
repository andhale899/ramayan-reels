// HINDI copy of ../ep32-agastya-vatapi/shots.js (anchors + on-screen text in Hindi). EP 32: THE SAGE WHO ATE A DEMON. One shot per line, placed on the narration's words.
// Look: turmeric yellow + maroon. Signature visual: a feast plate, a rumbling belly, Ilvala shouting "Vatapi, come out!".
// Local: feastHall, plate, AGASTYA, ILVALA, VATAPI.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const AGASTYA = { ...K.SAGE, skin: '#B98A62', shade: '#9C7050', stole: '#7A1E2C', stoleDark: '#5A1420', lower: '#E8B030', lowerDark: '#B98316', top: '#E8B030' };
const ILVALA = { ...K.SUBAHU, skin: '#6A3A44', shade: '#4E2A32', lower: '#7A1E2C', lowerDark: '#5A1420' };
const VATAPI = { ...K.MARICHA, skin: '#8A5A3A', shade: '#6E4630' };
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
// one shot per line i; key = a word in that line; draw(lt, d, t, w) with w = key word time inside the shot
function shot(i, key, o, draw) {
  const st = cut(i), w = Wd(key, i) - st;
  S.push({ id: 'S' + String(i + 1).padStart(2, '0'), at: st, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.14, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(st + (i ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(st + w, o.hit, { gain: 0.6 });
}
const pillAt = (lt, w, text, x, y, col, size = 54) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));

function feastHall(t) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#4A1420'); g.addColorStop(0.6, '#8A2A34'); g.addColorStop(1, '#C9881E');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  for (let i = 0; i < 4; i++) { ctx.fillStyle = '#3A0E18'; ctx.fillRect(90 + i * 300, 300, 50, 1000); }
  FX.glow(540, 520, 480, '#FFC060', 0.35);
  ctx.fillStyle = '#5A2A1C'; ctx.fillRect(-400, 1260, 1900, 1200);
}
function plate(x, y, s, t, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#B98316'; ctx.beginPath(); ctx.ellipse(0, 20, 300, 70, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#F2D28A'; ctx.beginPath(); ctx.ellipse(0, 0, 260, 55, 0, 0, TAU); ctx.fill();
  for (const [dx, col] of [[-130, '#E8742C'], [0, '#F2BE2E'], [130, '#8A3A1C']]) { ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(dx, -30, 70, 55, 0, 0, TAU); ctx.fill(); }
  for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-120 + i * 80, -100); ctx.quadraticCurveTo(-140 + i * 80 + Math.sin(t * 2 + i) * 20, -170, -120 + i * 80, -240); ctx.stroke(); }
  ctx.restore();
}
export function buildShots() {
  // 0 · HOOK
  shot(0, 'राक्षस', { zoom: 0.16, cam: [540, 790], shake: (lt) => (lt > 2.2 ? 5 : 0), note: 'HOOK: Agastya close-up, patting belly, big text', hit: 'slam' }, (lt, d, t, w) => {
    feastHall(t); FX.vignette(0.45);
    hero(AGASTYA, { x: 540, y: 1530, s: 1.65, t, armR: ARM.chest, eyes: 'n', mouth: lt > w ? 'smile' : 'flat', look: 0.1 });
    FX.glowText('राक्षस को खा गए', 540, 300, 120, '#FFD040', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'भाई', { pan: [-30, 0, 30, 0], note: 'two demon brothers in the forest' }, (lt, d, t, w) => {
    PL.forest(t, { dark: 1 }); FX.flash('#4A1420', 0.3); FX.vignette(0.5);
    hero(ILVALA, { x: 290, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.hip, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.4 });
    hero(VATAPI, { x: 790, y: feet(0.95, 1400), s: 0.95, t, flip: true, armR: ARM.hip, eyes: 'angry', mouth: 'grin', brow: -1, look: -0.4 });
    pillAt(lt, w, 'इल्वल', 290, 420, '#7A1E2C', 46); pillAt(lt, w + 0.5, 'वातापि', 790, 420, '#7A1E2C', 46);
  });
  shot(2, 'घृणा', { zoom: 0.22, cam: [540, 780], hit: 'thud', note: 'Ilvala glares close-up' }, (lt, d, t) => {
    feastHall(t); FX.flash('#3A0A14', 0.3); FX.vignette(0.55);
    hero(ILVALA, { x: 540, y: 1560, s: 1.75, t, armR: ARM.down, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.2 });
  });
  shot(3, 'भोज', { pan: [20, 0, -20, 0], note: 'grand feast hall, Ilvala welcomes a sage' }, (lt, d, t, w) => {
    feastHall(t);
    plate(540, 1250, 1.2, t);
    hero(ILVALA, { x: 250, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.6 });
    hero(K.SAGE, { x: 840, y: feet(0.9, 1400), s: 0.9, t, flip: true, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: -0.4 });
    pillAt(lt, w, 'बड़ा भोज', 540, 380, '#C9881E');
  });
  shot(4, 'व्यंजन', { cam: [540, 830], zoom: 0.18, hit: 'pop', note: 'plate with steam, Vatapi\'s grinning shadow face in the steam' }, (lt, d, t, w) => {
    feastHall(t); plate(540, 1200, 1.6, t); FX.vignette(0.4);
    const k = eo(seg(lt, w, w + 0.6)); ctx.save(); ctx.globalAlpha = 0.6 * k; hero(VATAPI, { x: 540, y: feet(0.7, 1000), s: 0.7, t, eyes: 'angry', mouth: 'grin', brow: -1 }); ctx.restore();
    pillAt(lt, w + 0.2, 'रूप बदलने वाला', 540, 420, '#7A1E2C');
  });
  shot(5, 'चिल्लाया', { zoom: 0.22, cam: [540, 780], shake: (lt, ) => 6, hit: 'slam', note: 'Ilvala shouts, sound rings' }, (lt, d, t, w) => {
    feastHall(t); FX.vignette(0.5);
    hero(ILVALA, { x: 540, y: 1560, s: 1.7, t, armR: ARM.up, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.1 });
    FX.rings(540, 1000, Math.max(0, lt - w), '#FFD040', 3, 0);
    pillAt(lt, w, 'वातापि, बाहर आओ!', 540, 330, '#7A1E2C', 50);
  });
  shot(6, 'दहाड़ता', { zoom: 0.18, shake: (lt) => 8, hit: 'slam', note: 'flash and smoke, a sage covers his face (no gore)' }, (lt, d, t, w) => {
    feastHall(t); FX.flash('#FFFFFF', 0.4 * (1 - clamp((lt - w) * 3))); FX.smoke(540, 1000, 300, eo(seg(lt, w - 0.2, w + 0.8)), '#3A1E4A', 0.7); FX.vignette(0.5);
    hero(K.SAGE, { x: 540, y: feet(1.2, 1450), s: 1.2, t, armR: ARM.chest, armL: [-0.3, -2.4], eyes: 'closed', mouth: 'o', headTilt: 0.2, look: 0.1 });
  });
  shot(7, 'कितने', { pan: [-30, 0, 30, 0], zoom: 0.1, note: 'a row of sages fading into golden light' }, (lt, d, t, w) => {
    feastHall(t); FX.vignette(0.5);
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 1 - 0.22 * i; hero(K.SAGE, { x: 180 + i * 240, y: feet(0.7, 1380), s: 0.7, t, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.2 }); ctx.restore(); }
    FX.sparkles(540, 800, 500, t, 14, '#FFD890', 0.7);
    pillAt(lt, w, 'कितने ऋषि मारे गए', 540, 380, '#5A1420');
  });
  shot(8, 'अगस्त्य', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Agastya portrait, glowing, name pill' }, (lt, d, t, w) => {
    feastHall(t); FX.glow(540, 760, 560, '#FFE6A0', 0.5); FX.vignette(0.3);
    hero(AGASTYA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
    pillAt(lt, w, 'ऋषि अगस्त्य', 540, 300, '#C9881E', 56);
  });
  shot(9, 'हर', { pan: [20, 0, -20, 0], note: 'Agastya at the feast, eating calmly; Ilvala waits grinning' }, (lt, d, t, w) => {
    feastHall(t); plate(540, 1250, 1.3, t);
    hero(AGASTYA, { x: 760, y: feet(1.05, 1400), s: 1.05, t, flip: true, armR: ARM.chest, eyes: 'n', mouth: lt % 0.8 < 0.4 ? 'o' : 'flat', look: -0.3 });
    hero(ILVALA, { x: 250, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.hip, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.5 });
    pillAt(lt, w, 'हर कौर', 540, 380, '#C9881E');
  });
  shot(10, 'चिल्लाया', { zoom: 0.22, cam: [540, 780], shake: () => 6, hit: 'slam', note: 'Ilvala shouts again' }, (lt, d, t, w) => {
    feastHall(t); FX.vignette(0.5);
    hero(ILVALA, { x: 540, y: 1560, s: 1.7, t, armR: ARM.up, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.1 });
    FX.rings(540, 1000, Math.max(0, lt - w), '#FFD040', 3, 0);
    pillAt(lt, w, 'वातापि, बाहर आओ!', 540, 330, '#7A1E2C', 50);
  });
  shot(11, 'गड़गड़ाहट', { zoom: 0.2, cam: [540, 880], shake: (lt) => 5, hit: 'thud', note: 'silence, Agastya belly rumbles; sound rings from belly' }, (lt, d, t, w) => {
    feastHall(t); FX.vignette(0.4);
    hero(AGASTYA, { x: 540, y: 1560, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'flat', look: 0.1 });
    FX.rings(540, 1200, t, '#FFD890', 3, 0);
    pillAt(lt, w, '...गड़गड़ाहट', 540, 330, '#5A1420', 64);
  });
  shot(12, 'पच', { zoom: 0.22, cam: [540, 790], hit: 'pop', note: 'Agastya pats belly, calm smile' }, (lt, d, t, w) => {
    feastHall(t); FX.glow(540, 760, 520, '#FFE6A0', 0.4); FX.vignette(0.3);
    hero(AGASTYA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, eyes: 'n', mouth: 'smile', look: 0.1 });
    FX.sparkles(540, 800, 320, t, 10, '#FFE08A', eo(seg(lt, w, w + 0.4)));
    pillAt(lt, w, 'पच गया', 540, 300, '#C9881E', 64);
  });
  shot(13, 'झपटा', { zoom: 0.16, shake: (lt) => (lt > 1.4 ? 8 : 3), hit: 'slam', note: 'Ilvala charges, Agastya glance, white flash, ash drifts' }, (lt, d, t, w) => {
    feastHall(t);
    const k = eo(seg(lt, 0, 1.3)); hero(ILVALA, { x: lerp(120, 380, k), y: feet(1.0, 1400), s: 1.0, t, run: lt * 10, walk: lt * 10, armR: ARM.up, eyes: 'angry', mouth: 'shout', brow: -1, look: 0.8 });
    hero(AGASTYA, { x: 800, y: feet(1.0, 1400), s: 1.0, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.4 });
    const g = Wd('दृष्टि', 13) - L(13) + 0.08; FX.flash('#FFFFFF', 0.6 * Math.max(0, 1 - Math.abs(lt - g) * 2.5)); FX.sparkles(380, 1000, 260, lt, 14, '#9A9488', eo(seg(lt, g, g + 0.6)));
  });
  shot(14, 'सुरक्षित', { pan: [30, 0, -30, 0], zoom: 0.1, note: 'peaceful sunlit forest' }, (lt, d, t, w) => {
    PL.forest(t, {}); FX.glow(540, 700, 600, '#FFE6A0', 0.35); FX.sparkles(540, 900, 500, t, 14, '#FFE08A', 0.5);
    hero(K.SAGE, { x: 540, y: feet(0.9, 1400), s: 0.9, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
    pillAt(lt, w, 'फिर सुरक्षित', 540, 380, '#2F7A4B');
  });
  shot(15, 'राम', { pan: [-30, 0, 30, 0], note: 'Ram arrives at the hermitage' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'day' }); FX.vignette(0.3);
    hero(K.RAM, { x: 300 + lt * 70, y: feet(0.95, 1400), s: 0.95, t, walk: lt * 4, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4 });
    pillAt(lt, w, 'निर्वासित राजकुमार राम', 540, 380, '#C9881E', 44);
  });
  shot(16, 'मुस्कुराए', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Agastya smiles' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'day' }); FX.glow(540, 760, 520, '#FFE6A0', 0.4); FX.vignette(0.35);
    hero(AGASTYA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, eyes: 'n', mouth: lt > w ? 'smile' : 'flat', look: 0.1 });
  });
  shot(17, 'रख', { cam: [540, 830], hit: 'pop', note: 'Agastya reaches toward Ram, a golden glow hides a gift' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'dusk' }); FX.vignette(0.35);
    hero(AGASTYA, { x: 300, y: feet(1.05, 1400), s: 1.05, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.6 });
    hero(K.RAM, { x: 800, y: feet(0.95, 1400), s: 0.95, t, flip: true, armR: ARM.down, eyes: 'wide', mouth: 'flat', look: -0.5 });
    const k = eob(seg(lt, w, w + 0.5)); FX.glow(540, 1000, 220 * k, '#FFE08A', 0.7); FX.sparkles(540, 1000, 160 * k, t, 10, '#FFFFFF', k);
    pillAt(lt, w, 'राम के लिए उपहार?', 540, 360, '#C9881E', 50);
  });
  shot(18, 'आगे', { punch: 0, zoom: 0.08, note: 'calm end card: Agastya and Ram at the hermitage, slow fade' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'dusk' }); FX.glow(540, 800, 600, '#FFE6A0', 0.3); FX.vignette(0.4);
    hero(AGASTYA, { x: 330, y: feet(0.9, 1330), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.4 });
    hero(K.RAM, { x: 740, y: feet(0.9, 1330), s: 0.9, t, flip: true, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.4 });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#C9881E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
