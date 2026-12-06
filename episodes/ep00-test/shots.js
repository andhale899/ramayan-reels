// EP 0 (test): SITA HARAN, the golden deer trap. One shot per cut, placed on the narration's words.
// Shot: { id, at, cam, zoom, note, draw(lt, d, t) }. Cut = line start - 0.08. Keep action above y 1250 (captions).
import { ctx, C, clamp, lerp, seg, eo, eio, eob, rnd, bigText } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const { ARM, armMix } = K;
const feet = (s, ground = 1290) => ground - K.FEET * s;   // y for a person standing on the ground line

export function buildShots() {
  const S = [], CUES = [];
  const add = (o) => (S.push(o), o);
  const cue = (t, type, o = {}) => CUES.push({ t: +t.toFixed(3), type, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.08);

  // 1 · HOOK: a shining golden deer... its eye flashes red on "not"
  {
    const st = 0, nt = Wd('not', 0) - st;
    add({ id: 'S01', at: st, punch: 0.05, shake: (lt) => (lt > nt ? 16 * Math.max(0, 1 - (lt - nt) * 2.5) : 0), cam: [600, 700], zoom: 0.22, note: 'golden deer close-up, sparkles, eye turns red on "not"',
      draw(lt, d, t) {
        PL.panchavati(t, { hutX: -40, hutS: 0.8 });
        FX.sparkles(560, 760, 420, lt, 22);
        const ev = clamp((lt - nt) * 4);
        K.deer(470, 900, 1.65, null, lt, ev);
        if (ev > 0) { FX.flash('#D62839', 0.35 * (1 - clamp((lt - nt) * 3))); }
      } });
    cue(0.05, 'sparkle', { dur: 1.8 }); cue(nt, 'slam', { gain: 0.8 });
  }
  // 2a · a demon in disguise: the shadow rises behind the deer
  {
    const st = cut(1), dm = Wd('demon', 1) - st;
    add({ id: 'S02', at: st, punch: 0.1, shake: (lt) => 3 + lt * 2, cam: [540, 760], zoom: 0.25, note: 'deer, Maricha shadow rises on "demon"',
      draw(lt, d, t) {
        PL.forest(t, { dark: 1 });
        FX.vignette(0.6);
        const u = eo(seg(lt, dm - 0.1, dm + 0.6));
        K.demonShadow(540, lerp(1150, 820, u), 1.3, u, t);
        K.deer(470, 1000, 1.2, null, lt, 1);
      } });
    cue(st, 'whoosh'); cue(st + dm, 'alarm', { dur: 1.2 });
  }
  // 2b · sent to trap Sita: Sita at the hut, enchanted, points at the deer
  {
    const st = Wd('sent', 1) - 0.1, si = Wd('Sita', 1) - st;
    add({ id: 'S03', at: st, punch: 0.04, pan: [-60, 0, 40, 0], cam: [420, 800], zoom: 0.1, note: 'Sita at hut door points at the deer',
      draw(lt, d, t) {
        PL.panchavati(t, {});
        K.deer(900, 1090, 0.6, null, lt, 0);
        FX.sparkles(900, 1000, 180, lt, 10);
        K.hero(K.SITA, { x: 380, y: feet(0.88), s: 0.88, armR: armMix(ARM.down, ARM.point, eio(seg(lt, si - 0.2, si + 0.2))), eyes: 'wide', mouth: 'o', look: 0.6 });
      } });
    cue(st, 'whoosh'); cue(st + si, 'pop', { gain: 0.5 });
  }
  // 3 · Ram chases it deep into the forest
  {
    const st = cut(2);
    add({ id: 'S04', at: st, pan: [-120, 0, 120, 0], shake: () => 4, cam: [540, 900], zoom: 0.08, note: 'running chase, parallax forest',
      draw(lt, d, t) {
        PL.forest(t, { scroll: lt * 1100 });
        K.deer(820, 1000, 0.75, lt * 13, lt, 0);
        K.hero(K.RAM, { x: 330, y: feet(0.92, 1330), s: 0.92, walk: lt * 13, run: true, armR: ARM.reach, armL: [-0.9, -0.4], holdL: (x, y) => K.bow(x, y, -0.3, 0.8), mouth: 'flat', look: 0.6 });
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 1.7 });
  }
  // 4 · it cries out in Ram's voice: arrow hits, the demon falls, the cry echoes
  {
    const st = cut(3), hit = 0.35, cry = Wd('cried', 3) - st;
    add({ id: 'S05', at: st, shake: (lt) => (lt > hit ? 18 * Math.max(0, 1 - (lt - hit) * 2) : 0), cam: [600, 800], zoom: 0.15, note: 'arrow hits deer, demon form falls, cry rings out',
      draw(lt, d, t) {
        PL.forest(t, { dark: 1 });
        const ax = lerp(-200, 560, clamp(lt / hit));
        if (lt < hit) { K.deer(640, 1000, 0.95, null, lt, 1); K.arrow(ax, 900, 0, 1, 1); }
        else {
          const u = eo(seg(lt, hit, hit + 0.5));
          FX.flash('#FFFFFF', 0.7 * (1 - clamp((lt - hit) * 5)));
          K.demonShadow(620, lerp(860, 900, u), 1.0, 1 - u * 0.25, t);
          FX.rings(620, 650, lt, '#FFE08A', 3, -Math.PI / 2);
          if (lt > cry) bigText('"LAKSHMANA!"', 540, 420, 96, '#FFE08A', -0.06, eob(seg(lt, cry, cry + 0.18)));
        }
      } });
    cue(st, 'whoosh'); cue(st + hit, 'thud'); cue(st + cry, 'alarm', { dur: 1.4, gain: 0.7 });
  }
  // 5a · Lakshman rushes to help (Sita urges him)
  {
    const st = cut(4);
    add({ id: 'S06', at: st, punch: 0.04, pan: [0, -30, 0, 30], cam: [540, 820], zoom: 0.1, note: 'Lakshman and Sita at the hut, he turns to go',
      draw(lt, d, t) {
        PL.panchavati(t, { mood: 'dusk' });
        K.hero(K.SITA, { x: 300, y: feet(0.84), s: 0.84, armR: ARM.point, eyes: 'sad', mouth: 'frown', look: 0.5 });
        K.hero(K.LAKSHMAN, { x: lerp(700, 760, eo(seg(lt, 0, 1))), y: feet(0.88), s: 0.88, armR: ARM.hip, armL: [-0.3, 0], holdL: (x, y) => K.bow(x, y, 0.1, 0.8), eyes: 'n', mouth: 'flat', brow: -0.6, look: 0.8 });
      } });
    cue(st, 'whoosh');
  }
  // 5b · but first he draws a line she must not cross
  {
    const st = Wd('drew', 4) - 0.1, cr = Wd('cross', 4) - st;
    add({ id: 'S07', at: st, punch: 0.05, pan: [-140, 0, 120, 0], cam: [420, 1150], zoom: 0.14, note: 'glowing line drawn round the hut, finger wag on "cross"',
      draw(lt, d, t) { ctx.translate(0, -230);
        const u = eio(seg(lt, 0.05, 1.2));
        PL.panchavati(t, { mood: 'dusk', rekha: u });
        K.hero(K.SITA, { x: 330, y: feet(0.78, 1250), s: 0.78, eyes: 'n', mouth: 'flat', look: 0.4 });
        const lx = lerp(-60, 720, u);
        K.hero(K.LAKSHMAN, { x: lx, y: feet(0.88, 1380), s: 0.88, walk: u < 1 ? lt * 9 : null, armR: lt > cr ? [2.0 + Math.sin(lt * 11) * 0.2, 0.6] : [0.9, 0.2], holdR: lt > cr ? null : (x, y) => K.arrow(x + 40, y + 120, 1.3, 0.6, 1), mouth: 'flat', brow: -0.5, look: lt > cr ? -0.5 : 0.3 });
        FX.pill('LAKSHMAN REKHA', 540, 640, 46, '#E8742C', '#FFFFFF', eob(seg(lt, 0.9, 1.1)));
      } });
    cue(st, 'whoosh'); cue(st + 0.05, 'sparkle', { dur: 1.2 }); cue(st + 0.95, 'pop'); cue(st + cr, 'tock');
  }
  // 6 · a holy man came begging for food
  {
    const st = cut(5), arrive = 1.1;
    add({ id: 'S08', at: st, punch: 0.04, pan: [60, 0, -60, 0], cam: [600, 900], zoom: 0.1, note: 'sage walks in, stops at the line, holds out bowl',
      draw(lt, d, t) {
        PL.panchavati(t, { mood: 'dusk', rekha: 1 });
        K.hero(K.SITA, { x: 300, y: feet(0.8, 1260), s: 0.8, eyes: 'n', mouth: 'smile', look: 0.5 });
        const u = eio(seg(lt, 0, arrive));
        K.hero(K.SAGE, { x: lerp(1250, 830, u), y: feet(0.88), s: 0.88, flip: true, walk: u < 1 ? lt * 8 : null, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 1), holdL: (x, y) => K.staff(x, y, 0), eyes: 'closed', mouth: 'smile' });
      } });
    cue(st, 'whoosh');
  }
  // 7 · Sita stepped over the line: it flashes red
  {
    const st = cut(6), over = Wd('line', 6) - st;
    add({ id: 'S09', at: st, punch: 0.08, cam: [560, 1150], zoom: 0.3, note: 'Sita carries food across the line, line turns red',
      draw(lt, d, t) { ctx.translate(0, -230);
        const red = lt > over ? 1 : 0;
        PL.panchavati(t, { mood: 'dusk', rekha: 1, rekhaRed: red });
        const u = eio(seg(lt, 0, over + 0.2));
        K.hero(K.SITA, { x: lerp(300, 600, u), y: feet(0.84, lerp(1280, 1440, u)), s: 0.84, walk: u < 1 ? lt * 8 : null, armR: ARM.beg, holdR: (x, y) => K.bowl(x, y - 20, 0.9), eyes: 'n', mouth: 'smile', look: 0.5 });
        if (red) FX.flash('#D62839', 0.4 * (1 - clamp((lt - over) * 3)));
      } });
    cue(st, 'whoosh'); cue(st + over, 'slam', { gain: 0.7 });
  }
  // 8 · he showed his true face: the sage shakes, dark smoke
  {
    const st = cut(7);
    add({ id: 'S10', at: st, punch: 0.08, shake: (lt) => 2 + lt * 6, cam: [540, 760], zoom: 0.35, note: 'sage close-up, shaking, smoke rises',
      draw(lt, d, t) {
        PL.panchavati(t, { mood: 'dark', rekha: 1, rekhaRed: 1 });
        const sh = Math.sin(lt * 60) * 10 * clamp(lt);
        FX.smoke(540, 900, 650, seg(lt, 0.3, d));
        K.hero(K.SAGE, { x: 540 + sh, y: 1500, s: 1.7, armR: ARM.down, eyes: lt > 0.5 ? 'angry' : 'n', mouth: lt > 0.5 ? 'grin' : 'flat', brow: lt > 0.5 ? -1 : 0 });
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'alarm', { dur: 1.4 });
  }
  // 9 · RAVAN! ten heads burst out
  {
    const st = cut(8);
    add({ id: 'S11', at: st, punch: 0.35, shake: (lt) => 26 * Math.max(0, 1 - lt * 1.5), cam: [540, 760], zoom: 0.08, note: 'Ravan reveal, ten heads spread, shock lines',
      draw(lt, d, t) {
        PL.redSky(t);
        const k = eob(seg(lt, 0.05, 0.45));
        K.hero(K.RAVAN, { x: 540, y: 1290, s: 1.1, t, heads: k, armR: ARM.up, armL: [-2.5, -0.2], mouth: 'grin' });
        FX.shockLines(540, 800, 520, clamp((lt - 0.05) * 4) * (1 - clamp((lt - 0.6) * 2)), '#FFE08A');
        FX.flash('#FFFFFF', 0.8 * (1 - clamp(lt * 6)));
      } });
    cue(st + 0.02, 'slam'); cue(st + 0.05, 'thud');
  }
  // 10 · he carried her off in his flying chariot
  {
    const st = cut(9);
    add({ id: 'S12', at: st, pan: [-80, 0, 80, 0], shake: () => 3, cam: [540, 800], zoom: 0.1, note: 'Pushpak flies across the stormy sky, Sita reaching out',
      draw(lt, d, t) {
        PL.sky(t, { mood: 'storm', scroll: lt * 600 });
        const x = lerp(360, 720, eio(seg(lt, 0, d))), y = 1060 + Math.sin(lt * 3) * 20;
        K.chariotBack(x, y, 0.8, t);
        K.hero(K.SITA, { x: x - 150, y: y - 230, s: 0.5, armL: [-2.5, -0.2], armR: [-0.4, 0.3], eyes: 'wide', mouth: 'shout', look: -0.7 });
        K.hero(K.RAVAN, { x: x + 90, y: y - 240, s: 0.52, t, armR: [1.2, -0.3], mouth: 'grin' });
        K.chariotFront(x, y, 0.8, t);
      } });
    cue(st, 'whoosh'); cue(st + 0.1, 'slide', { dur: 2.0 });
  }
  // 11 · only one old bird saw it happen: Jatayu
  {
    const st = cut(10), saw = Wd('saw', 10) - st;
    add({ id: 'S13', at: st, punch: 0.05, cam: [560, 760], zoom: 0.35, note: 'Jatayu on a crag, the chariot far away, eyes narrow on "saw"',
      draw(lt, d, t) {
        PL.sky(t, { mood: 'storm', scroll: 600 + lt * 100 });
        const cx = lerp(200, 520, lt / d);
        K.chariotBack(cx, 420, 0.18, t); K.chariotFront(cx, 420, 0.18, t);
        ctx.fillStyle = '#3A2440'; ctx.beginPath(); ctx.moveTo(-300, 2200); ctx.lineTo(300, 1060); ctx.lineTo(560, 1000); ctx.lineTo(900, 1150); ctx.lineTo(1400, 2200); ctx.fill();
        K.jatayu(520, 860, 1.2, lerp(0.2, 0.1, clamp(lt)), t, true, lt > saw ? 'angry' : 'n');
      } });
    cue(st, 'whoosh'); cue(st + saw, 'tock');
  }
  // 12 · what that bird did next... is part two (end card)
  {
    const st = cut(11), two = Wd('two', 11) - st;
    add({ id: 'S14', at: st, pan: [0, 0, 0, -40], cam: [540, 760], zoom: 0.12, note: 'Jatayu takes off after the chariot, PART 2 card',
      draw(lt, d, t) {
        PL.sky(t, { mood: 'storm', scroll: 700 + lt * 900 });
        K.jatayu(lerp(380, 640, eo(seg(lt, 0, d))), 820 - lt * 30, 1.1, 0.5 + 0.5 * Math.sin(lt * 9), t, false, 'angry');
        const k = eob(seg(lt, two - 0.05, two + 0.2));
        if (k > 0) { bigText('PART 2', 540, 380, 120, '#FFD43B', -0.04, k); FX.pill('FOLLOW FOR MORE', 540, 1150, 40, '#E8742C', '#FFFFFF', eob(seg(lt, two + 0.4, two + 0.6))); }
      } });
    cue(st, 'whoosh'); cue(st + 0.2, 'slide', { dur: 1.2 }); cue(st + two, 'slam');
  }
  return { shots: S, cues: CUES };
}
