# Feed posts (non-reel)

Image posts for the Instagram feed (1080x1350, 4:5, single or carousel) and YouTube community posts (same PNG; quiz pairs with a native YT poll).
Same look as reel cover style B: scene from `src/kit/places.js`, cast from `src/kit/characters.js`, RAMAYAN RETOLD pill, @ramayan.retold.

- Designs: `posts.js` (one function per slide; `POSTS` maps post id → slides). Page: `post.html`.
- Render: `NODE_PATH=$(npm root -g) node tools/posts.mjs [id,...]` → `out/<id>.png` (carousel: `<id>-1.png`, `-2.png` ...).
- Captions: `CAPTIONS.md`. Copies for Pankaj: project files `reels/posts/`.
- Status 2026-12-11: 5 SAMPLES only, nothing posted. Pankaj picks which styles to keep.
- Hooks follow the EP4 pattern: a concrete secret or power, never a vague teaser. Stick to Valmiki's text.
