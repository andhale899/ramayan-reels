// HINDI copy of ../ep52-shabari/shots.js (anchors + on-screen text in Hindi). EP 52: THE WOMAN WHO WAITED FOR RAM. One shot per line, placed on the narration's words.
// Look: soft dawn pink + leaf green. Signature visual: old Shabari at her hut door with a basket of berries, Ram smiling.
// Local: SHABARI, MATANGA, berries(), broom(), wreaths(), lightOrb(). Test group v3: opening v2 (shot 0 = Shabari face close-up).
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
const nm = (lt, w, text, x, y, col = '#6A8A4A', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
const SHABARI = { ...K.MANTHARA, saree: '#B9703C', sareeDark: '#8A5026', blouse: '#6A8A4A', hairCol: '#E8E4DE' };
const MATANGA = { ...K.SAGE, skin: '#C79A74', shade: '#AA7E5A' };
const berries = (x, y, s, n = 9) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#7A4E2C'; ctx.beginPath(); ctx.ellipse(0, 0, 120, 38, 0, 0, Math.PI); ctx.fill(); ctx.strokeStyle = '#A8743C'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(0, 0, 120, 20, 0, 0, TAU); ctx.stroke(); for (let i = 0; i < n; i++) { ctx.fillStyle = i % 3 ? '#B02A5A' : '#6A2A7A'; ctx.beginPath(); ctx.arc(-80 + (i % 5) * 40 + (i > 4 ? 20 : 0), -10 - (i > 4 ? 22 : 0), 20, 0, TAU); ctx.fill(); } ctx.restore(); };
const broom = (x, y, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.strokeStyle = '#7A4E2C'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -260); ctx.lineTo(0, 90); ctx.stroke(); ctx.fillStyle = '#C8A458'; ctx.beginPath(); ctx.moveTo(-50, 220); ctx.lineTo(-18, 80); ctx.lineTo(18, 80); ctx.lineTo(50, 220); ctx.fill(); ctx.restore(); };
const wreaths = (t, y, a = 1) => { for (let i = 0; i < 5; i++) { const x = 140 + i * 200, sw = Math.sin(t * 2 + i) * 6; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#3E8E5A'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x - 60, y); ctx.quadraticCurveTo(x + sw, y + 90, x + 60, y); ctx.stroke(); for (let k = 0; k < 7; k++) { const u = k / 6; ctx.fillStyle = k % 2 ? '#F08FAE' : '#FFF1C0'; ctx.beginPath(); ctx.arc(x - 60 + u * 120 + sw * (1 - Math.abs(u * 2 - 1)) * 0.3, y + 70 * Math.sin(u * Math.PI) + 4, 12, 0, TAU); ctx.fill(); } ctx.restore(); } };
function lightOrb(x, y, s, t, a = 1) { FX.glow(x, y, 300 * s, '#FFF4C0', 0.6 * a); ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(x, y, 46 * s, 0, TAU); ctx.fill(); ctx.restore(); FX.sparkles(x, y, 240 * s, t, 12, '#FFF0B0', a); }
const dawnHut = (t, o = {}) => PL.hermitage(t, { mood: 'dawn', hutX: 800, hutS: 0.8, ...o });
export function buildShots() {
  // OPENING TEST (EP3 style): two cuts in the hook, a concrete odd fact, big glowing words on the key words
  const oneBerry = (x, y) => { FX.glow(x, y - 10, 130, '#FF8FB8', 0.6); ctx.fillStyle = '#B02A5A'; ctx.beginPath(); ctx.arc(x, y - 10, 34, 0, TAU); ctx.fill(); };
  shot(0, 'चखा', { punch: 0, zoom: 0.14, cam: [540, 780], hit: 'slam', note: 'HOOK A: Shabari lifts a glowing berry to her lips' }, (lt, d, t, w) => {
    dawnHut(t, { hut: false }); FX.vignette(0.35); const u = eio(clamp(lt / (w + 0.1)));
    FX.glow(600, 820, 420, '#FFD6E8', 0.4);
    hero(SHABARI, { x: 440, y: 1520, s: 1.5, t, armR: [lerp(0.5, 1.1, u), lerp(1.0, 2.6, u)], eyes: u > 0.8 ? 'closed' : 'n', mouth: u > 0.8 ? 'smile' : 'o', look: 0.3, holdR: oneBerry });
    FX.sparkles(600, 800, 380, t, 14, '#FFD6E8', 0.8);
    FX.glowText('पहले खुद चखा', 540, 430, 110, '#FFE08A', eob(seg(lt, w - 0.75, w - 0.5)), 0); FX.flash('#FFE08A', 0.35 * clamp(1 - Math.abs(lt - w) * 5));
  });
  {
    const st = Wd('इसीलिए', 0) - 0.08, w = Wd('मीठे', 0) - st;
    S.push({ id: 'S01b', at: st, punch: 0.1, zoom: 0.12, cam: [540, 800], note: 'HOOK B: Ram smiles over a basket of sweet berries', draw: (lt, d, t) => {
      dawnHut(t, { hut: false }); FX.vignette(0.3); FX.glow(540, 900, 520, '#FFE08A', 0.35);
      hero(K.RAM, { x: 400, y: 1540, s: 1.45, t, armR: ARM.reach, eyes: 'n', mouth: 'smile', look: 0.3, holdR: (x, y) => berries(x, y + 30, 1.0) });
      FX.sparkles(540, 860, 400, t, 16, '#FFF0B0', 0.9);
      FX.glowText('सिर्फ़ मीठे', 540, 430, 140, '#FFE08A', eob(seg(lt, w, w + 0.22)), 0);
    } });
    cue(st, 'pop'); cue(st + w, 'sparkle', { dur: 1.4 });
  }
  shot(1, 'जंगल', { pan: [-30, 0, 30, 0], zoom: 0.1, hit: 'tock', note: 'Shabari at her hut in the forest' }, (lt, d, t, w) => {
    dawnHut(t); FX.vignette(0.3);
    hero(SHABARI, { x: 400, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.4 });
    nm(lt, w - 0.4 > 0 ? w - 0.4 : w, 'शबरी', 540, 320, '#B9703C', 58);
  });
  shot(2, 'चुके', { zoom: 0.14, cam: [540, 820], hit: 'sparkle', note: 'her teacher Matanga fading into light' }, (lt, d, t, w) => {
    dawnHut(t); FX.vignette(0.35); const u = eo(seg(lt, 0.2, d));
    ctx.save(); ctx.globalAlpha = 1 - 0.8 * u; hero(MATANGA, { x: 540, y: feet(1.0, lerp(1330, 1150, u)), s: 1.0, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 }); ctx.restore();
    FX.glow(540, 800, 500 * u, '#FFF4C0', 0.5 * u); FX.sparkles(540, 800, 380, t, 14, '#FFF0B0', u);
    nm(lt, 0.2, 'गुरु मतंग', 540, 300, '#8A5A2B', 46);
  });
  shot(3, 'राम', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Matanga close-up, blessing, quote' }, (lt, d, t, w) => {
    dawnHut(t, { hut: false }); FX.vignette(0.35); FX.glow(540, 800, 520, '#FFF4C0', 0.35);
    hero(MATANGA, { x: 540, y: 1520, s: 1.6, t, armR: ARM.bless, eyes: 'n', mouth: 'smile', look: 0.1 });
    nm(lt, w, '"राम आएँगे"', 540, 300, '#C9791B', 58);
  });
  shot(4, 'बुहारती', { pan: [-40, 0, 40, 0], zoom: 0.1, hit: 'tock', note: 'Shabari sweeping the path, leaves fly' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.3); const sw = Math.sin(t * 5) * 0.25;
    hero(SHABARI, { x: 540, y: feet(1.05, 1340), s: 1.05, t, armR: [1.0, 0.2], armL: [-0.9, -0.3], holdR: (x, y) => broom(x, y - 20, 0.3 + sw), eyes: 'n', mouth: 'smile', look: 0.3 });
    for (let i = 0; i < 7; i++) { const u = (t * 0.8 + i / 7) % 1; ctx.fillStyle = '#6FA25A'; ctx.beginPath(); ctx.ellipse(380 + u * 360, 1300 - Math.sin(u * 3) * 50, 14, 6, u * 6, 0, TAU); ctx.fill(); }
  });
  shot(5, 'फल', { zoom: 0.16, cam: [540, 800], hit: 'pop', note: 'Shabari gathering fruit into a basket' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 200 }); FX.vignette(0.3);
    hero(SHABARI, { x: 380, y: feet(1.05, 1340), s: 1.05, t, armR: ARM.up, eyes: 'n', mouth: 'smile', look: 0.5 });
    berries(760, 1230, 1.5, 9); FX.sparkles(760, 1150, 160, t, 8, '#FFE08A', eo(seg(lt, w, w + 0.4)));
  });
  shot(6, 'साल', { pan: [0, 0, 0, 0], zoom: 0.14, cam: [540, 830], note: 'time passes: day to night, Shabari at her door turns grey' }, (lt, d, t, w) => {
    const k = (Math.sin(lt * 2.4) + 1) / 2;
    PL.hermitage(t, { mood: k > 0.5 ? 'dusk' : 'dawn', hutX: 800, hutS: 0.8 }); FX.flash('#101830', 0.4 * eio(seg(lt, 0.6, d)));
    hero({ ...SHABARI, hairCol: lerp(0, 1, lt / d) > 0.5 ? '#F2F0EC' : '#8A8680' }, { x: 420, y: feet(1.0, 1330), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4 });
    nm(lt, w, 'साल बीते', 540, 320, '#5A4A8A', 54);
  });
  shot(7, 'यात्री', { pan: [-50, 0, 50, 0], shake: () => 2, zoom: 0.1, hit: 'whoosh', note: 'Ram and Lakshman walk out of the trees' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 250 }); FX.vignette(0.3); const u = eo(seg(lt, 0, d));
    hero(K.RAM, { x: lerp(300, 440, u), y: feet(lerp(0.6, 0.9, u), 1330), s: lerp(0.6, 0.9, u), t, walk: lt * 8, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.4 });
    hero(K.LAKSHMAN, { x: lerp(500, 720, u), y: feet(lerp(0.6, 0.9, u), 1330), s: lerp(0.6, 0.9, u), t, walk: lt * 8 + 1, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.4 });
  });
  shot(8, 'राम', { zoom: 0.18, cam: [540, 790], hit: 'pop', note: 'Ram close-up, kind, Lakshman beside' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); FX.vignette(0.35);
    hero(K.LAKSHMAN, { x: 840, y: 1420, s: 1.15, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.4 });
    hero(K.RAM, { x: 440, y: 1520, s: 1.6, t, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.2 });
    nm(lt, w, 'राम', 300, 330, '#2F7A4B', 54);
  });
  shot(9, 'आँखें', { zoom: 0.22, cam: [540, 780], hit: 'tock', note: 'Shabari close-up, tears of joy' }, (lt, d, t, w) => {
    dawnHut(t, { hut: false }); FX.vignette(0.35); FX.glow(540, 800, 520, '#FFF4C0', 0.3);
    hero(SHABARI, { x: 540, y: 1520, s: 1.7, t, armR: ARM.chest, eyes: 'sad', mouth: 'smile', look: 0 });
    for (let i = 0; i < 2; i++) { const u = (t * 0.9 + i * 0.5) % 1; ctx.fillStyle = 'rgba(190,230,255,0.85)'; ctx.beginPath(); ctx.ellipse(500 + i * 90, 820 + u * 140, 8, 14, 0, 0, TAU); ctx.fill(); }
  });
  shot(10, 'बेर', { zoom: 0.14, cam: [540, 820], hit: 'pop', note: 'Shabari bows, basket of berries; Ram stands' }, (lt, d, t, w) => {
    dawnHut(t); FX.vignette(0.3);
    hero(SHABARI, { x: 340, y: feet(1.0, 1340), s: 1.0, t, armR: ARM.reach, eyes: 'closed', mouth: 'smile', look: 0.5, holdR: (x, y) => berries(x + 20, y + 40, 0.9) });
    hero(K.RAM, { x: 800, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.5 });
  });
  shot(11, 'चखा', { zoom: 0.2, cam: [540, 790], hit: 'sparkle', note: 'popular retelling: Shabari tastes a berry first' }, (lt, d, t, w) => {
    dawnHut(t, { hut: false }); FX.vignette(0.35);
    hero(SHABARI, { x: 540, y: 1520, s: 1.6, t, armR: [1.1, 2.6], eyes: 'closed', mouth: 'smile', look: 0, holdR: (x, y) => { ctx.fillStyle = '#B02A5A'; ctx.beginPath(); ctx.arc(x, y - 10, 22, 0, TAU); ctx.fill(); } });
    FX.sparkles(540, 800, 380, t, 10, '#FFD6E8', eo(seg(lt, w, w + 0.5)));
    nm(lt, 0.3, 'कहते हैं...', 540, 300, '#B02A5A', 52);
  });
  shot(12, 'खुशी', { zoom: 0.18, cam: [540, 790], hit: 'pop', note: 'Ram eating with a smile of joy' }, (lt, d, t, w) => {
    dawnHut(t, { hut: false }); FX.vignette(0.3); FX.glow(540, 800, 560, '#FFE9A0', 0.35);
    hero(K.RAM, { x: 540, y: 1520, s: 1.65, t, armR: [1.1, 2.6], eyes: 'closed', mouth: 'smile', look: 0, holdR: (x, y) => { ctx.fillStyle = '#B02A5A'; ctx.beginPath(); ctx.arc(x, y - 6, 22, 0, TAU); ctx.fill(); } });
    FX.sparkles(540, 800, 400, t, 10, '#FFE9A0', eo(seg(lt, w, w + 0.5)));
  });
  shot(13, 'प्रार्थना', { pan: [-30, 0, 30, 0], zoom: 0.1, hit: 'sparkle', note: 'hermitage with never-fading flower wreaths' }, (lt, d, t, w) => {
    dawnHut(t); wreaths(t, 560, 1); FX.sparkles(540, 640, 460, t, 14, '#FFF0B0', 0.8); FX.vignette(0.3);
    hero(SHABARI, { x: 280, y: feet(0.85, 1330), s: 0.85, t, armR: ARM.point, eyes: 'n', mouth: 'smile', look: 0.5 });
    hero(K.RAM, { x: 620, y: feet(0.85, 1330), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.3 });
    hero(K.LAKSHMAN, { x: 890, y: feet(0.85, 1330), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.5 });
  });
  shot(14, 'इच्छा', { zoom: 0.18, cam: [540, 790], hit: 'tock', note: 'Shabari serene at sunrise, hands folded' }, (lt, d, t, w) => {
    dawnHut(t, { hut: false, sunX: 540, sunY: 560 }); FX.glow(540, 700, 600, '#FFF0B0', 0.5); FX.vignette(0.3);
    hero(SHABARI, { x: 540, y: 1520, s: 1.6, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'closed', mouth: 'smile', look: 0 });
    FX.rings(540, 800, t, '#FFF4E0', 3, 0);
  });
  shot(15, 'उतरीं', { zoom: 0.14, cam: [540, 800], hit: 'whoosh', note: 'sacred fire; Shabari steps in, a light rises to the sky (no body shown)' }, (lt, d, t, w) => {
    const u = eio(seg(lt, 0.9, d)); PL.hermitage(t, { mood: 'dusk', hut: false }); FX.vignette(0.4);
    FX.flames(540, 1290, 380, 520, t, 1); FX.glow(540, 1050, 500, '#FF8A2A', 0.4);
    if (u < 0.05) hero(SHABARI, { x: 260, y: feet(0.85, 1330), s: 0.85, t, armR: ARM.chest, eyes: 'closed', mouth: 'smile', look: 0.7 });
    lightOrb(540, lerp(1100, 340, u), 1 + 0.4 * u, t, clamp(seg(lt, 0.7, 1.2)));
    nm(lt, 0.2, 'उन्होंने जाना चुना', 540, 300, '#C9581C', 48);
  });
  shot(16, 'सुग्रीव', { pan: [30, 0, -30, 0], zoom: 0.12, note: 'light fades; Ram listens, hand on heart' }, (lt, d, t, w) => {
    PL.hermitage(t, { mood: 'dawn', hut: false }); FX.vignette(0.3);
    FX.sparkles(540, 500, 380, t, 14, '#FFF0B0', 1 - eo(seg(lt, 0, d)));
    hero(K.RAM, { x: 400, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.chest, eyes: 'n', mouth: 'flat', look: -0.3 });
    hero(K.LAKSHMAN, { x: 740, y: feet(0.95, 1330), s: 0.95, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: -0.5 });
    nm(lt, w, 'सुग्रीव के पास', 540, 320, '#2F6E9A', 50);
  });
  shot(17, 'राजा', { pan: [-40, 10, 40, -10], zoom: 0.12, shake: () => 2, hit: 'tock', note: 'Ram walks toward hills by Lake Pampa' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dawn' }); FX.vignette(0.3);
    hero(K.RAM, { x: lerp(300, 620, lt / d), y: feet(0.9, 1330), s: 0.9, t, walk: lt * 8, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.5 });
    nm(lt, 0.2, 'पंपा सरोवर', 540, 330, '#3F7A8A', 50);
  });
  shot(18, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: Ram looks to the distant hills, slow fade' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk' }); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: feet(1.0, 1340), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.5 });
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1100, 40, '#B9703C', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
