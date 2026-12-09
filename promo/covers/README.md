# Episode covers (thumbnails)

Pankaj chose **style B "Cinematic" for every post** on 2026-12-09 (he liked A "Comic burst" too; it stays as a backup). B = the episode scene, two characters, glowing gold title in the lower third, EPISODE n pill.
(one line yellow), red "EP n" sticker, RAMAYAN RETOLD pill. 1080x1920 for the IG reel cover and the YT Shorts frame.
Text and face stay inside the middle 3:4 band (y 240-1680) because the Instagram profile grid crops covers to 3:4.

- Styles: `cover.js` (A comic, B cinematic, C question bar, D big number). Data per episode: `episodes.js`.
- New episode: add an entry to `episodes.js` (words, hi, hero, side, place, accent), then
  `NODE_PATH=$(npm root -g) node tools/covers.mjs build B epNN` → `out/epNN.png` + `out/epNN-grid.jpg` (3:4 crop check).
- Compare styles on one episode: `node tools/covers.mjs options epNN` → `out/epNN-options.jpg`.
- Copies for posting go to the project files folder `reels/thumbnails/EPNN-cover.png`.
