// Run in the instagram.com tab. Then left_click [50,40] (the red RR button) with the computer tool.
window.__rrFile = null;
window.addEventListener('message', e => {
  if (e.origin === 'https://github.com' && e.data && e.data.rr) {
    window.__rrFile = e.data.file; window.__rrMsg = 'got ' + e.data.file.name + ' ' + e.data.file.size;
  }
});
const b = document.createElement('button');
b.id = 'rrbtn'; b.textContent = 'RR';
b.style.cssText = 'position:fixed;left:0;top:0;width:120px;height:80px;z-index:2147483647;background:red';
b.onclick = () => { window.__rrW = window.open('https://github.com/andhale899/ramayan-reels/tree/main/videos', 'rrhelper'); b.remove(); };
document.body.appendChild(b);
'listener + button ready';
