// Feed posts (non-reel): Instagram 1080x1350 (4:5, single or carousel) + YouTube community image posts.
// Same look as cover style B (promo/covers/cover.js). Each post id → list of slides (one = single image, more = carousel).
// Render: NODE_PATH=$(npm root -g) node tools/posts.mjs [id,...]  → promo/posts/out/<id>[-N].png
import { ctx, TAU } from '../../src/core/lib.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
import { logo } from '../../src/kit/brand.js';
import { who, txt, brand, halftone, shade } from '../covers/cover.js';

export const W = 1080, H = 1350;
const INK = '#140E1A', CREAM = '#FFF4DC', RED = '#D62839', YEL = '#FFD23F', GOLD = '#FFD36A';

function place(fn, o = {}, dy = -330) { ctx.save(); ctx.translate(0, dy); PL[fn](0, o); ctx.restore(); }
function para(str, x, y, size, col = CREAM, o = {}) {   // wrapped body text, returns y after the last line
  const mw = o.maxW || 900, lh = size * (o.lh || 1.3); ctx.save(); ctx.font = `${o.w || 700} ${size}px Inter`;
  ctx.textAlign = o.align || 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = col;
  const lines = []; let cur = '';
  for (const w of str.split(' ')) { const t = cur ? cur + ' ' + w : w; if (ctx.measureText(t).width > mw && cur) { lines.push(cur); cur = w; } else cur = t; }
  lines.push(cur); lines.forEach((l, i) => ctx.fillText(l, x, y + i * lh)); ctx.restore(); return y + lines.length * lh;
}
function handle(y = H - 60, col = CREAM) { ctx.save(); ctx.font = '900 30px Inter'; ctx.letterSpacing = '2px'; ctx.fillStyle = col; ctx.globalAlpha = 0.85; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('@ramayan.retold', W / 2, y); ctx.restore(); ctx.letterSpacing = '0px'; }
function dots(n, i, y = H - 110) { for (let k = 0; k < n; k++) { ctx.beginPath(); ctx.arc(W / 2 + (k - (n - 1) / 2) * 34, y, k === i ? 10 : 7, 0, TAU); ctx.fillStyle = k === i ? GOLD : 'rgba(255,244,220,0.45)'; ctx.fill(); } }
function swipe(y = H - 160) { txt('SWIPE  ›', W - 170, y, 40, GOLD, { stroke: 0.1 }); }
function panel(x, y, w, h, col = 'rgba(14,10,30,0.72)', edge = GOLD) { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, 28); ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = edge; ctx.stroke(); ctx.restore(); }

// 1 · SECRET FACT CARD: scene + villain, "SECRET OF THE RAMAYAN" pill, big hook, 2-line explanation.
function fact() {
  place('lanka', {}, -240); ctx.fillStyle = 'rgba(14,10,30,0.4)'; ctx.fillRect(0, 0, W, H);
  FX.glow(560, 560, 520, '#FF3B3B', 0.5);
  who({ c: 'RAVAN', o: { eyes: 'angry', mouth: 'grin', brow: -1, armR: 'up' } }, 540, 400, 1.1);
  shade(700, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.97)');
  brand(540, 90, 0.85);
  FX.pill('SECRET OF THE RAMAYAN', 540, 850, 40, RED, '#FFFFFF');
  txt('HIS BOON HAD', 540, 960, 104, CREAM, { stroke: 0.12 });
  txt('ONE GAP', 540, 1075, 118, '#FF3B3B', { stroke: 0.12, glow: '#FF3B3B' });
  para('Ravan asked Brahma: no god, demon or spirit could kill him. He skipped humans. Too weak to matter, he thought.', 540, 1160, 34, CREAM, { maxW: 900 });
  handle(H - 40);
}

// 2 · CHARACTER CARD: hero portrait, name plate, three "trading card" rows.
function character() {
  shade(0, H, '#3A1408', '#0E0610'); halftone('#000000', 0.25, 0, 700);
  FX.glow(540, 420, 460, '#FFB03B', 0.55);
  who({ c: 'VISHWAMITRA', o: { eyes: 'n', mouth: 'flat', brow: -0.3, armR: 'bless' } }, 540, 360, 1.5);
  shade(520, 760, 'rgba(14,6,16,0)', 'rgba(14,6,16,1)'); ctx.fillStyle = '#0E0610'; ctx.fillRect(0, 760, W, H - 760);
  brand(540, 80, 0.8);
  FX.pill('MEET THE CHARACTER', 540, 640, 38, RED, '#FFFFFF');
  txt('VISHWAMITRA', 540, 745, 120, GOLD, { stroke: 0.12, glow: '#FFB03B' });
  const rows = [['WAS', 'A proud king who lost a fight to a sage'], ['BECAME', 'A sage himself, after thousands of years of penance'], ['SECRET', 'He gave teenage Ram 2 mantras: no hunger, no tiredness']];
  rows.forEach(([k, v], i) => { const y = 850 + i * 140; panel(70, y, 940, 118); txt(k, 190, y + 59, 40, GOLD, { stroke: 0, shadow: false, maxW: 200 }); para(v, 640, y + 59 - (ctx.measureText ? 0 : 0), 32, CREAM, { maxW: 640, lh: 1.2 }); });
  handle(H - 40);
}

// 3 · VERSE CARD: dawn riverbank, Valmiki, giant quote marks, one line that hits.
function verse() {
  place('hermitage', { mood: 'dawn', hut: false }, -300); ctx.fillStyle = 'rgba(14,10,30,0.35)'; ctx.fillRect(0, 0, W, H);
  FX.glow(540, 520, 500, GOLD, 0.45);
  who({ c: 'VALMIKI', o: { eyes: 'closed', mouth: 'flat', armR: 'chest' } }, 540, 470, 1.35);
  FX.sparkles(540, 380, 260, 0.4, 16, GOLD, 0.9);
  shade(640, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.96)');
  brand(540, 80, 0.8);
  txt('“', 110, 800, 220, GOLD, { stroke: 0, shadow: false });
  txt('HIS GRIEF', 560, 900, 110, CREAM, { stroke: 0.1 });
  txt('BECAME A POEM', 540, 1015, 110, GOLD, { stroke: 0.1, glow: GOLD });
  para('A hunter shot a singing bird. Valmiki\'s pain came out in perfect rhythm. That verse was the world\'s first poem, and the start of the Ramayan.', 540, 1120, 34, CREAM, { maxW: 900 });
  handle(H - 40);
}

// 4 · QUIZ CARD: yellow question block, four answer tiles. Pairs with a YouTube community poll.
function quiz() {
  shade(0, H, '#8E2230', '#1A0608'); halftone('#000000', 0.22, 500, H);
  FX.glow(540, 760, 460, GOLD, 0.35);
  ctx.save(); ctx.fillStyle = YEL; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 450); ctx.lineTo(0, 510); ctx.closePath(); ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(0, 510); ctx.lineTo(W, 450); ctx.stroke(); ctx.restore();
  brand(540, 70, 0.75);
  txt('HOW MANY MEN', 540, 200, 104, INK, { stroke: 0, shadow: false });
  txt('MOVED SHIVA\'S BOW?', 540, 320, 92, RED, { stroke: 0, shadow: false });
  who({ c: 'JANAKA', o: { eyes: 'wide', mouth: 'o', brow: 0.8, armR: 'bless', noQuiver: true } }, 540, 610, 0.95);
  shade(800, H, 'rgba(26,6,8,0.2)', 'rgba(26,6,8,0.95)');
  const opts = [['A', '50'], ['B', '500'], ['C', '5,000'], ['D', '50,000']];
  opts.forEach(([l, v], i) => { const x = 80 + (i % 2) * 470, y = 880 + Math.floor(i / 2) * 170; panel(x, y, 450, 140, 'rgba(20,14,26,0.85)', CREAM);
    ctx.beginPath(); ctx.arc(x + 75, y + 70, 46, 0, TAU); ctx.fillStyle = RED; ctx.fill(); txt(l, x + 75, y + 72, 56, '#FFFFFF', { stroke: 0, shadow: false });
    txt(v, x + 280, y + 72, 72, CREAM, { stroke: 0, shadow: false, maxW: 300 }); });
  txt('COMMENT YOUR ANSWER', 540, H - 70, 46, GOLD, { stroke: 0.1 });
}

// 5 · CAROUSEL RECAP (3 slides): hook → the secret → watch/follow.
function recap1() {
  place('hermitage', { mood: 'dawn', hut: false }, -330); ctx.fillStyle = 'rgba(14,10,30,0.4)'; ctx.fillRect(0, 0, W, H);
  FX.glow(560, 560, 560, GOLD, 0.5);
  who({ c: 'VISHWAMITRA', o: { eyes: 'closed', mouth: 'flat', armR: 'bless' } }, 300, 470, 1.15, { look: 0.6 });
  who({ c: 'PRINCE_RAM', o: { kid: 0.2, noQuiver: true, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0.15 } }, 730, 560, 1.4, { flip: true });
  shade(700, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.96)');
  brand(540, 80, 0.8);
  txt('2 SECRET WORDS', 540, 930, 112, GOLD, { stroke: 0.12, glow: GOLD });
  txt('THAT KILLED HUNGER', 540, 1050, 84, CREAM, { stroke: 0.12 });
  swipe(H - 190); dots(3, 0);
}
function recap2() {
  shade(0, H, '#0E3B44', '#081418'); halftone('#000000', 0.2, 0, H);
  FX.glow(540, 420, 420, GOLD, 0.4);
  brand(540, 80, 0.8);
  FX.pill('THE SECRET', 540, 200, 40, RED, '#FFFFFF');
  txt('BALA', 540, 330, 130, GOLD, { stroke: 0.1, glow: GOLD }); txt('& ATIBALA', 540, 460, 130, GOLD, { stroke: 0.1, glow: GOLD });
  para('On the bank of the Sarayu, Vishwamitra taught Ram two mantras before the hunt for demons.', 540, 590, 38, CREAM, { maxW: 900 });
  const rows = ['No hunger', 'No thirst', 'No tiredness', 'No one his equal'];
  rows.forEach((r, i) => { const y = 730 + i * 110; panel(160, y, 760, 92); txt('✓', 240, y + 50, 56, GOLD, { stroke: 0, shadow: false }); txt(r.toUpperCase(), 580, y + 50, 52, CREAM, { stroke: 0, shadow: false, maxW: 560 }); });
  swipe(H - 110); dots(3, 1, H - 50);
}
function recap3() {
  place('forest', { dark: 1 }, -330); ctx.fillStyle = 'rgba(14,10,30,0.55)'; ctx.fillRect(0, 0, W, H);
  FX.glow(540, 540, 520, '#FF5A3C', 0.45);
  who({ c: 'TATAKA', o: { eyes: 'angry', mouth: 'shout', brow: -1, armR: 'up' } }, 540, 480, 1.3);
  shade(700, H, 'rgba(10,6,20,0)', 'rgba(10,6,20,0.97)');
  brand(540, 80, 0.8);
  txt('NEXT, HE NEEDED THEM', 540, 900, 76, CREAM, { stroke: 0.12 });
  txt('AGAINST HER', 540, 1010, 112, '#FF5A3C', { stroke: 0.12, glow: '#FF5A3C' });
  FX.pill('WATCH THE REEL ON OUR PAGE', 540, 1140, 38, RED, '#FFFFFF');
  dots(3, 2); handle(H - 40);
}

export const POSTS = { 'p1-secret-fact': [fact], 'p2-character': [character], 'p3-verse': [verse], 'p4-quiz': [quiz], 'p5-carousel': [recap1, recap2, recap3] };
export function draw(id, i) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); POSTS[id][i](); }
