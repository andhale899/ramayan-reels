# YouTube channel: Ramayan Retold

Same reels as Instagram, posted as YouTube Shorts. No passwords or tokens are kept here.

| Item | Value | Set |
|---|---|---|
| Google account | andhale998 (gmail). Not andhale899, whose channel "Pankaj's Journal" is personal and must not be touched | |
| Channel | Was "petkingdom" (@petkingdom-k3d) with 30 pet Shorts; Pankaj chose to delete them all (deleted forever 2026-12-06) | |
| Channel ID / URL | UCX6-yo5ABbBrcWcnQAiCSTA, https://www.youtube.com/@ramayan.retold | |
| Name | Ramayan Retold | 2026-12-06 |
| Handle | @ramayan.retold (matches Instagram) | 2026-12-06 |
| Description | see below | 2026-12-06 |
| Profile picture | `assets/brand/profile-picture.png` (same badge as Instagram) | 2026-12-06 |
| Banner | `assets/brand/youtube-banner.png`, drawn by `assets/brand/youtube-banner.js` (2560x1440, logo and text inside the 1546x423 centre safe area) | 2026-12-06 (Pankaj uploaded; a browser screenshot is too small for the 2048x1152 minimum) |

Description (first line changed 2026-12-09, Pankaj's pick):

```
🏹 Valmiki's Ramayan, retold in 60 seconds. Follow for a new episode daily 👇
The Ramayan as short animated episodes in English, told in story order from Ayodhya to Lanka, cliffhangers included.
Start at Episode 1 and subscribe so you don't miss what happens next 🏹
Also on Instagram: @ramayan.retold
```

## Notes for agents
- YouTube allows 2 name changes and 2 handle changes per 14 days (the old handle is held for 14 days). Both were used once on 2026-12-06.
- Managed in Chrome "Browser 1" (Windows) at studio.youtube.com, signed in to andhale998. Pankaj types passwords and codes himself.
- "Browser 1" is Pankaj's "andhale998" browser (his name for it, 2026-12-08). Read stats at studio.youtube.com/video/<id>/analytics (the API token is upload-only and cannot read stats).
- Claude in Chrome can only upload screenshots, not files, so the profile picture went up as a screenshot of the raw GitHub image; the banner (min 2048x1152) and videos are uploaded by Pankaj, or by a future upload script (YouTube Data API) once he approves one.
- Upload in story order from Episode 1. The Sita Haran clip (ep00) was only a test.
- Shorts: vertical 9:16, up to 3 minutes. Reuse the Instagram caption; add #Shorts #Ramayan.
- Re-render the banner: draw with `drawYoutubeBanner(canvas, drawProfilePicture)` in a page that loads `fonts/Inter-Black.otf` as font family Inter.
