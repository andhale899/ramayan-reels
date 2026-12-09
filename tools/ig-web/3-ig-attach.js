// Run in the instagram.com tab after 2-github-send.js says "posted".
const wait = ms => new Promise(r => setTimeout(r, ms));
if (!window.__rrFile) throw new Error('no file received yet');
const s = document.querySelector('svg[aria-label="New post"]');
(s.closest('a,[role=link],[role=button]') || s).click(); await wait(1500);
if (!document.querySelector('input[type=file]')) {
  const post = [...document.querySelectorAll('a,[role=link],[role=button],span')].find(e => e.textContent.trim() === 'Post');
  if (post) (post.closest('a,[role=link],[role=button]') || post).click();
  await wait(1500);
}
const inp = document.querySelector('input[type=file]');
const dt = new DataTransfer(); dt.items.add(window.__rrFile);
inp.files = dt.files; inp.dispatchEvent(new Event('change', { bubbles: true }));
await wait(6000);
document.querySelector('[role=dialog]').innerText.slice(0, 200); // expect "Crop ... Next"
