// Reusable effects and graphics: sparkles, smoke, sound rings, pills, shock lines, end card.
import { ctx, C, TAU, clamp, lerp, rnd, eob, bigText } from '../core/lib.js';

export function sparkles(x, y, r, t, n = 14, col = '#FFE08A', a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) {
    const ph = (t * (0.6 + rnd(i) * 0.8) + rnd(i + 3)) % 1, an = rnd(i + 7) * TAU, rr = r * (0.3 + rnd(i + 11) * 0.7);
    const px = x + Math.cos(an) * rr, py = y + Math.sin(an) * rr - ph * 60, s = Math.sin(ph * Math.PI) * (10 + rnd(i) * 14);
    ctx.fillStyle = col; ctx.beginPath();
    ctx.moveTo(px, py - s * 2); ctx.lineTo(px + s * 0.5, py - s * 0.5); ctx.lineTo(px + s * 2, py); ctx.lineTo(px + s * 0.5, py + s * 0.5);
    ctx.lineTo(px, py + s * 2); ctx.lineTo(px - s * 0.5, py + s * 0.5); ctx.lineTo(px - s * 2, py); ctx.lineTo(px - s * 0.5, py - s * 0.5); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
export function smoke(x, y, r, u, col = '#3A1E4A', a = 0.85) {   // u 0..1 grows a ring of puffs
  if (u <= 0) return;
  ctx.save(); ctx.globalAlpha = a * clamp(2 - u * 1.2);
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + rnd(i), rr = r * u * (0.6 + rnd(i + 2) * 0.5); ctx.fillStyle = i % 2 ? col : '#55306A'; ctx.beginPath(); ctx.arc(x + Math.cos(an) * rr, y + Math.sin(an) * rr * 0.8, (60 + rnd(i) * 50) * (0.4 + u), 0, TAU); ctx.fill(); }
  ctx.restore();
}
export function rings(x, y, t, col = '#FFFFFF', n = 3, dir = 0) {   // sound waves spreading from x, y
  ctx.save(); ctx.lineCap = 'round';
  for (let k = 0; k < n; k++) { const ph = (t * 1.4 + k / n) % 1; ctx.globalAlpha = 1 - ph; ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(x, y, 60 + ph * 320, dir - 0.7, dir + 0.7); ctx.stroke(); }
  ctx.restore();
}
export function pill(text, x, y, size = 54, bg = '#D62839', fg = '#FFFFFF', sc = 1) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(text).width + size * 1.2, h = size * 1.6;
  ctx.fillStyle = '#22171A'; ctx.beginPath(); ctx.roundRect(-w / 2 + 6, -h / 2 + 8, w, h, h / 2); ctx.fill();
  ctx.fillStyle = bg; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, h / 2); ctx.fill();
  ctx.fillStyle = fg; ctx.fillText(text, 0, 4); ctx.restore();
}
export function shockLines(x, y, r, a, col = '#FFFFFF') {
  if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = 12; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * r, y + Math.sin(an) * r); ctx.lineTo(x + Math.cos(an) * (r + 90), y + Math.sin(an) * (r + 90)); ctx.stroke(); }
  ctx.restore();
}
export function flash(col, a) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(-400, -400, 1900, 2800); ctx.restore(); }
export function vignette(a = 0.5) {
  ctx.save(); const g = ctx.createRadialGradient(540, 900, 500, 540, 900, 1300); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`);
  ctx.fillStyle = g; ctx.fillRect(-400, -400, 1900, 2800); ctx.restore();
}
export { bigText };
