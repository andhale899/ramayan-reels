// HINDI copy of ../ep03-four-princes/shots.js (anchors + on-screen text in Hindi). EP 3: THE FOUR PRINCES AND THE SAGE DEMAND. One shot per cut, placed on the narration's words.
// Look: warm palace interiors and courtyards, a recurring "sharing wheel" graphic for the payasam split, babies, growing princes, big doors.
// Shot: { id, at, cam, zoom, pan, shake, punch, note, draw(lt, d, t) }. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;

// the sharing wheel: pieces of the sacred sweet rice (fractions of the whole), drawn as a pie. shown = how many pieces are revealed (0..4, fractional ok)
const PIECES = [[0.5, '#E8A12E', 'कौशल्या १/२'], [0.25, '#2B7BA8', 'सुमित्रा १/४'], [0.125, '#9B2C6E', 'कैकेयी १/८'], [0.125, '#2B7BA8', 'सुमित्रा १/८']];
function wheel(x, y, r, shown, lt, pulse = -1) {
  ctx.save(); ctx.translate(x, y);
  FX.glow(0, 0, r * 1.7, '#FFE08A', 0.3);
  ctx.beginPath(); ctx.arc(0, 0, r + 22, 0, TAU); ctx.fillStyle = '#B98316'; ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, r + 12, 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill();
  ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.fillStyle = '#FFF4DC'; ctx.fill();
  let a = -Math.PI / 2;
  PIECES.forEach(([f, col, name], i) => {
    const k = clamp(shown - i), a1 = a + f * TAU * k; if (k > 0) {
      const sc = i === pulse ? 1 + 0.05 * Math.sin(lt * 14) : 1;
      ctx.save(); ctx.scale(sc, sc); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r - 8, a, a1); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#1E1416'; ctx.stroke(); ctx.restore();
      if (k > 0.99) { const m = a + f * TAU / 2; ctx.font = `900 ${f > 0.2 ? 46 : 34}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.strokeStyle = '#1E1416'; const tx = Math.cos(m) * r * (f > 0.2 ? 0.55 : 0.68), ty = Math.sin(m) * r * (f > 0.2 ? 0.55 : 0.68), txt = name.split(' ')[1]; ctx.strokeText(txt, tx, ty); ctx.fillText(txt, tx, ty); }
    }
    a += f * TAU;
  });
  ctx.restore();
}
function nameTag(text, x, y, col, k) { FX.pill(text, x, y, 40, col, '#FFFFFF', k); }

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);
  const at = (w, i) => Wd(w, i) - 0.08;
  const holdBaby = (col, skin, s = 0.62) => (x, y, t = 0) => K.baby(x + 10, y + 70, s, col, skin, t);

  // 1 · HOOK: a queen lifts the golden pot to drink, a glowing "x2" pops
  {
    const tw = Wd('दो', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.2, cam: [540, 760], shake: (lt) => (lt > tw ? 8 * Math.max(0, 1 - (lt - tw) * 3) : 0), note: 'HOOK: Sumitra raises the glowing golden pot to her lips; huge glowing x2 on "twice"',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true }); FX.flash('#000000', 0.25);
        const u = eio(clamp(lt / (tw + 0.3)));
        K.hero(K.SUMITRA, { x: 480, y: 1520, s: 1.5, t, armR: armMix([1.2, 0.4], [2.5, 2.1], u), eyes: 'closed', mouth: 'o', look: 0.5,
          holdR: (x, y) => K.pot(x + 20, y + 110, 0.6, 1, t) });
        FX.glow(700, 760, 360, '#FFE08A', 0.5); FX.sparkles(620, 760, 380, lt, 20);
        FX.glowText('x2', 810, 520, 240, '#FFE08A', eob(seg(lt, tw, tw + 0.22)), 0.08);
        FX.flash('#FFE08A', 0.5 * clamp(1 - Math.abs(lt - tw) * 5));
      } });
    cue(0.1, 'sparkle', { dur: 2, gain: 0.7 }); cue(tw - 0.1, 'gulp'); cue(tw, 'slam', { gain: 0.7 });
  }
  // 2 · ...and that is why she had twins: two glowing babies
  {
    const st = at('इसीलिए', 0);
    add({ id: 'S02', at: st, punch: 0.12, zoom: 0.2, cam: [540, 860], note: 'two glowing twin babies in a cradle, sparkles, camera pushes in',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false, windowX: 760 }); FX.glow(540, 960, 600, '#FFE08A', 0.4);
        K.cradle(540, 1290, 0.95, t, [['#E8742C', '#E6B48A'], ['#7A3A9A', '#E8BC92']]);
        FX.sparkles(540, 960, 360, lt, 22); FX.pill('जुड़वाँ', 540, 520, 64, '#2B7BA8', '#FFFFFF', eob(seg(lt, 0.2, 0.45)));
      } });
    cue(st, 'pop'); cue(st + 0.1, 'sparkle', { dur: 1.6 });
  }
  // 3 · half to Kausalya
  {
    const st = cut(1), hf = Wd('आधा', 1) - st;
    add({ id: 'S03', at: st, punch: 0.08, pan: [30, 0, -30, 0], zoom: 0.12, cam: [540, 800], note: 'wheel fills with the first half; Dasharatha pours, Kausalya receives with a bowl',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false });
        wheel(540, 480, 230, 2 * eo(seg(lt, hf + 0.2, hf + 1.0)) >= 1 ? 1 : eo(seg(lt, hf + 0.2, hf + 1.0)) * 1.0 * 1, lt, 0);
        K.hero(K.DASHARATHA, { x: 250, y: feet(0.86, 1300), s: 0.86, t, armR: [1.3, 0.2], mouth: 'smile', holdR: (x, y) => K.pot(x + 10, y + 70, 0.4, 0.6, t) });
        K.hero(K.KAUSALYA, { x: 820, y: feet(0.86, 1300), s: 0.86, t, flip: true, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 0.9), mouth: 'smile', look: 0.6 });
        nameTag('कौशल्या', 820, 760, '#E8A12E', eob(seg(lt, Wd('कौशल्या', 1) - st, Wd('कौशल्या', 1) - st + 0.2)));
      } });
    cue(st, 'whoosh'); cue(st + hf, 'pop');
  }
  // 3b · Kausalya receives her half
  {
    const st = at('रानी', 1);
    add({ id: 'S03b', at: st, punch: 0.1, zoom: 0.18, cam: [540, 780], note: 'Kausalya bust receives the bowl, wheel shows the first half',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false, windowX: 760 });
        wheel(540, 470, 230, 1, lt, 0);
        K.hero(K.KAUSALYA, { x: 540, y: 1510, s: 1.3, t, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 0.9), mouth: 'smile', look: 0.3 });
        nameTag('कौशल्या', 540, 800, '#E8A12E', eob(seg(lt, 0.1, 0.3))); FX.sparkles(540, 800, 320, lt, 10);
      } });
    cue(st, 'pop');
  }
  // 4 · half of what was left to Sumitra
  {
    const st = cut(2), sm = Wd('सुमित्रा', 2) - st;
    add({ id: 'S04', at: st, punch: 0.08, pan: [-30, 0, 30, 0], zoom: 0.12, cam: [540, 820], note: 'wheel: second piece (a quarter) lights in teal; Sumitra receives',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false, windowX: 300 });
        wheel(540, 480, 230, 1 + eo(seg(lt, 0.2, 1.0)), lt, 1);
        K.hero(K.SUMITRA, { x: 780, y: feet(0.86, 1300), s: 0.86, t, flip: true, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 0.9), mouth: 'smile', look: 0.6 });
        K.hero(K.KAUSALYA, { x: 250, y: feet(0.7, 1300), s: 0.7, t, armR: ARM.chest, mouth: 'smile', look: 0.6 });
        nameTag('सुमित्रा', 780, 760, '#2B7BA8', eob(seg(lt, sm, sm + 0.2)));
      } });
    cue(st, 'whoosh'); cue(st + 0.4, 'pop');
  }
  // 5 · a share to Kaikeyi
  {
    const st = cut(3);
    add({ id: 'S05', at: st, punch: 0.1, zoom: 0.18, cam: [540, 780], pan: [0, 30, 0, 0], note: 'wheel: third piece in magenta; Kaikeyi bust smiles',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false });
        wheel(540, 470, 230, 2 + eo(seg(lt, 0.2, 0.9)), lt, 2);
        K.hero(K.KAIKEYI, { x: 540, y: 1520, s: 1.25, t, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 0.9), mouth: 'smile', look: 0.3 });
        nameTag('कैकेयी', 540, 820, '#9B2C6E', eob(seg(lt, 0.4, 0.6)));
      } });
    cue(st, 'whoosh'); cue(st + 0.3, 'pop');
  }
  // 6 · the last bit, again to Sumitra
  {
    const st = cut(4), ag = Wd('फिर', 4) - st;
    add({ id: 'S06', at: st, punch: 0.1, zoom: 0.14, cam: [540, 800], note: 'wheel: last eighth fills teal again, Sumitra glows with a second x2',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true });
        wheel(540, 470, 230, 3 + eo(seg(lt, ag - 0.1, ag + 0.6)), lt, 3);
        K.hero(K.SUMITRA, { x: 540, y: feet(0.9, 1310), s: 0.9, t, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 0.9), mouth: 'smile', look: 0.4 });
        FX.glowText('x2', 790, 960, 130, '#FFE08A', eob(seg(lt, ag + 0.2, ag + 0.45)), 0.1); FX.sparkles(540, 960, 300, lt, 12);
      } });
    cue(st, 'whoosh'); cue(st + ag, 'pop'); cue(st + ag + 0.3, 'sparkle', { dur: 1.4 });
  }
  // 7 · months later, four princes were born
  {
    const st = cut(5);
    add({ id: 'S07', at: st, punch: 0.06, pan: [-80, 0, 80, 0], zoom: 0.16, cam: [540, 860], note: 'MONTHS LATER: pan across the cradle with four glowing babies',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false }); FX.glow(540, 960, 800, '#FFE08A', 0.35);
        K.cradle(540, 1290, 1.2, t);
        FX.sparkles(540, 900, 460, lt, 26); FX.pill('महीनों बाद', 540, 470, 56, '#E8742C', '#FFFFFF', eob(seg(lt, 0.1, 0.35)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.2, 'sparkle', { dur: 1.8 });
  }
  // 8 · Kausalya's son was Ram
  {
    const st = cut(6);
    add({ id: 'S08', at: st, punch: 0.12, zoom: 0.18, cam: [540, 760], note: 'Kausalya holds blue baby Ram, glow',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.glow(540, 800, 500, '#7FB0FF', 0.35);
        K.hero(K.KAUSALYA, { x: 540, y: 1500, s: 1.4, t, armR: ARM.chest, holdR: (x, y) => K.baby(x - 10, y + 90, 0.85, '#2F6EC4', '#4E7FC0', t), mouth: 'smile', eyes: 'closed', look: 0.2 });
        FX.pill('राम', 540, 360, 70, '#2F6EC4', '#FFFFFF', eob(seg(lt, 0.2, 0.4))); FX.sparkles(540, 800, 300, lt, 10);
      } });
    cue(st, 'pop'); cue(st + 0.1, 'sparkle', { dur: 1.2 });
  }
  // 9 · Kaikeyi's son was Bharat
  {
    const st = cut(7);
    add({ id: 'S09', at: st, punch: 0.12, zoom: 0.14, pan: [40, 0, -20, 0], cam: [540, 760], note: 'Kaikeyi with baby Bharat in a moonlit chamber',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: true, windowX: 800 }); FX.glow(400, 800, 460, '#7FE0A0', 0.3);
        K.hero(K.KAIKEYI, { x: 400, y: feet(1.0, 1300), s: 1.0, t, armR: ARM.chest, holdR: (x, y) => K.baby(x - 10, y + 90, 0.7, '#2F8A5A', '#DCA97E', t), mouth: 'smile', eyes: 'closed' });
        FX.pill('भरत', 700, 520, 60, '#2F8A5A', '#FFFFFF', eob(seg(lt, 0.2, 0.4))); FX.sparkles(400, 800, 300, lt, 10);
      } });
    cue(st, 'pop'); cue(st + 0.1, 'sparkle', { dur: 1.2 });
  }
  // 10 · Sumitra's twins
  {
    const st = cut(8), lk = Wd('लक्ष्मण', 8) - st, sh = Wd('शत्रुघ्न', 8) - st;
    add({ id: 'S10', at: st, punch: 0.1, pan: [0, 20, 0, -20], zoom: 0.14, cam: [540, 800], note: 'Sumitra carries both twins, name pills pop one by one',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.glow(540, 800, 560, '#FFE08A', 0.3);
        K.hero(K.SUMITRA, { x: 540, y: feet(1.0, 1310), s: 1.0, t, armR: ARM.chest, armL: [-0.45, -2.4], mouth: 'smile', eyes: 'closed', holdR: (x, y) => K.baby(x - 20, y + 90, 0.62, '#E8742C', '#E6B48A', t), holdL: (x, y) => K.baby(x + 20, y + 90, 0.62, '#7A3A9A', '#E8BC92', t + 1) });
        FX.pill('लक्ष्मण', 330, 440, 40, '#E8742C', '#FFFFFF', eob(seg(lt, lk, lk + 0.2))); FX.pill('शत्रुघ्न', 760, 440, 40, '#7A3A9A', '#FFFFFF', eob(seg(lt, sh, sh + 0.2)));
      } });
    cue(st, 'pop'); cue(st + lk, 'pop', { gain: 0.6 }); cue(st + sh, 'pop', { gain: 0.6 });
  }
  // 11 · Lakshman followed Ram like a shadow
  {
    const st = cut(9);
    add({ id: 'S11', at: st, punch: 0.04, pan: [60, 0, -60, 0], zoom: 0.08, cam: [540, 880], note: 'courtyard: young Ram walks, Lakshman follows a step behind with a matching shadow',
      draw(lt, d, t) {
        PL.ayodhya(t * 2, {});
        const x = lerp(250, 760, eio(seg(lt, 0, d - 0.3)));
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x - 130, 1300, 90, 20, 0, 0, TAU); ctx.fill();
        K.hero(K.PRINCE_LAKSHMAN, { x: x - 140, y: feet(0.6, 1290), s: 0.6, kid: 0.8, t, walk: lt * 9 + 0.5, armR: ARM.down, mouth: 'smile', look: 0.6, noQuiver: true });
        ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.beginPath(); ctx.ellipse(x, 1300, 90, 20, 0, 0, TAU); ctx.fill();
        K.hero(K.PRINCE_RAM, { x, y: feet(0.6, 1290), s: 0.6, kid: 0.8, t, walk: lt * 9, armR: ARM.down, mouth: 'smile', look: 0.6, noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.5 });
  }
  // 12 · he would not even eat without him
  {
    const st = at('उनके', 9);
    add({ id: 'S12', at: st, punch: 0.08, zoom: 0.16, cam: [540, 800], note: 'two boys at a meal: Lakshman pushes his bowl away until Ram joins',
      draw(lt, d, t) {
        PL.palaceChamber(t, { night: false, windowX: 300 });
        const sh = Math.sin(lt * 6) * 0.08;
        K.hero(K.PRINCE_RAM, { x: 300, y: feet(0.75, 1300), s: 0.75, kid: 0.8, t, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 0.7), mouth: 'smile', look: 0.8, noQuiver: true });
        K.hero(K.PRINCE_LAKSHMAN, { x: 780, y: feet(0.75, 1300), s: 0.75, kid: 0.8, t, flip: true, armR: [0.9 + sh, 0.2], armL: [-0.6, -0.4], eyes: 'closed', mouth: 'frown', look: 0.3, noQuiver: true });
        FX.glowText('नहीं!', 800, 420, 100, '#FFE08A', eob(seg(lt, 0.5, 0.7)), 0.1);
      } });
    cue(st, 'whoosh'); cue(st + 0.5, 'pop');
  }
  // 13 · the four grew into fearless archers (growth montage)
  {
    const st = cut(10);
    add({ id: 'S13', at: st, punch: 0.05, zoom: 0.08, cam: [540, 800], note: 'four boys grow before our eyes into archers lined up, bows drawn, arrows loosed',
      draw(lt, d, t) {
        PL.ayodhya(t, {});
        const g = eio(seg(lt, 0.1, 1.9)), cfg = [K.PRINCE_RAM, K.PRINCE_LAKSHMAN, K.BHARAT, K.SHATRUGHNA];
        const s = lerp(0.52, 0.78, g), kid = lerp(1, 0.1, g);
        cfg.forEach((c, i) => {
          const x = 190 + i * 235, draw = clamp((lt - 1.9) / 0.4), pull = seg(lt, 1.9, 2.4);
          K.hero(c, { x, y: feet(s, 1300), s, kid, t, armR: lt > 1.9 ? ARM.point : ARM.down, armL: lt > 1.9 ? [-1.4, 0.1] : [-0.1, -0.1], holdR: lt > 1.9 ? (hx, hy) => K.bow(hx + 20, hy, 0, s * 1.1, pull * (lt < 2.6 ? 1 : 0)) : null, noQuiver: true, mouth: 'smile', look: 0.6, eyes: lt > 1.9 ? 'n' : 'n' });
          if (lt > 2.6) K.arrow(x + 140 + (lt - 2.6) * 1400, feet(s, 1300) + 470 * s - 450 * s - 40 + i * 8, 0, 0.7, 1);
        });
        FX.sparkles(540, 800, 520, lt, 12);
      } });
    cue(st, 'whoosh'); cue(st + 0.5, 'sparkle', { dur: 1.4, gain: 0.5 }); cue(st + 2.6, 'zip');
  }
  // 14 · Ram was not yet sixteen
  {
    const st = cut(11), sx = Wd('सोलह', 11) - st;
    add({ id: 'S14', at: st, punch: 0.1, zoom: 0.16, cam: [540, 780], note: 'young Ram portrait with a "NOT YET 16" badge',
      draw(lt, d, t) {
        PL.ayodhya(t, {}); FX.glow(540, 800, 520, '#7FB0FF', 0.3);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1500, s: 1.3, kid: 0.2, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1), mouth: 'smile', look: 0.2, noQuiver: true });
        FX.pill('अभी सोलह नहीं', 540, 330, 72, '#E8742C', '#FFFFFF', eob(seg(lt, sx - 0.1, sx + 0.15)));
      } });
    cue(st, 'whoosh'); cue(st + sx, 'pop');
  }
  // 15 · the palace doors fly open (light floods in)
  {
    const st = at('महल', 11), op = Wd('द्वार', 11) - st - 0.15;
    add({ id: 'S15', at: st, punch: 0.3, shake: (lt) => (lt > op ? 24 * Math.max(0, 1 - (lt - op) * 2.2) : 0), zoom: 0.12, cam: [540, 800], note: 'huge double doors burst open, white-gold light and shock lines flood in',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); const o = eo(seg(lt, op, op + 0.45));
        FX.glow(540, 700, 900 * o, '#FFFFFF', 0.9 * o);
        for (const sd of [-1, 1]) { const w = 270 * (1 - o * 0.92); ctx.fillStyle = '#7A3A1C'; ctx.fillRect(sd < 0 ? 0 : 1080 - w, 100, w, 1150); ctx.fillStyle = '#C98E1B'; ctx.fillRect(sd < 0 ? 0 : 1080 - w, 100, w, 30); ctx.fillRect(sd < 0 ? 0 : 1080 - w, 1220, w, 30); for (let k = 0; k < 5; k++) { ctx.beginPath(); ctx.arc(sd < 0 ? w * 0.7 : 1080 - w * 0.7, 360 + k * 170, 22 * (1 - o * 0.7), 0, TAU); ctx.fillStyle = '#F2B632'; ctx.fill(); } }
        FX.shockLines(540, 700, 460, clamp((lt - op) * 4) * (1 - clamp((lt - op - 0.5) * 2)), '#FFE08A');
        FX.flash('#FFFFFF', 0.6 * clamp(1 - (lt - op) * 4) * (lt > op ? 1 : 0));
      } });
    cue(st + op - 0.05, 'slam', { gain: 0.8 }); cue(st + op, 'thud');
  }
  // 16 · Vishwamitra has arrived
  {
    const st = cut(12);
    add({ id: 'S16', at: st, punch: 0.2, zoom: 0.2, cam: [540, 800], shake: () => 3, note: 'Vishwamitra strides toward us out of golden light, staff in hand, low angle',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: false }); FX.glow(540, 760, 800, '#FFE08A', 0.5); FX.vignette(0.4);
        const u = eo(seg(lt, 0, d));
        K.hero(K.VISHWAMITRA, { x: 540, y: 1430 + (1 - u) * 80, s: lerp(1.0, 1.3, u), t, walk: lt * 7, armR: ARM.bowHold, armL: [-0.1, -0.1], holdL: (x, y) => K.staff(x, y, 0), eyes: 'angry', mouth: 'flat', brow: -1, look: 0.1 });
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + 0.2, 'thud'); cue(st + 0.9, 'thud', { gain: 0.7 });
  }
  // 17 · Dasharatha bowed
  {
    const st = cut(13);
    add({ id: 'S17', at: st, punch: 0.06, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 820], note: 'two-shot: Dasharatha bows with folded hands to Vishwamitra',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, {});
        K.hero(K.DASHARATHA, { x: 260, y: feet(0.9, 1300), s: 0.9, t, armR: ARM.chest, armL: [-0.35, -2.55], headTilt: 0.35 * eo(seg(lt, 0.2, 0.7)), eyes: 'closed', mouth: 'smile', look: 0.7 });
        K.hero(K.VISHWAMITRA, { x: 820, y: feet(0.9, 1300), s: 0.9, t, flip: true, armR: ARM.bless, armL: [-0.1, -0.1], holdL: (x, y) => K.staff(x, y, 0), eyes: 'n', mouth: 'flat', brow: -0.5, look: -0.6 });
      } });
    cue(st, 'whoosh');
  }
  // 18 · ask for anything
  {
    const st = at('चाहें', 13);
    add({ id: 'S18', at: st, punch: 0.1, zoom: 0.2, cam: [540, 780], note: 'Dasharatha bust, open generous palm, gold sparkles pour out',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.glow(540, 800, 600, '#FFE08A', 0.35);
        K.hero(K.DASHARATHA, { x: 540, y: 1480, s: 1.4, t, armR: [1.3, 0.8], armL: [-0.3, -0.3], mouth: 'smile', eyes: 'n', look: 0.2 });
        FX.sparkles(840, 940, 220, lt * 1.5, 22);
      } });
    cue(st, 'sparkle', { dur: 1.8 });
  }
  // 19 · "I want Ram"
  {
    const st = cut(14), r = Wd('राम', 14) - st;
    add({ id: 'S19', at: st, punch: 0.25, zoom: 0.28, cam: [540, 760], shake: (lt) => 3 + (lt > r ? 14 * Math.max(0, 1 - (lt - r) * 3) : 0), note: 'extreme close-up Vishwamitra pointing, stern, golden rays, "RAM"',
      draw(lt, d, t) {
        indigoRays(t); FX.vignette(0.45);
        K.hero(K.VISHWAMITRA, { x: 480, y: 1520, s: 1.75, t, armR: ARM.point, eyes: 'angry', mouth: 'flat', brow: -1, look: 0.7 });
        bigText('राम', 800, 420, 130, '#FFD43B', 0.08, eob(seg(lt, r, r + 0.18)));
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + r, 'thud');
  }
  // 20 · demons ruin the sacred fire
  {
    const st = cut(15);
    add({ id: 'S20', at: st, punch: 0.06, pan: [40, 0, -40, 0], zoom: 0.12, cam: [540, 820], shake: () => 3, note: 'yajna hall: demon shadows lunge at the altar, flames flicker and sputter',
      draw(lt, d, t) {
        PL.yajnaShala(t, { glow: 0.6 }); FX.flash('#4A0A1A', 0.3);
        K.havan(540, 1250, 0.95, t, 0.5 + 0.2 * Math.sin(lt * 12));
        K.demonShadow(220, 1140 - 60 * Math.abs(Math.sin(lt * 3)), 0.75, 1, t); K.demonShadow(860, 1100 - 60 * Math.abs(Math.sin(lt * 3 + 1)), 0.7, 1, t);
        FX.smoke(540, 900, 380, seg(lt, 0.2, d), '#2A1018', 0.7);
        K.hero(K.VISHWAMITRA, { x: 540, y: feet(0.75, 1200), s: 0.75, t, armR: ARM.up, armL: [-2.6, -0.2], eyes: 'sad', mouth: 'frown', brow: -0.4 });
      } });
    cue(st, 'alarm', { dur: 1.6, gain: 0.6 }); cue(st + 0.5, 'thud', { gain: 0.6 });
  }
  // 21 · only he can stop them
  {
    const st = at('केवल', 15);
    add({ id: 'S21', at: st, punch: 0.15, zoom: 0.16, cam: [540, 780], note: 'young Ram in a halo of light, bow drawn, arrow glowing',
      draw(lt, d, t) {
        indigoRays(t); FX.glow(540, 780, 700, '#7FB0FF', 0.4);
        const p = eo(seg(lt, 0.1, 0.8));
        K.hero(K.PRINCE_RAM, { x: 480, y: feet(1.05, 1300), s: 1.05, kid: 0.15, t, armR: ARM.draw, armL: [-1.45, 0.1], holdR: (x, y) => K.bow(x + 10, y, 0, 1.1, p * 0.9), eyes: 'n', mouth: 'flat', brow: -0.6, look: 0.8, noQuiver: true });
        K.arrow(lerp(700, 1000, p), 900, 0, 1, 1); FX.sparkles(540, 800, 400, lt, 14);
      } });
    cue(st, 'whoosh'); cue(st + 0.9, 'zip');
  }
  // 22 · the king went pale
  {
    const st = cut(16);
    add({ id: 'S22', at: st, punch: 0.1, zoom: 0.26, cam: [540, 760], shake: (lt) => 2 + lt * 3, note: 'Dasharatha bust, colour drains from his face, eyes wide',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.vignette(0.55);
        const k = eo(seg(lt, 0.2, 1.4)), sk = (a, b) => { const p = (h) => parseInt(h, 16), ch = (h, i) => p(h.slice(1 + i * 2, 3 + i * 2)); return '#' + [0, 1, 2].map((i) => Math.round(lerp(ch(a, i), ch(b, i), k)).toString(16).padStart(2, '0')).join(''); };
        K.hero({ ...K.DASHARATHA, skin: sk('#D49C74', '#DDBFA8'), shade: sk('#B8805C', '#BFA190') }, { x: 540, y: 1500, s: 1.55, t, armR: ARM.chest, armL: [-0.4, -0.4], eyes: 'wide', mouth: 'o', look: 0.1, brow: 0.9 });
      } });
    cue(st, 'whoosh'); cue(st + 0.5, 'heartbeat');
  }
  // 23 · break his word, or send his son? (split screen)
  {
    const st = at('तोड़ें', 16), br = Wd('तोड़ें', 16) - st, sn = Wd('बेटा', 16) - st;
    add({ id: 'S23', at: st, punch: 0.08, zoom: 0.1, cam: [540, 800], note: 'split screen: WORD (Dasharatha with an oath scroll) vs SON (young Ram), divider flashes',
      draw(lt, d, t) {
        ctx.save(); ctx.beginPath(); ctx.rect(-400, -400, 940, 2800); ctx.clip(); PL.ayodhyaCourt(t, { throne: false }); FX.flash('#000000', 0.35);
        K.hero(K.DASHARATHA, { x: 270, y: feet(0.82, 1300), s: 0.82, t, armR: ARM.chest, armL: [-0.4, -2.4], eyes: 'sad', mouth: 'frown', look: 0.4, brow: 0.7 }); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.rect(540, -400, 1000, 2800); ctx.clip(); PL.ayodhya(t, {}); FX.flash('#000000', 0.2);
        K.hero(K.PRINCE_RAM, { x: 810, y: feet(0.82, 1300), s: 0.82, kid: 0.2, t, flip: true, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 0.9), mouth: 'smile', look: 0.2, noQuiver: true }); ctx.restore();
        ctx.fillStyle = '#FFFFFF'; ctx.fillRect(534, -300, 12, 2400);
        FX.pill('वचन', 270, 400, 48, '#B8323E', '#FFFFFF', eob(seg(lt, br, br + 0.2))); FX.pill('बेटा', 810, 400, 48, '#2F6EC4', '#FFFFFF', eob(seg(lt, sn, sn + 0.2)));
        FX.flash('#FFFFFF', 0.35 * clamp(1 - Math.abs(lt - sn) * 6));
      } });
    cue(st, 'heartbeat'); cue(st + br, 'tock'); cue(st + sn, 'slam', { gain: 0.6 });
  }
  // 24 · PART 4
  {
    const st = at('आगे', 16), pr = Wd('आगे', 16) - st, fr = Wd('फ़ॉलो', 16) - st;
    add({ id: 'S24', at: st, punch: 0.2, zoom: 0.2, cam: [540, 760], note: 'Dasharatha pale and alone on the empty throne hall, PART 4 card + FOLLOW pill',
      draw(lt, d, t) {
        PL.ayodhyaCourt(t, { throne: true }); FX.flash('#000000', 0.55); FX.vignette(0.6);
        K.hero({ ...K.DASHARATHA, skin: '#DDBFA8', shade: '#BFA190' }, { x: 540, y: feet(0.9, 1310), s: 0.9, t, armR: ARM.chest, armL: [-0.4, -0.4], eyes: 'sad', mouth: 'frown', look: 0.1, brow: 0.8 });
        const k = eob(seg(lt, pr, pr + 0.2));
        if (k > 0) { bigText('आगे क्या?', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('अगले भाग के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, fr + 0.2, fr + 0.4))); }
      } });
    cue(st, 'heartbeat'); cue(st + pr, 'slam'); cue(st + fr, 'thud');
  }
  function indigoRays(t) {
    const g = ctx.createLinearGradient(0, -300, 0, 2100); g.addColorStop(0, '#1A1038'); g.addColorStop(1, '#6A4A2A'); ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800);
    ctx.save(); ctx.translate(540, 800); ctx.rotate(t * 0.1); ctx.globalAlpha = 0.14; ctx.fillStyle = '#FFE08A'; for (let i = 0; i < 14; i++) { ctx.rotate(TAU / 14); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-70, -1800); ctx.lineTo(70, -1800); ctx.fill(); } ctx.restore();
  }
  return { shots: S, cues: CUES };
}
