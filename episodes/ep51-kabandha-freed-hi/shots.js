// HINDI copy of ../ep51-kabandha-freed/shots.js (anchors + on-screen text in Hindi). EP 51: THE MONSTER WHO SHOWED RAM THE WAY. One shot per line, placed on the narration's words.
// Look: fire orange to sky blue. Signature visual: the pyre turning into a shining figure on a sky chariot, pointing to a far hill.
// Local: KABANDHA, GANDHARVA, SUGRIVA, SHABARI, kabandha(), pyre(), hillBg(), monkeyRow().
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const S = [], CUES = [];
const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
const hero = (c, o) => K.hero(c, { noQuiver: true, ...o });
function shot(i, key, o, draw) {
  const st = cut(i), w = Wd(key, i) - st;
  S.push({ id: 'S' + String(i + 1).padStart(2, '0'), at: st, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.14, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(st + (i ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(st + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#C9581C', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
const GANDHARVA = { ...K.INDRA, skin: '#E8C49A', shade: '#CCA67C', lower: '#F2F6FA', lowerDark: '#B3C4D0', stole: '#2F8FC0', stoleDark: '#206890' };
const SUGRIVA = { ...K.HANUMAN, skin: '#C98A4A', shade: '#A86E36', muzzle: '#E4B27A', lower: '#2F6E9A', lowerDark: '#1E4E74', stole: '#E8742C', stoleDark: '#BF5A1C' };
const SHABARI = { ...K.MANTHARA, saree: '#B9703C', sareeDark: '#8A5026', blouse: '#6A8A4A', hairCol: '#E4E0DA' };
// the headless giant: dark body, one glowing eye and a mouth in the belly, long arms; calm in a dim forest. a = glow of the eye
function kabandha(x, y, s, t, a = 1, arms = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const sd of [-1, 1]) { ctx.strokeStyle = '#2A1A3A'; ctx.lineCap = 'round'; ctx.lineWidth = 70; ctx.beginPath(); ctx.moveTo(sd * 150, -120); ctx.quadraticCurveTo(sd * (260 + 260 * arms), -60 + Math.sin(t * 2 + sd) * 20, sd * (330 + 330 * arms), 140 + 120 * (1 - arms)); ctx.stroke(); }
  ctx.fillStyle = '#2A1A3A'; ctx.beginPath(); ctx.ellipse(0, 0, 230, 270, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#3A2650'; ctx.beginPath(); ctx.ellipse(-50, -60, 110, 150, 0, 0, TAU); ctx.fill();
  FX.glow(0, 20, 150, '#FFB020', 0.5 * a);
  ctx.fillStyle = `rgba(255,200,60,${a})`; ctx.beginPath(); ctx.ellipse(0, 10, 54, 30, 0, 0, TAU); ctx.fill();
  ctx.fillStyle = '#140A18'; ctx.beginPath(); ctx.arc(0, 10, 15, 0, TAU); ctx.fill();
  ctx.strokeStyle = '#140A18'; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(0, 110, 54, 0.15, Math.PI - 0.15); ctx.stroke();
  ctx.restore();
}
function pyre(x, y, s, t, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  FX.glow(0, -200, 500 * k, '#FF8A2A', 0.5);
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(0, -20 - (i % 2) * 40); ctx.rotate((i - 2) * 0.12); ctx.fillStyle = i % 2 ? '#4A2A18' : '#6B4226'; ctx.beginPath(); ctx.roundRect(-230, -18, 460, 38, 18); ctx.fill(); ctx.restore(); }
  FX.flames(0, -50, 420, 640 * k, t, 1); FX.flames(-90, -50, 220, 380 * k, t + 2, 0.8); FX.flames(100, -50, 240, 420 * k, t + 4, 0.8);
  ctx.restore();
}
function fireSky(t, u = 1) {   // fire orange at the bottom, sky blue at the top; u 0 = night, 1 = bright
  const g = ctx.createLinearGradient(0, -300, 0, 1500); g.addColorStop(0, `rgb(${lerp(20, 70, u)},${lerp(24, 150, u)},${lerp(48, 220, u)})`); g.addColorStop(0.6, `rgb(${lerp(70, 150, u)},${lerp(40, 190, u)},${lerp(60, 230, u)})`); g.addColorStop(1, '#F29A4A');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2000);
  PL.sky && 0; for (let i = 0; i < 5; i++) { const x = ((i * 460 + t * 20) % 1900) - 300; ctx.fillStyle = `rgba(255,255,255,${0.25 * u})`; ctx.beginPath(); ctx.ellipse(x, 260 + (i % 3) * 330, 230, 50, 0, 0, TAU); ctx.fill(); }
}
function hillBg(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#7FB6E8'); g.addColorStop(0.7, '#F6D6A0'); g.addColorStop(1, '#F4B67A');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  FX.glow(820, 820, 380, '#FFF2C0', 0.5);
  ctx.fillStyle = '#7A8AA8'; ctx.beginPath(); ctx.moveTo(-100, 1100); ctx.lineTo(260, 760); ctx.lineTo(620, 1000); ctx.lineTo(1180, 1100); ctx.fill();
  ctx.fillStyle = '#5E7A6A'; ctx.beginPath(); ctx.moveTo(380, 1180); ctx.lineTo(760, 560 + (o.hillUp ? -40 : 0)); ctx.lineTo(1220, 1180); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3F7A8A'; ctx.fillRect(-400, 1180, 1900, 200);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; for (let i = 0; i < 9; i++) ctx.fillRect(((i * 230 + t * 30) % 1500) - 200, 1210 + (i % 4) * 36, 120, 6);
  ctx.fillStyle = '#2F7A4B'; ctx.fillRect(-400, 1380, 1900, 800);
}
function monkeyRow(t, n = 5, y = 1250, s = 0.5, u = 0) {
  for (let i = 0; i < n; i++) K.hero(i % 2 ? SUGRIVA : K.HANUMAN, { x: 120 + i * (840 / (n - 1)) + Math.sin(t * 3 + i) * 6, y: feet(s, y + (i % 2) * 40), s, t, walk: t * 6 + i, armR: i % 2 ? ARM.point : ARM.reach, armL: ARM.hip, eyes: 'n', mouth: 'smile', look: 0.3 });
}
const darkForest = (t, sc = 0) => { PL.forest(t, { scroll: sc, dark: 1 }); FX.vignette(0.55); };
export function buildShots() {
  shot(0, 'शब्दों', { zoom: 0.18, cam: [540, 790], hit: 'slam', note: 'HOOK: Ram close-up, solemn, glowing eye behind' }, (lt, d, t, w) => {
    darkForest(t); FX.glow(840, 760, 380, '#FFB020', 0.35);
    hero(K.RAM, { x: 480, y: 1520, s: 1.65, t, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.4 });
    FX.glowText('आख़िरी शब्द', 540, 280, 126, '#FFB84A', eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(1, 'सिर', { pan: [-40, 0, 40, 0], zoom: 0.1, hit: 'thud', note: 'huge Kabandha in dark forest, brothers tiny in front' }, (lt, d, t, w) => {
    darkForest(t, lt * 100); kabandha(540, 760, 1.0, t, 0.9);
    hero(K.RAM, { x: 330, y: feet(0.5, 1300), s: 0.5, t, armR: ARM.bowHold, eyes: 'n', mouth: 'flat', look: 0.6 });
    hero(K.LAKSHMAN, { x: 740, y: feet(0.5, 1300), s: 0.5, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.6 });
  });
  shot(2, 'कबंध', { zoom: 0.16, cam: [540, 790], note: 'Kabandha lying helpless, eye dimming' }, (lt, d, t, w) => {
    darkForest(t); kabandha(540, 900, 1.1, t, lerp(0.9, 0.35, lt / d), 0.4);
    nm(lt, w, 'कबंध', 540, 300, '#5A2A7A', 60);
  });
  shot(3, 'जला', { zoom: 0.2, cam: [540, 800], shake: () => 3, hit: 'pop', note: 'Kabandha pleading, rings, quote' }, (lt, d, t, w) => {
    darkForest(t); FX.rings(540, 810, t, '#FFC060', 3, 0); kabandha(540, 900, 1.2, t, 0.8, 0.3);
    nm(lt, w, '"शरीर जला दो"', 540, 300, '#C9581C', 60);
  });
  shot(4, 'गंधर्व', { zoom: 0.18, cam: [540, 790], hit: 'sparkle', note: 'radiant gandharva, heaven glow' }, (lt, d, t, w) => {
    PL.heaven(t); FX.vignette(0.3); FX.glow(540, 820, 560, '#FFF4C0', 0.5);
    hero(GANDHARVA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, armL: [-0.4, -0.3], eyes: 'n', mouth: 'smile', look: 0.1 });
    FX.sparkles(540, 800, 420, t, 14, '#FFE9A0', 1);
    nm(lt, w, 'स्वर्ग का गायक', 540, 300, '#2F8FC0', 50);
  });
  shot(5, 'श्राप', { zoom: 0.18, cam: [540, 800], shake: (lt) => 8 * Math.max(0, 1 - lt), hit: 'slam', note: 'angry sage points, gandharva turns to a monster' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.5); FX.glow(540, 820, 520, '#D83A2A', 0.25);
    hero(K.SAGE, { x: 340, y: 1390, s: 1.15, t, armR: ARM.point, eyes: 'angry', mouth: 'shout', look: 0.5 });
    const u = eo(seg(lt, w - 0.1, w + 0.8)); ctx.save(); ctx.globalAlpha = 1 - u * 0.0; if (u < 0.5) hero(GANDHARVA, { x: 800, y: 1390, s: 0.9, t, armR: ARM.beg, eyes: 'wide', mouth: 'o', look: -0.6 }); else kabandha(800, 1000, 0.5, t, u); ctx.restore();
    FX.shockLines(560, 820, 420, 0.35 * (1 - u), '#FF6A3A');
  });
  shot(6, 'जलाई', { zoom: 0.14, cam: [540, 800], hit: 'whoosh', note: 'Ram and Lakshman light the pyre, night' }, (lt, d, t, w) => {
    darkForest(t); const k = eo(seg(lt, w - 0.1, w + 0.9)); pyre(540, 1250, 0.9, t, 0.25 + 0.75 * k);
    hero(K.RAM, { x: 190, y: feet(0.75, 1330), s: 0.75, t, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.7 });
    hero(K.LAKSHMAN, { x: 890, y: feet(0.75, 1330), s: 0.75, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.7 });
  });
  shot(7, 'उठी', { pan: [0, 40, 0, -60], zoom: 0.12, hit: 'sparkle', note: 'figure rises from flames on sky chariot' }, (lt, d, t, w) => {
    const u = eio(seg(lt, 0, d)); fireSky(t, u); pyre(540, 1330, 0.8, t, 1 - 0.4 * u);
    const cy = lerp(1050, 560, u); FX.glow(540, cy, 420, '#FFE9A0', 0.5);
    K.chariotBack(540, cy, 0.7, t); hero(GANDHARVA, { x: 540, y: cy - 250, s: 0.55, t, armR: ARM.bless, armL: [-0.4, -0.3], eyes: 'n', mouth: 'smile' }); K.chariotFront(540, cy, 0.7, t);
    FX.sparkles(540, cy, 400, t, 16, '#FFF0B0', 1);
  });
  shot(8, 'चमका', { zoom: 0.18, cam: [540, 790], hit: 'pop', note: 'Kabandha freed, face close-up, sunlit smile' }, (lt, d, t, w) => {
    fireSky(t, 1); FX.glow(540, 800, 600, '#FFF4C0', 0.6);
    hero(GANDHARVA, { x: 540, y: 1520, s: 1.65, t, armR: ARM.bless, armL: [-0.4, -0.3], eyes: 'n', mouth: 'smile', look: 0.1 });
    FX.sparkles(540, 800, 440, t, 16, '#FFFFFF', 1);
  });
  shot(9, 'सुनो', { zoom: 0.14, pan: [30, 0, -30, 0], note: 'freed Kabandha in the sky speaks down to Ram' }, (lt, d, t, w) => {
    fireSky(t, 1); FX.vignette(0.25);
    hero(GANDHARVA, { x: 300, y: 920, s: 0.7, t, armR: ARM.point, eyes: 'n', mouth: 'smile', look: 0.5 });
    hero(K.RAM, { x: 780, y: feet(0.85, 1330), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.4 });
    nm(lt, w, '"सुनो, राम"', 540, 300, '#2F8FC0', 56);
  });
  shot(10, 'सुग्रीव', { zoom: 0.18, cam: [540, 800], hit: 'pop', note: 'Sugriva, sad monkey king, alone' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'dusk', hut: false }); FX.vignette(0.45);
    hero(SUGRIVA, { x: 540, y: 1520, s: 1.55, t, armR: ARM.chest, eyes: 'sad', mouth: 'frown', look: 0.3 });
    nm(lt, w, 'सुग्रीव', 540, 300, '#2F6E9A', 60);
  });
  shot(11, 'ऋष्यमूक', { pan: [-40, 20, 40, -20], zoom: 0.12, hit: 'tock', note: 'Rishyamuka hill by Lake Pampa' }, (lt, d, t, w) => {
    hillBg(t); FX.vignette(0.3);
    hero(SUGRIVA, { x: 880, y: feet(0.3, 1010), s: 0.3, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.5 });
    nm(lt, w, 'ऋष्यमूक पर्वत', 540, 300, '#3F7A8A', 50); nm(lt, Wd('सरोवर', 11) - cut(11), 'पंपा सरोवर', 540, 400, '#2F8FC0', 44);
  });
  shot(12, 'मित्र', { zoom: 0.14, cam: [540, 800], hit: 'sparkle', note: 'Ram and Sugriva reaching hands, sparkles' }, (lt, d, t, w) => {
    hillBg(t); FX.vignette(0.3);
    hero(K.RAM, { x: 280, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.5 });
    hero(SUGRIVA, { x: 800, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: -0.5 });
    FX.sparkles(540, 800, 200, t, 14, '#FFE08A', eo(seg(lt, w, w + 0.4)));
    nm(lt, w, 'मित्रता', 540, 300, '#C9791B', 56);
  });
  shot(13, 'वानर', { pan: [-50, 0, 50, 0], zoom: 0.1, note: 'row of monkeys searching, forest scrolling' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 500 }); FX.vignette(0.3); monkeyRow(t, 5, 1250, 0.5);
    nm(lt, w, 'पूरी धरती', 540, 330, '#2F7A4B', 50);
  });
  shot(14, 'इशारा', { pan: [-40, 20, 40, -40], zoom: 0.12, hit: 'whoosh', note: 'figure on chariot points to a far hill, rises' }, (lt, d, t, w) => {
    hillBg(t, { hillUp: true }); const u = eio(seg(lt, 0.6, d)); const cy = lerp(760, 540, u);
    FX.glow(300, cy, 380, '#FFF0B0', 0.5); K.chariotBack(300, cy, 0.6, t); hero(GANDHARVA, { x: 300, y: cy - 220, s: 0.5, t, armR: ARM.point, armL: [-0.4, -0.3], eyes: 'n', mouth: 'smile', look: 0.6 }); K.chariotFront(300, cy, 0.6, t);
    FX.sparkles(300, cy, 300, t, 12, '#FFF0B0', 1);
  });
  shot(15, 'लौट', { zoom: 0.2, cam: [540, 790], hit: 'sparkle', note: 'Ram close-up, looks up, light in his eyes' }, (lt, d, t, w) => {
    hillBg(t); FX.glow(540, 700, 600, '#FFF2C0', 0.35 * eo(seg(lt, 0, d)));
    hero(K.RAM, { x: 540, y: 1520, s: 1.65, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    FX.sparkles(540, 780, 420, t, 12, '#FFF0B0', eo(seg(lt, w - 0.2, w + 0.4)));
  });
  shot(16, 'स्त्री', { pan: [30, 0, -30, 0], zoom: 0.12, hit: 'tock', note: 'old Shabari at her hut with a basket, waiting' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'day', hutX: 760, hutS: 0.8 }); FX.vignette(0.3);
    hero(SHABARI, { x: 330, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.5, holdR: (x, y) => K.bowl(x, y + 40, 0.9, true) });
    nm(lt, w, 'बूढ़ी स्त्री, प्रतीक्षा में', 540, 330, '#6A8A4A', 46);
  });
  shot(17, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: Ram and Lakshman on a forest path, dusk, slow fade' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 60, dark: 1 }); FX.vignette(0.5);
    hero(K.RAM, { x: 380, y: feet(0.9, 1320), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4 });
    hero(K.LAKSHMAN, { x: 700, y: feet(0.9, 1320), s: 0.9, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4 });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#C9581C', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
