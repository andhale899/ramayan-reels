# Hindi Instagram: post the next episode LIVE (1 a day)

> **1 a day since Dec 24** (audit plan, Pankaj tapped "Run the full plan"); a missed day is not made up. Resumed Dec 23 at 3 a day after the Dec 22 lock, which came while posting every 2 hours.
> **If a post fails ("couldn't be shared") or a lock/recovery page appears: do not retry or touch that page.** Pause the
> scheduled task, put a STOP note here, record it, and tell Pankaj.

Why: @ramayan.retold.hindi is a new Creator account. Instagram web shows NO "Schedule" switch for it yet
(checked Dec 20 twice, Dec 23, Dec 24, Dec 25 22:20Z incl. Advanced Settings opened) and instagram.com/scheduled_content/ is 404. Pankaj (Dec 20): "if it doesn't allow,
keep uploading every 2 hours". Since Dec 23 a scheduled task runs this
runbook; since Dec 24 it runs once a day (11:37 AM Buenos Aires = 8:07 PM IST) until EP52 is posted (about Jan 24).
When the Schedule switch appears in step 6, schedule the rest at the `slot` times instead and stop the task.

Queue: `schedule/autopost-hi.json`. The next episode = the first entry (story order) with no `ig`. Entries with `ig: "skip (YouTube only)"` (`fmNN` samples) are never posted here and don't count as the last post.
Video `videos/<video>`, cover `thumbs/hi/HI-EPNN.jpg`, caption = "## Instagram caption" of `episodes/<id>/post.md`.

Steps (Claude in Chrome, Windows browser deviceId 99b08336-301e-4b27-ba2c-122f3b3afc37 (new since Dec 25, was 312054d4): go by deviceId, the "Browser N" names swap; never the Mac, no GitHub login needed: repo is public)
0. Read `schedule/autopost-hi.json` on origin/main. If every entry has `ig`, stop. If the last `ig` is less than
   3 hours old (`igAt`), stop (no double post). Make the caption a JSON string (python json.dumps).
1. Open/reuse an instagram.com tab. Check the account: links `a[href^="/ramayan.retold.hindi/"]` must exist.
   If the page shows @ramayan.retold (English), switch account to ramayan.retold.hindi first (Settings icon > Switch accounts). NEVER post Hindi on English.
2. Run `1-ig-listen.js` in the IG tab. Take a small screenshot (the click check needs one), then left_click [50,40].
3. In the new github.com tab run:
   `const send=async(p,n,t)=>{const r=await fetch('/andhale899/ramayan-reels/raw/main/'+p);const f=new File([await r.blob()],n,{type:t});window.opener.postMessage({rr:1,file:f},'https://www.instagram.com');return r.status+':'+f.size}; window.__send=send; await send('videos/hi/HI-EPNN-slug.mp4','HI-EPNN-slug.mp4','video/mp4')`
4. IG tab: `window.__vid=window.__rrFile`; if no `input[type=file][accept*="video/mp4"]` (the profile page has jpeg-only profile-picture inputs: never use those), click `svg[aria-label="Post"]` (Create menu);
   put `__vid` on `input[type=file]` with DataTransfer + change event; wait 7 s -> dialog says "Crop Next".
   Crop: click `svg[aria-label="Select Crop"]`'s button, then the "Original" leaf. Then a REAL click on "Next"
   (screenshot first; it is top-right of the dialog, about [943,108] in a 1463x724 window).
5. GitHub tab: `await window.__send('thumbs/hi/HI-EPNN.jpg','HI-EPNN.jpg','image/jpeg')`. IG tab: put `__rrFile` on
   `[role=dialog] input[type=file][accept*=jpeg]` (DataTransfer + change). Screenshot to see the cover, then real click "Next" (about [1115,108]).
6. Caption: focus `[role=dialog] [contenteditable=true]`, dispatch a `paste` ClipboardEvent with DataTransfer text/plain.
   Check `[role=dialog] [role=switch]` count: 1 = no schedule (AI label only) -> post live; 2+ = schedule exists (see top). Count with Advanced Settings CLOSED (opening it adds 2 unrelated switches: hide likes, turn off commenting), and confirm the word "Schedule" is in the dialog.
7. `find` "Share button in New reel dialog header" and left_click its ref. Wait ~60 s until the dialog says "Your reel has been shared."
8. Open instagram.com/ramayan.retold.hindi/reels/, newest `a[href*="/reel/"]` = the new reel.
9. In the repo: set `ig: "posted"`, `igUrl`, `igAt` (UTC ISO) on that entry, commit, push to a claude/ branch, PR, merge (squash).
10. Close the github.com tab. Leave Browser 1 on the Hindi IG account.
Read pages as text/JS; screenshots only where a real click needs one (scale 0.3-0.4).
