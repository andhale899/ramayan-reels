# Auto-poster (YouTube automated; Instagram via Chrome JS, no human clicks)

**2026-12-09: Instagram upload with zero help from Pankaj works in Chrome.** Claude in Chrome pulls the mp4 from this private repo (logged-in github.com popup), passes it to the instagram.com tab with postMessage, and sets it on IG's file input with DataTransfer. Tested to IG's Crop step with EP05 (nothing published). Steps and scripts: `tools/ig-web/README.md`. The rest of the post flow (crop, caption, schedule) is unchanged, see docs/INSTAGRAM.md.

Status 2026-12-07: **YouTube works end to end** (test upload from the Action succeeded). **Instagram API is NOT set up**: Meta's developer registration rejected every email Pankaj tried ("This email address can't be used"), so he chose to drop it for now. (Instagram is no longer done by hand: since 2026-12-09 it ALWAYS goes through the Chrome JS method above, `tools/ig-web/README.md`.) Retry idea: a brand-new email on Meta for Developers, then follow "Instagram later" below. Pankaj wants no public link between the accounts and his personal Facebook: no Facebook Page, no mention of his Facebook name in the repo.

## How it works
- `schedule/autopost.json`: queue. Each item: `{ "id": "ep13-manthara", "slot": "2026-12-09T00:30:00Z", "video": "EP13-manthara.mp4" }` (slot in UTC; 6 AM IST = 00:30Z, 6 PM IST = 12:30Z). `yt` / `ig` get filled with the YouTube video id / Instagram media id once done. EP1-12 are scheduled by hand and are NOT in the queue.
- Video files go in `videos/` in this repo (commit via PR; GitHub releases are blocked for agents). Caption, title and description come from `episodes/<id>/post.md`.
- `.github/workflows/autopost.yml` runs every 15 min. YouTube: uploads (in slot order, stops when the daily quota runs out and resumes after it resets) as private with `publishAt = slot`, so YouTube flips it public on time. Instagram: publishes at the slot (up to 6 h late) once the secrets below exist. State is committed back to `schedule/autopost.json`.
- Manual test: Actions > autopost > Run workflow, test = `test-yt` (private upload, safe) with file `test.mp4`. `test-ig` posts publicly, use with care.
- YouTube quota 10,000 units/day, an upload is about 1,600: max ~6 per day.

## Accounts and secrets (values only in GitHub Actions secrets, never in the repo)
- Google Cloud project `ramayan-retold-uploader` (id effective-pipe-517018-c7), owned by the Google account andhale998 (the channel Ramayan Retold). YouTube Data API v3 on; OAuth consent screen External, **In production** (so the refresh token does not expire after 7 days; it shows an "unverified app" warning once at login; fine for own use). Scope: `youtube.upload`. Privacy/home page for the app: https://andhale899.github.io/ramayan-retold/ (public repo andhale899/andhale899.github.io, domain verified in Search Console; keep the `googlef1091d1c89136283.html` file there).
- Secrets: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN` (made with Google OAuth Playground using own credentials, scope youtube.upload). If uploads start failing with `invalid_grant`, redo the Playground step and replace `YT_REFRESH_TOKEN`.
- Open question: Google may lock API uploads from unaudited projects to private. The first real scheduled upload (EP13+) must be checked in YouTube Studio: it should turn public at the slot. If it stays private, fall back to manual publishing and consider Google's API audit form.

## Instagram later (not done)
Use "Instagram API with Instagram Login" (no Facebook Page needed): Meta developer app > Instagram product > add @ramayan.retold as tester > token with `instagram_business_content_publish`. Secrets `IG_USER_ID`, `IG_ACCESS_TOKEN` (60-day token, renew). Code is ready in `tools/autopost/instagram.mjs` (resumable upload so no public video URL is needed; if Meta rejects that, a public video URL is required instead). Untested.

## Daily upload limit (seen 2026-12-07)
YouTube also caps uploads per channel per day ("uploadLimitExceeded", 400), separate from API quota. On 2026-12-07 EP2-10 went through (9 uploads) and EP11-12 hit the limit. The Action treats this like quota: stops for that run and the 15-minute cron retries later, in slot order.

### Graceful limits
On a quota or upload-limit error the Action writes `ytBlockedUntil` into `schedule/autopost.json` and makes no YouTube calls until then (API quota: next midnight Pacific + 10 min; channel upload limit: 6 h). Max 6 uploads per run. So at most one failing call per pause instead of one every 15 minutes.

## YouTube covers (2026-12-09)
autopost calls thumbnails.set with `thumbs/EPNN.jpg` (cover style B) once per video (EP1 via `extraThumbs`).
Still 403 "doesn't have permissions to upload and set custom video thumbnails" on 2026-12-09 04:05Z, right after
Pankaj confirmed the phone is verified. Not a scope problem: `youtube.upload` is an accepted scope for thumbnails.set.
YouTube can take up to ~24 h to unlock custom thumbnails after verification, so on a 403 the Action now pauses all
cover tries for 24 h (`thumbRetryAt` in schedule/autopost.json) and then retries automatically, daily, until it works.
Studio's "Upload file" button IS shown on the edit page, but setting a cover by hand from Chrome needs the jpg inside
Browser 1, which is not logged in to GitHub (private repo), so that route is blocked without Pankaj.
Instagram covers can't be changed on already-scheduled or posted reels from the web; new posts can pick a cover at upload.

## Wrong-channel incident (2026-12-09) and how re-auth must be done
The Google account andhale998 owns TWO channels: English **Ramayan Retold** `UCX6-yo5ABbBrcWcnQAiCSTA` (the only one we post to) and Hindi **रामायण | Ramayan Retold** `UChUBWQw9a-ZUILid1BQTYmg` (empty until month 2). The first refresh token was made with the Hindi channel picked in Google's "choose a channel" screen, so EVERY API upload until 2026-12-09 (EP2-12, the v2 copies and the private test) went to the Hindi channel (checked with youtube.com/oembed: author @ramayanretoldhindi). EP1 was uploaded by hand and is on the English channel. The wrong ids are kept as `ytHindi` in `schedule/autopost.json`. This was probably also why `thumbnails.set` kept giving 403 (the Hindi channel was not phone-verified).
- Guard in `tools/autopost`: every upload checks `snippet.channelId` against `YT_CHANNEL`. On a mismatch it keeps the id in `ytWrong`, saves a short fingerprint of the token as `ytBadToken`, and makes no more YouTube calls until `YT_REFRESH_TOKEN` is replaced. `"ytHold": true` in the json marks the current token as bad by hand.
- Missed slots: an episode with no `yt` whose slot has passed is uploaded **public right away**, in episode order, so the English channel never skips a part of the story.
- **Making a new token (Pankaj, on the computer where andhale998 is signed in):** OAuth Playground (https://developers.google.com/oauthplayground) > gear > "Use your own OAuth credentials" (client id/secret of project ramayan-retold-uploader, APIs & Services > Credentials) > scope `https://www.googleapis.com/auth/youtube.upload` > Authorize APIs > account andhale998 > **on "Choose an account or channel" pick "Ramayan Retold" (English), NOT रामायण** > Allow > "Exchange authorization code for tokens" > copy the Refresh token into the GitHub secret `YT_REFRESH_TOKEN` (repo Settings > Secrets and variables > Actions). If Google no longer shows the old client secret, use "Add secret" there and also update `YT_CLIENT_SECRET`.
- Check after: the next autopost run log shows `YT published now` / `YT scheduled`, not `WRONG CHANNEL`; or open youtube.com/oembed?format=json&url=https://youtu.be/<id> and check `author_url` is @ramayan.retold.

## Two keys, one per channel (2026-12-09, Pankaj)
- `YT_REFRESH_TOKEN_EN` = key for the English channel Ramayan Retold. The autopost Action uses only this one.
- `YT_REFRESH_TOKEN` = the old key, which belongs to the Hindi channel. Kept for month 2 (Hindi posts); not used now. When Hindi starts, add a separate queue/workflow that uses it with a guard on `UChUBWQw9a-ZUILid1BQTYmg`.
- Both keys use the same `YT_CLIENT_ID` / `YT_CLIENT_SECRET` (Web client 1 in project ramayan-retold-uploader).
- 2026-12-09 EP2-24 were uploaded to the English channel BY HAND in Studio (Chrome); their ids were then written into `yt` so the Action does not upload them again.

## YouTube Analytics (read-only)
- Code: `tools/ytanalytics.mjs`, Action `yt-analytics` (daily 03:20Z + by hand). Writes `schedule/yt-analytics.json` for the English channel: per video views, engagedViews, avg view duration and %, likes, shares, subs; traffic sources; daily views. The log prints each token's scopes (never values).
- 2026-12-13 check: the existing keys (`YT_REFRESH_TOKEN_EN`, `YT_REFRESH_TOKEN`) are `youtube.upload` only. That scope cannot read Analytics (or delete/edit videos), so the Action does nothing until a new key exists.
- **Making the read-only key (Pankaj, ~3 min, on the PC where andhale998 is signed in):**
  1. https://console.cloud.google.com/apis/library/youtubeanalytics.googleapis.com?project=effective-pipe-517018-c7 > **Enable**.
  2. https://developers.google.com/oauthplayground > gear > tick "Use your own OAuth credentials" > paste client id/secret of project ramayan-retold-uploader (same as `YT_CLIENT_ID`/`YT_CLIENT_SECRET`).
  3. In "Input your own scopes" paste `https://www.googleapis.com/auth/yt-analytics.readonly` > Authorize APIs > andhale998 > pick **Ramayan Retold (English)**, not रामायण > Advanced > continue (unverified app, it is ours) > Allow.
  4. "Exchange authorization code for tokens" > copy the **Refresh token**.
  5. https://github.com/andhale899/ramayan-reels/settings/secrets/actions/new > Name `YT_ANALYTICS_TOKEN` > paste > Add secret.
  6. Tell Claude; it runs the `yt-analytics` Action once to confirm.

## No double uploads (guard added 2026-12-20)

On Dec 20 we found 10 English episodes (EP36-39, EP48-53) uploaded to YouTube twice. The cause: an upload worked, but the run could not save the new video id back to the repo (the state push failed), so a later run uploaded the same file again. The 10 extra copies were deleted in Studio. `tools/autopost/run.mjs` now has a guard, for both channels (English and Hindi):

1. Before each upload the run writes `ytClaim` (a time) on the queue entry and **pushes** the queue file. If that push fails, nothing is uploaded.
2. Right after the upload, the video id is saved and pushed at once.
3. A queue entry with `ytClaim` but no `yt` id means a run died or could not save after uploading. The robot will **never** upload it again. It logs `CHECK STUDIO` and adds the episode to `ytCheck` in the queue file. A person or agent must look in YouTube Studio, then either put the real id in `yt`, or (if there is no such video) delete `ytClaim` so it uploads on the next run. Then remove it from `ytCheck`.
4. A video file that already has a YouTube id on another queue entry is never uploaded again.
5. The workflows' final "Save state" step now retries the push 5 times.

Agents: never clear `yt`, `ytClaim` or move ids around in the queue files by hand without checking Studio first. To replace a video on purpose, keep the old id in `ytPrev` and set the old video Private or delete it in Studio.

## Big files (long videos, 2026-12-24)
GitHub refuses files over 100 MB, and main should stay small. So a long video is split (`split -b 90M -d -a 2 X.mp4 X.mp4.part`) into `videos/parts/` on a side branch that is never merged. The queue entry gets `"big": {"branch", "sha256"}`; the Action joins the parts, checks the sha256 and uploads. Delete the parts from the branch once `yt` has an id. Other entry fields: `first: true` = upload ahead of the slot order (the slot itself is unchanged), `cover` = path of the cover jpg. `post.md` keeps the heading "YouTube Shorts title" because the parser looks for it.
