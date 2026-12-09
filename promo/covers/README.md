# Episode covers (thumbnails)

Pankaj picked **style A "Comic burst"** and also liked **B "Cinematic"** on 2026-12-09 (both are built; `build B` writes `epNN-B.png`). A: red/saffron sunburst, giant face close-up, tilted 2-4 word title
(one line yellow), red "EP n" sticker, RAMAYAN RETOLD pill. 1080x1920 for the IG reel cover and the YT Shorts frame.
Text and face stay inside the middle 3:4 band (y 240-1680) because the Instagram profile grid crops covers to 3:4.

- Styles: `cover.js` (A comic, B cinematic, C question bar, D big number). Data per episode: `episodes.js`.
- New episode: add an entry to `episodes.js` (words, hi, hero, side, place, accent), then
  `NODE_PATH=$(npm root -g) node tools/covers.mjs build A epNN` → `out/epNN.png` + `out/epNN-grid.jpg` (3:4 crop check).
- Compare styles on one episode: `node tools/covers.mjs options epNN` → `out/epNN-options.jpg`.
- Copies for posting go to the project files folder `reels/thumbnails/EPNN-cover.png`.
