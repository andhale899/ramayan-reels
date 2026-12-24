// Captions: 1-3 words, Inter Black, white with a thick ink outline, ONE yellow word, centre lower third.
// Each script line has "caps": "WHAT IF *YOU | SWALLOW *GUM?"  ("|" = next caption, "*" = the yellow word).
// Without "caps", the line is chunked automatically (2-3 words, the longest word goes yellow).
// A chunk appears 0.05 s before its first word and stays until the next chunk (or shortly after the line ends).
import { ctx, C, W, WIDE, clamp, lerp, seg, eob, hitsFace } from './lib.js';
import { T, lineWords } from './timing.js';

export const CAP = WIDE ? { y: 1008, size: 58, maxW: 1500 } : { y: 1380, size: 92, maxW: 860 };
let caps = [];

function wideChunks(text) {   // horizontal: subtitle phrases, broken at punctuation, at most 6 words, the longest word yellow
  const out = [];
  for (const ph of text.toUpperCase().match(/[^,.?!\u0964]+[,.?!\u0964]*/g) || []) {
    const ws = ph.trim().split(/\s+/).filter(Boolean), n = Math.ceil(ws.length / 6), k = Math.ceil(ws.length / n);
    if (ws.length === 1 && out.length && out[out.length - 1].length < 4) { out[out.length - 1].push(ws[0]); continue; }
    for (let i = 0; i < ws.length; i += k) out.push(ws.slice(i, i + k));
  }
  return out.map((c) => { const k = c.reduce((b, w, j) => (w.length > c[b].length ? j : b), 0); return c.map((w, j) => (j === k && c.length > 1 ? '*' + w : w)).join(' '); });
}
function autoChunks(text) {
  if (WIDE) return wideChunks(text);
  const ws = text.toUpperCase().split(/\s+/).filter(Boolean), out = [];
  for (let i = 0; i < ws.length;) { const n = ws.length - i === 4 ? 2 : Math.min(3, ws.length - i); out.push(ws.slice(i, i + n)); i += n; }
  return out.map((c) => { const k = c.reduce((b, w, j) => (w.replace(/[^\p{L}\p{M}]/gu, '').length > c[b].replace(/[^\p{L}\p{M}]/gu, '').length ? j : b), 0); return c.map((w, j) => (j === k ? '*' + w : w)).join(' '); });
}

export function buildCaptions(script) {
  caps = [];
  script.lines.forEach((ln, i) => {
    const chunks = (ln.caps ? ln.caps.split('|') : autoChunks(ln.text)).map((s) => s.trim()).filter(Boolean);
    const ws = lineWords(i); if (!ws.length) return;
    const counts = chunks.map((c) => c.split(/\s+/).length), N = counts.reduce((a, b) => a + b, 0);
    const nm = (w) => String(w).toLowerCase().replace(/[^\p{L}\p{M}\p{N}']+/gu, '');
    let acc = 0, from = 0;
    chunks.forEach((c, j) => {
      // find the chunk's first word in the spoken line (from where the last chunk started); else place it by word count
      const first = nm(c.split(/\s+/)[0]);
      let idx = j === 0 ? 0 : ws.findIndex((w, k) => k > from && first && (nm(w.w) === first || (first.length > 2 && nm(w.w).startsWith(first))));
      if (idx < 0) idx = Math.max(from + (j ? 1 : 0), Math.min(ws.length - 1, Math.round(acc * ws.length / N)));
      acc += counts[j]; from = idx;
      caps.push({ line: i, s: ws[idx].s - 0.05, words: c.split(/\s+/).map((w) => ({ txt: w.replace('*', ''), hi: w.startsWith('*') })) });
    });
  });
  caps.forEach((c, k) => {
    const next = caps[k + 1], lineEnd = T.lines[c.line].end;
    c.e = next ? (next.s - lineEnd > 0.7 && next.line !== c.line ? lineEnd + 0.35 : next.s) : WIDE ? lineEnd + 0.4 : T.dur;
  });
  return caps;
}
export const captionList = () => caps;

export function drawCaption(t) {
  const c = caps.find((c) => t >= c.s && t < c.e); if (!c) return;
  const lt = t - c.s, size = CAP.size;
  ctx.font = `900 ${size}px Inter`; ctx.letterSpacing = '-2px';
  const sp = size * 0.26;
  c.words.forEach((w) => (w.w = ctx.measureText(w.txt).width));
  const width = (ws) => ws.reduce((a, w) => a + w.w, 0) + sp * (ws.length - 1);
  let lines = [c.words];
  if (width(c.words) > CAP.maxW && c.words.length > 1) {
    let best = null;
    for (let i = 1; i < c.words.length; i++) { const a = c.words.slice(0, i), b = c.words.slice(i), m = Math.max(width(a), width(b)); if (!best || m < best.m) best = { m, l: [a, b] }; }
    lines = best.l;
  }
  const fit = Math.min(1, CAP.maxW / Math.max(...lines.map(width)));
  const sc = (lt < 0.2 ? lerp(0.65, 1, eob(seg(lt, 0, 0.2))) : 1) * fit;
  // keep faces clear: if the caption band would cover a face, use the first free spot (low, then high)
  const bw = Math.max(...lines.map(width)) * fit, bh = lines.length * size * fit;
  if (c.y == null) c.y = WIDE ? CAP.y : [CAP.y, 1640, 1140, 1760].find((y) => !hitsFace(540 - bw / 2, y - bh / 2, 540 + bw / 2, y + bh / 2)) ?? CAP.y;
  ctx.save(); ctx.translate(W / 2, c.y); ctx.scale(sc, sc);
  ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.lineJoin = 'round';
  const lh = size, y0 = -(lines.length - 1) * lh / 2;
  lines.forEach((ln, li) => {
    let x = -width(ln) / 2; const y = y0 + li * lh;
    for (const w of ln) {
      ctx.lineWidth = WIDE ? 18.5 : 30; ctx.strokeStyle = C.ink; ctx.strokeText(w.txt, x, y + (WIDE ? 6 : 10)); ctx.strokeText(w.txt, x, y);
      ctx.fillStyle = w.hi ? C.yellow : C.white; ctx.fillText(w.txt, x, y); x += w.w + sp;
    }
  });
  ctx.letterSpacing = '0px'; ctx.restore();
}
