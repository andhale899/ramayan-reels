// YouTube banner for Ramayan Retold at 2560x1440. Text and logo sit inside the
// 1546x423 centre safe area so they show on phones, desktop and TV.
// Reuses the profile-picture badge (assets/brand/profile-picture.js).
function drawYoutubeBanner(c, drawProfilePicture) {
  const W = c.width = 2560, H = c.height = 1440, x = c.getContext('2d');
  const bg = x.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, 1500);
  bg.addColorStop(0, '#4A1E14'); bg.addColorStop(0.55, '#24120F'); bg.addColorStop(1, '#120A0C');
  x.fillStyle = bg; x.fillRect(0, 0, W, H);
  // soft sun rays behind the centre
  x.save(); x.translate(W / 2, H / 2); x.globalAlpha = 0.07; x.fillStyle = '#F2B632';
  for (let i = 0; i < 24; i++) { x.rotate(Math.PI / 12); x.beginPath(); x.moveTo(0, 0); x.lineTo(1600, -70); x.lineTo(1600, 70); x.fill(); }
  x.restore();
  // thin gold lines framing the safe area
  x.strokeStyle = '#F2B632'; x.globalAlpha = 0.5; x.lineWidth = 4;
  [H / 2 - 230, H / 2 + 230].forEach(y => { x.beginPath(); x.moveTo(W / 2 - 900, y); x.lineTo(W / 2 + 900, y); x.stroke(); });
  x.globalAlpha = 1;
  // badge + title, measured and centred so the group fits the 1546px safe width
  const b = drawProfilePicture(document.createElement('canvas'));
  x.textBaseline = 'middle';
  x.font = '900 112px Inter'; x.letterSpacing = '8px';
  const tw = x.measureText('RAMAYAN RETOLD').width;
  const bs = 270, gap = 56, gw = bs + gap + tw, bx = W / 2 - gw / 2, by = H / 2 - bs / 2, tx = bx + bs + gap;
  x.save(); x.beginPath(); x.arc(bx + bs / 2, by + bs / 2, bs / 2, 0, Math.PI * 2); x.clip();
  x.drawImage(b, bx, by, bs, bs); x.restore();
  x.fillStyle = '#F2B632'; x.fillText('RAMAYAN RETOLD', tx, H / 2 - 38);
  x.fillStyle = '#FFF4DC'; x.font = '900 50px Inter'; x.letterSpacing = '3px';
  x.fillText('The epic, one short episode at a time', tx + 4, H / 2 + 68);
  return c;
}
if (typeof module !== 'undefined') module.exports = { drawYoutubeBanner };
