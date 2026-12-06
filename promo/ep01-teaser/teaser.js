// Episode 1 teaser: Instagram post (1080x1350), YouTube community post (1080x1080) and a 7 s 9:16 reel/Short.
// Same scene for all: dusk on the Tamasa river, Valmiki looks up as a glowing arrow cuts the sky past two cranes.
// Hook from episodes/ep01-first-poem: "The first poem on Earth was born from a single arrow."
import { ctx, clamp, lerp, seg, eo, eob, TAU } from '../../src/core/lib.js';
import * as K from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
import { logo } from '../../src/kit/brand.js';

export const META = { formats: { ig: [1080, 1350], yt: [1080, 1080], reel: [1080, 1920] }, dur: 7, date: 'DEC 8 · 7:30 PM IST' };
const GOLD = '#F2B632', CREAM = '#FFF4DC';
const feet = (s, g) => g - K.FEET * s;

function scene(t, u, v) {   // v = { vx, vg, vs } Valmiki position, ground line, scale
    // the 1080x1920 world; u 0..1 = arrow progress across the sky
  PL.hermitage(t, { mood: 'dusk', hut: false, sunX: 820, sunY: 640 });
  // night creeping in from the top so the text reads
  const g = ctx.createLinearGradient(0, -200, 0, 1000); g.addColorStop(0, '#140E34'); g.addColorStop(0.55, 'rgba(40,24,70,0.75)'); g.addColorStop(1, 'rgba(40,24,70,0)');
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 1400);
  K.crane(700 + t * 25, 760 + Math.sin(t * 2) * 14, 0.42, { pose: 'fly', flap: 0.5 + 0.5 * Math.sin(t * 7), t });
  K.crane(560 + t * 25, 805 + Math.sin(t * 2 + 1) * 14, 0.38, { pose: 'fly', flap: 0.5 + 0.5 * Math.sin(t * 7 + 1.4), t });
  K.hero(K.VALMIKI, { x: v.vx, y: feet(v.vs, v.vg), s: v.vs, t, armR: K.armMix(K.ARM.bless, K.ARM.up, 0.4), eyes: 'wide', mouth: 'o', look: 0.8, brow: 0.6 });
  if (u > 0) {   // the arrow: low-left to upper-right, with a gold trail
    const x0 = -300, y0 = 1080, x1 = 1400, y1 = 560, x = lerp(x0, x1, u), y = lerp(y0, y1, u), rot = Math.atan2(y1 - y0, x1 - x0);
    ctx.save(); const tl = ctx.createLinearGradient(x0, y0, x, y); tl.addColorStop(0, 'rgba(255,224,138,0)'); tl.addColorStop(1, 'rgba(255,224,138,0.9)');
    ctx.strokeStyle = tl; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lerp(x0, x, 0.35), lerp(y0, y, 0.35)); ctx.lineTo(x, y); ctx.stroke(); ctx.restore();
    FX.glow(x, y, 160, '#FFE08A', 0.6); K.arrow(x, y, rot, 0.75, 1);
  }
  FX.vignette(0.45);
}

function text(str, x, y, size, col = CREAM, a = 1, sc = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.22; ctx.strokeStyle = '#140E1A'; ctx.strokeText(str, 0, 0); ctx.fillStyle = col; ctx.fillText(str, 0, 0); ctx.restore();
}
function badge(x, y, s, a = 1) {   // logo + RAMAYAN RETOLD pill
  ctx.save(); ctx.globalAlpha = a; ctx.font = `900 ${34 * s}px Inter`; ctx.letterSpacing = `${2 * s}px`;
  const w = ctx.measureText('RAMAYAN RETOLD').width + 110 * s;
  ctx.fillStyle = 'rgba(26,16,20,0.6)'; ctx.beginPath(); ctx.roundRect(x - w / 2, y - 36 * s, w, 72 * s, 36 * s); ctx.fill();
  logo(x - w / 2 + 38 * s, y, 0.6 * s); ctx.fillStyle = CREAM; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText('RAMAYAN RETOLD', x - w / 2 + 80 * s, y + 2 * s);
  ctx.restore(); ctx.letterSpacing = '0px';
}
function dateBar(x, y, s, a = 1, sc = 1) {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(sc, sc);
  FX.pill('EPISODE 1  ·  ' + META.date, 0, 0, 44 * s, '#D62839', '#FFFFFF'); ctx.restore();
}

// layouts: each format frames the scene (oy = scene y shown at the canvas top) and places the copy
const L = {
  ig: { oy: 330, top: 175, size: 80, gap: 96, date: 1240, badge: 70, v: { vx: 250, vg: 1500, vs: 0.62 } },
  yt: { oy: 560, top: 135, size: 70, gap: 82, date: 990, badge: 52, v: { vx: 210, vg: 1430, vs: 0.5 } },
  reel: { oy: 0, top: 420, size: 82, gap: 100, date: 1700, badge: 200, v: { vx: 280, vg: 1580, vs: 0.82 } },
};
const HOOK = ['THE FIRST POEM', 'ON EARTH WAS BORN', 'FROM A SINGLE ARROW'];

export function draw(fmt, t, w, h) {
  const l = L[fmt], still = fmt !== 'reel';
  const u = still ? 0.62 : clamp((t - 0.6) / 1.3);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, w, h);
  const zoom = still ? 1 : 1 + 0.06 * (t / META.dur), shake = !still && t > 1.9 && t < 2.3 ? 14 * (2.3 - t) / 0.4 * Math.sin(t * 90) : 0;
  ctx.save(); ctx.translate(540 + shake, h / 2); ctx.scale(zoom, zoom); ctx.translate(-540, -h / 2 - l.oy);
  scene(still ? 2 : t, u, l.v);
  ctx.restore();
  if (!still && t > 1.85 && t < 2.2) FX.flash('#FFF4DC', 0.7 * (1 - (t - 1.85) / 0.35));
  const k = (i) => (still ? 1 : eob(seg(t, 2.0 + i * 0.35, 2.4 + i * 0.35)));
  badge(540, l.badge, fmt === 'reel' ? 1 : 0.9, still ? 1 : clamp(t / 0.5));
  HOOK.forEach((s, i) => text(s, 540, l.top + i * l.gap, l.size, i === 2 ? GOLD : CREAM, k(i) > 0 ? 1 : 0, k(i)));
  const kd = still ? 1 : eob(seg(t, 3.6, 4.0));
  dateBar(540, l.date, fmt === 'yt' ? 0.9 : 1, kd > 0 ? 1 : 0, kd);
  const kf = still ? 1 : clamp((t - 4.4) / 0.4);
  text(fmt === 'yt' ? 'SUBSCRIBE · @ramayan.retold' : 'FOLLOW @ramayan.retold', 540, l.date + (fmt === 'yt' ? -95 : fmt === 'ig' ? -100 : 110), fmt === 'reel' ? 50 : 40, CREAM, kf);
  if (!still) { const f = Math.min(clamp(t / 0.25), clamp((META.dur - t) / 0.35)); if (f < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - f; ctx.fillRect(0, 0, w, h); ctx.globalAlpha = 1; } }
}
