// Boot: fonts → script + timing → captions → shots. Then draw(t) renders film time t (pure function of t).
// window.OP is the API tools/capture.mjs drives: ready, bootError, duration(), draw(t), frame(t, q), cues(), shots().
import { W, H, WIDE, RS, setCtx, ctx, clamp, eo, eio, FACES, hitsFace } from './core/lib.js';
import { T, loadTiming } from './core/timing.js';
import { buildCaptions, drawCaption, captionList } from './core/captions.js';
import { drawBrand } from './kit/brand.js';

const cv = document.getElementById('cv');
cv.width = Math.round(W * RS); cv.height = Math.round(H * RS);
setCtx(cv.getContext('2d'));
const OP = (window.OP = { ready: false });

// Re-cut (tools/recut.py): film time tf plays the kept segments of the original timeline back to back.
const RC = { on: false, segs: [], dur: 0 };
function srcTime(tf) {
  let acc = 0;
  for (const [a, b] of RC.segs) { if (tf < acc + (b - a)) return { t: a + (tf - acc), cut: tf - acc }; acc += b - a; }
  const [a, b] = RC.segs[RC.segs.length - 1]; return { t: b - 1e-4, cut: b - a };
}
function richText(str, y, size, maxW) {   // "A *YELLOW | SECOND LINE" -> centred lines, ink outline
  const rows = str.split('|').map((r) => r.trim().split(/\s+/));
  ctx.font = `900 ${size}px Inter`; ctx.letterSpacing = '-2px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
  const sp = size * 0.26;
  rows.forEach((ws, r) => {
    const parts = ws.map((w) => ({ txt: w.replace('*', ''), hi: w.startsWith('*') })); parts.forEach((p) => (p.w = ctx.measureText(p.txt).width));
    const tw = parts.reduce((a, p) => a + p.w, 0) + sp * (parts.length - 1), k = Math.min(1, maxW / tw);
    ctx.save(); ctx.translate(540, y + r * size * 1.08); ctx.scale(k, k); let x = -tw / 2;
    for (const p of parts) { ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#140A0C'; ctx.strokeText(p.txt, x, 0); ctx.fillStyle = p.hi ? '#FFD23F' : '#FFFFFF'; ctx.fillText(p.txt, x, 0); x += p.w + sp; }
    ctx.restore();
  });
  ctx.letterSpacing = '0px';
}
function drawRecutOverlays(tf) {
  const rc = OP.script.recut;
  if (rc.hook && tf < 2.2) {   // big hook text from the very first frame
    const out = clamp((tf - 1.9) / 0.3); ctx.save(); ctx.globalAlpha = 1 - out;
    const dy = rc.hookY ?? 0;   // shift the hook band down when it would cover a face (e.g. 1380)
    ctx.fillStyle = 'rgba(10,6,8,0.45)'; ctx.fillRect(0, 150 + dy, 1080, 420);
    richText(rc.hook, 290 + dy - (rc.hook.split('|').length - 1) * 50, 112, 980); ctx.restore();
  }
  if (rc.ask && RC.askAt != null && tf >= RC.askAt && tf < RC.askAt + 3.6) {   // comment question on screen
    const lt = tf - RC.askAt, k = eo(clamp(lt / 0.25)) * (1 - clamp((lt - 3.3) / 0.3));
    if (RC.askY == null) RC.askY = [0, 1290, -60, 1420].find((dy) => !hitsFace(70, 200 + dy, 1010, 450 + dy)) ?? 0;
    ctx.save(); ctx.globalAlpha = k; ctx.translate(0, RC.askY + (1 - k) * -40);
    ctx.fillStyle = 'rgba(20,10,14,0.72)'; ctx.beginPath(); ctx.roundRect(70, 200, 940, 250, 40); ctx.fill();
    ctx.lineWidth = 6; ctx.strokeStyle = '#FFD23F'; ctx.stroke();
    ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = '#FFD23F'; ctx.fillText('COMMENT BELOW', 540, 245);
    richText(rc.ask, 335 - (rc.ask.split('|').length - 1) * 34, 68, 880); ctx.restore();
  }
}

function scene(t, tf, cutLt) {   // draw the shot at time t with its own camera; returns { i, lt }
  const S = OP._shots; let i = S.length - 1; while (i > 0 && S[i].at > t) i--;
  const sh = S[i], end = i < S.length - 1 ? S[i + 1].at : T.dur, d = end - sh.at, lt = t - sh.at;
  // camera per shot: punch (cut punch-in, default 0.13) · zoom (push over the shot) · pan [dx0, dy0, dx1, dy1] (px, eased)
  // · shake(lt) -> px amplitude. Presets in shots via cam types: calm = small punch + slow pan, reveal = big punch + shake.
  let punch = 1 + (sh.punch ?? (WIDE ? 0 : 0.13)) * (1 - eo(clamp(lt / 0.32)));
  if (RC.on) {
    const segLt = Math.min(lt, cutLt), beat = Math.floor(lt / 1.6);   // a cut in the re-cut also gets a punch
    if (segLt < lt && segLt < 0.32) punch = 1 + 0.13 * (1 - eo(clamp(segLt / 0.32)));
    else if (beat > 0) punch *= [1, 1.09, 1.03, 1.12][beat % 4] * (1 + 0.05 * (1 - eo(clamp((lt - beat * 1.6) / 0.25))));
  }
  const e = eio(clamp(lt / d)), drift = 1 + (sh.zoom ?? 0.06) * e;
  const [cx, cy] = sh.cam || (WIDE ? [960, 520] : [540, 900]);
  const pn = sh.pan || [0, 0, 0, 0], px = pn[0] + (pn[2] - pn[0]) * e, py = pn[1] + (pn[3] - pn[1]) * e;
  const sa = sh.shake ? sh.shake(lt) : 0, sx = sa * Math.sin(t * 53) * Math.cos(t * 31), sy = sa * Math.sin(t * 47 + 1);
  ctx.save(); ctx.translate(cx - px + sx, cy - py + sy); ctx.scale(punch * drift, punch * drift); ctx.translate(-cx, -cy);
  sh.draw(lt, d, t);
  ctx.restore();
  return { i, lt };
}

// Opening v2 + ending v2 (2026-12-11 reach test, docs/REACH_DIAGNOSIS.md). Only when script.json has "opening".
// Opening (0 s to the end of line 0, max 2.6 s): frame 1 is a moving close-up of the biggest face (fast push-in + shake),
// a hard re-frame at ~1 s, ONE big hook text block (no bottom caption, no brand). Ending (from the last line):
// the scene dims, a "next" tease + FOLLOW button + share nudge, and the last 0.5 s dissolve into frame 1 so the reel loops.
//   "opening": { "hook": "TEXT *YELLOW | LINE 2", "next": "NEXT: ...", "share": "SEND THIS TO ..." }
const OPEN = {
  until: 0, cut: 1.0, faces: {}, endAt: Infinity,
  on(tf) { return OP.script.opening && !RC.on && tf < this.until; },
  ending(t) { return OP.script.opening && !RC.on && t >= this.endAt; },
};
function bigFace(skip) {
  const fs = FACES.filter((f) => f !== skip).sort((a, b) => b.r - a.r);
  return fs[0] ? { x: fs[0].x, y: fs[0].y, r: fs[0].r } : null;
}
function drawOpening(t, tf) {
  const ph = tf < OPEN.cut ? 0 : 1;
  if (!OPEN.faces[ph]) {   // probe once per phase (fixed time, so every frame of the phase uses the same framing)
    const pt = ph ? OPEN.cut + 0.05 : 0.05;
    FACES.length = 0; scene(pt, pt, pt); const a = bigFace();
    OPEN.faces[ph] = (ph && OPEN.faces[0] && a && Math.hypot(a.x - OPEN.faces[0].x, a.y - OPEN.faces[0].y) < 40 && bigFace(FACES.find((f) => f.x === a.x))) || a || { x: 540, y: 820, r: 120 };
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  }
  const f = OPEN.faces[ph], lt = ph ? tf - OPEN.cut : tf;
  // zoom so the face fills ~40% of the width in phase 0, ~28% in phase 1; always cover the frame
  const want = ph ? 300 : 430, s = clamp(want / (2 * f.r), 1.25, 2.6) * (ph ? 1 + 0.05 * lt : (1.18 - 0.18 * eo(clamp(lt / 0.35))) * (1 + 0.04 * lt));
  const ty = 700;
  const fx = clamp(f.x, 540 / s, W - 540 / s), fy = clamp(f.y, ty / s, H - (H - ty) / s);
  const amp = ph ? 6 * (1 - clamp(lt / 0.3)) : 18 * (1 - clamp(lt / 0.45)), sx = amp * Math.sin(t * 61), sy = amp * Math.cos(t * 47);
  ctx.save(); ctx.translate(540 + sx, ty + sy); ctx.scale(s, s); ctx.translate(-fx, -fy);
  const r = scene(t, tf, tf); ctx.restore(); return r;
}
function drawOpeningText(tf) {
  const op = OP.script.opening; let hook = op.hook || (T.lines[0] && OP.script.lines[0].caps) || '';
  if (!hook.includes('|')) { const w = hook.split(/\s+/); if (w.length > 3) { const h = Math.ceil(w.length / 2); hook = w.slice(0, h).join(' ') + ' | ' + w.slice(h).join(' '); } }
  const n = hook.split('|').length, pop = tf < 0.18 ? 0.8 + 0.2 * eo(tf / 0.18) : 1, out = 1 - clamp((tf - (OPEN.until - 0.15)) / 0.15);
  let y = 1300; if (hitsFace(0, y - 150, W, y + n * 130)) y = 330;
  ctx.save(); ctx.globalAlpha = out; ctx.translate(540, y); ctx.scale(pop, pop); ctx.translate(-540, -y);
  richText(hook, y - (n - 1) * 65, 132, 1000); ctx.restore();
}
function drawEnding(t, dur) {
  const op = OP.script.opening, lt = t - OPEN.endAt, k = eo(clamp(lt / 0.6));
  ctx.fillStyle = `rgba(8,4,6,${0.62 * k})`; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = k; ctx.translate(0, (1 - k) * 30);
  if (op.next) richText(op.next, 700 - (op.next.split('|').length - 1) * 50, 96, 960);
  const bk = eo(clamp((lt - 0.5) / 0.4)), pulse = 1 + 0.045 * Math.sin(Math.max(0, lt - 0.9) * 5.5);
  ctx.globalAlpha = k * bk; ctx.translate(540, 1300); ctx.scale(pulse, pulse);
  ctx.fillStyle = '#FFD23F'; ctx.beginPath(); ctx.roundRect(-250, -62, 500, 124, 62); ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = '#140A0C'; ctx.stroke();
  ctx.font = '900 64px Inter'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#140A0C'; ctx.fillText('+ FOLLOW', 0, 4);
  ctx.setTransform(1, 0, 0, 1, 0, (1 - k) * 30);
  ctx.font = '700 46px Inter'; ctx.fillStyle = '#FFF4DC'; ctx.fillText((OP.script.brand || {}).handle || '@ramayan.retold', 540, 1420);
  const sk = clamp((lt - 1.2) / 0.5); ctx.globalAlpha = k * sk;
  if (op.share !== '') richText(op.share || 'SEND THIS TO A | *RAMAYAN LOVER', 1590, 64, 900);
  ctx.restore();
  const lp = clamp((t - (dur - 0.5)) / 0.5);   // dissolve into frame 1 for a seamless loop
  if (lp > 0) {
    const cv2 = OPEN.first || (OPEN.first = (() => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; })());
    if (!OPEN.firstDone) { const keep = ctx.getImageData(0, 0, W, H); ctx.setTransform(1, 0, 0, 1, 0, 0); FACES.length = 0; drawOpening(0, 0); drawOpeningText(0); cv2.getContext('2d').drawImage(cv, 0, 0); ctx.putImageData(keep, 0, 0); OPEN.firstDone = true; }
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = eio(lp); ctx.drawImage(cv2, 0, 0); ctx.globalAlpha = 1;
  }
}

// Horizontal videos: calm cuts (no white flash unless the shot asks: flash 0..1) and optional dissolves (shot "mix": seconds).
let mixCv = null;
function drawWide(t) {
  const S = OP._shots; let i = S.length - 1; while (i > 0 && S[i].at > t) i--;
  const sh = S[i], lt = t - sh.at, m = i > 0 && sh.mix ? clamp(lt / sh.mix) : 1;
  if (m < 1) {   // hold the last picture of the shot before, fade it out over the new one
    if (!mixCv) { mixCv = document.createElement('canvas'); mixCv.width = cv.width; mixCv.height = cv.height; }
    if (mixCv.dataset.i !== String(i)) { scene(sh.at - 1e-3, sh.at - 1e-3, null); mixCv.getContext('2d').drawImage(cv, 0, 0); mixCv.dataset.i = String(i); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); FACES.length = 0; }
  }
  scene(t, t, null);
  ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  if (m < 1) { ctx.globalAlpha = 1 - eio(m); ctx.drawImage(mixCv, 0, 0, W, H); ctx.globalAlpha = 1; }
  if (sh.flash && lt < 0.2) { ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = sh.flash * (1 - lt / 0.2); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  const fade = Math.min(OP.script.no_fadein ? 1 : clamp(t / 0.25), clamp((T.dur - t) / 0.6));
  if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  drawCaption(t); drawBrand(t, T.dur, OP.script);
}

function draw(tf) {
  let t = tf, cutLt = null;
  if (RC.on) { tf = clamp(tf, 0, RC.dur - 1e-4); const m = srcTime(tf); t = m.t; cutLt = m.cut; }
  t = clamp(t, 0, T.dur - 1e-4);
  ctx.setTransform(RS, 0, 0, RS, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px'; FACES.length = 0;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  if (WIDE) { drawWide(t); return; }
  let i, lt;
  if (OPEN.on(tf)) ({ i, lt } = drawOpening(t, tf));
  else ({ i, lt } = scene(t, tf, cutLt));
  ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  const flashLt = RC.on ? Math.min(lt, cutLt) : lt;
  const opening = OPEN.on(tf), opCut = OP.script.opening && !RC.on && tf >= OPEN.cut && tf < OPEN.cut + 0.1;
  if (((i > 0 || (RC.on && tf > 0.2)) && flashLt < 0.12 && !opening) || opCut) { const lt = opCut ? tf - OPEN.cut : flashLt; ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.55 * (1 - lt / 0.12); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (OP.script.opening && !RC.on) {   // opening v2: no fade-in, hook replaces caption + brand; ending v2 replaces the black fade
    if (opening) { drawOpeningText(tf); return; }
    if (OPEN.ending(t)) { drawEnding(t, T.dur); return; }
    drawCaption(t); drawBrand(t - OPEN.until, T.dur, OP.script); return;
  }
  // fade to black at the end (re-cut: no fade-in, the first frame is the picture)
  const fade = RC.on ? clamp((RC.dur - tf) / 0.35) : Math.min(OP.script.no_fadein ? 1 : clamp(t / 0.25), clamp((T.dur - t) / 0.35));   // no_fadein: frame 0 is the picture (famous-moment lane)
  if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (!(RC.on && OP.script.recut.hookY != null && tf < 2.2)) drawCaption(t);   // a low hook replaces the caption
  if (RC.on) { const asking = RC.askAt != null && tf >= RC.askAt && tf < RC.askAt + 3.6; if (tf > 2.2 && !asking) drawBrand(tf - 2.2, RC.dur, OP.script); drawRecutOverlays(tf); }
  else drawBrand(t, T.dur, OP.script);
}

(async () => {
  try {
    await document.fonts.load('900 100px Inter'); await document.fonts.load('900 100px Inter', 'अ');   // Devanagari face (Hindi)
    const EP = 'episodes/' + (new URLSearchParams(location.search).get('ep') || 'ep00-test') + '/';
    const script = await (await fetch(EP + 'script.json', { cache: 'no-store' })).json();
    await loadTiming(EP);
    const { buildShots } = await import('../' + EP + 'shots.js');
    buildCaptions(script);
    const { shots, cues } = buildShots();
    shots.sort((a, b) => a.at - b.at);
    OP._shots = shots; OP.script = script;
    if (script.recut && !new URLSearchParams(location.search).has('orig')) {
      const r = await fetch(EP + 'data/recut.json', { cache: 'no-store' });
      if (!r.ok) throw new Error('script has "recut": run tools/recut.py first');
      const j = await r.json(); Object.assign(RC, { on: true, segs: j.segments, dur: j.duration, askAt: null });
      let acc = 0; for (const [a, b] of j.segments) { if (j.askAt >= a && j.askAt < b) RC.askAt = acc + (j.askAt - a); acc += b - a; }
    }
    if (script.opening) { const l0 = T.lines[0]; OPEN.until = Math.min(2.6, Math.max(1.6, l0 ? l0.end + 0.05 : 2)); OPEN.cut = Math.min(1.0, OPEN.until / 2); OPEN.endAt = T.lines[T.lines.length - 1].start; }
    OP.duration = () => (RC.on ? RC.dur : T.dur);
    OP.draw = draw;
    OP.frame = (t, q = 0.92) => { draw(t); return cv.toDataURL('image/jpeg', q); };
    OP.shots = () => shots.map((s, i) => ({ id: s.id, at: +s.at.toFixed(3), end: +(i < shots.length - 1 ? shots[i + 1].at : T.dur).toFixed(3), note: s.note || '' }));
    OP.captions = () => captionList().map((c) => ({ s: +c.s.toFixed(3), e: +c.e.toFixed(3), text: c.words.map((w) => (w.hi ? '*' : '') + w.txt).join(' ') }));
    OP.cues = () => cues.slice().sort((a, b) => a.t - b.t);
    OP.ready = true;
    // preview mode (not capture): play in real time, ?t=12.3 to hold a frame
    const q = new URLSearchParams(location.search);
    if (!q.has('capture')) {
      if (q.has('t')) draw(+q.get('t'));
      else {
        const audio = new Audio(EP + 'data/mix.wav'); let t0 = null;
        const btn = document.getElementById('play'); btn.hidden = false;
        btn.onclick = () => { btn.hidden = true; t0 = performance.now(); audio.currentTime = 0; audio.play().catch(() => {}); };
        const loop = (now) => { const t = t0 == null ? 0 : (now - t0) / 1000; draw(t0 == null ? 0 : t); if (t0 != null && t > T.dur) { t0 = null; btn.hidden = false; } requestAnimationFrame(loop); };
        requestAnimationFrame(loop);
      }
    }
  } catch (e) { OP.bootError = String(e && e.stack || e); console.error(e); }
})();
