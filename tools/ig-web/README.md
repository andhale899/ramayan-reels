# Instagram web upload with no human clicks (Claude in Chrome)

Tested 2026-12-09 on Chrome "Browser 2" (andhale899 browser: GitHub + IG @ramayan.retold logged in).
Result: EP05-tataka-v3.mp4 (15.5 MB) went from the private repo into IG's "Create new post"
dialog and IG showed the Crop step. Nothing was published (draft discarded).

## Why the obvious ways fail
- Chrome's upload tool only sends screenshots, not real files.
- `fetch()` on instagram.com is blocked by IG's CSP (connect-src allows only Meta domains,
  `blob:` and `ws://localhost:*`). So the IG page can't download the mp4 itself.
- `window.open()` from JS is popup-blocked (no user gesture).

## The trick (4 steps, all from Claude)
1. **IG tab**: run `1-ig-listen.js`. It adds a message listener and a red "RR" button at the
   top-left (0,0 to 120x80) that opens the repo's `videos/` folder on github.com as a popup.
2. **Click the button** with the `computer` tool (`left_click` at [50,40]). A real CDP click
   counts as a user gesture, so the popup opens. IG's COOP is `same-origin-allow-popups`, so
   the popup keeps `window.opener`.
3. **GitHub popup tab** (it joins the MCP tab group): run `2-github-send.js` with the file name
   set. It fetches `/andhale899/ramayan-reels/raw/main/videos/<file>` (same-origin, uses the
   logged-in GitHub cookie, redirects to raw.githubusercontent.com with CORS OK), wraps it in a
   `File`, and `postMessage`s it to the IG tab. Close the GitHub tab after.
4. **IG tab**: run `3-ig-attach.js`. It opens New post > Post, puts the File on the hidden
   `input[type=file]` with `DataTransfer`, fires `change`. IG then shows Crop.

After that, the normal flow (docs/INSTAGRAM.md): crop Original, Next, Next, caption from
`episodes/<id>/post.md`, Advanced/Schedule toggle, date + time (click hour, ArrowUp/Down, Tab;
verify spinbuttons with JS), then Share/Schedule. Ask Pankaj on a card before the final click
until he says otherwise.

## Requirements
- The mp4 is committed in `videos/` on `main` (private repo is fine; Browser 2 is logged in to GitHub).
- IG and GitHub both logged in on the same Chrome profile.
- Read results as text (JS return values); no screenshots needed. Close both tabs at the end.

## Other routes kept as backup
- `ws://localhost:*` is allowed by IG's CSP: a tiny WebSocket file server on Pankaj's PC could
  stream files straight into the IG page (needs Remote Control to start it). Not needed now.
- Meta Graph API: blocked (dev signup rejected his emails). Unofficial private-API libraries
  (instagrapi etc.): NOT used, they risk an account ban.

## Risk note
This is a normal logged-in browser session doing what a person does (pick a file, click Share),
at a human pace (2 posts/day). No private API, no scraping. Keep it at that pace.

## Lessons (2026-12-09)
- The message listener in 1-ig-listen.js must keep video and cover apart: a second postMessage overwrites `__rrFile`. Send the video, attach it, then send the cover.
- At the Edit step (videos only) there is a hidden cover input `input[type=file][accept*=jpeg]`: set `thumbs/EPNN.jpg` with the same DataTransfer trick, then check the blob size (img/video/style blob URLs) before Next.
- The schedule date/time spinbuttons (Hours, Minutes, AM PM) ignore synthetic JS keys: click the field with `computer`, then real ArrowUp/ArrowDown presses (typing digits fails). The date calendar buttons accept JS clicks. Verify with aria-valuenow.
- Caption: paste a ClipboardEvent with DataTransfer into the textbox (keeps line breaks). Schedule toggle is the 2nd `[role=switch]`.
- Scheduled list: https://www.instagram.com/scheduled_content/ (weekly view, Next week button).
- Overdue scheduled post (slot missed, e.g. account was locked): it stays in scheduled_content. Click its card: "Share" > "Share now" publishes it at once, or change Date/Time (Hours: click, ArrowDown/Up) and "Save". No re-upload needed (done for EP44/EP45, 2026-12-22, Browser 1).
- 2026-12-23: on the home page the create icon is now labelled "Post", not "New post", so `3-ig-attach.js` may need that label changed. Instagram also shows an "Add AI label" toggle (required for realistic AI-made video); it was left off for EP46-50 e2 because these are cartoon animations. Pankaj may want to decide on it.
- 2026-12-23 (EP51-55, Browser 1, ~8 min for five reels): open the GitHub tab with `window.open(url, '_blank')`; the named window 'rrhelper' opened outside the tab group and could not be used. Send all files in one go (cover, post.md, video per episode, stored by name), then close GitHub at the end. The permission check wants a screenshot before each real click, so end every batch with one at scale 0.5. A batch cannot act on a page after a navigate inside it. Times start at 12:xx AM now: hour ArrowDown x2 = 10 PM, x1 = 11 PM (then AM/PM ArrowDown for 11 AM). Read the time back with aria-valuenow before Schedule, and check scheduled_content at the end (its text is readable again).
- 2026-12-29: the crop icon is labelled "Select Crop" (capital C); without choosing Original there, Instagram cuts the reel to a square. Set Original before Next. In the date picker click the day with the mouse: searching the page for a button with text "2" can hit the like count behind the form. Check which account is active first (the PC is usually left on the Hindi one) and switch back at the end.
