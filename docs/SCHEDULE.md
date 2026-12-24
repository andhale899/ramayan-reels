# Posting schedule: Dec 7-13, 2026 (2 a day, Instagram @ramayan.retold + YouTube @ramayan.retold)

Times set by Pankaj on 2026-12-07 (replaces 7:30 AM/PM): EP1 at 5 PM IST, then every episode at 6 AM and 6 PM IST, in order.
Buenos Aires (his time) is IST minus 8 h 30 min, so 6 AM IST = 9:30 PM BA (day before) and 6 PM IST = 9:30 AM BA.
Captions/descriptions say "New episode every day at 6 AM and 6 PM IST." (files: episodes/<id>/post.md).
Instagram: instagram.com > Create > Post > Schedule content (his local time); edit at instagram.com/scheduled_content/.
YouTube Studio: Visibility > Schedule (channel time = BA, 24 h: 09:30 / 21:30). Edit page: studio.youtube.com/video/<id>/edit.
Upload files live in C:\Users\andha\Videos\ramayan-reels\upload\ (Pankaj picks them in the Windows file box).

| # | episode | slot (IST) | his time (Buenos Aires) | status |
|---|---|---|---|---|
| 1 | ep01-first-poem | Mon Dec 07, 05:00 PM IST | Mon Dec 07, 08:30 AM | IG scheduled; YT scheduled (QXZIy9vuCnA) |
| 2 | ep02-ravan-boon | Tue Dec 08, 06:00 AM IST | Mon Dec 07, 09:30 PM | IG v2 re-cut scheduled; YT old cut (__veh_KYjN8), kept |
| 3 | ep03-four-princes | Tue Dec 08, 06:00 PM IST | Tue Dec 08, 09:30 AM | IG v2 re-cut scheduled; YT v2 upload pending (old cut Z7khqpJWmfI to delete) |
| 4 | ep04-two-mantras | Wed Dec 09, 06:00 AM IST | Tue Dec 08, 09:30 PM | IG v2 re-cut scheduled; YT v2 upload pending (old cut 81QCDL1nwQ8 to delete) |
| 5 | ep05-tataka | Wed Dec 09, 06:00 PM IST | Wed Dec 09, 09:30 AM | IG v2 re-cut scheduled; YT v2 upload pending (old cut DC42laxnIIM to delete) |
| 6 | ep06-divine-weapons | Thu Dec 10, 06:00 AM IST | Wed Dec 09, 09:30 PM | IG v2 re-cut scheduled; YT v2 upload pending (old cut yjCAeDryO7c to delete) |
| 7 | ep07-maricha-spared | Thu Dec 10, 06:00 PM IST | Thu Dec 10, 09:30 AM | IG v2 re-cut scheduled; YT v2 upload pending (old cut CqIQHBRDxeg to delete) |
| 8 | ep08-ganga-falls | Fri Dec 11, 06:00 AM IST | Thu Dec 10, 09:30 PM | IG v2 re-cut scheduled; YT v2 upload pending |
| 9 | ep09-ahalya | Fri Dec 11, 06:00 PM IST | Fri Dec 11, 09:30 AM | IG v2 re-cut scheduled; YT v2 upload pending |
| 10 | ep10-shiva-bow | Sat Dec 12, 06:00 AM IST | Fri Dec 11, 09:30 PM | IG v2 re-cut scheduled; YT v2 upload pending |
| 11 | ep11-bow-breaks | Sat Dec 12, 06:00 PM IST | Sat Dec 12, 09:30 AM | IG v2 re-cut scheduled; YT v2 upload pending |
| 12 | ep12-parashurama | Sun Dec 13, 06:00 AM IST | Sat Dec 12, 09:30 PM | IG v2 re-cut scheduled; YT v2 upload pending |

Re-cut v2 (2026-12-07): EP2-12 openings re-cut (tools/recut.py, `recut` in script.json; render with tools/recut_render.sh). Upload copies: upload\EPNN-name-v2.mp4. All old IG posts deleted; IG calendar has exactly one v2 post per episode (verified 2026-12-07).

## 2026-12-09 change: 3 a day (Pankaj), new music, punchier questions
Slots now 7 AM, 1 PM, 8 PM IST = 01:30Z, 07:30Z, 14:30Z = 10:30 PM (prev day), 4:30 AM, 11:30 AM Buenos Aires. Strict episode order.
EP5-12 use the v3 files (videos/EPNN-*-v3.mp4, music style per docs/MUSIC_LOG.md). Old IG posts deleted by Pankaj; old YT versions set Private.

| # | episode | slot (IST) | UTC |
|---|---|---|---|
| 5 | ep05-tataka | Wed Dec 09, 1 PM | 07:30Z |
| 6 | ep06-divine-weapons | Wed Dec 09, 8 PM | 14:30Z |
| 7 | ep07-maricha-spared | Thu Dec 10, 7 AM | 01:30Z |
| 8 | ep08-ganga-falls | Thu Dec 10, 1 PM | 07:30Z |
| 9 | ep09-ahalya | Thu Dec 10, 8 PM | 14:30Z |
| 10 | ep10-shiva-bow | Fri Dec 11, 7 AM | 01:30Z |
| 11 | ep11-bow-breaks | Fri Dec 11, 1 PM | 07:30Z |
| 12 | ep12-parashurama | Fri Dec 11, 8 PM | 14:30Z |
Note: YT EP5-10 were uploaded before the question rewrite, so their end question is the older wording.

## From Dec 28: 1 a day (audit plan, Pankaj 2026-12-24)
Hindi first; English is a dub of the Hindi episode (same pictures and story, English voice in the emotion format), IG + YT.
All slots 14:30Z = 8 PM IST = 11:30 AM Buenos Aires. These are RESERVED slots, not queue entries: nothing goes into
`schedule/autopost*.json` until the video exists and passed the story and voice check.

| Date | Hindi YouTube (story lane) | English IG + YT |
|---|---|---|
| Mon Dec 28 | EP53 Sugriva pact | Dub of famous-moment sample 1 (EP55 already goes out this day at 01:30Z) |
| Tue Dec 29 | EP54 One arrow, seven trees | Dub of famous-moment sample 2 |
| Wed Dec 30 | EP55 Why Ram could not shoot | Dub of famous-moment sample 3 |
| Thu Dec 31 | EP56 Vali vs Sugriva rematch, Tara's warning | EP56 dub |
| Jan 1 onwards | EP57, EP58 ... one a day | The same episode's dub, same day |

- English EP53-55 are already out by Dec 28, so English waits there for Hindi to catch up. The three samples fill those days
  ONLY if Pankaj has approved them; otherwise leave the slot empty. Do not write English-only episodes to fill it.
- If the Hindi episode is late, its English dub waits too. No doubling up afterwards.
- Hindi Instagram runs on its own queue: 1 a day, EP21 on Dec 24 to EP52 about Jan 24, then EP53 onwards.
- Hindi EP53 onwards ends with the spoken subscribe line (docs/HINDI.md). The famous-moment lane has its own slots.
