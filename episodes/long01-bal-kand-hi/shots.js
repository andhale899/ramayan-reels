// HORIZONTAL long video, Hindi (sample = the opening): the king's promise -> Ravan's mistake -> the empty cradle -> "give me Ram".
// Sets and props: src/kit/wide.js. Keep faces and hands above y ~930 (subtitles at 1008).
import { ctx, clamp, lerp, seg, eo, eio, eob, rnd, TAU } from '../../src/core/lib.js';
import { L, Le, Wd, T } from '../../src/core/timing.js';
import * as K from '../../src/kit/characters.js';
import * as FX from '../../src/kit/fx.js';
import * as S from '../../src/kit/wide.js';
const { ARM } = K, { stand, talk, blink } = S;
const mir = (a) => [-a[0], -a[1]];
const bust = (s, headY = 430) => headY + 428 * s;      // body y that puts the head at headY (close-ups)
const br = (t, k = 0) => Math.sin(t * 1.9 + k) * 3;     // breathing
const mixA = K.armMix;
const NOWEAP = { noQuiver: true };
const DAS = K.DASHARATHA, VIS = K.VISHWAMITRA, RAV = K.RAVAN, BOY = K.PRINCE_RAM;
const FOLD = [0.45, -2.4], CH = FOLD;                    // folded hands at the chest (use with mir)
const glowT = (txt, x, y, size, k, col = '#FFD43B') => FX.glowText(txt, x, y, size, col, eob(clamp(k)));

export function buildShots() {
  const shots = [], CUES = [];
  const cue = (t, file, db = -20, o = {}) => CUES.push({ t: Math.max(0, +t.toFixed(3)), type: 'sfx', file, db, ...o });
  const cut = (i) => (i === 0 ? 0 : L(i) - 0.1), at = (w, i) => Wd(w, i) - 0.1;
  let n = 0; const add = (t0, note, draw, o = {}) => shots.push({ id: 'W' + String(++n).padStart(2, '0'), at: t0, note, draw, zoom: 0.07, ...o });
  const says = (t, i, w, rest, loud) => talk(t, w ? Wd(w, i) : L(i), Le(i), rest, loud);

  // ============ COLD OPEN: the promise ============
  add(0, 'Dasharatha, arms wide, promises anything', (lt, d, t) => {
    S.court(t, { p: 260 + lt * 30, doors: false, throneX: 1130 }); S.courtiers([150, 380, 1560, 1790], 0.72, t);
    const k = eo(seg(lt, 0.05, 0.5));
    K.hero(DAS, { x: 960, y: bust(1.25, 420) + br(t), s: 1.25, t, armR: mixA(CH, [1.9, 0.5], k), armL: mir(mixA(CH, [1.9, 0.5], k)), eyes: blink(t + 1), mouth: talk(t, L(0), Wd('राजा', 0) - 0.15, 'grin', true), brow: 0.6, headTilt: Math.sin(t * 2) * 0.03 });
    S.petals(t, 34); S.shade(0.45);
  }, { zoom: 0.12, cam: [960, 420] });
  cue(0.02, 'sa3_taiko_hit', -13); cue(0.3, 'sa3_crowd_loop', -29, { dur: 3.2 });
  add(at('राजा', 0), 'wide hall: the king high on the dais, the sage a dark figure in front', (lt, d, t) => {
    S.court(t, { p: 60 + lt * 34, door: 1 }); S.courtiers([700, 880, 1060], 0.6, t);
    K.hero(DAS, { x: 1390, y: stand(0.64, 812), s: 0.64, t, flip: true, armR: [1.6, 0.4], armL: mir([1.5, 0.5]), mouth: 'smile' });
    K.hero(VIS, { x: 470, y: stand(0.84, 1000) + br(t), s: 0.84, t, armR: [0.75, 1.0], armL: [-0.1, -0.1], mouth: 'flat', brow: -1, look: 0.9, holdR: (x, y) => K.staff(x, y, 0) });
    S.dim(0.12); S.petals(t, 14); S.shade(0.6);
  }, { cam: [1100, 520], zoom: 0.1 });
  add(cut(1), 'the sage, close, eyes hard: he names his price', (lt, d, t) => {
    S.court(t, { p: 300, doors: false, throne: false, dim: 0.62 }); FX.glow(960, 430, 640, '#FF9A3A', 0.28);
    K.hero(VIS, { x: 960, y: bust(1.75, 450) + br(t), s: 1.75, t, armR: mixA(ARM.down, [1.35, 0.5], eo(seg(lt, 0.7, 1.1))), eyes: 'angry', brow: -1, mouth: says(t, 1, 'और', 'flat'), look: 0.4 });
    S.embers(t, 26); S.shade(0.75);
  }, { zoom: 0.16, cam: [960, 430] });
  cue(cut(1), 'sa3_boom_deep', -13);
  add(at('राम', 1), 'a shaft of light finds the boy; RAM glows', (lt, d, t) => {
    S.court(t, { p: 150, doors: false, throne: false, dim: 0.68 }); S.beam(960, 250, 0.55 * eo(seg(lt, 0, 0.35)), '#FFF1C8', 60); FX.glow(960, 620, 420, '#FFE9A8', 0.45);
    S.courtiers([210, 420, 1500, 1710], 0.74, t, { react: 1 }); S.dim(0.35);
    K.hero(BOY, { x: 960, y: stand(0.6) + br(t), s: 0.6, t, kid: 1, armR: ARM.down, eyes: blink(t), mouth: 'smile', wind: 0.4 });
    glowT('राम', 960, 130, 130, seg(lt, 0.02, 0.3)); S.motes(t, 40); S.shade(0.65);
  }, { flash: 0.5, zoom: 0.12, cam: [960, 560] });
  cue(at('राम', 1), 'sa3_temple_bell', -15); cue(at('राम', 1), 'sa3_shimmer', -20);
  add(cut(2), 'night altar: two giants with burning eyes tear at the holy fire', (lt, d, t) => {
    S.tapovan(t, { p: lt * 60, orbit: 2.2 }); S.lightning(540, 4, 1 - lt * 3); S.lightning(1420, 9, 1 - Math.abs(lt - 1.5) * 3);
    K.hero(K.MARICHA, { x: 520 + Math.sin(t * 3) * 10, y: stand(0.84, 985), s: 0.84, t, armR: [2.3, 0.4], armL: mir([1.1, 1.2]), eyes: 'angry', mouth: 'shout', look: 0.8, holdR: (x, y) => K.mace(x, y, 0.3, 0.8) });
    K.hero(K.SUBAHU, { x: 1400 - Math.sin(t * 3) * 10, y: stand(0.84, 985), s: 0.84, t: t + 2, flip: true, armR: [2.5, -0.2], armL: mir([1.2, 0.9]), eyes: 'angry', mouth: 'grin', look: 0.8 });
    S.tapFire(960, 930, 0.9, t, 0.6 + 0.3 * Math.sin(t * 9)); S.embers(t, 60); S.shade(0.7);
  }, { shake: (lt) => 9 * Math.max(0, 1 - lt), zoom: 0.12 });
  cue(cut(2), 'sa3_demon_roar', -15, { dur: 2.4 }); cue(cut(2), 'sa3_rain_thunder_loop', -21, { dur: 3.6 });
  add(at('राम', 2), 'the boy, tiny, inside a giant shadow', (lt, d, t) => {
    S.grounds(t, { dusk: true, p: 40 }); S.dim(0.35);
    ctx.save(); ctx.translate(960, 640); ctx.scale(1.5 + lt * 0.12, 1.5 + lt * 0.12); K.demonShadow(0, 0, 1, 0.82, t); ctx.restore();
    K.hero(BOY, { x: 960, y: stand(0.5, 930), s: 0.5, t, kid: 1, armR: [1.0, 0.2], armL: ARM.back, eyes: 'n', mouth: 'flat', wind: 1, look: 0, holdR: (x, y) => K.bow(x, y, 0, 0.8) });
    S.shade(0.75);
  }, { zoom: 0.14, cam: [960, 760], mix: 0.25 });
  cue(at('राम', 2), 'sa3_heartbeat', -14, { dur: 2.2 });
  add(cut(3), 'the demons bow to a throne in the dark; ten shapes of a head', (lt, d, t) => {
    ctx.fillStyle = '#14060E'; ctx.fillRect(-400, -400, 2800, 2000); S.rays(960, 380, t, 0.2, '#8E1626', 16); FX.glow(960, 420, 620, '#C8202E', 0.5);
    ctx.save(); ctx.translate(420, 0); FX.silhouette(() => K.hero(RAV, { x: 540, y: 890, s: 1.0, t, heads: 1, armR: ARM.hip, armL: mir(ARM.hip) }), '#090308', 1); ctx.restore();
    for (const sd of [-1, 1]) K.hero(sd < 0 ? K.MARICHA : K.SUBAHU, { x: 960 + sd * 560, y: 1010, s: 0.8, t, flip: sd > 0, armR: FOLD, armL: mir(FOLD), headTilt: 0.35, eyes: 'closed', mouth: 'flat' });
    if (lt > 0.5) for (const x of [-26, 26]) FX.glow(960 + x, 456, 34, '#FF3B3B', 0.9 * seg(lt, 0.5, 0.9));
    glowT('?', 960, 170, 150, seg(lt, 0.9, 1.2), '#FF6A4A'); S.fog(t, 960, 0.16, '#7A2030'); S.shade(0.8);
  }, { zoom: 0.14, cam: [960, 460] });
  cue(cut(3), 'sa3_boom_deep', -15);
  add(at('ये', 3), 'time runs backwards: day and night spin past, a golden wheel turns', (lt, d, t) => {
    const u = lt / d, r = -lt * lt * 5; S.tapovan(t, { p: -lt * 900, orbit: r, day: 0.5 + 0.5 * Math.sin(r * 2) }); S.dim(0.25);
    S.mandala(960, 500, 300 + lt * 60, -t * 26, '#FFD76A', 0.9); S.mandala(960, 500, 560 + lt * 120, t * 16, '#E8742C', 0.5); FX.streaks(t, -1, 0.5, '#FFE8B0', 14);
    glowT('बहुत पहले', 960, 500, 120, seg(lt, Wd('बहुत', 3) - Wd('ये', 3), Wd('बहुत', 3) - Wd('ये', 3) + 0.3)); S.shade(0.6);
  }, { zoom: 0.3, cam: [960, 500], mix: 0.2 });
  cue(at('ये', 3), 'sa3_riser_soft', -17); cue(Wd('बहुत', 3), 'sa3_whoosh_air', -17);

  const chapter = (after, num, title) => { const st = Le(after) + 0.42; add(st, `CHAPTER ${num}: ${title}`, (lt, d, t) => S.chapterCard(lt, d, num, title, t), { zoom: 0.03, mix: 0.35 }); cue(st, 'sa3_conch', -17, { dur: 2.0 }); cue(st + 0.1, 'sa3_taiko_hit', -14); };
  // ============ CHAPTER 1: Ravan's mistake ============
  chapter(3, 'अध्याय 1', 'रावण की भूल');
  add(cut(4), 'moonlit forest, a lone figure cross-legged before a roaring fire', (lt, d, t) => {
    S.tapovan(t, { p: -80 + lt * 60 }); S.seated(RAV, 960, 850, 0.72, { t, nHeads: 1, heads: 0, armR: [0.62, -0.9], armL: [-0.62, 0.9], eyes: 'closed', mouth: 'flat', brow: 0 }); FX.glow(960, 760, 460, '#FF8A2A', 0.3);
    S.tapFire(960, 985, 0.62, t, 0.85); S.embers(t, 60, '#FFB04A', { w: 900 }); S.fog(t, 900, 0.1, '#B0A0E0'); S.shade(0.7);
  }, { zoom: 0.2, cam: [960, 640], mix: 0.4 });
  add(at('दस', 4), 'ten heads fan out in the firelight', (lt, d, t) => {
    S.tapovan(t, { p: 140 }); FX.glow(960, 560, 760, '#FF6A2A', 0.42);
    S.seated(RAV, 960, 1090, 1.12, { t, heads: eob(seg(lt, 0, 0.45)), armR: [0.62, -0.9], armL: [-0.62, 0.9], eyes: 'closed', mouth: 'flat', brow: 0 });
    FX.flames(420, 1090, 340, 380, t, 0.85); FX.flames(1500, 1090, 340, 380, t + 3, 0.85); S.embers(t, 60); S.shade(0.7);
  }, { zoom: 0.1, cam: [960, 520], shake: (lt) => 8 * Math.max(0, 1 - lt * 2) });
  cue(at('दस', 4), 'sa3_boom_deep', -14); cue(at('दस', 4), 'fire_whoosh', -20);
  const offer = (nBefore, nAfter, t0) => (lt, d, t) => {   // one crowned head turns to light and flies into the flame (no gore)
    const u = eio(seg(lt, t0, t0 + 0.75)), orb = u > 0 && u < 1;
    S.tapovan(t, { p: 60 + lt * 30, orbit: lt * 5, day: 0.5 + 0.5 * Math.sin(lt * 6) }); S.dim(0.2);
    S.seated(RAV, 760, 960, 0.95, { t, nHeads: u > 0.05 ? nAfter : nBefore, armR: mixA([0.62, -0.9], [2.3, 0.5], Math.sin(Math.PI * clamp(u * 1.2))), armL: [-0.62, 0.9], eyes: 'closed', mouth: 'flat', brow: 0 });
    S.tapFire(1430, 960, 1.05, t, 0.8 + 0.5 * seg(lt, t0 + 0.7, t0 + 0.9)); if (orb) { const x = lerp(1130, 1430, u), y = lerp(470, 720, u) - Math.sin(u * Math.PI) * 220; FX.glow(x, y, 190, '#FFE08A', 0.95); K.crown(x, y + 30, 44); FX.sparkles(x, y, 120, t, 12); }
    if (u >= 1) FX.glow(1430, 700, 700 * (1 - seg(lt, t0 + 0.75, t0 + 1.5)), '#FFF1B8', 0.8); S.embers(t, 60, '#FFB04A', { x: 1430, w: 900 }); S.shade(0.65);
  };
  add(cut(5), 'day and night race past; a head becomes light and enters the fire', (lt, d, t) => offer(10, 9, Math.max(0.4, Wd('अग्नि', 5) - cut(5)))(lt, d, t), { zoom: 0.08, pan: [-20, 0, 30, 0] });
  cue(Wd('अग्नि', 5) + 0.6, 'fire_whoosh', -16);
  {
    const st = cut(6), w = ['एक', 'दो', 'पाँच', 'नौ'].map((x) => Wd(x, 6) - st), left = [9, 8, 5, 1], num = ['1', '2', '5', '9'];
    add(st, 'the count: 1, 2, 5, 9 heads gone', (lt, d, t) => {
      let k = 0; for (let i = 0; i < 4; i++) if (lt >= w[i]) k = i; const l2 = lt - w[k];
      ctx.fillStyle = '#1A0A14'; ctx.fillRect(-400, -400, 2800, 2000); FX.glow(960, 700, 1000, '#FF5A1E', 0.45 + 0.35 * Math.max(0, 1 - l2 * 3)); S.rays(960, 600, t * 3, 0.12, '#FF9A4A', 16);
      S.fireLine(960, 1130, 2300, 520 + 60 * k, t, 0.55);
      S.seated(RAV, 1180, 1050, 1.1, { t, nHeads: left[k], armR: [0.62, -0.9], armL: [-0.62, 0.9], eyes: 'closed', mouth: 'frown', brow: -1 });
      FX.glowText(num[k], 330, 470, 430, '#FFD43B', 1.25 - 0.25 * eo(clamp(l2 / 0.18))); S.embers(t, 70); S.shade(0.65);
    }, { zoom: 0.1, shake: (lt) => { const h = w.filter((x) => lt >= x).pop() ?? 9; return 14 * Math.max(0, 1 - (lt - h) * 4); } });
    w.forEach((x, i) => cue(st + x, 'sa3_taiko_hit', -15 + i));
  }
  add(cut(7), 'one head left, hand raised, jaw set', (lt, d, t) => {
    S.tapovan(t, { p: 0, orbit: 1.2 }); FX.glow(960, 480, 620, '#FF6A2A', 0.45);
    K.hero(RAV, { x: 960, y: bust(1.6, 470), s: 1.6, t, nHeads: 1, heads: 0, armR: mixA([0.4, 1.0], [2.5, 0.6], eio(seg(lt, 0.2, 1.1))), eyes: lt > 0.7 ? 'wide' : 'closed', mouth: 'frown', brow: -1 });
    S.fireLine(960, 1160, 2200, 420, t, 0.75); S.embers(t, 60); S.shade(0.7);
  }, { zoom: 0.22, cam: [960, 450] });
  cue(cut(7), 'sa3_riser_soft', -16, { dur: 2.4 });
  add(at('आकाश', 7), 'the sky splits: lightning, a pillar of gold', (lt, d, t) => {
    S.tapovan(t, { orbit: 2.4 }); const k = eo(seg(lt, 0.12, 0.5)); S.lightning(760, 3, 1 - Math.abs(lt - 0.05) * 4, 850); S.lightning(1210, 8, 1 - Math.abs(lt - 0.35) * 4, 850); S.beam(960, 330 * k, 0.9 * k, '#FFF6D0', 0); FX.glow(960, 80, 900 * k, '#FFF1B8', 0.95);
    S.seated(RAV, 960, 930, 0.6, { t, nHeads: 1, heads: 0, armR: [2.4, 0.7], armL: mir([2.4, 0.7]), eyes: 'wide', mouth: 'o', brow: 1 }); FX.shards(960, 300, lt * 0.8, '#FFF1B8', 26, 900); S.shade(0.4);
  }, { flash: 1, shake: (lt) => 26 * Math.max(0, 1 - lt * 1.3), zoom: 0.1 });
  cue(at('आकाश', 7), 'sa3_boom_deep', -9); cue(at('आकाश', 7), 'sa3_rain_thunder_loop', -14, { dur: 2.6 });
  add(cut(8), 'Brahma, vast and golden, above the small kneeling demon', (lt, d, t) => {
    S.swarga(t, { p: lt * 30 }); S.rays(1150, 420, t, 0.3); FX.glow(1150, 460, 700, '#FFF6D0', 0.7);
    K.hero(K.BRAHMA, { x: 1150, y: bust(1.35, 400) + br(t) * 2, s: 1.35, t, flip: true, armR: ARM.bless, armL: mir(ARM.reach), eyes: blink(t), mouth: 'smile' });
    K.hero(RAV, { x: 430, y: 930, s: 0.62, t, nHeads: 1, heads: 0, armR: FOLD, armL: mir(FOLD), headTilt: -0.12, eyes: 'wide', mouth: 'flat', look: 0.8 }); FX.sparkles(1150, 480, 700, t, 26); S.motes(t, 50); S.shade(0.35);
  }, { flash: 0.7, zoom: 0.08, pan: [0, 40, 0, -10] });
  cue(cut(8), 'sa3_shimmer', -15); cue(cut(8), 'sa3_temple_bell', -17);
  add(at('माँगो', 8), 'Brahma close: ask, Ravan', (lt, d, t) => {
    S.swarga(t, { p: 300 }); S.rays(960, 420, t, 0.35); FX.glow(960, 430, 620, '#FFF6D0', 0.7);
    K.hero(K.BRAHMA, { x: 960, y: bust(1.7, 440) + br(t), s: 1.7, t, armR: ARM.bless, armL: [-0.2, -0.2], eyes: blink(t + 0.8), mouth: says(t, 8, 'माँगो', 'smile'), look: -0.5, headTilt: Math.sin(t * 2) * 0.025 }); S.motes(t, 40); S.shade(0.3);
  }, { zoom: 0.12, cam: [960, 420] });
  {
    const st = cut(9), w = ['देवता', 'दानव', 'यक्ष'].map((x) => Wd(x, 9) - st), XS = [330, 960, 1590], who = [K.INDRA, K.SUBAHU, K.KUBERA];
    add(st, 'all ten heads are back; god, demon, yaksha shatter behind him', (lt, d, t) => {
      ctx.fillStyle = '#2A0A18'; ctx.fillRect(-400, -400, 2800, 2000); S.rays(960, 480, t * 4, 0.35, '#8E1626', 18); FX.glow(960, 520, 900, '#E8402A', 0.4);
      who.forEach((c, i) => { if (i === 1) return; const h = w[i === 2 ? 2 : 0] + 0.25; if (lt < h) { ctx.save(); ctx.globalAlpha = 0.85; K.hero(c, { x: XS[i], y: stand(0.95, 1000), s: 0.95, t, flip: i === 2, armR: ARM.point, eyes: 'angry', mouth: 'flat' }); ctx.restore(); } else { FX.shards(XS[i], 520, (lt - h) / 0.8, '#FFD76A', 26, 620); } });
      if (lt > w[1] + 0.2) FX.shards(960, 180, (lt - w[1] - 0.2) / 0.8, '#FF7A5A', 26, 800);
      K.hero(RAV, { x: 960, y: bust(1.12, 520), s: 1.12, t, heads: eob(seg(lt, 0, 0.4)), armR: [2.5 + Math.sin(t * 5) * 0.08, 0.5], armL: mir([2.5, 0.5]), eyes: 'angry', mouth: says(t, 9, null, 'grin', true), look: Math.sin(t * 2) * 0.4 }); S.embers(t, 70); S.shade(0.65);
    }, { zoom: 0.14, cam: [960, 500], shake: (lt) => { const h = w.filter((x) => lt >= x + 0.2).pop(); return h == null ? 0 : 16 * Math.max(0, 1 - (lt - h - 0.2) * 3); } });
    cue(st, 'sa3_demon_roar', -19, { dur: 1.6 }); w.forEach((x) => cue(st + x + 0.22, 'sa3_taiko_hit', -13));
  }
  add(cut(10), 'quiet: a farmer family with one lamp, very small under the stars', (lt, d, t) => {
    S.tapovan(t, { p: 30, orbit: 0.2 }); FX.glow(960, 850, 330, '#FFC65A', 0.6);
    K.hero({ ...K.HUNTER, quiver: false, band: null }, { x: 880, y: stand(0.36), s: 0.36, t, armR: ARM.beg, eyes: 'n', mouth: 'smile' }); K.hero({ ...K.AHALYA, saree: '#B8323E', sareeDark: '#8E2230' }, { x: 1050, y: stand(0.34), s: 0.34, t, flip: true, mouth: 'smile' }); K.hero({ ...K.HUNTER, quiver: false, band: null, mustache: null, lower: '#E8A12E' }, { x: 965, y: stand(0.24), s: 0.24, t, kid: 1, mouth: 'smile' });
    S.diya(965, 700, 0.8, t); S.shade(0.8);
  }, { zoom: 0.16, cam: [960, 760], mix: 0.3 });
  add(cut(11), 'Ravan laughs with a blade of grass between his fingers', (lt, d, t) => {
    ctx.fillStyle = '#2A0A18'; ctx.fillRect(-400, -400, 2800, 2000); S.rays(960, 480, t * 3, 0.3, '#8E1626', 18); FX.glow(960, 480, 760, '#E8402A', 0.35);
    const tw = Wd('तिनके', 11) - cut(11), blow = seg(lt, tw, tw + 1);
    K.hero(RAV, { x: 900, y: bust(1.35, 480) + Math.abs(Math.sin(t * 9)) * -8, s: 1.35, t, heads: 1, armR: [1.0, 1.35], armL: mir(ARM.hip), eyes: 'angry', mouth: says(t, 11, null, 'grin', true), look: 0.8, headTilt: Math.sin(t * 9) * 0.03 });
    const gx = 1290 + eo(blow) * 700, gy = 560 - Math.sin(blow * 3) * 160; S.grassBlade(gx, gy, 1.25, 0.2 + blow * 7);
    if (blow > 0) for (let i = 0; i < 16; i++) S.grassBlade(1250 + eo(clamp(blow * (0.6 + rnd(i)))) * 900, 420 + rnd(i + 3) * 420 - blow * 120, 0.5, i + blow * 9); S.embers(t, 40); S.shade(0.65);
  }, { zoom: 0.08, cam: [960, 470] });
  cue(cut(11), 'sa3_demon_roar', -21, { dur: 1.2, off: 0.3 }); cue(Wd('तिनके', 11), 'sa3_whoosh_air', -15);
  add(cut(12), 'the blade falls into a pool of light; its shadow is an archer', (lt, d, t) => {
    ctx.fillStyle = '#0E0A18'; ctx.fillRect(-400, -400, 2800, 2000); S.beam(960, 420, 0.75, '#FFE9B0', 0); ctx.save(); ctx.globalAlpha = 0.9; ctx.fillStyle = '#E8C98A'; ctx.beginPath(); ctx.ellipse(960, 900, 620, 90, 0, 0, TAU); ctx.fill(); ctx.restore();
    const f = eo(seg(lt, 0, 0.9)), g = eio(seg(lt, 0.8, 1.7)), sw = Math.sin(lt * 5) * (1 - f) * 1.2;
    if (g > 0) { ctx.save(); ctx.translate(960, 905); ctx.scale(1, g); ctx.translate(-540, -905); FX.silhouette(() => K.hero(K.RAM, { x: 540, y: stand(0.82, 905), s: 0.82, t, armR: ARM.bowHold, armL: [-1.0, 2.2], holdR: (x, y) => K.bow(x, y, 0, 1.15, 0.5) }), '#1B2C5A', 0.85 * g); ctx.restore(); }
    S.grassBlade(960 + sw * 120, lerp(-60, 830, f), 0.9, sw); S.motes(t, 50); S.shade(0.8);
  }, { zoom: 0.1, cam: [960, 620], mix: 0.25 });
  cue(cut(12) + 0.8, 'sa3_riser_soft', -19); cue(cut(12) + 1.5, 'bow_twang', -18);
  add(cut(13), 'Ravan storms heaven, towers in flames', (lt, d, t) => {
    S.swarga(t, { burn: 1, p: lt * 130 }); S.lightning(420, 6, 1 - Math.abs(lt - 0.4) * 4); FX.streaks(t, 1, 0.35, '#FFB08A', 10);
    K.hero(RAV, { x: 830 + lt * 50, y: stand(0.8, 985), s: 0.8, t, heads: 1, walk: lt * 7, armR: [2.2 + Math.sin(t * 7) * 0.4, 0.3], armL: mir([1.4, 0.6]), mouth: 'shout', eyes: 'angry', holdR: (x, y) => K.mace(x, y, 0.5, 1), wind: 1 }); S.embers(t, 90); S.shade(0.6);
  }, { flash: 0.4, zoom: 0.12, shake: (lt) => 7 + 5 * Math.sin(lt * 14) });
  cue(cut(13), 'sa3_demon_roar', -15, { dur: 2.2 }); cue(cut(13), 'sa3_fire_ignite', -17);
  add(at('देवता', 13), 'the gods run for their lives', (lt, d, t) => {
    S.swarga(t, { burn: 0.8, p: 200 + lt * 700 }); FX.streaks(t, -1, 0.4, '#FFE0C0', 12);
    K.DEVAS.slice(0, 5).forEach((c, i) => K.hero(c, { x: 330 + i * 320 + Math.sin(t * 2 + i) * 30, y: stand(0.66, 940 + (i % 2) * 40), s: 0.66, t, walk: t * 13 + i * 1.7, run: true, armR: i % 2 ? [2.2, 0.5] : undefined, eyes: 'wide', mouth: 'o', look: i % 2 ? -0.9 : 0.6, brow: 1, wind: 1 }));
    S.embers(t, 60); S.shade(0.5);
  }, { zoom: 0.06, shake: () => 4 });
  cue(at('देवता', 13), 'footsteps_gravel', -20, { dur: 1.8 });
  add(cut(14), 'the ocean of milk; the gods bow before Vishnu', (lt, d, t) => {
    S.ksheer(t); K.vishnuOnShesha(960, 760, 0.98, t, { eyes: 'closed' }); FX.sparkles(960, 480, 640, t, 18);
    [K.AGNI, K.INDRA, K.VARUNA, K.VAYU].forEach((c, i) => K.hero(c, { x: [230, 470, 1450, 1690][i], y: 1070 + (i % 3) * 14, s: 0.62, t: t + i, flip: i > 1, armR: FOLD, armL: mir(FOLD), headTilt: 0.12, eyes: 'sad', mouth: i === 1 ? says(t, 14, 'प्रभु', 'frown') : 'frown', brow: 0.8, look: 0.7 })); S.motes(t, 50, 0.7, '#FFFFFF'); S.shade(0.45);
  }, { zoom: 0.14, cam: [960, 560], mix: 0.6 });
  cue(cut(14), 'sa3_shimmer', -20); cue(cut(14), 'stream_water_loop', -25, { dur: 4 });
  add(cut(15), 'Vishnu opens his eyes and smiles', (lt, d, t) => {
    S.ksheer(t); S.rays(960, 430, t, 0.28); FX.glow(960, 440, 640, '#FFE9A8', 0.6);
    K.hero(K.VISHNU, { x: 960, y: bust(1.35, 440) + br(t), s: 1.35, t, armR: ARM.bless, armL: mir(CH), eyes: lt < 0.45 ? 'closed' : blink(t + 0.5), mouth: says(t, 15, 'जिसे', 'smile'), headTilt: Math.sin(t * 1.5) * 0.02 }); FX.sparkles(960, 460, 620, t, 22); S.motes(t, 40); S.shade(0.35);
  }, { zoom: 0.1, cam: [960, 430] });
  cue(cut(15), 'sa3_temple_bell', -19);
  add(at('मनुष्य', 15), 'the god becomes a man: his light falls to earth', (lt, d, t) => {
    S.ksheer(t); S.dim(0.35); const k = eio(seg(lt, 0.1, 0.9)); FX.glow(960, 520, 700, '#FFF1B8', 0.9);
    ctx.save(); ctx.globalAlpha = 1 - k; K.hero(K.VISHNU, { x: 960, y: stand(0.72, 975), s: 0.72, t, armR: ARM.bless, mouth: 'smile' }); ctx.restore(); ctx.save(); ctx.globalAlpha = k; K.hero({ ...K.RAM, hair: 'hcrown' }, { x: 960, y: stand(0.72, 975), s: 0.72, t, armR: [1.0, 0.25], holdR: (x, y) => K.bow(x, y, 0, 0.9), mouth: 'smile', wind: 0.6 }); ctx.restore();
    FX.sparkles(960, 520, 620, t, 34); glowT('मनुष्य', 960, 118, 120, seg(lt, 0.02, 0.3)); S.shade(0.4);
  }, { flash: 0.8, zoom: 0.1, cam: [960, 560] });
  cue(at('मनुष्य', 15), 'sa3_shimmer', -14); cue(at('मनुष्य', 15), 'sa3_boom_deep', -13);

  // ============ CHAPTER 2: the empty cradle ============
  chapter(15, 'अध्याय 2', 'सूना पालना');
  add(cut(16), 'Ayodhya at sunrise: boats, birds, flags; a falling light', (lt, d, t) => {
    S.city(t, { p: lt * 150 }); const u = lt / d; if (u < 0.75) { const x = 1650 - u * 760, y = 40 + u * 520; FX.glow(x, y, 130, '#FFF6D0', 0.95); for (let i = 1; i < 14; i++) FX.glow(x + i * 18, y - i * 13, 60 - i * 3, '#FFE9A8', 0.5); } S.shade(0.25);
  }, { zoom: 0.1, mix: 0.5 });
  cue(cut(16), 'birds_forest_loop', -24, { dur: 5 }); cue(cut(16) + 0.3, 'sa3_temple_bell', -21);
  add(at('राजा', 16), 'the king on his throne: gold, ministers, guards, jewels', (lt, d, t) => {
    S.court(t, { p: 90 + lt * 60, throneX: 1100, doors: false }); S.courtiers([180, 390, 1420, 1640], 0.7, t); K.hero(DAS, { x: 1000, y: stand(0.64, 815), s: 0.64, t, armR: ARM.hip, armL: mir(ARM.hip), mouth: 'smile', eyes: blink(t) });
    for (let i = 0; i < 5; i++) K.pot(560 + i * 190, 968, 0.34, 0.5, t + i); FX.sparkles(960, 880, 520, t, 16); S.shade(0.45);
  }, { zoom: 0.09, cam: [1000, 520] });
  add(at('एक', 16) - 0.35, 'close: his smile fades', (lt, d, t) => {
    S.court(t, { p: 330, doors: false, throne: false, dim: 0.25 + 0.35 * seg(lt, 0, 1) });
    K.hero(DAS, { x: 960, y: bust(1.75, 440) + br(t), s: 1.75, t, eyes: lt < 0.5 ? 'n' : 'sad', mouth: lt < 0.5 ? 'smile' : 'frown', look: lerp(0, -0.7, eio(seg(lt, 0.3, 1))), headTilt: 0.1 * eio(seg(lt, 0.4, 1.2)), brow: 0.4 }); S.shade(0.7);
  }, { zoom: 0.12, cam: [960, 430], mix: 0.3 });
  add(cut(17), 'rain at night; the golden cradle rocks by itself, empty', (lt, d, t) => {
    S.chamber(t, { night: true, rain: true, p: -40 + lt * 26, wind: 0.5 }); FX.glow(960, 640, 560, '#FFC65A', 0.32); S.goldCradle(960, 955, 1.3, Math.sin(t * 1.5) * 0.09, 0, t); S.toyHorse(1400, 960, 1.1); S.motes(t, 24, 0.4); S.shade(0.8);
  }, { zoom: 0.26, cam: [960, 660], mix: 0.5 });
  cue(cut(17), 'sa3_rain_thunder_loop', -23, { dur: 9 }); cue(cut(17) + 0.4, 'jewel_clink', -25);
  add(cut(18), 'the king touches the cradle; a tear', (lt, d, t) => {
    S.chamber(t, { night: true, rain: true, p: 160 }); FX.glow(900, 560, 600, '#FFC65A', 0.3);
    K.hero(DAS, { x: 640, y: bust(1.05, 370) + br(t), s: 1.05, t, armR: [0.95, 0.5], armL: ARM.back, eyes: 'sad', mouth: 'frown', look: 0.8, headTilt: 0.16, brow: 0.7 }); S.goldCradle(1130, 1030, 1.45, Math.sin(t * 1.5) * 0.06, 0, t); S.tear(700, 420, seg(lt, 0.4, 1.6), 1.1); S.shade(0.8);
  }, { zoom: 0.1, cam: [900, 520] });
  add(at('चुपचाप', 18), 'he walks away down the dark hall, shadow long behind him', (lt, d, t) => {
    S.chamber(t, { night: true, rain: true, p: 40 }); S.goldCradle(1450, 950, 0.95, Math.sin(t * 1.5) * 0.05, 0, t); ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = '#05020A'; ctx.beginPath(); ctx.ellipse(860 - lt * 90, 935, 330, 26, 0, 0, TAU); ctx.fill(); ctx.restore();
    K.hero(DAS, { x: 760 - lt * 110, y: stand(0.76, 925), s: 0.76, t, flip: true, walk: lt * 4.6, headTilt: 0.2, eyes: 'closed', mouth: 'frown' }); S.shade(0.85);
  }, { zoom: 0.05 });
  cue(at('चुपचाप', 18), 'footsteps_gravel', -27, { dur: 1.8 });
  const sages = (t, up) => [[250, K.VASHISHTHA], [500, K.RISHYASHRINGA], [1420, K.SAGE], [1670, K.VALMIKI]].forEach(([x, c], i) => S.seated(c, x, 965, 0.62, { t: t + i, flip: x > 960, armR: up ? [1.3 + Math.sin(t * 4 + i) * 0.15, 0.6] : FOLD, armL: up ? [-0.6, 0.4] : mir(FOLD), eyes: 'closed', mouth: Math.sin(t * 9 + i) > 0 ? 'o' : 'flat' }));
  add(cut(19), 'the great fire ritual, sages chanting on both sides', (lt, d, t) => {
    S.yajna(t, { glow: 0.6, p: -40 + lt * 30 }); sages(t, true); K.havan(960, 975, 0.82, t, 0.6); K.hero(DAS, { x: 960, y: stand(0.6, 860), s: 0.6, t, armR: FOLD, armL: mir(FOLD), eyes: 'closed', mouth: 'flat' }); K.havan(960, 975, 0.82, t, 0.55); S.embers(t, 60); S.petals(t, 14); S.shade(0.55);
  }, { zoom: 0.12, mix: 0.5 });
  cue(cut(19), 'sa3_conch', -19, { dur: 2.2 }); cue(cut(19) + 1.2, 'sa3_temple_bell', -20);
  add(at('ज्वाला', 19), 'the flame climbs to the roof', (lt, d, t) => {
    S.yajna(t, { glow: 1 }); sages(t, true); const k = eo(seg(lt, 0, d)); FX.glow(960, 500, 900 * k, '#FFB04A', 0.6); K.havan(960, 985, 0.95, t, 0.8); FX.flames(960, 850, 420, 560 + 520 * k, t * 1.2, 1); S.embers(t * 1.5, 100); S.shade(0.45);
  }, { zoom: 0.14, cam: [960, 620], shake: (lt) => 3 + lt * 2 });
  cue(at('ज्वाला', 19), 'sa3_fire_ignite', -14);
  add(cut(20), 'a shape stands up inside the fire', (lt, d, t) => {
    S.yajna(t, { glow: 1 }); S.dim(0.25); FX.glow(960, 480, 1000, '#FF9A2E', 0.8); K.havan(960, 1020, 1.05, t, 1); const k = eo(seg(lt, 0.15, 1.5)); FX.flames(960, 930, 640, 1000, t, 0.95);
    ctx.save(); ctx.translate(420, 0); FX.silhouette(() => K.hero(K.FIRE_BEING, { x: 540, y: lerp(1050, bust(0.95, 420), k), s: 0.95, t, armR: [0.8, 1.2], armL: mir([0.8, 1.2]) }), '#6A1A08', 0.35 + 0.6 * k); ctx.restore(); FX.flames(960, 1010, 760, 560, t + 2, 0.75); S.embers(t * 1.6, 110); S.shade(0.4);
  }, { flash: 0.7, zoom: 0.16, cam: [960, 520], shake: (lt) => 16 * Math.max(0.15, 1 - lt) });
  cue(cut(20), 'fire_whoosh', -12); cue(cut(20) + 0.2, 'sa3_riser_soft', -16);
  add(cut(21), 'the being of fire, a golden pot in his hands', (lt, d, t) => {
    S.yajna(t, { glow: 1 }); S.dim(0.2); S.rays(960, 440, t * 2, 0.25, '#FFD76A'); S.fireLine(960, 1120, 1300, 900, t, 0.75);
    K.hero(K.FIRE_BEING, { x: 960, y: bust(1.25, 390), s: 1.25, t, armR: [0.55, -1.55], armL: [-0.55, 1.55], eyes: blink(t), mouth: 'flat' }); K.pot(960, 900, 1.1, 1, t); S.fireLine(960, 1160, 1700, 300, t + 3, 0.8); S.embers(t, 80); S.shade(0.35);
  }, { flash: 0.4, zoom: 0.12, cam: [960, 520] });
  cue(cut(21), 'sa3_shimmer', -16);
  add(at('राजन', 21), 'he hands the pot to the king', (lt, d, t) => {
    S.yajna(t, { glow: 0.9, p: 60 }); const k = eio(seg(lt, 0.3, 1.4)); K.fireBeing(1270, 965, 0.76, t, { pot: false, hero: { flip: true, mouth: says(t, 21, 'राजन', 'smile') }, armR: [1.25, 0.2] });
    K.hero(DAS, { x: 640, y: stand(0.8, 990) + br(t), s: 0.8, t, armR: [1.15, 0.35], armL: mir([-1.0, -0.4]), eyes: 'wide', mouth: 'o', look: 0.9, brow: 0.9 }); K.pot(lerp(1010, 880, k), lerp(640, 660, k), 0.72, 1, t); S.embers(t, 60); S.shade(0.45);
  }, { zoom: 0.1, cam: [960, 560] });
  {
    const st = cut(22), q = [['कौशल्या', K.KAUSALYA, 420], ['कैकेयी', K.KAIKEYI, 960], ['सुमित्रा', K.SUMITRA, 1500]];
    add(st, 'three queens, each lit as she is named, golden bowls', (lt, d, t) => {
      S.chamber(t, { p: 20, light: 0.4 }); S.dim(0.3);
      q.forEach(([nm, c, x], i) => { const k = eo(seg(lt, Wd(nm, 22) - st, Wd(nm, 22) - st + 0.35)); FX.glow(x, 520, 420 * k, '#FFE08A', 0.6); ctx.save(); ctx.globalAlpha = 0.45 + 0.55 * k; K.hero(c, { x, y: stand(0.8, 985) + br(t, i), s: 0.8, t: t + i, armR: [0.5, -1.5], armL: [-0.5, 1.5], eyes: k > 0.5 ? blink(t + i) : 'closed', mouth: 'smile', headTilt: 0.05 }); ctx.restore(); FX.glow(x, 520, 120 * k, '#FFF1B8', 0.9); K.bowl(x, 520, 0.75); if (k > 0) FX.glowText(nm, x, 840, 70, '#FFE9A8', eob(k)); });
      S.petals(t, 20); S.shade(0.5);
    }, { zoom: 0.08, mix: 0.35 });
    q.forEach(([nm]) => cue(Wd(nm, 22), 'sa3_anklet_bells', -24, { dur: 0.7 }));
  }
  add(cut(23), 'dawn floods the empty room', (lt, d, t) => {
    const k = eo(seg(lt, 0.1, 1.4)); S.chamber(t, { p: -30 + lt * 20, light: k, wind: 1, lamps: false }); S.dim(0.5 * (1 - k), '#2A1030'); FX.glow(960, 640, 760 * k, '#FFF1B8', 0.7); S.goldCradle(960, 955, 1.3, Math.sin(t * 2.4) * 0.1, seg(lt, Wd('पहली', 23) - cut(23), Wd('पहली', 23) - cut(23) + 0.4), t, k); S.toyHorse(1400, 960, 1.1); S.petals(t, 40 * k); S.motes(t, 50); S.shade(0.35);
  }, { zoom: 0.2, cam: [960, 680], mix: 0.5 });
  cue(cut(23), 'birds_forest_loop', -23, { dur: 4 }); cue(Wd('पहली', 23), 'sa3_temple_bell', -13); cue(Wd('पहली', 23), 'sa3_shimmer', -15);
  {
    const st = cut(24), nm = ['राम', 'भरत', 'लक्ष्मण', 'शत्रुघ्न'], w = nm.map((x) => Wd(x, 24) - st);
    add(st, 'four babies pop up one by one, named', (lt, d, t) => {
      S.chamber(t, { p: 60, light: 1, wind: 0.6, lamps: false }); FX.glow(960, 560, 800, '#FFF1B8', 0.6); const n0 = w.reduce((a, x) => a + clamp((lt - x) / 0.3), 0); S.goldCradle(960, 1090, 2.05, Math.sin(t * 2.2) * 0.03, Math.max(1, n0), t, 0.8);
      nm.forEach((x, i) => { const k = seg(lt, w[i], w[i] + 0.3); if (k > 0) FX.glowText(x, 683 + i * 185, 290 + (i % 2) * 90, 66, ['#8FC0FF', '#8FE0B0', '#FFC08A', '#E0B0FF'][i], eob(k)); }); S.petals(t, 46); S.shade(0.3);
    }, { zoom: 0.05 }); w.forEach((x, i) => cue(st + x, 'jewel_clink', -19 + i * 0.5));
  }
  add(at('जो', 24), 'the king leans over the full cradle, laughing through tears', (lt, d, t) => {
    S.chamber(t, { p: 160, light: 1, wind: 0.6, lamps: false }); FX.glow(900, 520, 760, '#FFF1B8', 0.6); K.hero(DAS, { x: 600, y: bust(1.05, 370) + br(t) + Math.sin(t * 7) * 3, s: 1.05, t, armR: [1.0, 0.4], armL: mir([1.6, 0.8]), eyes: 'closed', mouth: 'grin', look: 0.8, headTilt: 0.12 + Math.sin(t * 5) * 0.03, brow: 0.6 }); S.tear(672, 420, seg(lt, 0.4, 1.5), 1); S.goldCradle(1150, 1030, 1.45, Math.sin(t * 2) * 0.07, 4, t, 0.8);
    [K.KAUSALYA, K.KAIKEYI, K.SUMITRA].forEach((c, i) => K.hero(c, { x: 1520 + i * 160, y: stand(0.72, 930 + i * 14), s: 0.72, t: t + i, flip: true, armR: CH, armL: mir(CH), eyes: blink(t + i), mouth: 'smile', look: 0.6 })); S.petals(t, 60); S.shade(0.35);
  }, { zoom: 0.09, cam: [940, 540] });

  // ============ CHAPTER 3: the sage's demand ============
  chapter(24, 'अध्याय 3', 'ऋषि की माँग');
  add(cut(25), 'four small princes at archery; an arrow hits gold', (lt, d, t) => {
    S.grounds(t, { p: lt * 90 }); const cs = [K.SHATRUGHNA, K.PRINCE_LAKSHMAN, K.BHARAT, BOY], hit = 1.25, u = seg(lt, hit - 0.32, hit);
    S.target(1640, 965, 1.15, lt > hit ? 3 : 2);
    cs.forEach((c, i) => { const pull = i === 3 ? (lt < hit - 0.32 ? seg(lt, 0.1, 0.8) : 0) : 0.4 + 0.3 * Math.sin(t * 2 + i); K.hero(c, { x: 300 + i * 220, y: stand(0.5, 950), s: 0.5, t: t + i, kid: 1, armR: ARM.bowHold, armL: [lerp(-0.4, 0.9, pull), lerp(0.4, 1.1, pull)], eyes: 'n', mouth: i === 3 && lt > hit ? 'grin' : 'flat', look: 1, holdR: (x, y) => K.bow(x, y, 0, 0.78, pull) }); });
    if (u > 0 && u < 1) K.arrow(lerp(1080, 1640, u), lerp(745, 700, u), 0, 0.7, 1); if (lt > hit) { FX.shockLines(1640, 700, 110, 1 - seg(lt, hit, hit + 0.4), '#FFE08A'); } S.birds(t, 300, 160, 7); S.shade(0.25);
  }, { zoom: 0.07, mix: 0.5 });
  cue(cut(25) + 0.93, 'bow_twang', -14); cue(cut(25) + 1.25, 'sa3_taiko_hit', -19); cue(cut(25), 'birds_forest_loop', -25, { dur: 4 });
  add(at('दशरथ', 25), 'sunset: the old king and little Ram', (lt, d, t) => {
    S.grounds(t, { dusk: true, p: lt * 30 }); K.hero(DAS, { x: 820, y: bust(1.0, 400) + br(t), s: 1.0, t, armR: [0.75, 0.35], armL: ARM.down, eyes: 'closed', mouth: 'smile', look: 0.8, headTilt: 0.14 }); K.hero(BOY, { x: 1090, y: bust(0.78, 560) + br(t, 1), s: 0.78, t, flip: true, kid: 1, armR: [1.35, 0.5], eyes: blink(t), mouth: 'grin', look: 0.6, headTilt: -0.08 }); S.petals(t, 16); S.motes(t, 40); S.shade(0.45);
  }, { zoom: 0.13, cam: [960, 500], mix: 0.4 });
  add(cut(26), 'the great doors open; a figure in the light', (lt, d, t) => {
    const k = seg(lt, 0.35, 1.5); S.court(t, { p: -160 + lt * 10, throne: false, door: k, dim: 0.0, inDoor: (x) => { if (k > 0.05) { ctx.save(); ctx.translate(x - 540, 0); FX.silhouette(() => K.hero(VIS, { x: 540, y: stand(0.55, 865), s: 0.55, t, armR: [0.75, 1.0], holdR: (a, b) => K.staff(a, b, 0) }), '#2A1008', 1); ctx.restore(); } } }); S.dim(0.35 * (1 - k)); S.courtiers([1080, 1290, 1500, 1710], 0.72, t, { react: k }); S.spearGuard(130, 0.74, t); S.spearGuard(860, 0.74, t, true); S.motes(t, 50); S.shade(0.6);
  }, { zoom: 0.16, cam: [440, 560] });
  cue(cut(26) + 0.3, 'sa3_boom_deep', -13); cue(cut(26) + 0.3, 'sa3_mountain_wind_loop', -22, { dur: 3 });
  add(at('सामने', 26), 'Vishwamitra strides in, staff striking the floor', (lt, d, t) => {
    S.court(t, { p: 20 + lt * 60, throne: false, door: 1 }); S.dim(0.15); K.hero(VIS, { x: 640 + lt * 150, y: stand(0.82, 985), s: 0.82, t, walk: lt * 5, armR: [0.8 + Math.sin(lt * 5) * 0.12, 0.9], eyes: 'angry', mouth: 'flat', brow: -1, look: 0.9, wind: 0.6, holdR: (x, y) => K.staff(x, y, 0) }); S.courtiers([1380, 1600, 1810], 0.72, t, { react: 0.6 }); S.shade(0.6);
  }, { zoom: 0.08 });
  cue(at('सामने', 26) + 0.2, 'sa3_staff_tap', -14); cue(at('सामने', 26) + 0.95, 'sa3_staff_tap', -13);
  add(cut(27), 'the same promise again, now we know the price', (lt, d, t) => {
    S.court(t, { p: 260 + lt * 30, doors: false, throneX: 1130 }); S.courtiers([150, 380, 1560, 1790], 0.72, t); const k = eio(seg(lt, Wd('जो', 27) - cut(27) - 0.2, Wd('जो', 27) - cut(27) + 0.25));
    K.hero(DAS, { x: 960, y: bust(1.25, 420) + br(t), s: 1.25, t, armR: mixA(FOLD, [1.9, 0.5], k), armL: mir(mixA(FOLD, [1.9, 0.5], k)), eyes: blink(t + 1), mouth: says(t, 27, 'जो', 'smile'), brow: 0.5, headTilt: 0.1 * (1 - k) }); S.shade(0.5);
  }, { zoom: 0.12, cam: [960, 420] });
  add(cut(28), 'the sage speaks; behind him his ruined altar burns', (lt, d, t) => {
    S.tapovan(t, { p: 80, orbit: 2.2 }); S.dim(0.2); S.tapFire(1420, 900, 0.7, t, 0.55); FX.smoke(1420, 700, 230, 0.6 + 0.3 * Math.sin(t)); ctx.save(); ctx.translate(1420, 520); K.demonShadow(-260, 60, 0.85, 0.8, t); K.demonShadow(280, 60, 0.85, 0.8, t + 1); ctx.restore();
    K.hero(VIS, { x: 620, y: bust(1.45, 430) + br(t), s: 1.45, t, armR: [1.1, 0.7], eyes: 'angry', mouth: says(t, 28, null, 'flat', true), brow: -1, look: -0.2 }); S.embers(t, 60); S.shade(0.65);
  }, { zoom: 0.1, cam: [960, 480], mix: 0.25 });
  cue(cut(28), 'fire_crackle_loop', -21, { dur: 3 });
  add(at('मुझे', 28), 'extreme close-up: I want Ram', (lt, d, t) => {
    ctx.fillStyle = '#1A0A10'; ctx.fillRect(-400, -400, 2800, 2000); FX.glow(960, 500, 900, '#C8561C', 0.5); K.hero(VIS, { x: 960, y: bust(3.0, 500), s: 3.0, t, eyes: 'angry', mouth: says(t, 28, 'मुझे', 'flat'), brow: -1 }); S.embers(t, 30); S.shade(0.8);
  }, { zoom: 0.14, cam: [960, 480] });
  cue(Wd('राम', 28), 'sa3_boom_deep', -9); cue(Wd('राम', 28) + 0.1, 'sa3_heartbeat', -12, { dur: 2.4 });
  add(cut(29), 'the floor cracks open under the king', (lt, d, t) => {
    S.court(t, { p: 120, doors: false, dim: 0.35, throneX: 1500 }); const k = eo(seg(lt, 0.05, 0.9)); S.crackFloor(k); S.courtiers([220, 430, 1620], 0.72, t, { react: 1 });
    ctx.save(); ctx.translate(960, 905); ctx.rotate(-0.16 * eio(seg(lt, 0.3, 1.1))); ctx.translate(-960, -905); K.hero(DAS, { x: 960, y: stand(0.7) + k * 26, s: 0.7, t, armR: [1.9 + Math.sin(t * 9) * 0.1, 0.5], armL: mir([1.6, 0.9]), eyes: 'wide', mouth: 'o', brow: 1 }); ctx.restore(); FX.glow(960, 960, 520 * k, '#FF5A1E', 0.5); S.shade(0.75);
  }, { zoom: 0.18, cam: [960, 560], shake: (lt) => 22 * Math.max(0, 1 - lt * 0.9) });
  cue(cut(29), 'sa3_boom_deep', -10); cue(cut(29) + 0.1, 'sa3_branch_snap', -15);
  add(at('वो', 29), 'he pulls the boy close: he is only a child!', (lt, d, t) => {
    S.court(t, { p: 300, doors: false, throne: false, dim: 0.5 }); FX.glow(960, 500, 560, '#FFB86A', 0.3); K.hero(BOY, { x: 1190, y: bust(0.9, 700) + br(t, 1), s: 0.9, t, flip: true, kid: 1, eyes: 'n', mouth: 'flat', look: 0.7 }); K.hero(DAS, { x: 820, y: bust(1.35, 400) + Math.sin(t * 13) * 2, s: 1.35, t, armR: [0.85, 0.35], armL: [-0.5, -1.6], eyes: 'sad', mouth: says(t, 29, 'वो', 'frown', true), look: -0.5, brow: 1 }); S.tear(890, 445, seg(lt, 0.3, 1.4), 1.3); S.shade(0.7);
  }, { zoom: 0.1, cam: [960, 470] });
  add(cut(30), 'he offers his whole army', (lt, d, t) => {
    S.grounds(t, { dusk: true, p: lt * 60 }); S.dim(0.25); for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) S.spearGuard(60 + i * 225 + r * 110, 0.5 + r * 0.14, t + i); K.hero(DAS, { x: 960, y: stand(0.92, 1040), s: 0.92, t, armR: [1.7, 0.2], armL: mir([1.7, 0.2]), eyes: 'sad', mouth: says(t, 30, null, 'frown', true), brow: 1 }); S.shade(0.65);
  }, { zoom: 0.07, cam: [960, 560] });
  cue(cut(30), 'sa3_armor_bow', -20); cue(cut(30), 'sa3_horses_chariot', -25, { dur: 1.6 });
  add(at('मुझे', 30), 'he goes down before the sage: take me', (lt, d, t) => {
    S.court(t, { p: 180, doors: false, throne: false, dim: 0.5 }); S.beam(960, 420, 0.3, '#FFD98A', 200); const k = eio(seg(lt, 0, 0.6)); K.hero(VIS, { x: 1330, y: stand(0.8, 985), s: 0.8, t, flip: true, armR: [0.75, 1.0], eyes: 'angry', mouth: 'flat', brow: -1, look: 0.7, holdR: (x, y) => K.staff(x, y, 0) });
    K.hero(DAS, { x: 690, y: lerp(stand(0.8, 985), 800, k), s: 0.8, t, armR: [1.25, 0.6], armL: mir([-0.9, -0.8]), eyes: 'sad', mouth: says(t, 30, 'मुझे', 'frown', true), look: 0.9, headTilt: -0.14, brow: 1 }); S.shade(0.75);
  }, { zoom: 0.08 });
  add(at('पर', 30), 'NOT my Ram: arms spread, shielding the boy', (lt, d, t) => {
    S.court(t, { p: 260, doors: false, throne: false, dim: 0.55 }); FX.glow(960, 480, 700, '#FF7A3A', 0.35); K.hero(BOY, { x: 1230, y: bust(0.8, 745), s: 0.8, t, kid: 1, eyes: 'n', mouth: 'flat', look: -0.6 }); K.hero(DAS, { x: 900, y: bust(1.5, 430) + Math.sin(t * 15) * 3, s: 1.5, t, armR: [1.45, 0.15], armL: mir([1.45, 0.15]), eyes: 'sad', mouth: says(t, 30, 'पर', 'frown', true), brow: 1 }); S.tear(975, 480, seg(lt, 0.5, 1.6), 1.4); S.shade(0.7);
  }, { zoom: 0.18, cam: [930, 430], shake: (lt) => 5 * Math.max(0, 1 - lt) });
  cue(at('पर', 30), 'sa3_heartbeat', -13, { dur: 2 });
  add(cut(31), 'the lamps die one by one; the whole hall freezes', (lt, d, t) => {
    S.court(t * 0.15, { p: 120 + lt * 20, throneX: 1480, doors: false, dim: 0.25 + 0.45 * seg(lt, 0, d) }); S.courtiers([170, 370, 570], 0.7, 3, { react: 1 }); K.hero(DAS, { x: 1330, y: stand(0.72), s: 0.72, t: 3, flip: true, armR: CH, eyes: 'wide', mouth: 'o', brow: 1 }); K.hero(VIS, { x: 900, y: stand(0.82, 975) + br(t), s: 0.82, t, armR: [0.75, 1.0], eyes: 'closed', mouth: 'flat', look: 0.8, holdR: (x, y) => K.staff(x, y, 0) }); S.fog(t, 950, 0.12, '#A0B0E0'); S.shade(0.8);
  }, { zoom: 0.14, cam: [950, 540] });
  cue(cut(31), 'sa3_mountain_wind_loop', -20, { dur: 5 });
  add(at('उन', 31), 'the sage leans in with the name', (lt, d, t) => {
    ctx.fillStyle = '#0E0812'; ctx.fillRect(-400, -400, 2800, 2000); FX.glow(960, 480, 760, '#C8561C', 0.35); K.hero(VIS, { x: 960, y: bust(2.2, 470), s: 2.2, t, eyes: 'angry', mouth: says(t, 31, 'उन', 'flat'), brow: -1, look: 0.3 }); S.embers(t, 24); S.shade(0.8);
  }, { zoom: 0.16, cam: [960, 460] });
  cue(at('उन', 31), 'sa3_riser_soft', -15);
  add(at('रावण', 31), 'RAVAN: a ten-headed shadow swallows the wall', (lt, d, t) => {
    S.court(t, { p: 100, doors: false, throne: false, dim: 0.35 }); S.dim(0.35, '#5A0A14'); S.lightning(300, 5, 1 - lt * 2.4); S.lightning(1640, 7, 1 - Math.abs(lt - 0.35) * 3);
    ctx.save(); ctx.translate(960, 560); const k = 0.9 + 0.35 * eo(seg(lt, 0, 1)); ctx.scale(k * 1.25, k * 1.25); ctx.translate(-540, -560); FX.silhouette(() => K.hero(RAV, { x: 540, y: 960, s: 1.05, t, heads: 1, armR: [2.2, 0.8], armL: mir([2.2, 0.8]) }), '#0A0206', 0.9); ctx.restore();
    for (const x of [-34, 34]) FX.glow(960 + x, 520, 44, '#FF3B3B', seg(lt, 0.2, 0.5)); K.hero(DAS, { x: 640, y: stand(0.5, 960), s: 0.5, t, armR: ARM.up, armL: mir(CH), eyes: 'wide', mouth: 'shout', look: 0.8, brow: 1 }); K.hero(VIS, { x: 1280, y: stand(0.54, 960), s: 0.54, t, flip: true, eyes: 'angry', brow: -1, mouth: 'flat', holdR: (x, y) => K.staff(x, y, 0), armR: [0.75, 1] }); glowT('रावण', 960, 190, 170, seg(lt, 0.02, 0.25), '#FF5A3A'); S.shade(0.7);
  }, { flash: 0.9, zoom: 0.12, shake: (lt) => 26 * Math.max(0, 1 - lt) });
  cue(at('रावण', 31), 'sa3_boom_deep', -8); cue(at('रावण', 31), 'sa3_demon_roar', -13, { dur: 2 });
  add(cut(32), 'Ravan and his blade of grass', (lt, d, t) => {
    ctx.fillStyle = '#2A0A18'; ctx.fillRect(-400, -400, 2800, 2000); S.rays(960, 480, t * 3, 0.3, '#8E1626', 18); K.hero(RAV, { x: 900, y: bust(1.3, 480), s: 1.3, t, heads: 1, armR: [1.0, 1.35], armL: mir(ARM.hip), eyes: 'angry', mouth: 'grin', look: 0.8 }); S.grassBlade(1275, 560, 1.2, 0.2 + Math.sin(t * 6) * 0.2); S.embers(t, 40); S.shade(0.7);
  }, { zoom: 0.1, cam: [960, 470] });
  add(at('और', 32), 'Ram, low angle, wind in his clothes, unafraid', (lt, d, t) => {
    S.grounds(t, { dusk: true, p: lt * 40 }); S.rays(960, 520, t, 0.22, '#FFE9A8'); FX.glow(960, 520, 720, '#FFE9A8', 0.6); K.hero(BOY, { x: 960, y: bust(1.35, 440) + br(t), s: 1.35, t, kid: 0.6, wind: 1, armR: [0.95, 0.25], eyes: blink(t + 0.4), mouth: 'smile', look: 0.15, holdR: (x, y) => K.bow(x, y, 0, 0.95) }); S.petals(t, 18); S.motes(t, 40); S.shade(0.45);
  }, { zoom: 0.14, cam: [960, 480], mix: 0.3 });
  cue(at('और', 32), 'sa3_shimmer', -17); cue(at('मनुष्य', 32) + 0.4, 'sa3_temple_bell', -15);
  const fork = (side) => (lt, d, t) => {   // the king between two lights: his word and his son
    ctx.fillStyle = '#0C0814'; ctx.fillRect(-400, -400, 2800, 2000); const a = side === -1 ? 1 : 0.35, b = side === 1 ? 1 : 0.35; S.beam(420, 260, 0.6 * a, '#FFD76A', 0); S.beam(1500, 260, 0.6 * b, '#8FC0FF', 0);
    const side1 = (x, k, fn, word, col) => { ctx.save(); ctx.translate(x - 540, 0); fn(); FX.silhouette(fn, '#0C0814', 0.65 * (1 - k)); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.45 + 0.55 * k; FX.glowText(word, x, 120, 96, col); ctx.restore(); };
    side1(420, side === -1 ? 1 : 0, () => K.hero(VIS, { x: 540, y: stand(0.72, 930), s: 0.72, t, armR: [0.75, 1.0], eyes: 'angry', mouth: 'flat', brow: -1, look: 0.7, holdR: (x, y) => K.staff(x, y, 0) }), 'वचन', '#FFD76A');
    side1(1500, side === 1 ? 1 : 0, () => K.hero(BOY, { x: 540, y: stand(0.66, 930), s: 0.66, t, flip: true, kid: 1, eyes: blink(t), mouth: 'smile', look: 0.7 }), 'बेटा', '#8FC0FF');
    K.hero(DAS, { x: 960, y: stand(0.86, 960), s: 0.86, t, armR: FOLD, armL: mir(FOLD), eyes: 'sad', mouth: 'frown', look: side ? side * 0.9 : Math.sin(t * 2) * 0.9, brow: 1, headTilt: side * -0.1 }); S.motes(t, 30, 0.5); S.shade(0.7);
  };
  add(cut(33), 'two roads', fork(0), { zoom: 0.06, mix: 0.4 });
  add(at('वचन', 33), 'break his word', fork(-1), { zoom: 0.05, cam: [700, 520] });
  add(at('या', 33), 'or send his son to face death', fork(1), { zoom: 0.08, cam: [1200, 520] });
  cue(at('वचन', 33), 'sa3_taiko_hit', -15); cue(at('या', 33), 'sa3_taiko_hit', -14); cue(at('मौत', 33), 'sa3_heartbeat', -11, { dur: 3 });
  add(Le(33) + 0.75, 'Ram takes one step forward; next chapter tease', (lt, d, t) => {
    S.court(t, { p: 100, throne: false, doors: false, dim: 0.62 }); S.beam(960, 300, 0.6, '#FFF1C8', 40); K.hero(BOY, { x: 960, y: stand(0.74 + lt * 0.02, 935), s: 0.74 + lt * 0.02, t, kid: 1, walk: lt < 1.3 ? lt * 4.8 : null, eyes: 'n', mouth: 'smile', wind: 0.5 }); S.motes(t, 50);
    const k = eo(seg(lt, 1.2, 1.7)); S.dim(0.55 * k); ctx.save(); ctx.globalAlpha = k; ctx.font = '900 44px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#F2B632'; ctx.fillText('अगला अध्याय', 960, 420); ctx.restore(); if (k > 0) FX.glowText('ताड़का का वन', 960, 545, 130, '#FFD76A', 0.9 + 0.1 * k); S.shade(0.7);
  }, { zoom: 0.08, cam: [960, 560], mix: 0.35 });
  cue(Le(33) + 0.75, 'sa3_staff_tap', -20); cue(Le(33) + 1.95, 'sa3_boom_deep', -11);
  return { shots, cues: CUES };
}
