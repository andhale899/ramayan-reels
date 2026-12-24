// Reusable effects and graphics: sparkles, smoke, sound rings, pills, shock lines, end card.
import { ctx, setCtx, RS, C, TAU, clamp, lerp, rnd, eob, bigText, FACES } from '../core/lib.js';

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
  ctx.save(); ctx.font = `900 ${size}px Inter`;
  const w = ctx.measureText(text).width + size * 1.2, h = size * 1.6;
  { // never cover a face: if the pill would sit on one, lift it just above that head
    const m = ctx.getTransform(), k = Math.hypot(m.a, m.b) / RS, q = m.transformPoint(new DOMPoint(x, y)), p = { x: q.x / RS, y: q.y / RS };
    const hit = FACES.find((f) => Math.abs(f.x - p.x) < f.r + w * k / 2 && Math.abs(f.y - p.y) < f.r + h * k / 2);
    if (hit) y += (hit.y - hit.r - h * k * 0.6 - p.y) / k;
  }
  ctx.translate(x, y); ctx.scale(sc, sc); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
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
/** soft radial halo */
export function glow(x, y, r, col = '#FFE08A', a = 0.5) {
  if (a <= 0) return;
  ctx.save(); const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.globalAlpha = a; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.restore();
}
/** layered flame tongues rising from base centre (x, y); w wide, h tall; a = alpha */
export function flames(x, y, w, h, t, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  const layers = [['#E8402A', 1, 0], ['#FF8A2A', 0.78, 3], ['#FFD43B', 0.55, 7], ['#FFF6D0', 0.3, 11]];
  for (const [col, sc, off] of layers) {
    const n = 6;
    for (let i = 0; i < n; i++) {
      const u = (i + 0.5) / n - 0.5, fl = Math.sin(t * 9 + i * 1.9 + off) * 0.5 + 0.5, fh = h * sc * (0.55 + rnd(i + off) * 0.35 + fl * 0.18) * (1 - Math.abs(u) * 0.9);
      const bx = x + u * w * 0.9 * sc, sw = Math.sin(t * 6 + i * 2.3 + off) * w * 0.05, bw = w / n * 0.9 * sc;
      ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(bx - bw, y);
      ctx.bezierCurveTo(bx - bw * 1.1, y - fh * 0.4, bx + sw - bw * 0.2, y - fh * 0.7, bx + sw * 1.8, y - fh);
      ctx.bezierCurveTo(bx + sw + bw * 0.5, y - fh * 0.65, bx + bw * 1.15, y - fh * 0.35, bx + bw, y); ctx.closePath(); ctx.fill();
    }
  }
  ctx.restore();
}
/** shards flying outward from (x, y); u 0..1 is the burst progress */
export function shards(x, y, u, col = '#FFE08A', n = 16, r = 520) {
  if (u <= 0 || u >= 1) return;
  ctx.save(); ctx.globalAlpha = 1 - u;
  for (let i = 0; i < n; i++) {
    const an = rnd(i) * TAU, d = r * (0.25 + rnd(i + 5) * 0.75) * (1 - Math.pow(1 - u, 3)), sz = 22 + rnd(i + 9) * 30, rot = rnd(i + 2) * TAU + u * 6;
    ctx.save(); ctx.translate(x + Math.cos(an) * d, y + Math.sin(an) * d); ctx.rotate(rot); ctx.fillStyle = i % 3 ? col : '#FFFFFF';
    ctx.beginPath(); ctx.moveTo(0, -sz); ctx.lineTo(sz * 0.45, sz * 0.5); ctx.lineTo(-sz * 0.3, sz * 0.7); ctx.closePath(); ctx.fill(); ctx.restore();
  }
  ctx.restore();
}
/** glowing outlined text (verses, "x2"): halo in col, white-hot core */
export function glowText(text, x, y, size, col = '#FFE08A', sc = 1, rot = 0) {
  if (sc <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = `900 ${size}px Inter`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round';
  ctx.shadowColor = col; ctx.shadowBlur = size * 0.5; ctx.lineWidth = size * 0.2; ctx.strokeStyle = C.ink; ctx.strokeText(text, 0, 0);
  ctx.fillStyle = col; ctx.fillText(text, 0, 0); ctx.shadowBlur = size * 0.2; ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.55; ctx.fillText(text, 0, 0);
  ctx.restore();
}
/** horizontal speed streaks across the frame (dir 1 = flying right) */
export function streaks(t, dir = 1, a = 0.5, col = '#FFFFFF', n = 9) {
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const y = 200 + rnd(i) * 1000, len = 160 + rnd(i + 3) * 260, x = (((t * (1500 + rnd(i + 8) * 900) * dir + rnd(i + 5) * 1600) % 1800) + 1800) % 1800 - 360; ctx.lineWidth = 4 + rnd(i + 6) * 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - len * dir, y); ctx.stroke(); }
  ctx.restore();
}
let _sil = null;
/** draw whatever `fn` draws as a flat one-colour silhouette (a = opacity). Works inside the camera transform. */
export function silhouette(fn, col = '#0B0612', a = 1) {
  if (a <= 0) return;
  const main = ctx;
  if (!_sil) { _sil = document.createElement('canvas'); _sil.width = 1700; _sil.height = 2500; }
  const g = _sil.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, 1700, 2500); g.globalAlpha = 1; g.translate(300, 300);
  setCtx(g); try { fn(); } finally { setCtx(main); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'source-atop'; g.fillStyle = col; g.fillRect(0, 0, 1700, 2500); g.globalCompositeOperation = 'source-over';
  main.save(); main.globalAlpha = a; main.drawImage(_sil, -300, -300); main.restore();
}
export { bigText };
