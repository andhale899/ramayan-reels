// Instagram profile picture for @ramayan.retold: the reel logo badge (src/kit/brand.js) at 1080x1080.
// Saffron disc, gold ring, bow and arrow. No text so it stays readable at tiny sizes.
function drawProfilePicture(c) {
  const x = c.getContext('2d'), S = c.width = c.height = 1080;
  x.fillStyle = '#1A1014'; x.fillRect(0, 0, S, S);
  x.translate(S / 2, S / 2); x.scale(S / 108, S / 108);
  const g = x.createRadialGradient(-12, -14, 4, 0, 0, 54);
  g.addColorStop(0, '#F59A4A'); g.addColorStop(1, '#C85A1C');
  x.beginPath(); x.arc(0, 0, 54, 0, Math.PI * 2); x.fillStyle = g; x.fill();
  x.beginPath(); x.arc(0, 0, 49, 0, Math.PI * 2); x.lineWidth = 6; x.strokeStyle = '#F2B632'; x.stroke();
  x.strokeStyle = '#FFF4DC'; x.lineCap = 'round';
  x.beginPath(); x.moveTo(-8, -32); x.quadraticCurveTo(26, 0, -8, 32); x.lineWidth = 6; x.stroke();
  x.beginPath(); x.moveTo(-8, -32); x.lineTo(-8, 32); x.lineWidth = 2.5; x.stroke();
  x.beginPath(); x.moveTo(-30, 0); x.lineTo(26, 0); x.lineWidth = 5; x.stroke();
  x.beginPath(); x.moveTo(34, 0); x.lineTo(21, -9); x.lineTo(21, 9); x.closePath(); x.fillStyle = '#FFF4DC'; x.fill();
  x.beginPath(); x.moveTo(-30, 0); x.lineTo(-36, -6); x.moveTo(-30, 0); x.lineTo(-36, 6); x.lineWidth = 3; x.stroke();
  return c;
}
if (typeof module !== 'undefined') module.exports = { drawProfilePicture };
