// Run in the github.com popup tab (opened by the RR button). Set FILE first.
const FILE = 'EP05-tataka-v3.mp4';
let res = 'opener:' + !!window.opener;
try {
  const r = await fetch('/andhale899/ramayan-reels/raw/main/videos/' + FILE);
  res += ' status:' + r.status;
  const f = new File([await r.blob()], FILE, { type: 'video/mp4' });
  res += ' size:' + f.size;
  if (window.opener && r.ok) { window.opener.postMessage({ rr: 1, file: f }, 'https://www.instagram.com'); res += ' posted'; }
} catch (e) { res += ' ERR ' + e.message; }
res;
