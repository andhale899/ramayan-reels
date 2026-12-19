// HINDI copy of ../ep24-army-at-chitrakoot/shots.js (anchors + on-screen text in Hindi). EP 24: THE ARMY AT CHITRAKOOT. One shot per cut, placed on the narration words.
// Look: dusk orange + steel grey. Signature visual: from a treetop, a huge army with Kovidara flags in rising dust.
// Local: duskSky, armyField, kovidaraFlag, branch, GUHA.
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;
const GUHA = { ...K.HUNTER, band: '#2F8A5A', stole: '#2F8A5A', stoleDark: '#1F6A42' };   // king of the Nishadas
const grey = (a = 0.25) => FX.flash('#5A6270', a);

function duskSky(t, o = {}) {
  const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#4A5262'); g.addColorStop(0.5, '#8E7A7A'); g.addColorStop(0.85, '#E8742C'); g.addColorStop(1, '#F2A04A');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1750);
  FX.glow(o.sunX ?? 300, 1050, 420, '#FFC070', 0.5);
  ctx.fillStyle = '#5A6270'; ctx.beginPath(); ctx.moveTo(-100, 1250); ctx.lineTo(250, 880); ctx.lineTo(520, 1100); ctx.lineTo(820, 760); ctx.lineTo(1200, 1250); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#2E3440'; ctx.fillRect(-400, 1260, 1900, 1200);
}
function kovidaraFlag(x, y, s, t) {   // pole base at x, y; flag with a tree emblem
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = '#6A4220'; ctx.fillRect(-6, -420, 12, 420);
  const w = Math.sin(t * 5) * 14;
  ctx.beginPath(); ctx.moveTo(6, -420); ctx.quadraticCurveTo(80, -430 + w, 170, -400); ctx.quadraticCurveTo(130, -360 - w, 170, -320); ctx.quadraticCurveTo(80, -330 + w, 6, -320); ctx.closePath(); ctx.fillStyle = '#C8283C'; ctx.fill();
  ctx.fillStyle = '#F2D28A'; ctx.fillRect(66, -382, 8, 40); ctx.beginPath(); ctx.arc(70, -390, 22, 0, TAU); ctx.fill();
  ctx.restore();
}
function armyField(t, o = {}) {   // ground from y 1000 down, rows shrinking into the distance; dust over it
  const rows = 6;
  for (let r = rows; r >= 0; r--) {
    const y = 1000 + r * 70, s = 0.35 + r * 0.14, n = 14 + (rows - r);
    for (let i = 0; i < n; i++) {
      const x = ((i * 1200 / n + r * 60 + t * 20) % 1300) - 100, bob = Math.sin(t * 6 + i + r) * 4 * s;
      ctx.fillStyle = r % 2 ? '#8A3A2A' : '#3A4A6A'; ctx.fillRect(x - 14 * s, y - 70 * s + bob, 28 * s, 70 * s);
      ctx.beginPath(); ctx.arc(x, y - 82 * s + bob, 12 * s, 0, TAU); ctx.fillStyle = '#C98F66'; ctx.fill();
      ctx.fillStyle = '#C9D0D8'; ctx.fillRect(x + 16 * s, y - 150 * s + bob, 4 * s, 130 * s);
      if ((i + r) % 4 === 0) kovidaraFlag(x - 10 * s, y + bob, s * 0.55, t + i);
    }
  }
  for (let i = 0; i < 7; i++) { const x = ((i * 190 + t * 30) % 1500) - 200, y = 1000 + Math.sin(t + i) * 30; ctx.beginPath(); ctx.ellipse(x, y, 260, 90, 0, 0, TAU); ctx.fillStyle = 'rgba(210,170,120,0.35)'; ctx.fill(); }
}
function branch(side = 1) {
  ctx.save(); ctx.strokeStyle = '#1E1814'; ctx.lineCap = 'round';
  ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(side > 0 ? 1200 : -120, 560); ctx.quadraticCurveTo(side > 0 ? 800 : 280, 620, side > 0 ? 560 : 520, 560); ctx.stroke();
  for (const [x, y, r] of [[side > 0 ? 960 : 120, 470, 130], [side > 0 ? 820 : 260, 520, 110]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = '#1E2A22'; ctx.fill(); }
  ctx.restore();
}

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK
  {
    const bw = Wd('धनुष', 0) - 0.05;
    add({ id: 'S01', at: 0, punch: 0.0, zoom: 0.18, cam: [540, 780], shake: (lt) => (lt > bw ? 8 * Math.max(0, 1 - (lt - bw) * 3) : 0), note: 'HOOK: Lakshman angry face close-up, army glow behind, big text',
      draw(lt, d, t) {
        duskSky(t); FX.flash('#5A0A10', 0.2); FX.vignette(0.5);
        K.hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.65, t, armR: ARM.point, holdR: (x, y) => K.bow(x + 20, y, 0, 1.3, lt > bw ? 0.6 : 0), eyes: 'angry', mouth: 'grin', brow: -1, look: 0.7, noQuiver: true });
        FX.glowText('सेना!', 540, 330, 140, '#FFB347', eob(seg(lt, 0.15, 0.4)), 0);
      } });
    cue(0.1, 'whoosh', { gain: 0.5 }); cue(bw, 'slam', { gain: 0.8 });
  }
  // 2 · dust over Chitrakoot
  {
    const st = cut(1), du = Wd('धूल', 1) - st;
    add({ id: 'S02', at: st, punch: 0.1, pan: [-30, 0, 30, 0], zoom: 0.1, cam: [540, 840], note: 'dusk hills of Chitrakoot, a huge dust cloud rises on the horizon',
      draw(lt, d, t) {
        duskSky(t, { sunX: 800 }); const k = eo(seg(lt, 0, 1.5));
        for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(250 + i * 120, 1180 - k * 380 - i * 20, 200 * k + 40, 120 * k + 20, 0, 0, TAU); ctx.fillStyle = 'rgba(214,170,120,0.55)'; ctx.fill(); }
        K.hero(K.LAKSHMAN, { x: 300, y: feet(0.8, 1400), s: 0.8, t, armR: ARM.hip, eyes: 'wide', mouth: 'flat', brow: 0.6, look: 0.8, noQuiver: true });
        FX.pill('चित्रकूट', 540, 400, 56, '#6A727E', '#FFFFFF', eob(seg(lt, Wd('चित्रकूट', 1) - st, Wd('चित्रकूट', 1) - st + 0.2)));
      } });
    cue(st, 'whoosh', { dur: 2, gain: 0.5 }); cue(st + du, 'thud', { gain: 0.6 });
  }
  // 3 · treetop view of the army
  {
    const st = cut(2), ar = Wd('सेना', 2) - st;
    add({ id: 'S03', at: st, punch: 0.15, pan: [20, 0, -20, 0], zoom: 0.12, cam: [540, 820], note: 'view from a treetop: branch frame, Lakshman on it small, a huge army with flags below in dust',
      draw(lt, d, t) {
        duskSky(t); armyField(t); grey(0.15); branch(-1);
        K.hero(K.LAKSHMAN, { x: 250, y: 600, s: 0.5, t, armR: ARM.hip, eyes: 'wide', mouth: 'flat', brow: 0.6, look: 0.8, noQuiver: true });
        FX.pill('विशाल सेना', 700, 400, 52, '#6A727E', '#FFFFFF', eob(seg(lt, ar, ar + 0.25)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + ar, 'slam', { gain: 0.6 });
  }
  // 4 · the Kovidara flag
  {
    const st = cut(3), fl = Wd('कोविदार', 3) - st;
    add({ id: 'S04', at: st, punch: 0.2, zoom: 0.2, cam: [540, 800], note: 'giant red Kovidara flag fills the frame over the army; AYODHYA\'S pill',
      draw(lt, d, t) {
        duskSky(t); armyField(t); grey(0.1);
        const k = eob(seg(lt, 0, 0.4)); kovidaraFlag(420, 1250, 3.0 * k, t); FX.glow(560, 600, 400, '#FFC070', 0.25);
        FX.pill('अयोध्या का ध्वज', 540, 330, 54, '#C8283C', '#FFFFFF', eob(seg(lt, Wd('अयोध्या', 3) - st, Wd('अयोध्या', 3) - st + 0.2)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + 0.2, 'pop'); cue(st + fl, 'thud', { gain: 0.6 });
  }
  // 5 · Bharat has come to kill us
  {
    const st = cut(4), ki = Wd('मार', 4) - st;
    add({ id: 'S05', at: st, punch: 0.25, zoom: 0.26, cam: [540, 760], shake: (lt) => (lt > ki ? 12 : 3), note: 'Lakshman extreme close-up, furious, red tint',
      draw(lt, d, t) {
        duskSky(t); FX.flash('#5A0A10', 0.3); FX.vignette(0.55);
        K.hero(K.LAKSHMAN, { x: 540, y: 1580, s: 1.85, t, armR: ARM.down, eyes: 'angry', mouth: 'grin', brow: -1, look: 0.1, noQuiver: true });
        FX.shockLines(540, 800, 520, clamp((lt - ki) * 4) * (1 - clamp((lt - ki - 0.4) * 3)), '#FFB347');
      } });
    cue(st, 'slam', { gain: 0.7 }); cue(st + ki, 'thud');
  }
  // 6 · get ready to fight (Lakshman to Ram, bow raised)
  {
    const st = cut(5), fi = Wd('लड़', 5) - st;
    add({ id: 'S06', at: st, punch: 0.2, zoom: 0.14, cam: [540, 820], shake: (lt) => (lt > fi ? 6 : 0), note: 'Lakshman draws bow toward the army, Ram stands beside',
      draw(lt, d, t) {
        duskSky(t); FX.vignette(0.4);
        K.hero(K.LAKSHMAN, { x: 300, y: feet(1.1, 1330), s: 1.1, t, armR: ARM.draw, armL: [-1.45, 0.05], holdR: (x, y) => K.bow(x + 10, y, 0, 1.4, 0.9), eyes: 'angry', mouth: 'grin', brow: -1, look: 0.9, noQuiver: true });
        K.hero(K.PRINCE_RAM, { x: 800, y: feet(0.95, 1330), s: 0.95, kid: 0.1, t, flip: true, armR: ARM.down, eyes: '\x6e', mouth: 'flat', look: -0.4, noQuiver: true });
        FX.pill('लड़ने को तैयार', 540, 420, 48, '#C8283C', '#FFFFFF', eob(seg(lt, fi - 0.2, fi + 0.1)));
      } });
    cue(st, 'whoosh', { gain: 0.5 }); cue(st + fi, 'slam', { gain: 0.6 });
  }
  // 7 · Ram calm
  {
    const st = cut(6), no = Wd('नहीं', 6) - st;
    add({ id: 'S07', at: st, punch: 0.15, zoom: 0.22, cam: [540, 780], note: 'Ram close-up calm, hand raised gently, golden light',
      draw(lt, d, t) {
        duskSky(t); FX.glow(540, 760, 540, '#FFD890', 0.35); FX.vignette(0.35);
        K.hero(K.PRINCE_RAM, { x: 540, y: 1520, s: 1.6, kid: 0.1, t, armR: ARM.bless, eyes: '\x6e', mouth: lt > no ? 'smile' : 'flat', look: 0.1, noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + no, 'pop', { gain: 0.5 });
  }
  // 8 · Lakshman lowers bow
  {
    const st = cut(7);
    add({ id: 'S08', at: st, punch: 0.1, zoom: 0.18, cam: [540, 800], note: 'Lakshman lowers his bow, ashamed, head bowed',
      draw(lt, d, t) {
        duskSky(t); FX.vignette(0.4);
        const k = eo(seg(lt, 0, 0.8));
        K.hero(K.LAKSHMAN, { x: 540, y: 1520, s: 1.5, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, lerp(0, 1.3, k), 1.2, 0), headTilt: 0.25 * k, eyes: k > 0.5 ? 'sad' : '\x6e', mouth: 'flat', look: 0.1, noQuiver: true });
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + 0.5, 'tock');
  }
  // 9 · Bharat left the throne empty, walked with the whole city
  {
    const st = cut(8), ci = Wd('नगर', 8) - st;
    add({ id: 'S09', at: st, punch: 0.1, pan: [40, 0, -40, 0], zoom: 0.1, cam: [540, 840], note: 'Bharat walks barefoot in front of a long column of people and soldiers in dust',
      draw(lt, d, t) {
        duskSky(t, { sunX: 700 }); armyField(t); grey(0.1);
        K.hero(K.BHARAT, { x: 540, y: feet(1.0, 1400), s: 1.0, t, walk: lt * 5, armR: ARM.down, eyes: 'sad', mouth: 'flat', brow: 0.6, look: 0.3 });
        FX.pill('पूरा नगर', 540, 400, 54, '#6A727E', '#FFFFFF', eob(seg(lt, ci, ci + 0.2)));
      } });
    cue(st, 'whoosh', { dur: 2.5, gain: 0.4 });
  }
  // 10 · Guha fears war, then sees tears
  {
    const st = cut(9), te = Wd('आँसू', 9) - st;
    add({ id: 'S10', at: st, punch: 0.15, zoom: 0.14, cam: [540, 810], note: 'Guha with bow warily watches; Bharat in tears at the right',
      draw(lt, d, t) {
        duskSky(t); FX.vignette(0.4);
        K.hero(GUHA, { x: 270, y: feet(1.0, 1330), s: 1.0, t, armR: ARM.bowHold, holdR: (x, y) => K.bow(x, y, 0, 1.1, 0), eyes: lt > te ? '\x6e' : 'wide', mouth: lt > te ? 'flat' : '\x6f', brow: lt > te ? 0 : 0.7, look: 0.8, noQuiver: true });
        K.hero(K.BHARAT, { x: 810, y: feet(1.0, 1330), s: 1.0, t, flip: true, armR: ARM.chest, eyes: 'sad', mouth: 'frown', brow: 0.9, look: -0.4 });
        FX.pill('गुह', 270, 420, 48, '#2F8A5A', '#FFFFFF', eob(seg(lt, 0.1, 0.3)));
        FX.sparkles(810, 820, 160, lt, 8, '#CFE8FF', eo(seg(lt, te, te + 0.3)));
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + te, 'pop', { gain: 0.5 });
  }
  // 11 · Bharat ran ahead
  {
    const st = cut(10), ra = Wd('दौड़े', 10) - st;
    add({ id: 'S11', at: st, punch: 0.2, pan: [-60, 0, 60, 0], zoom: 0.1, cam: [540, 840], shake: () => 4, note: 'Bharat runs across the dusty path, speed streaks, army behind',
      draw(lt, d, t) {
        duskSky(t); armyField(t); FX.streaks(t, 1, 0.4, '#FFE0B0', 6);
        K.hero(K.BHARAT, { x: lerp(100, 800, eo(lt / d)), y: feet(1.1, 1400), s: 1.1, t, run: lt * 10, walk: lt * 10, armR: ARM.back, eyes: 'wide', mouth: '\x6f', brow: 0.7, look: 0.8 });
      } });
    cue(st, 'whoosh', { dur: 1.8, gain: 0.6 }); cue(st + 0.3, 'tock'); cue(st + 0.6, 'tock'); cue(st + 0.9, 'tock');
  }
  // 12 · fell at Ram's feet
  {
    const st = cut(11), fe = Wd('गिर', 11) - st;
    add({ id: 'S12', at: st, punch: 0.2, zoom: 0.16, cam: [540, 820], note: 'Bharat bows down low at Ram\'s feet, Ram stands tall; forest hut behind',
      draw(lt, d, t) {
        PL.forest(t, {}); grey(0.1); FX.glow(540, 800, 600, '#FFC070', 0.25); FX.vignette(0.4);
        const k = eo(seg(lt, fe - 0.2, fe + 0.5));
        K.hero(K.PRINCE_RAM, { x: 740, y: feet(1.0, 1330), s: 1.0, kid: 0.1, t, flip: true, armR: ARM.down, eyes: 'sad', mouth: 'flat', look: -0.4, noQuiver: true });
        K.hero(K.BHARAT, { x: 280, y: feet(1.0 - 0.18 * k, 1380 + 40 * k), s: 1.0 - 0.18 * k, t, armR: ARM.beg, headTilt: 0.5 * k, eyes: 'closed', mouth: 'frown', brow: 0.9, look: 0.6 });
      } });
    cue(st, 'whoosh', { gain: 0.4 }); cue(st + fe, 'thud', { gain: 0.7 });
  }
  // 13 · final
  {
    const st = cut(12), pr = Wd('फ़ॉलो', 12) - st;
    add({ id: 'S13', at: st, punch: 0.15, zoom: 0.16, cam: [540, 800], note: 'Ram lifts Bharat by the shoulders; question pill, PART 25, FOLLOW pill',
      draw(lt, d, t) {
        PL.forest(t, {}); grey(0.1); FX.glow(540, 800, 600, '#FFC070', 0.3); FX.vignette(0.4);
        const k = eo(seg(lt, 0, 0.8));
        K.hero(K.PRINCE_RAM, { x: 700, y: feet(0.85, 1400), s: 0.85, kid: 0.1, t, flip: true, armR: ARM.reach, eyes: '\x6e', mouth: 'smile', look: -0.4, noQuiver: true });
        K.hero(K.BHARAT, { x: 330, y: feet(lerp(0.72, 0.85, k), 1400), s: lerp(0.72, 0.85, k), t, armR: ARM.chest, headTilt: 0.3 * (1 - k), eyes: 'sad', mouth: 'flat', brow: 0.7, look: 0.6 });
        FX.pill('भरोसा या युद्ध?', 540, 330, 44, '#6A727E', '#FFFFFF', eob(seg(lt, pr - 0.2, pr + 0.1)));
        const kk = eob(seg(lt, pr + 0.1, pr + 0.35));
        if (kk > 0) { bigText('भाग पच्चीस', 540, 470, 110, '#FFD43B', -0.04, kk); FX.pill('आगे के लिए फ़ॉलो करें', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, pr + 0.4, pr + 0.6))); }
      } });
    cue(st, 'sparkle', { dur: 1.6, gain: 0.5 }); cue(st + pr, 'slam');
  }
  return { shots: S, cues: CUES };
}
