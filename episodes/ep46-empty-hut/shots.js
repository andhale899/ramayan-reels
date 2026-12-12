// EP 46: THE EMPTY HUT. One shot per line, placed on the narration's words.
// Look: dusk grey + faded gold. Signature visual: the empty hut, open door, scattered flowers, jackal howl rings.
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
const emptyHut = (t, o = {}) => {
  const hx = o.hx ?? 540, hs = o.hs ?? 1.3;
  PL.panchavati(t, { mood: o.mood || 'dusk', hutX: hx, hutS: hs });
  const gy = 1230, dw = 70 * hs, dh = 190 * hs;
  ctx.fillStyle = '#0E0806'; ctx.beginPath(); ctx.moveTo(hx - dw, gy); ctx.lineTo(hx + dw, gy); ctx.lineTo(hx + dw, gy - dh * 0.88); ctx.lineTo(hx, gy - dh); ctx.lineTo(hx - dw, gy - dh * 0.88); ctx.closePath(); ctx.fill();
  const sw = o.swing ?? 1; ctx.fillStyle = '#7A5230'; ctx.beginPath(); ctx.moveTo(hx - dw, gy); ctx.lineTo(hx - dw, gy - dh * 0.85); ctx.lineTo(hx - dw - 55 * hs * sw, gy - dh * 0.8); ctx.lineTo(hx - dw - 55 * hs * sw, gy + 14); ctx.closePath(); ctx.fill();
  wash('#58586A', o.grey ?? 0.28);
  // scattered flowers + a dropped basket-ish pot
  petals(t, 1, 22);
};
const jackal = (x, y, s, col = '#120C14') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-80, -70); ctx.lineTo(0, -90); ctx.lineTo(50, -150); ctx.lineTo(40, -230); ctx.lineTo(70, -250); ctx.lineTo(100, -170); ctx.lineTo(150, -190); ctx.lineTo(95, -120); ctx.lineTo(60, -90); ctx.lineTo(70, 0); ctx.lineTo(40, 0); ctx.lineTo(25, -50); ctx.lineTo(-40, -40); ctx.lineTo(-50, 0); ctx.closePath(); ctx.fill(); ctx.restore(); };
const night = (t) => { PL.panchavati(t, { mood: 'dark', hutX: 2000 }); wash('#1A1A2A', 0.3); };
export function buildShots() {
  shot(0, 'silence', { zoom: 0.16, cam: [540, 780], hit: 'slam', shake: () => 4, note: 'HOOK: Ram face close-up running, worried' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 500 }); wash('#58586A', 0.3); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1520, s: 1.7, t, eyes: 'wide', mouth: 'o', look: 0.3, armR: ARM.down });
    FX.glowText('SILENCE', 540, 300, 120, '#FFD040', eob(seg(lt, 0.15, 0.45)), 0);
  });
  shot(1, 'prince', { pan: [-40, 0, 40, 0], note: 'Ram and Sita happy at the hut, earlier' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'day', hutX: 250, hutS: 0.9 });
    hero(K.RAM, { x: 560, y: feet(0.95, 1400), s: 0.95, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: 0.3 });
    hero(K.SITA, { x: 800, y: feet(0.85, 1410), s: 0.85, t, armR: ARM.down, eyes: 'n', mouth: 'smile', look: -0.4 });
    nm(lt, w, 'RAM, A PRINCE IN EXILE', 540, 330, '#2F7A4B', 46);
  });
  shot(2, 'cried', { zoom: 0.18, hit: 'pop', note: 'Ram with bow, a fake cry rings through the forest' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.5); FX.rings(300, 760, t, '#FFE08A', 3, 0);
    hero(K.RAM, { x: 700, y: feet(1.1, 1380), s: 1.1, t, armR: ARM.bowHold, armL: [-1.2, 0.1], holdR: (x, y) => K.bow(x, y, 0.3, 0.9), eyes: 'wide', mouth: 'o', look: -0.5 });
    nm(lt, w, 'A DEMON CRIES IN HIS VOICE', 540, 330, '#8E1E2E', 42);
  });
  shot(3, 'howled', { pan: [30, 0, -30, 0], zoom: 0.12, hit: 'tock', note: 'jackals howl at a pale moon' }, (lt, d, t, w) => {
    night(t); FX.glow(740, 420, 300, '#E8E0C8', 0.35); ctx.fillStyle = '#E8E0C8'; ctx.beginPath(); ctx.arc(740, 420, 90, 0, TAU); ctx.fill();
    jackal(300, 1280, 1.3); jackal(800, 1300, 1.0); FX.rings(400, 1000, t, '#C8C0D8', 3, -1.2);
    FX.vignette(0.5);
  });
  shot(4, 'Lakshman', { pan: [-60, 0, 60, 0], zoom: 0.1, note: 'Lakshman walks toward Ram on the forest road' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 300 }); wash('#58586A', 0.2);
    hero(K.RAM, { x: 280, y: feet(1.0, 1400), s: 1.0, t, armR: ARM.down, eyes: 'n', mouth: 'flat', look: 0.5 });
    hero(K.LAKSHMAN, { x: lerp(1000, 720, eio(seg(lt, 0, d))), y: feet(1.0, 1400), s: 1.0, t, walk: lt * 8, flip: true, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: -0.4 });
    nm(lt, w, 'LAKSHMAN, HIS BROTHER', 540, 330, '#C9791B', 46);
  });
  shot(5, 'alone', { zoom: 0.2, cam: [540, 790], hit: 'slam', shake: () => 5, note: 'Ram stern close-up asking why' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.5);
    hero(K.RAM, { x: 540, y: 1520, s: 1.6, t, eyes: 'angry', mouth: 'shout', armR: ARM.down });
    nm(lt, w, '"WHY ALONE?"', 540, 290, '#8E1E2E', 62);
  });
  shot(6, 'bowed', { zoom: 0.18, cam: [540, 800], note: 'Lakshman bows his head' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.5);
    hero(K.LAKSHMAN, { x: 540, y: 1500 + 40 * eio(seg(lt, 0, 1)), s: 1.6, t, eyes: 'sad', mouth: 'flat', armR: ARM.down, look: 0 });
  });
  shot(7, 'sent', { pan: [40, 0, -40, 0], note: 'Lakshman explains, Ram listens' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0 }); wash('#58586A', 0.25);
    hero(K.LAKSHMAN, { x: 340, y: feet(1.05, 1400), s: 1.05, t, armR: ARM.point, eyes: 'sad', mouth: 'o', look: 0.5 });
    hero(K.RAM, { x: 760, y: feet(1.05, 1400), s: 1.05, t, flip: true, armR: ARM.down, eyes: 'wide', mouth: 'flat', look: -0.4 });
    nm(lt, w, 'SITA SENT HIM AWAY', 540, 330, '#7A3A1A', 46);
  });
  shot(8, 'trick', { zoom: 0.2, cam: [540, 790], hit: 'thud', note: 'Ram realises, eyes wide, rings' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.55); FX.rings(540, 780, t, '#8E7AB0', 3, 0);
    hero(K.RAM, { x: 540, y: 1520, s: 1.65, t, eyes: 'wide', mouth: 'o', armR: ARM.chest });
    nm(lt, w, 'IT WAS A TRICK', 540, 290, '#8E1E2E', 54);
  });
  shot(9, 'ran', { pan: [-80, 0, 80, 0], shake: () => 4, zoom: 0.1, hit: 'whoosh', note: 'both brothers run through the dark trees' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 1000, dark: 1 });
    hero(K.RAM, { x: 700, y: feet(1.0, 1400), s: 1.0, t, walk: lt * 13, run: true, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.6 });
    hero(K.LAKSHMAN, { x: 380, y: feet(0.95, 1400), s: 0.95, t, walk: lt * 13 + 1, run: true, armR: ARM.reach, eyes: 'n', mouth: 'flat', look: 0.6 });
  });
  shot(10, 'quiet', { pan: [0, 30, 0, 0], zoom: 0.1, note: 'the quiet hut at dusk, far' }, (lt, d, t, w) => {
    emptyHut(t, { hx: 540, hs: 1.0, swing: 0.4 }); FX.vignette(0.45);
    hero(K.RAM, { x: 120 + lt * 60, y: feet(0.5, 1330), s: 0.5, t, walk: lt * 9, run: true, armR: ARM.reach, look: 0.6 });
  });
  shot(11, 'open', { zoom: 0.2, cam: [540, 1000], hit: 'slam', note: 'door open, dark inside' }, (lt, d, t, w) => {
    emptyHut(t, { hx: 540, hs: 1.5, swing: 1 }); FX.vignette(0.55);
    nm(lt, w, 'THE DOOR WAS OPEN', 540, 380, '#5A5A6E', 50);
  });
  shot(12, 'scattered', { pan: [0, -30, 0, 30], zoom: 0.12, hit: 'tock', note: 'trampled flowers on the path' }, (lt, d, t, w) => {
    PL.panchavati(t, { mood: 'dusk', hutX: 540, hutS: 0.8 }); wash('#58586A', 0.3);
    for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(40,28,20,0.5)'; ctx.beginPath(); ctx.ellipse(220 + i * 220, 1380 + (i % 2) * 70, 70, 26, 0.2, 0, TAU); ctx.fill(); }
    petals(t, 1, 36); FX.vignette(0.45);
  });
  shot(13, 'Sita', { zoom: 0.2, cam: [540, 790], hit: 'pop', note: 'Ram calls out, rings' }, (lt, d, t, w) => {
    emptyHut(t, { hx: 900, hs: 0.9 }); FX.vignette(0.5); FX.rings(540, 760, t, '#FFE08A', 3, 0);
    hero(K.RAM, { x: 480, y: 1520, s: 1.6, t, armR: ARM.reach, eyes: 'sad', mouth: 'shout', look: 0.4 });
  });
  shot(14, 'empty', { zoom: 0.14, cam: [540, 980], hit: 'thud', note: 'the hut, empty, nobody' }, (lt, d, t, w) => {
    emptyHut(t, { hx: 540, hs: 1.3, grey: 0.4 }); FX.vignette(0.6);
    FX.glowText('EMPTY', 540, 480, 130, '#E8E0C8', eob(seg(lt, w, w + 0.3)) * 0.9, 0);
  });
  shot(15, 'shake', { zoom: 0.22, cam: [540, 960], shake: () => 6, note: 'Ram hands shaking, close' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: 1480, s: 1.5, t, armR: ARM.chest, armL: [-0.35, -2.55], eyes: 'sad', mouth: 'frown' });
  });
  shot(16, 'stand', { pan: [0, 0, 0, 30], zoom: 0.1, note: 'Ram sags, small in the dark forest' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: 0, dark: 1 }); wash('#1A1A2A', 0.2); FX.vignette(0.55);
    hero(K.RAM, { x: 540, y: feet(1.0, 1380) + 20 * eio(seg(lt, 0, d)), s: 1.0, t, armR: ARM.down, eyes: 'sad', mouth: 'frown', look: 0 });
  });
  shot(17, 'ask', { zoom: 0.16, cam: [540, 800], hit: 'tock', note: 'Ram turns to the tall trees' }, (lt, d, t, w) => {
    PL.forest(t, { scroll: lt * 80 }); wash('#58586A', 0.25); FX.vignette(0.5);
    hero(K.RAM, { x: 400, y: feet(1.2, 1400), s: 1.2, t, armR: ARM.reach, eyes: 'sad', mouth: 'o', look: 0.8 });
    nm(lt, w, 'HE ASKED THE TREES', 540, 330, '#2F7A4B', 48);
  });
  shot(18, 'Follow', { punch: 0, zoom: 0.08, note: 'calm end card: empty hut at night, slow fade' }, (lt, d, t, w) => {
    emptyHut(t, { hx: 540, hs: 1.2, mood: 'dark', grey: 0.15 }); FX.vignette(0.6);
    FX.pill('FOLLOW FOR THE NEXT SECRET', 540, 1100, 40, '#8E1E2E', '#FFFFFF', eo(seg(lt, w + 0.3, w + 0.9))); endFade(lt, d);
  });
  return { shots: S, cues: CUES };
}
