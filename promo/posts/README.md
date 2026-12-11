# Feed posts (non-reel)

Image posts for the Instagram feed (1080x1350, 4:5, single or carousel) and YouTube community posts (same PNG; quiz pairs with a native YT poll).
Same look as reel cover style B: scene from `src/kit/places.js`, cast from `src/kit/characters.js`, RAMAYAN RETOLD pill, @ramayan.retold.

- Designs: `posts.js` (one function per slide; `POSTS` maps post id → slides). Page: `post.html`.
- Render: `NODE_PATH=$(npm root -g) node tools/posts.mjs [id,...]` → `out/<id>.png` (carousel: `<id>-1.png`, `-2.png` ...).
- Captions: `CAPTIONS.md`. Copies for Pankaj: project files `reels/posts/`.
- Status 2026-12-11: 5 SAMPLES only, nothing posted. Pankaj picks which styles to keep.
- Hooks follow the EP4 pattern: a concrete secret or power, never a vague teaser. Stick to Valmiki's text.

## Posting (learned 2026-12-11)
- **Instagram**: same Chrome JS trick as reels (tools/ig-web), Browser 2. The github.com popup fetches `promo/posts/out/<file>.png` (several files = carousel, sent as one array), IG tab sets them on `input[type=file]`.
  Then Select Crop > **4:5**, Next, Next, paste caption (ClipboardEvent), 2nd `[role=switch]` = Schedule, date via calendar (JS clicks), time via real clicks + ArrowUp/Down on the spinbuttons (Browser 2 shows Buenos Aires time: 5 PM IST = 8:30 AM). Verify at instagram.com/scheduled_content/.
- **YouTube community posts** (channel page > Posts, Browser 1): composer has Image, Image poll, Text poll, Quiz, Video, and a Scheduled tab.
  Setting an image by JS did NOT work (DataTransfer on the file inputs, drop, paste all ignored); the Image button opens a native file picker. raw.githubusercontent.com fetch from youtube.com works (status 200).
- **YouTube (works, 2026-12-11)**: Pankaj chose text posts + native Quiz posts (no images) for YT. Flow on the channel Posts tab: click the composer, type with real keystrokes
  (JS insertText is ignored), Action menu (arrow next to Post) > "Schedule post", date dropdown + day cell and time list item ("8:30 AM", local GMT-3 = 5 PM IST) accept JS clicks, then the "Schedule" button.
  Quiz: Quiz button, question, answers (Answer 1 is marked correct by default; click another answer's check circle to change), optional explanation. Verify in the Scheduled tab.
