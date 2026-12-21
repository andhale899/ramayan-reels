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

## Hindi channel posts (2026-12-21)
- Data: `posts-data-hi.js` (`lang: 'hi'` = Hindi handle/swipe/comment text, Devanagari font). Render the same way: `node tools/posts.mjs hi1-...`.
- Hindi IG (@ramayan.retold.hindi, Browser 2 = deviceId 5c2480e2) has NO web scheduling, so posts go LIVE. Flow = tools/ig-web/HINDI_LIVE.md with images:
  listener that PUSHES every received file into `window.__rrFiles` (carousel = several sends), popup opened on `promo/posts`, send `promo/posts/out/<file>.png`.
  Create (`svg[aria-label="Post"]`) then set the files ONLY on the dialog input whose accept contains `video/mp4`.
  **Never use the `image/jpeg,image/png` input**: that is the PROFILE PICTURE input and changes the account picture at once (happened 2026-12-21; restored from `assets/brand/profile-picture.png` on that same input).
  Select Crop > 4:5, real click Next (~[972,108]), real click Next (~[1143,107]), paste caption (ClipboardEvent), 1 switch = no schedule, click Share, wait for "Your post has been shared".
- Avoid the reel task's minutes (:55 of odd UTC hours): the same browser posts the Hindi reels then.
- Log: hi1-fact-ravan-boon posted 2026-12-21 ~05:45Z → instagram.com/p/DhMt93ePlvT/. hi2 (quiz), hi3 (carousel) rendered, not posted yet.
- Hindi YT community posts: not done. Browser 2 is not signed in as the Hindi channel; the Hindi channel is under andhale998 (Browser 1). English YT uses text + Quiz posts (no images); same would apply.
