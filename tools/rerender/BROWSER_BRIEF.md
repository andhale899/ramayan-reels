# Browser job: swap a scheduled episode for its -v18 re-render (2026-12-16)
Tools: Claude in Chrome (load all needed mcp__claude-in-chrome__* tools in ONE ToolSearch call). Read pages as TEXT / JS
return values only, never screenshots (token rule). Use list_connected_browsers/select_browser:
"Browser 1" = andhale998 (YouTube Studio, channel Ramayan Retold UCX6-yo5ABbBrcWcnQAiCSTA), "Browser 2" = Instagram @ramayan.retold + GitHub.
Open your own new tabs; close them at the end (keep >=2 tabs in the group while working).

For each episode given (id, slot UTC, old YT id, new video file):

## A. YouTube (Browser 1)
Open https://studio.youtube.com/video/<OLD_YT_ID>/edit . Check the title is the right episode. Set Visibility to
**Private** (this cancels its scheduled publish), Save/Done. Verify by reading the page text (visibility shows Private,
no "Scheduled"). Do NOT delete it. Do not touch any other video. The new upload is done by the autopost Action (API).

## B. Instagram (Browser 2)
1. https://www.instagram.com/scheduled_content/ (weekly view, "Next week" button): find the OLD scheduled reel at that slot
   (match by caption text from episodes/<id>/post.md / the time). Open its "..." menu and Delete it (confirm). Re-read the list.
2. Schedule the new file with the tools/ig-web method (README + 1-ig-listen.js, 2-github-send.js with FILE = new file
   name, 3-ig-attach.js). Repo is public: raw file is at github.com/andhale899/ramayan-reels/raw/main/videos/<file>.
   Crop: Original. Edit step: set cover thumbs/EPNN.jpg (hidden jpeg input, same DataTransfer trick, send it after the video is attached).
   Caption: the Instagram caption from episodes/<id>/post.md (read it from the raw GitHub URL), pasted with a ClipboardEvent.
   Advanced settings > Schedule toggle (2nd [role=switch]) > date + time = the slot converted to the BROWSER's local time
   (check `new Date('<slot>').toString()` in that tab). Hours/minutes/AM-PM spinbuttons need real clicks + ArrowUp/Down keys;
   verify aria-valuenow. Then Schedule. Pankaj already approved this swap: no need to ask before the final click.
3. Re-read scheduled_content: exactly ONE post at that slot, the new one.
Report per episode: YT old id private yes/no; IG old deleted yes/no; IG new scheduled at <local time> yes/no; any problem.

## Tips from the first run (EP26, worked)
1. Studio: /video/<id>/edit directly shows "Oops". Go to https://studio.youtube.com/channel/UCX6-yo5ABbBrcWcnQAiCSTA/videos/short,
   JS `[...document.querySelectorAll('a')].find(a=>a.href.endsWith('<ID>/edit')).click()`, then find "Edit video visibility
   status" and REAL click it (JS click does nothing). Private = first radio; Done; Save (top right). Verify
   `document.querySelector('#visibility-text').innerText`.
2. IG scheduled_content: text/JS reads are empty; use the find tool ("Scheduled post thumbnail ..."); delete via "Delete scheduled content".
   In 3-ig-attach.js use `svg[aria-label="Post"]` (not "New post"). Keep the GitHub popup open until the cover is sent; attach the video before sending the cover.
3. Schedule: switch via JS, scroll `spinbutton.scrollIntoView()`, close hashtag popup by clicking the "New reel" title; date = dropdown then real click on the day;
   time = real click on each spinbutton + ArrowUp/Down; AM/PM aria-valuenow 0=AM 1=PM. Return JSON.stringify(...) from JS (long strings with = or : get blocked).
   Browser 2 runs in GMT-3 (slot 07:30Z = 04:30 local).
4. (EP27-39 run) Studio: two real clicks on the visibility button (focus, then open); then JS: click tp-yt-paper-radio-button[name=PRIVATE],
   ytcp-button#save-button (Done), ytcp-button#save; poll ~10 s for the list anchor.
   IG: delete old = JS click the `[role=button][draggable=true]` card -> "Delete scheduled content" -> "Delete". From the GitHub popup send
   video + thumbs/EPNN.jpg + post.md (as caption.txt) in one JS call; store by name in the IG listener (`__rrAll[name]=file`).
   Crop = `svg[aria-label="Select Crop"]` -> Original. Date dropdown = [role=button] with "Dec 16, 2026"; JS clicks on day buttons work.
   Hours wrap across 11/12 and flip AM/PM: check aria-valuenow. Dec 20+ is on "Next week". Other 8:30 AM image posts: leave alone.
5. (EP40-53 run) Studio visibility: 2 real clicks on the visibility text (~1073,377 at 1463 wide), then a real click on "Save or publish" (~1130,337) to expand.
   IG delete confirm is a second [role=dialog] (target the last). In the JS REPL use top-level await + throw (top-level return gives undefined).
   The time spinbuttons start at the browser's current local time: compute ArrowUp counts per episode.
