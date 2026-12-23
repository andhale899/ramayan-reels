// HINDI copy of ../ep48-jatayu-last-words/shots.js (anchors + on-screen text in Hindi). EP 48: JATAYU LAST WORDS. One shot per line, placed on the narration words.
// Look: sunset red + bronze. Signature visual: giant bird on red earth, falling feathers, Ram kneeling (no blood).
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
// one shot per line i; key = a word in that line; draw(lt, d, t, w) with w = key word time inside the shot
function shot(i, key, o, draw) {
  const st = cut(i), w = Wd(key, i) - st;
  S.push({ id: 'S' + String(i + 1).padStart(2, '0'), at: st, punch: o.punch ?? 0.15, zoom: o.zoom ?? 0.14, cam: o.cam || [540, 810], pan: o.pan, shake: o.shake, note: o.note || '', draw: (lt, d, t) => draw(lt, d, t, w) });
  cue(st + (i ? 0 : 0.1), 'whoosh', { gain: 0.4 }); if (o.hit) cue(st + w, o.hit, { gain: 0.6 });
}
const nm = (lt, w, text, x, y, col = '#1E7F86', size = 56) => FX.pill(text, x, y, size, col, '#FFFFFF', eob(seg(lt, w, w + 0.2)));
const endFade = (lt, d) => FX.flash('#000000', 0.5 * eio(seg(lt, d - 1.2, d)));
const wash = (col, a) => { ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(-400, -400, 1900, 2800); ctx.restore(); };
const petals = (t, u, n = 14, cols = ['#F7C531', '#E64F6A', '#FFFFFF']) => { for (let i = 0; i < n; i++) { const x = 120 + rnd(i) * 840, y = 1320 + rnd(i + 5) * 380, r = i * 1.7; ctx.save(); ctx.translate(x, y + Math.sin(t * 1.3 + i) * 3 * u); ctx.rotate(r); ctx.fillStyle = cols[i % cols.length]; ctx.beginPath(); ctx.ellipse(0, 0, 16, 8, 0, 0, TAU); ctx.fill(); ctx.restore(); } };
const earth = (t, o = {}) => {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#5A1E2A'); g.addColorStop(0.5, '#B8402E'); g.addColorStop(1, '#F0A050');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  ctx.fillStyle = '#FFD890'; ctx.beginPath(); ctx.arc(o.sx ?? 760, o.sy ?? 1000, 170, 0, TAU); ctx.fill(); FX.glow(o.sx ?? 760, o.sy ?? 1000, 420, '#FFB060', 0.4);
  ctx.fillStyle = '#6A2A26'; ctx.beginPath(); ctx.moveTo(-400, 1200); ctx.lineTo(120, 1000); ctx.lineTo(380, 1120); ctx.lineTo(700, 960); ctx.lineTo(1000, 1100); ctx.lineTo(1500, 1050); ctx.lineTo(1500, 1300); ctx.lineTo(-400, 1300); ctx.fill();
  ctx.fillStyle = '#9A4A30'; ctx.fillRect(-400, 1290, 1900, 800); ctx.fillStyle = '#7E3A28'; ctx.fillRect(-400, 1480, 1900, 700);
  ctx.fillStyle = '#6E3224'; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(100 + rnd(i) * 900 - (o.sc || 0) * (0.5 + rnd(i + 2)) % 1400, 1380 + rnd(i + 4) * 400, 60 + rnd(i + 6) * 50, 18, 0, 0, TAU); ctx.fill(); }
};
const featherFall = (t, u, n = 14) => { for (let i = 0; i < n; i++) { const x = 120 + rnd(i) * 840, y = lerp(300, 1250, (u * 0.8 + rnd(i + 5) * 0.6) % 1), r = t * 2 + i; ctx.save(); ctx.translate(x + Math.sin(r) * 40, y); ctx.rotate(Math.sin(r) * 0.8); ctx.fillStyle = i % 2 ? '#9C6638' : '#F1E6D2'; ctx.beginPath(); ctx.ellipse(0, 0, 11, 36, 0, 0, TAU); ctx.fill(); ctx.restore(); } };
const tears = (t, x, y, s) => { for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) { const u = (t * 0.9 + j / 3 + k * 0.17) % 1, sx = (k ? 1 : -1) * 30 * s; ctx.fillStyle = 'rgba(190,225,250,0.9)'; ctx.beginPath(); ctx.ellipse(x + sx, y + u * 120 * s, 6 * s, 10 * s, 0, 0, TAU); ctx.fill(); } };
const JAT = (x, y, s, t, eyes = 'n', flap = 0.05) => K.jatayu(x, y, s, flap, t, false, eyes);
export function buildShots() {
  // OPENING TEST (EP3 style): two cuts in the hook, a concrete odd fact, big glowing words on the key words
  shot(0, 'पंख', { punch: 0, zoom: 0.14, cam: [540, 800], hit: 'slam', shake: (lt) => 7 * Math.max(0, 1 - lt * 1.2), note: 'HOOK A: Jatayu crashes to the red earth, feathers everywhere' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.45); const u = eo(seg(lt, 0, 0.55));
    JAT(lerp(560, 500, u), lerp(560, 1080, u), 1.35, t, 'norm', 0.5 * (1 - u) + 0.05);
    featherFall(t, 0.3 + lt * 0.35, 22);
    FX.glowText('दोनों पंख कट गए', 540, 440, 118, '#FFD040', eob(seg(lt, w, w + 0.22)), 0);
  });
  {
    const st = Wd('फिर', 0) - 0.08, w = Wd('नाम', 0) - st;
    S.push({ id: 'S01b', at: st, punch: 0.1, zoom: 0.12, cam: [540, 780], shake: (lt) => (lt > w ? 7 * Math.max(0, 1 - (lt - w) * 3) : 0), note: 'HOOK B: Jatayu close-up, refuses to die, "one name"', draw: (lt, d, t) => {
      earth(t); FX.vignette(0.5); FX.glow(540, 780, 480, '#FFD070', 0.35); JAT(150, 1060, 2.3, t, 'norm', 0.08);
      FX.glowText('एक नाम', 540, 430, 160, '#FFD040', eob(seg(lt, w, w + 0.22)), 0); FX.flash('#FFE08A', 0.35 * clamp(1 - Math.abs(lt - w) * 5));
    } });
    cue(st + w, 'slam', { gain: 0.6 });
  }
  shot(1, 'खोज', { pan: [-70, 0, 70, 0], shake: () => 3, zoom: 0.1, note: 'Ram and Lakshman walk the red earth' }, (lt, d, t, w) => {
    earth(t, { sc: lt * 400 });
    hero(K.RAM, { x: 620, y: feet(1.0, 1400), s: 1.0, t, walk: lt * 9, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.5 });
    hero(K.LAKSHMAN, { x: 340, y: feet(0.95, 1410), s: 0.95, t, walk: lt * 9 + 1, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.5 });
    nm(lt, w, 'सीता की खोज', 540, 330, '#8E3A1E', 46);
  });
  shot(2, 'विशाल', { pan: [-40, 0, 40, 0], zoom: 0.12, hit: 'thud', note: 'a huge shape lying on red earth, far' }, (lt, d, t, w) => {
    earth(t); wash('#2A0A10', 0.15);
    ctx.save(); ctx.globalAlpha = 0.92; JAT(600, 1230, 1.3, t, 'norm', 0.0); ctx.restore();
    hero(K.RAM, { x: 150, y: feet(0.5, 1360), s: 0.5, t, armR: ARM.down, eyes: 'wide', mouth: 'o', look: 0.8 });
  });
  shot(3, 'दानव', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Ram suspicious close-up' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1520, s: 1.65, t, eyes: 'angry', mouth: 'flat', look: 0.5, armR: ARM.down });
    nm(lt, w, 'भेष में दानव?', 540, 290, '#8E1E2E', 48);
  });
  shot(4, 'उठाया', { zoom: 0.14, hit: 'tock', note: 'Ram draws his bow' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.4);
    hero(K.RAM, { x: 340, y: feet(1.15, 1420), s: 1.15, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x, y, 0.8, 1.0, 0.6), eyes: 'angry', mouth: 'flat', look: 0.6 });
    JAT(900, 1290, 0.8, t, 'norm', 0.0);
  });
  shot(5, 'कौन', { zoom: 0.2, cam: [540, 790], hit: 'slam', note: 'Ram asks who are you' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, eyes: 'wide', mouth: 'shout', armR: ARM.down });
    nm(lt, w, '"तुम कौन हो?"', 540, 290, '#8E1E2E', 56);
  });
  shot(6, 'जटायु', { zoom: 0.16, cam: [540, 900], hit: 'pop', note: 'Jatayu revealed, lying weary' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.4); FX.glow(540, 1000, 450, '#FFD070', 0.3);
    JAT(330, 1150, 1.35, t, 'norm', 0.05);
    nm(lt, w, 'जटायु, गिद्धराज', 540, 360, '#7A3A1A', 46);
  });
  shot(7, 'कटे', { pan: [0, 0, 0, 30], zoom: 0.1, note: 'Jatayu with folded broken wings, feathers falling' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.45); JAT(540, 1150, 1.25, t, 'norm', 0.0); featherFall(t, lt * 0.5, 14);
  });
  shot(8, 'डर', { zoom: 0.2, cam: [540, 790], note: 'Ram afraid, eyes wide' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1520, s: 1.65, t, eyes: 'wide', mouth: 'o', armR: ARM.chest });
  });
  shot(9, 'रावण', { zoom: 0.22, cam: [540, 800], shake: () => 4, hit: 'slam', note: 'Jatayu whispers, glow on name' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.55); FX.glow(540, 820, 500, '#FFD070', 0.4);
    JAT(150, 1060, 2.3, t, 'norm', 0.05); FX.rings(540, 900, t, '#FFE08A', 2, 0);
    FX.glowText('रावण', 540, 300, 130, '#FFD040', eob(seg(lt, w, w + 0.3)), 0);
  });
  shot(10, 'दक्षिण', { pan: [-60, 0, 60, 0], hit: 'slide', note: 'Pushpak flies away south over sunset' }, (lt, d, t, w) => {
    PL.sky(t, { mood: 'sunset', scroll: lt * 400 }); const u = eio(seg(lt, 0, d));
    K.chariotBack(lerp(420, 860, u), lerp(1000, 850, u), lerp(0.7, 0.45, u), t); K.chariotFront(lerp(420, 860, u), lerp(1000, 850, u), lerp(0.7, 0.45, u), t);
    nm(lt, w, 'दक्षिण ले गया', 540, 340, '#8E3A1E', 52);
  });
  shot(11, 'युद्ध', { zoom: 0.18, cam: [540, 900], hit: 'thud', note: 'Jatayu gazes, remembering; feathers' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.5); JAT(340, 1140, 1.4, t, 'angry', 0.1); featherFall(t, lt * 0.4, 10);
    nm(lt, w, '"मैं लड़ा उससे"', 540, 330, '#7A3A1A', 54);
  });
  shot(12, 'गिरा', { zoom: 0.14, shake: () => 6, hit: 'thud', note: 'Ram drops his bow' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.45); const u = eo(seg(lt, 0.2, 1.4));
    hero(K.RAM, { x: 540, y: feet(1.15, 1420), s: 1.15, t, armR: ARM.down, armL: [-0.2, -0.3], eyes: 'sad', mouth: 'o' });
    ctx.save(); ctx.translate(780, 1100 + u * 300); ctx.rotate(u * 1.4); K.bow(0, 0, 0, 1.1, 0); ctx.restore();
  });
  shot(13, 'झुके', { zoom: 0.18, cam: [540, 900], hit: 'pop', note: 'Ram beside the dying bird, close' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.5);
    hero(K.RAM, { x: 340, y: 1560, s: 1.5, t, armR: ARM.reach, armL: [-1.1, -0.2], eyes: 'sad', mouth: 'frown', look: 0.6 });
    JAT(690, 1370, 1.05, t, 'norm', 0.0);
  });
  shot(14, 'साँस', { zoom: 0.2, cam: [540, 800], note: 'Jatayu head close, soft glow fading' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.55); FX.glow(540, 800, 420, '#FFD070', 0.4 * (1 - 0.6 * seg(lt, 0, d)));
    JAT(150, 1060, 2.3, t, 'norm', 0.02); FX.sparkles(540, 780, 300, t, 10, '#FFE08A', 0.5);
  });
  shot(15, 'रुके', { zoom: 0.18, cam: [540, 800], hit: 'tock', note: 'Jatayu, golden light, the name' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.55); FX.glow(540, 800, 500, '#FFE08A', 0.5);
    JAT(150, 1060, 2.3, t, 'norm', 0.05); FX.glowText('रावण', 540, 300, 110, '#FFD040', 0.9 * eob(seg(lt, 0.1, 0.4)), 0);
  });
  shot(16, 'मूँद', { pan: [0, 0, 0, 20], zoom: 0.1, note: 'Ram holds Jatayu, light dims' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.5);
    hero(K.RAM, { x: 340, y: 1560, s: 1.5, t, armR: ARM.reach, armL: [-1.1, -0.2], eyes: 'sad', mouth: 'frown', look: 0.6 });
    JAT(690, 1370, 1.05, t, 'norm', 0.0); wash('#2A0A10', 0.35 * eio(seg(lt, 0.4, d)));
  });
  shot(17, 'रोए', { zoom: 0.2, cam: [540, 790], note: 'Ram weeps, close-up' }, (lt, d, t, w) => {
    earth(t); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1520, s: 1.65, t, eyes: 'sad', mouth: 'frown', armR: ARM.down }); tears(t, 540, 840, 1.65);
  });
  shot(18, 'राजकुमार', { zoom: 0.12, cam: [540, 850], hit: 'tock', note: 'Ram stands over Jatayu, resolve' }, (lt, d, t, w) => {
    earth(t, { sy: 1050 }); FX.vignette(0.5);
    hero(K.RAM, { x: 330, y: feet(1.15, 1420), s: 1.15, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.6 });
    JAT(740, 1340, 0.9, t, 'norm', 0.0); nm(lt, w, 'किसी राजकुमार ने न किया', 540, 330, '#8E3A1E', 42);
  });
  shot(19, 'फ़ॉलो', { punch: 0, zoom: 0.08, note: 'calm end card: red dusk, Ram and Jatayu, slow fade' }, (lt, d, t, w) => {
    earth(t, { sy: 1080 }); wash('#2A0A10', 0.25); FX.vignette(0.55);
    hero(K.RAM, { x: 330, y: feet(1.05, 1420), s: 1.05, t, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: 0.6 });
    JAT(740, 1350, 0.85, t, 'norm', 0.0);
    FX.pill('अगले रहस्य के लिए फ़ॉलो करें', 540, 1000, 40, '#8E1E2E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
