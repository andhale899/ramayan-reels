// Channel branding drawn on every frame: a small logo badge at the top (clear of Instagram's own buttons).
// Name and handle come from script.json "brand" so a rename is one edit.
import { ctx, TAU, WIDE } from '../core/lib.js';

export function logo(x, y, s = 1) {   // round badge: saffron disc, gold ring, bow and arrow
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.arc(0, 0, 50, 0, TAU); ctx.fillStyle = '#E8742C'; ctx.fill();
  ctx.lineWidth = 7; ctx.strokeStyle = '#F2B632'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8, -34); ctx.quadraticCurveTo(26, 0, -8, 34); ctx.lineWidth = 6; ctx.strokeStyle = '#FFF4DC'; ctx.lineCap = 'round'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-8, -34); ctx.lineTo(-8, 34); ctx.lineWidth = 2.5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(28, 0); ctx.lineWidth = 5; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(22, -9); ctx.lineTo(22, 9); ctx.closePath(); ctx.fillStyle = '#FFF4DC'; ctx.fill();
  ctx.restore();
}

export function drawBrand(t, dur, script) {
  const b = (script && script.brand) || { name: 'RAMAYAN RETOLD' };
  if (WIDE) {   // horizontal: a small quiet badge in the top left corner
    ctx.save(); ctx.globalAlpha = Math.min(1, t / 0.6) * 0.75; logo(70, 66, 0.62); ctx.font = '900 24px Inter'; ctx.letterSpacing = '2px'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.strokeStyle = 'rgba(20,10,14,0.7)'; ctx.strokeText(b.name, 114, 68); ctx.fillStyle = '#FFF4DC'; ctx.fillText(b.name, 114, 68); ctx.restore(); ctx.letterSpacing = '0px'; return;
  }
  ctx.save(); ctx.globalAlpha = Math.min(1, t / 0.6) * 0.95;
  ctx.font = '900 34px Inter'; ctx.letterSpacing = '2px';
  const w = ctx.measureText(b.name).width + 110;
  ctx.fillStyle = 'rgba(26,16,20,0.55)'; ctx.beginPath(); ctx.roundRect(540 - w / 2, 92, w, 72, 36); ctx.fill();
  logo(540 - w / 2 + 38, 128, 0.6);
  ctx.fillStyle = '#FFF4DC'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(b.name, 540 - w / 2 + 80, 130);
  ctx.restore(); ctx.letterSpacing = '0px';
}
