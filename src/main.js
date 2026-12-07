// Boot: fonts → script + timing → captions → shots. Then draw(t) renders film time t (pure function of t).
// window.OP is the API tools/capture.mjs drives: ready, bootError, duration(), draw(t), frame(t, q), cues(), shots().
import { W, H, setCtx, ctx, clamp, eo, eio, FACES, hitsFace } from './core/lib.js';
import { T, loadTiming } from './core/timing.js';
import { buildCaptions, drawCaption, captionList } from './core/captions.js';
import { drawBrand } from './kit/brand.js';

const cv = document.getElementById('cv');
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

function draw(tf) {
  let t = tf, cutLt = null;
  if (RC.on) { tf = clamp(tf, 0, RC.dur - 1e-4); const m = srcTime(tf); t = m.t; cutLt = m.cut; }
  t = clamp(t, 0, T.dur - 1e-4);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.letterSpacing = '0px'; FACES.length = 0;
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const S = OP._shots; let i = S.length - 1; while (i > 0 && S[i].at > t) i--;
  const sh = S[i], end = i < S.length - 1 ? S[i + 1].at : T.dur, d = end - sh.at, lt = t - sh.at;
  // camera per shot: punch (cut punch-in, default 0.13) · zoom (push over the shot) · pan [dx0, dy0, dx1, dy1] (px, eased)
  // · shake(lt) -> px amplitude. Presets in shots via cam types: calm = small punch + slow pan, reveal = big punch + shake.
  let punch = 1 + (sh.punch ?? 0.13) * (1 - eo(clamp(lt / 0.32)));
  if (RC.on) {
    const segLt = Math.min(lt, cutLt), beat = Math.floor(lt / 1.6);   // a cut in the re-cut also gets a punch
    if (segLt < lt && segLt < 0.32) punch = 1 + 0.13 * (1 - eo(clamp(segLt / 0.32)));
    else if (beat > 0) punch *= [1, 1.09, 1.03, 1.12][beat % 4] * (1 + 0.05 * (1 - eo(clamp((lt - beat * 1.6) / 0.25))));
  }
  const e = eio(clamp(lt / d)), drift = 1 + (sh.zoom ?? 0.06) * e;
  const [cx, cy] = sh.cam || [540, 900];
  const pn = sh.pan || [0, 0, 0, 0], px = pn[0] + (pn[2] - pn[0]) * e, py = pn[1] + (pn[3] - pn[1]) * e;
  const sa = sh.shake ? sh.shake(lt) : 0, sx = sa * Math.sin(t * 53) * Math.cos(t * 31), sy = sa * Math.sin(t * 47 + 1);
  ctx.save(); ctx.translate(cx - px + sx, cy - py + sy); ctx.scale(punch * drift, punch * drift); ctx.translate(-cx, -cy);
  sh.draw(lt, d, t);
  ctx.restore();
  ctx.globalAlpha = 1; ctx.letterSpacing = '0px';
  const flashLt = RC.on ? Math.min(lt, cutLt) : lt;
  if ((i > 0 || (RC.on && tf > 0.2)) && flashLt < 0.12) { const lt = flashLt; ctx.fillStyle = '#FFFFFF'; ctx.globalAlpha = 0.55 * (1 - lt / 0.12); ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  // fade to black at the end (re-cut: no fade-in, the first frame is the picture)
  const fade = RC.on ? clamp((RC.dur - tf) / 0.35) : Math.min(clamp(t / 0.25), clamp((T.dur - t) / 0.35));
  if (fade < 1) { ctx.fillStyle = '#000'; ctx.globalAlpha = 1 - fade; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  if (!(RC.on && OP.script.recut.hookY != null && tf < 2.2)) drawCaption(t);   // a low hook replaces the caption
  if (RC.on) { const asking = RC.askAt != null && tf >= RC.askAt && tf < RC.askAt + 3.6; if (tf > 2.2 && !asking) drawBrand(tf - 2.2, RC.dur, OP.script); drawRecutOverlays(tf); }
  else drawBrand(t, T.dur, OP.script);
}

(async () => {
  try {
    await document.fonts.load('900 100px Inter');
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
