# Hindi Instagram: post the next IMAGE post LIVE (1 a day)

> **On hold until Dec 26 (UTC).** After the Dec 22 account lock, Pankaj chose (Dec 23) to resume image posts on Dec 26, 1 a day.
> Before Dec 26: skip quietly, post nothing. From Dec 26: post normally and delete this note. Hindi reels stay on hold (HINDI_LIVE.md).
> Both accounts were last logged in on Browser 1 (Dec 23), so if Browser 2 is logged out, check Browser 1. If the lock page shows, stop.

Pankaj (Dec 21): one Hindi image post a day on @ramayan.retold.hindi, all 5 styles mixed. IG web can't schedule on this account, so a daily
scheduled task posts it live at 12:25Z (5:55 PM IST), clear of the reel task (:55 of odd UTC hours, tools/ig-web/HINDI_LIVE.md).

Queue `schedule/posts-hi.json`: next = first entry with no `ig`. Caption = that post's `caption` in `promo/posts/posts-data-hi.js` (JS template:
`${TAGS}` = the TAGS line at the top of that file). Images are already rendered in `promo/posts/out/` on main.

0. If an entry has `igAt` today (UTC) stop (no double post). If the queue is empty: write 7 new posts in posts-data-hi.js (same templates, 
   all 5 styles mixed: fact, character, verse, quiz, 3-slide carousel; topics from Hindi reels already out, Valmiki only, short Hindi text),
   render with `NODE_PATH=$(npm root -g) node tools/posts.mjs id,...`, look at one contact sheet, add them to the queue, PR + merge, then continue.
1. Claude in Chrome, Browser 2 = deviceId 5c2480e2-642d-4988-8690-f70f3e31e327. Open instagram.com/ramayan.retold.hindi/ and check the
   account (an `a[href="/accounts/edit/"]` link = own profile). NEVER post on @ramayan.retold.
2. IG tab: listener that collects files: `window.__rrFiles=[];addEventListener('message',e=>{if(e.origin==='https://github.com'&&e.data?.rr)__rrFiles.push(e.data.file)})`
   plus the red RR button from `1-ig-listen.js` (open `https://github.com/andhale899/ramayan-reels/tree/main/promo/posts`). Small screenshot, real left_click [50,40].
3. GitHub tab (call tabs_context first): define `send` as in HINDI_LIVE.md step 3 and send each slide in order, type `image/png`.
4. IG tab: click `svg[aria-label="Post"]` (Create). Put ALL `__rrFiles` on the input whose `accept` contains `video/mp4` (DataTransfer + change).
   **NEVER the `image/jpeg,image/png` input: it is the PROFILE PICTURE and changes it at once.** If that happens, send
   `assets/brand/profile-picture.png` and set it on that same input to restore, then check after a reload.
5. `svg[aria-label="Select Crop"]` button > leaf "4:5". Screenshot (scale 0.3), real click Next (~[972,108]); screenshot, real click Next (~[1143,107]).
6. Caption: paste ClipboardEvent into `[role=dialog] [contenteditable=true]`. `find` "Share button" and click it. Wait for "Your post has been shared".
   Never turn on any Facebook sharing.
7. Profile page: newest `a[href*="/p/"]` = the post. Set `ig:"posted"`, `igUrl`, `igAt` in schedule/posts-hi.json, PR, merge (squash). Close your tabs.
