# Feedback log (read this FIRST before writing any new episode script)

How to use: after each reel, add one entry. Pankaj's comments + Instagram numbers. Then update "Rules learned". Weekly, also log the per-platform metrics listed in `docs/GROWTH_PLAYBOOK.md` (viewed-vs-swiped %, avg % viewed, IG skip rate, sends, saves, follows per 1k views, top countries).

## Rules learned (the script writer must follow these)
- Hook in the first 2 s: a surprising claim about what is on screen ("This golden deer was not a deer at all").
- One cut every 1.5 to 3.5 s; end on a cliffhanger, then a CALM soft CTA ("Continue in Part N" / "Follow for more parts"), never a loud rushed "Part N" (Pankaj 2026-12-09).
- Pankaj: realistic proportions + period clothes (classic Indian comic style), deep male narrator, music follows the scene, camera moves fit the scene, captions small (92px).
- (2026-12-07, early data, small sample) First frame must show a FACE + a conflict/question in big text, not an abstract graphic. Ep1 opened on an arrow graphic ("THE FIRST POEM") and got 113 views / 0 likes; the teaser opened on Valmiki + "first poem on Earth was born from a single arrow" and got 181 views / 2 likes.
- Put the comment question ON SCREEN (mid-video or end card), not only in the caption. Add a "Send this to someone who..." line on some episodes (sends drive IG reach).
- For Episodes 13-24 aim for 40-50 s (about 95-115 words) until watch-time data proves 60 s holds viewers.
- (2026-12-07, Pankaj, IG app) Ep1 AVERAGE WATCH TIME = 2 s. Viewers leave almost at once, so the first second decides everything: frame 1 is already a dramatic face or action with bold on-screen text, voice starts at 0.0 s (no logo, no intro, no lead silence), a visual change every 1-2 s.
- (add rules here as data comes in: which hooks, lengths and pacing get the best watch time and shares)

## Entries
| date | reel | length | views | avg watch time | % watched full | shares | saves | follows | Pankaj's comments |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 | ep00 Sita Haran test v1 | 31 s | - | - | - | - | - | - | Better character sizing and motion, period Indian clothes, bigger asset library, better audio, smaller subtitles and Part 2 text, camera moves per scene |
| 2026-12-06 | ep00 test v2 | 29 s | - | - | - | - | - | - | (waiting for review) |

## 2026-12-06 · ep00 test v4 (Chatterbox voice + ACE-Step music)
- Pankaj: "correct the pronunciations, Indian English. Ravan is pronounced wrongly. Pace is a little high."
- Done: Indian spellings in every script's pron map (Ravan->Raavun, Lakshman->Lukshmun, Sita->Seeta, Ram->Raam);
  chatterbox tempo 0.9 (ffmpeg atempo, pitch kept) + cfg_weight 0.3 for a calmer pace.
- Offered Indian-accent narrators (Kokoro hm_omega / hm_psi as Chatterbox reference, assets/voice/narrator_ref_hm_*.wav;
  pick via script.json chatterbox.ref). Sampler: /mnt/project-files/reels/voice-samples-indian-english.mp4.
- Rule learned: narration must sound Indian English, names said the Indian way, unhurried pace.

## 2026-12-06 · ep01 v1 (69 s)
- Pankaj: "Make it shorter". Trimmed to 117 words (~50 s at tempo 0.9).
- Rule learned: at the slower Indian-English pace (~2.3 words/s incl. gaps), keep scripts at ~110-120 words for ~50 s.

## 2026-12-06 · ep01 v1, more notes
- Pankaj: "Ram subtitle hides his face at 16-17 s" (the RAM name pill sat on his face). Fixed for every episode:
  heads register in lib.js FACES each frame; FX.pill lifts above any face it would cover; captions move to the first
  face-free band (1380, 1640, 1140, 1760).
- Pankaj: "stories should be interesting with hook, not boring." ep01 rewritten with a sharper hook ("One arrow killed a bird,
  and the first poem was born"), "Suddenly" beats, rage/curse tension, slow lines cut.
- Pankaj: "music needs to be improved." Asked him which direction (card).
- Rules learned: no text over faces; hook in the first sentence; a turn or surprise every 2-3 lines; no reflective filler lines.

## 2026-12-07 · EP1 teaser numbers (8 s), checked ~4 h after posting
- Instagram reel Dgns58appgW: 166 views, 133 viewers, 100% non-followers. Likes 2, comments 0, saves 0, shares 0,
  profile visits 0, follows 0. Watch time not shown on IG web (check the mobile app).
- YouTube Short im_LGbR1a6U: 0 views, 0 likes, 0 subs; Studio says "not enough data" for traffic and retention.
- Read: IG is testing it beyond followers, but the 8 s teaser gets a look, not a follow (only 1 post on the profile,
  nothing to binge). YT has not pushed it yet, which is common for a new/rebranded channel's first Short. Re-check at 24 h.

## 2026-12-07 · Ep1 + teaser, checked ~5 h after Ep1 went live (16:15 UTC)
- IG Ep1 (Dgq4dZiOqdA, 61 s): 113 views, 105 viewers, 100% non-followers. Likes 0, comments 1 (our pinned one), saves 0, shares 0, follows 0.
- IG teaser (Dgns58appgW, 8 s): 181 views total, 2 likes. Account (7 days): profile visits 0, followers 1.
- YT Ep1 (QXZIy9vuCnA): 3 views, 0 likes, 0 subs; retention "not enough data" (3 of 3 viewers stayed, too few to mean anything).
- Read: IG is giving each reel a ~100-200 non-follower test, but nobody engages or taps the profile, so it doesn't get pushed further.
  YouTube hasn't started testing the channel in the Shorts feed yet (normal for a new/rebranded channel; needs consistent daily posts).
- Missing: average watch time / skip rate. IG web doesn't show it; Pankaj's phone app does (Reel > View insights). This is the most important number.
- Unsure: one reel with ~100 views is too little data to be confident; treat the rules above as hypotheses and re-check after Ep 2-4.

## 2026-12-08 · YouTube numbers, checked 02:55 UTC (EP1 ~15.5 h live, EP2 v2 ~2.5 h live)
- YT EP1 (QXZIy9vuCnA, 61 s): 9 views, avg % viewed 20% (~12 s), 80% stayed / 20% swiped away, 0 likes, 1 comment (ours), 0 subs from it.
- YT EP2 v2 (68PZj3HP8LM, 44 s, API upload): Public, 0 views at 2.5 h. Confirms API private+publishAt flips to Public on time.
- YT teaser (im_LGbR1a6U): 1 view. Channel total subscribers: 4.
- Instagram NOT checked: IG is logged out in Chrome Browser 1 (the "andhale998" browser). IG avg watch time only shows in the phone app anyway.
- v2 vs EP1: no comparison possible yet (EP2 v2 has no views; EP3 v2 goes live 12:30 UTC). Re-check EP2/EP3 at 24 h.
- Read: YouTube still isn't feeding the channel to the Shorts feed (9 views in 15 h, mostly channel pages). 20% viewed on 61 s means most viewers leave around 12 s: the hook/first 15 s is still the problem, which is what the v2 re-cut targets.
- Note: Studio Shorts list shows only EP1, teaser and 2 old drafts (EP01/EP02 first poem / ravan boon); API-scheduled EP2-12 do not appear there, but the video pages work. Use studio.youtube.com/video/<id>/analytics.

## 2026-12-08 · Instagram numbers, checked 03:05 UTC (IG logged in on Chrome Browser 2, the andhale899 browser)
| reel | live for | views | viewers | non-followers | likes | comments | saves | shares | profile visits | follows |
|---|---|---|---|---|---|---|---|---|---|---|
| EP1 Dgq4dZiOqdA (61 s) | 15.5 h | 116 | 107 | 100% | 0 | 1 (ours) | 0 | 0 | 0 | 0 |
| EP2 v2 DgquHLhuy9I (44 s, re-cut hook) | 2.5 h | 127 | 114 | 100% | 2 | 0 | 0 | 0 | 0 | 0 |
- Account: 1 follower. Avg watch time is not shown on IG web (phone app only).
- Read: EP2 v2 passed EP1's 15-hour view count in 2.5 h and got the first likes on a full episode. Early sign the shorter re-cut hook keeps more people (IG pushes reels that are watched longer), but one reel is a small sample; re-check at 24 h and compare EP3 v2.
- Still zero follows/profile visits: nothing yet makes a viewer tap the profile. Idea to test: end card "Episode 3 is on our profile" + series name in the first frame.

## 2026-12-09 · All live episodes, checked ~02:40 UTC (IG on Browser 2, YT Studio on Browser 1)
Instagram (insights page: instagram.com/insights/media/<numeric id>/; numeric id = shortcode decoded as base64-url):
| reel | live for | views | viewers | non-followers | likes | comments | saves | shares | profile visits | follows |
|---|---|---|---|---|---|---|---|---|---|---|
| EP1 Dgq4dZiOqdA (61 s) | 34 h | 117 | 108 | 100% | 0 | 1 (ours) | 0 | 0 | 0 | 0 |
| EP2 v2 DgquHLhuy9I (44 s) | 26 h | 127 | 114 | 100% | 2 | 0 | 0 | 0 | 0 | 0 |
| EP3 v2 DgsAjKOOpu9 | 14 h | 118 | 108 | 100% | 1 | 0 | 0 | 0 | 0 | 0 |
| EP4 v2 DgtS326O7d8 | 2 h | 496 | 273 | 100% | 10 | 0 | 1 | 0 | 0 | 0 |
- Teaser Dgns58appgW: 189 views. Account: 5 posts, 1 follower.
- Avg watch time is still NOT on IG web (the "0:0x" at the top of the insights page is the auto-playing video clock, not watch time).

YouTube (studio.youtube.com/video/<id>/analytics):
| short | live for | views | stayed to watch | likes | subs | traffic |
|---|---|---|---|---|---|---|
| EP1 QXZIy9vuCnA | 34 h | 9 | 80% | 0 | 0 | direct 4, channel pages 3, other 2 |
| EP2 v2 68PZj3HP8LM | 26 h | 7 | 100% | 0 | 0 | YouTube search 7 |
| EP3 v2 SeHnnyfyNP0 | 14 h | 25 | 43.8% (56.2% swiped) | 0 | 0 | not enough data |
| EP4 v2 wZJQSisnxBE | 2 h | 0 | n/a | 0 | 0 | n/a |

Read:
- IG views stall at ~120 per reel after the first test batch (EP1-3 all froze at 117-127). EP4 broke out: 496 views, 10 likes and 1 save in 2 h, 4x the others. Its hook is a concrete promise ("Two secret words, and these boys never felt hunger or tiredness again"). Hypothesis: a specific, curious payoff in line 1 beats a story-setup hook. Small sample; re-check EP4 at 24 h.
- YT: EP3 is the first Short the Shorts feed tested (25 views, but 56% swiped away). Still 0 likes/subs across all.
- 0 follows and 0 profile visits on every reel on both platforms. Nothing pulls viewers to the profile yet.
- Music: Pankaj finds the "dum-dum" BGM irritating; random BGM per clip is being tested from here (separate thread), so later episodes double as a music test.

## 2026-12-09 · Rules from EP4 + music change
- Pankaj: "study the pattern and follow that which is making videos successful." Rule: line 0 = one concrete surprising payoff (see docs/EPISODE_WRITER_BRIEF.md "Hook rule"). EP5-12 openings already match, so no re-voice.
- Music: from EP5 each episode uses one of 5 styles (docs/MUSIC_LOG.md); alarm/sparkle/tock sound effects removed. Note the style when logging stats.
- Pankaj: end question "Would you send your son?" was not punchy; EP5's last line mixed Vishwamitra's dialogue with the "Part six" teaser. Rules added to docs/EPISODE_WRITER_BRIEF.md ("Ending rules"). EP5-12 IG files got punchier questions (v3, same music); YT EP5-10 keep the earlier questions (already uploaded); last-line fix applies from EP13 (needs re-voicing).


## 2026-12-09 · All live episodes, checked ~15:40 UTC (IG Browser 2, YT Studio Browser 1, text only)
| ep | IG views (viewers) | IG likes / saves / shares | YT views | YT stayed to watch | follows / subs |
|---|---|---|---|---|---|
| EP1 | 117 (108) | 0 / 0 / 0 | 9* | 80%* | 0 |
| EP2 v2 | 127 (114) | 2 / 0 / 0 | 7* | 100%* | 0 |
| EP3 v2 | 118 (108) | 1 / 0 / 0 | 49 (46 from YT search) | 33% | 0 |
| EP4 v2 | **1,121 (987)** | 16 / 1 / 0 | 14 | 44% | 0 |
| EP5 v3 (8 h) | 113 (106) | 0 / 0 / 0 | 5 | 33% | 0 |
| EP6 v3 (1 h) | 73 (48) | 1 / 0 / 0 | 4 | 100% | 0 |
\* YT EP1/EP2 from the 02:40 UTC check (flat). Totals: IG 1,669 views, 20 likes, 1 save; YT ~88 views, 0 likes. Channel analytics (lags 1 day) show +2 YT subs in the last 28 days.

Read:
- EP4 kept growing (496 -> 1,121 IG views in 13 h); every other reel froze at ~110-130. So IG gave EP4 a second push; the rest never left the first test batch.
- EP5 (8 h, hook "concrete payoff" style too) did NOT break out: 113 views, 0 likes. So the hook rule alone is not enough; EP4's topic (a secret / superpower: "never felt hunger again") may be what pulled. Test: lead future hooks with a secret, power or rule-breaking fact.
- YouTube: viewers swipe away 56-67% on EP3-5. Most YT views come from YouTube search, not the Shorts feed. Still 0 likes and 0 follows on both platforms across all episodes.

## 2026-12-09 · Pankaj: calm endings (future renders only)
- Pankaj: endings feel too quick ("Part 5, Part 7, Part 9"). Make them calm, with a soft call to action like "Continue in Part 5",
  "Follow for more parts" or "Next in Part 7". Nothing loud. A few extra seconds of length is fine.
- Keep everything already rendered as is (EP1-24). Applies from the next render on. Replaces the "punchy 2-4 word end question" rule.
  Details: docs/EPISODE_WRITER_BRIEF.md "Ending rules".

## 2026-12-09 23:05 UTC · Pattern study EP1-6 (full write-up: docs/PERFORMANCE_STUDY.md)
- IG views: EP1 117, EP2 127, EP3 119, EP4 1,128, EP5 114, EP6 133 (8 h). EP4 is flat since ~13 h. YT EP2-6 re-uploaded on the English channel, 0 views yet.
- No effect found from post time, length (43-61 s), music (EP1-4 same track), or animation. Only EP4's hook TOPIC stands out
  (a secret power the viewer would want). Could also be luck. Still 0 shares, 0 follows on every reel.
- Rule added: hook = secret/power/lesson the viewer wants, understandable without knowing the Ramayan.

## 2026-12-10 22:05 UTC · Daily check EP1-9 (IG API JSON in Browser 2, YT Studio list in Browser 1, text only)
| ep | music | IG views | IG likes / comments / shares | YT views |
|---|---|---|---|---|
| EP1 | old | 117 | 0 / 1 / 0 | 10 |
| EP2 v2 | old | 127 | 2 / 0 / 0 | 1 |
| EP3 v2 | old | 119 | 1 / 0 / 0 | 3 |
| EP4 v2 | old | **1,130** | 16 / 0 / 0 | 4 |
| EP5 v3 | style test | 114 | 0 / 0 / 0 | 1 |
| EP6 v3 | style test | 143 | 4 / 0 / 0 | 5 |
| EP7 v3 | style test | 143 | 1 / 0 / 0 | 2 |
| EP8 v3 | style test | 156 | 4 / 0 / 0 | 1 |
| EP9 v3 (7.5 h) | style test | 115 | 3 / 0 / 0 | 5 |
Teaser (Dec 6): 189 IG views. Totals: IG ~2,350 views, 31 likes, 0 shares, **1 follower**. YT English channel: 32 views on 9 Shorts.
(YT "views" = Studio content-list column; EP2-6 YT copies only went public late on Dec 9.)

Read:
- Since Dec 9 nothing moved: EP4 is flat at 1,130; every other reel stops at 114-156 (IG's first test batch) and never gets a second push.
- EP7-9 used the "secret / myth-busting" hook rule and still stalled. Hook wording alone is not the fix; likely the series framing (Part N, story from the very start: Valmiki, yagna, princes' training) gives cold viewers no reason to care, share or follow.
- Small sign: likes per view improved on EP6-9 (~2-3%) vs EP1-3 (~1%), and EP8 (river from heaven) is the best non-EP4 reel.
- Zero shares and 1 follower after 10 reels. Nothing in the reels asks for or earns a share.
- YouTube Shorts feed is not testing the English re-uploads at all (1-5 views each). Two old stray drafts (EP01/EP02) and four duplicate drafts sit in Studio; harmless.

## 2026-12-11 01:25 UTC · Copy test: "payoff first" captions and titles on EP10-24
- Pankaj picked this on a card. Rewrote the IG caption first line + hashtags and the YT title + description first line for EP10-24 so each opens with a concrete secret, power, lesson or payoff (EP4 pattern), not a plot fact. Video, story order and times unchanged.
- Also dropped "Episode/Part N" from captions (standalone rule) and swapped hashtags to 5 broad (#ramayan #ramayana #hinduism #sanatandharma #mythology) + 2 episode tags.
- Applied: YT Studio edit pages (Browser 1, JS) for all 15; IG scheduled posts edited in place at instagram.com/scheduled_content/ (Browser 2; JS paste into the caption, then a real click on Save, a JS click on Save does NOT save). EP10 was changed ~5 min before it went live.
- Copy lives in episodes/<id>/post.md. Compare EP10-24 views/likes/shares against EP5-9 (old fact-style first lines) at the next daily check.

## 2026-12-11 19:40 UTC · Daily check EP1-12 + payoff-caption test (IG media/info JSON in Browser 2, YT Studio list in Browser 1, text only)
| ep | caption style | IG views | IG likes / comments / shares | YT views |
|---|---|---|---|---|
| EP1 | old | 117 | 0 / 1 / 0 | 12 |
| EP2 v2 | old | 127 | 2 / 0 / 0 | 1 |
| EP3 v2 | old | 119 | 1 / 0 / 0 | 5 |
| EP4 v2 | old | **1,130** | 16 / 0 / 0 | 9 |
| EP5 v3 | fact-first | 114 | 0 / 0 / 0 | 4 |
| EP6 v3 | fact-first | 143 | 4 / 0 / 0 | 8 |
| EP7 v3 | fact-first | 143 | 1 / 0 / 0 | 6 |
| EP8 v3 | fact-first | 173 | 4 / 0 / 0 | 7 |
| EP9 v3 | fact-first | 121 | 3 / 0 / 0 | 16 |
| EP10 v3 | **payoff-first** | 137 | 1 / 0 / 0 | 13 |
| EP11 v3 | **payoff-first** | 144 | 2 / 0 / 0 | 8 |
| EP12 v3 (5 h) | **payoff-first** | 127 | 2 / 0 / 0 | 2 |
Teaser: 189 IG / 5 YT. Totals: IG ~2,780 views, 36 likes, 0 shares, **1 follower**. YT: 96 views on 12 Shorts + teaser, **4 subscribers**, 57 views in 28 days.

Read:
- Payoff-first captions did NOT change IG reach: EP10-11 average 140 vs EP5-9 average 139. Every reel except EP4 still stops at IG's first test batch (114-173) and gets no second push.
- On YT, EP9 (16) and EP10 (13) are the top two Shorts; the new YT titles may help a little, but numbers are too small to call.
- Still 0 shares on all 13 reels. Caption text is not the bottleneck; the reel itself (first 1-2 seconds, 2 s avg watch on EP1) is the likely limiter. Next test should change the video opening, not the copy.

## 2026-12-12 10:15 UTC · Daily check EP1-14 (IG media/info JSON in Browser 2, YT Studio list in Browser 1, text only)
| ep | IG views | IG likes / comments | YT views |
|---|---|---|---|
| EP1-12 | unchanged from Dec 11 (EP4 1,130; rest 114-173) | unchanged | EP4 9→10, EP9 16→20, EP10 13→17, EP12 2→5, rest same |
| EP13 (8.5 h) | 113 | 0 / 0 | 1 |
| EP14 (2.5 h) | 137 | 1 / 0 | 1 |
Totals: IG ~3,030 views (+250, all from EP13-14), 0 shares, **1 follower**. YT ~111 views (+15), **4 subscribers**, 0.2 h watch time in 28 days.

Read:
- Every IG reel froze overnight at its first test batch; none of EP1-12 gained a single view in 15 h. EP13-14 landed in the same 110-140 band. Nothing new is breaking out.
- YT still trickles on the "myth-busting" titles (EP9 Ahalya, EP10 bow) but EP13-14 got 1 view each so far.
- Schedule on track: autopost Action green (07:52Z), EP13+EP14 live on both, EP15 on IG calendar for 14:30Z, 31 Shorts scheduled in Studio (EP15-45). Opening v2 YT test (EP32/37/42) still pending, earliest read Dec 19.

## 2026-12-12 16:30 UTC · Afternoon check (YT public channel page, cloud browser, text only)
Chrome (Browsers 1/2) was offline, so Instagram could not be read (logged-out IG shows only a login wall). YT read from the public Shorts list of @ramayan.retold.
| ep | YT views 10:15Z → 16:30Z |
|---|---|
| EP1 | 12 → 15 |
| EP8 | 7 → 10 |
| EP9 | 20 → 21 |
| EP12 | 5 → 9 |
| EP13 | 1 → 5 |
| EP14 | 1 → 6 |
| EP15 (2 h) | new → 1 |
| rest | unchanged |
Totals: YT ~132 views (+21 in 6 h, incl. 5 on the EP1 teaser), **4 subscribers** (no change), 16 Shorts public. IG: not read this check (last: ~3,030 views, 1 follower, 0 shares).

Read:
- YT gains are small and spread over the newest Shorts (EP12-14); nothing is taking off.
- IG needs Chrome Browser 2 online for the media/info JSON method.

### 17:20 UTC addendum · Instagram (media/info JSON in Browser 2, text only)
- EP4-14: every reel exactly the same as 10:15Z (EP4 1,130; EP13 113; EP14 137; rest 114-173). EP1-3 not in the loaded grid, assumed unchanged.
- EP15 (2.8 h): 126 views, 4 likes, 0 comments, 0 shares. Same ~110-140 first-batch band.
- Totals: IG ~3,160 views (+126, all EP15), 0 shares, **1 follower**.

## 2026-12-13 21:15 UTC · Daily check EP1-18 (IG media/info JSON, YT Studio list, text only)
| ep | IG views (likes) | YT views |
|---|---|---|
| EP13 | 113 (0) | 10 |
| EP14 | 137 (1) | 22 |
| EP15 | 126 (4) | 15 |
| EP16 | 139 (2) | 0 |
| EP17 | 120 (0) | 3 |
| EP18 (7 h) | 126 (3) | 0 |
| EP1-12 | unchanged since Dec 12 (EP4 1,130; rest 113-173) | EP9 21, EP10 20, EP1 16, rest 1-13 |
Totals: IG ~3,550 views incl. teaser (+390 vs Dec 12, all from EP16-18), **0 shares**, **0 followers** (was 1). YT ~190 views (+58 vs Dec 12 16:30Z), **4 subscribers**, 162 views / 0.3 h watch time in 28 days. Dec 10 baseline was IG ~2,350 / 1 follower, YT 32.

Read:
- IG: every reel stops at its ~115-140 first test batch; still only EP4 ever broke out. Lost the 1 follower.
- YT is the only thing growing, slowly: EP14 "Never Swear Before You Listen" (22) and EP15 (15) are the new top Shorts; EP16-18 not picked up yet.
- Opening v2 YT test (EP32) goes live Dec 18; EP46-52 v3 test reads Dec 26.

## 2026-12-16 21:10 UTC · Daily check EP1-27 (IG media/info JSON in Browser 1, YT Studio list, text only)
| ep | IG views (likes) | YT views |
|---|---|---|
| EP19 | 129 (0) | 3 |
| EP20 | 119 (2) | 24 |
| EP21 | 111 (3) | **35** (top) |
| EP22 | 123 (1) | 18 |
| EP23 | 123 (0) | 21 |
| EP24 | 116 (1) | 2 |
| EP25 (20 h) | 143 (1) | 3 |
| EP26 (14 h, new sound) | 114 (0) | 4 |
| EP27 (7 h, new sound) | 121 (2) | 3 |
| EP1-18 | unchanged (EP4 1,130; rest 113-173) | small gains: EP15 18, EP14 24 |
Totals: IG ~4,500 views incl. EP1-3 + teaser, **0 shares**, **0 followers**. YT ~340 public Short views, 311 views / 0.6 h watch time in 28 days, **4 subscribers** (no change).

Read:
- IG: still every reel stops at its ~110-145 first test batch; nothing new broke out. New-sound reels (EP26-27) land in the same band so far (too early to judge).
- YT: slowly doubling every ~3 days (190 -> 340). Bharat/Guha/Chitrakoot Shorts (EP20-23) got 18-35 each, the best run yet.
- No test episode has aired yet: Opening v2 YT test EP32 goes out Dec 18, EP37 Dec 19, EP42 Dec 21; v3 test EP47/49/52 Dec 23-25.

## 2026-12-18 22:50 UTC · Daily check EP26-33 (IG media/info JSON in Browser 1, YT Studio list, text only)
| ep | IG views (likes) | YT views |
|---|---|---|
| EP26 | 115 (0) | 10 |
| EP27 | 121 (2) | 17 |
| EP28 Anasuya gift | 133 (1) | **47** (top Short ever after EP4 IG) |
| EP29 Viradha | 131 (1) | 23 |
| EP30 | 129 (1) | 4 |
| EP31 (21 h) | **12** (4) | 12 |
| EP32 (15 h, YT Opening v2 test) | 140 (3) | 12 |
| EP33 (8 h) | 113 (1) | 5 |
Totals: YT ~500 public Short views (340 on Dec 16), 452 views / 0.9 h watch time in 28 days, **5 subscribers** (+1). IG still 1 follower, 0 comments on new reels.

Read:
- YT keeps growing (~+80 views/day). EP28 "The Gift That Made Sita Glow for 14 Years" is the best new-sound Short (47 in 2 days).
- IG: every reel still stops at ~110-145. EP31 stuck at 12 views: Instagram likely did not push it (check it in the app).
- EP32 Opening v2 is too young to judge; read it with EP37/EP42 after Dec 21.

## 2026-12-19 22:35 UTC · Daily check EP26-36 (IG media/info JSON in Browser 1, YT public watch-page view counts; Browser 2 offline)
| ep | IG views (likes) | YT views |
|---|---|---|
| EP26 | 115 (0) | 11 |
| EP27 | 121 (2) | 17 |
| EP28 Anasuya gift | 133 (1) | **47** |
| EP29 Viradha | 131 (1) | 34 |
| EP30 | 129 (1) | 4 |
| EP31 | 12 (4) | 17 |
| EP32 (YT Opening v2 test) | 140 (3) | 19 |
| EP33 | 116 (1) | 11 |
| EP34 Jatayu (21 h) | 133 (3) | 20 |
| EP35 Shurpanakha (15 h) | 131 (1), 1 comment | 12 |
| EP36 Fourteen demons (8 h) | **175** (3) | 1 |
IG: 1 follower, 43 posts. YT subscribers not read (Studio for Ramayan Retold is only in Browser 2).

Read:
- IG: still stuck at ~115-145 per reel. EP36 at 175 after 8 h is the best non-EP4 start in a week; watch it. EP31 still 12 (not pushed).
- YT: EP26-35 now ~200 views total, up ~+50 since yesterday. EP29 grew 23 -> 34. EP32 Opening v2 (19) is in line with its neighbours, too early to call; read with EP37/EP42 after Dec 21.
- No YT Analytics token yet, so "stayed to watch" still unknown.

## 2026-12-20 04:40 UTC · Why EP36 "Fourteen demons" broke out on IG (Pankaj asked)
IG media/info (Browser 2): **EP36 609 views, 12 likes** in ~14 h (was 175 at 8 h, so it passed IG's ~120-view test batch into a second wave). Every other reel EP26-37 sits at 112-140 views, 0-3 likes. Only EP4 did this before.

Same as neighbours (so NOT the cause): new voice 18 + SFX (all EP26+ have it), cinematic music (EP29/EP33 also cinematic, 131/116), 8 PM IST slot (EP30/EP33 same slot, 129/116), no Opening v2 (EP36 is a control), length 76 s (longer than most).

What is different (best guess, no IG retention data to prove it):
1. Hook is a concrete, checkable promise: "Fourteen demons attacked. Ram needed exactly fourteen arrows." Viewers stay to see if it's true.
2. A live countdown pays it off: "Four. Five. Six. Seven... Thirteen. And fourteen." Counting makes people watch to the end (completion), and the count is short, rhythmic lines.
3. One continuous action scene (warning, laugh, arrows) instead of plot summary; hero wins against odds.
4. Ends on a bigger threat (army of fourteen thousand), so the story opens up instead of closing.
5. Like rate ~2% vs ~1% elsewhere: people enjoyed it, which feeds the second push.

Copy cheaply (test on 2-3 upcoming scripts first, per the small-sample rule):
- Number hook + on-screen countdown payoff: pick a scene with a countable thing (arrows, days, heads, steps, lamps) and count it out loud.
- Prefer one action/feat scene per reel over multi-event recaps.

## 2026-12-20 22:50 UTC · Pankaj: "Episode 34 is working really well, check why"
Fresh numbers (IG media/info + YT Studio, Browser 2): **EP34 Jatayu = IG 133 views / 3 likes, YT 29 views**, the same as its neighbours (IG 116-140, YT 5-49). The reel that is actually working is **EP36 "Fourteen demons": IG 1,116 views, 22 likes** (was 609 at 04:40 UTC, still climbing; YT only 13). Likely a voice-call mishearing of 36 as 34; asked Pankaj to confirm. EP36 analysis: see the 2026-12-20 04:40 entry above. Unconfirmed until Pankaj answers.
- Update 22:55 UTC: the reel Pankaj called "Episode 34" is **EP36 Fourteen demons** (his IG Insights PDF). Insights: 1.1K views, 1K viewers, **avg watch 19.1 s of 75 s (~25%)**, 22 likes, **4 shares (first shares on any reel)**, 1 save, 0 comments. Shares are the likely trigger for the second push; the 19 s average says most viewers still leave in the first third, so the hook and countdown pull, but the middle does not hold.

## 2026-12-21 02:30 UTC · All four channels (IG media/info JSON + public YT Shorts pages, Browser 2, text only)
**English IG** @ramayan.retold: 1 follower, 48 posts. EP31-41 sit at 103-140 views (EP31 still 12). **EP36 Fourteen demons 1,117 views / 22 likes**, now flat (1,116 at Dec 20 22:50).
**English YT** @ramayan.retold: 5 subscribers, ~680 views on the public Shorts. Top: EP28 Anasuya gift 49, Guha river 39, EP35 Shurpanakha 36, EP29 Viradha 34, EP34 Jatayu 29. EP36 only 13 on YT. EP37 (Opening v2 test) 21, in line with neighbours.
**Hindi IG** @ramayan.retold.hindi: 0 followers, 5 reels. HI-EP2 262 views / 6 likes, HI-EP3 147, HI-EP5 158 (live 00:59Z). **HI-EP1 and HI-EP4 show 0 views: media/info says integrity_review_decision "pending"** (Instagram is holding them in review, not showing them).
**Hindi YT** @ramayanretoldhindi: only HI-EP1 public (2 views). 4 of 52 uploaded; channel upload limit pauses autopost-hi until 04:02Z, so YT will run days behind the 8/day slots.

Read: same picture as last week. Every reel gets IG's ~120-view test batch and stops, except number-hook EP36. Hindi IG starts a bit higher (EP2 262) on a brand-new account.

## 2026-12-22 13:15 UTC · All four channels (public YT Shorts pages, text only; Instagram NOT readable)
**Hindi YT** @ramayanretoldhindi: 5 subscribers, 14 Shorts public, **~4,755 views in ~36 h** (avg ~340). HI-EP5 Tataka ~1.2K, HI-EP3 Four princes ~1.1K, HI-EP12 543, HI-EP2 541, HI-EP6 256. Lowest: HI-EP9 22, HI-EP14 40 (~2 h old), HI-EP4 41.
**English YT** @ramayan.retold: 5 subscribers, 45 Shorts public, **794 views in total** (avg ~18; ~680 on Dec 21). Top: EP28 50, EP38 46, EP35 45, EP21 40, EP37 39.
**Opening v2 test, English YT**: EP32 24 (neighbours EP31 20, EP33 17), EP37 39 (EP36 16, EP38 46), EP42 1 after ~23 h (EP41 10, EP43 2). No clear win.
**Instagram, both accounts: not read.** Browser 1 and Browser 2 both open on Instagram's "We locked your account" page. The page does not name the account; the Hindi one is known locked, the English one is unconfirmed. Did not touch the page. Last read is Dec 21 02:30 UTC, above.

Read: Hindi gets ~19x the views per Short of English on YouTube with the same stories, on a brand-new channel. Views only: watch time is not available (no Analytics key).

### 2026-12-22 13:20 UTC addendum · Instagram (public pages, Browser 2 logged out)
**Hindi IG** is publicly visible: 1 follower, HI-EP7 to HI-EP18 = 1,509 views, 121-138 each except HI-EP8 213 and HI-EP15 0. HI-EP19 is NOT live (HI-EP18 is the newest reel).
**English IG @ramayan.retold shows "Profile isn't available"** on two loads, while Hindi and an unrelated profile open normally. Browser 1 still shows the lock page after Pankaj said to try again. So the English account may be the one that is locked, or locked as well; the page doesn't name it. Its scheduled reels may not go out. No numbers readable.

### 2026-12-22 19:33 UTC · Instagram is back (public pages, Browser 2 logged out)
Both profiles open publicly again. Both browsers are logged out of Instagram, so scheduled posts can't be checked.
**English IG**: 1 follower. **EP41 Maricha warns 548 views** (third reel to pass the ~120-150 test batch, after EP4 and EP36). EP39 156, EP43 151, EP42 139, EP40 114, EP36 1,119.
**Missing: EP44 (Dec 22 07:30Z) and EP45 (14:30Z) are not on the profile**; the newest reel is EP43. Their slots fell while the profile was unavailable (likely cause, not confirmed). Check scheduled_content after login.
**Hindi IG**: 1 follower, EP7-18 unchanged (~1,510 views), EP19 not live. Posting stays on hold until Pankaj says resume.

### 2026-12-22 23:15 UTC · IG catch-up after the lock (Browser 1)
EP44 published 23:13Z (reel DhPhS7TuE8W; review "pending" right after posting, same flag HI-EP1/EP4 had when stuck at 0 views, so check it). EP45 moved to Dec 23 04:30Z, 3 h after EP46 and 3 h before EP47, to keep posts spaced out.

## 2026-12-23 01:50 UTC · All four channels (YT public Shorts pages + IG grid and media/info JSON, Browser 1, text only)
Compared with Dec 22 13:15 UTC (~12.5 h earlier).
**Hindi YT**: 10 subscribers (was 5), 17 Shorts public, **~6,665 views** (was ~4,755 on 14). Same 14 Shorts: ~5,894 (+~1,140). EP5 Tataka ~1.4K, EP3 ~1.1K (YouTube rounds both), EP12 711, EP2 569, EP15 557, EP13 447. Low: EP9 28, EP4 51. EP17 2, only ~20 min old.
**English YT**: 5 subscribers (same), 46 Shorts public, **840 views** (was 794 on 45). Top EP28 50, EP38 47, EP35 46, EP37 45. EP44 26 (was 8).
**English IG**: 1 follower (same), 44 full episodes = ~8,070 views. EP44 False sage 186 about 2.5 h after posting, already above the usual 111-156. EP43 154, EP41 548 (flat, 13 likes, 4 shares), EP36 1,119 (flat, 22 likes, 4 shares). EP45 not due until 04:30 UTC.
**Hindi IG**: 1 follower (same), 18 reels = 2,331 views; EP7-18 unchanged at 1,509. EP2 308, EP5 232, EP8 213. **EP1, EP4 and EP15 are still at 0.** Posting still on hold.
**Correction**: integrity_review_decision is "pending" on all 23 reels checked, EP36 (1,119 views) included, so that flag does not explain the 0-view reels. Cause unknown.
Views only: watch time is not available from these pages.

## 2026-12-23 19:15 UTC · Why Hindi YouTube spiked (YouTube Studio, 28 days to Dec 22, read only)
Studio totals: Hindi 7,779 views (Dec 21 ~3K, Dec 22 ~4.5K); English 898. Public pages now: Hindi ~10,500 on 24 Shorts.

| | Hindi | English |
|---|---|---|
| Shorts feed views | 4,773 (61.4%) | ~45 (5.0%) |
| Search views | 2,956 (38.0%) | ~805 (89.6%) |
| Stayed to watch | 35.2% | 49.0% |
| Top search terms (share of search) | ramayan 30.8%, रामायण 8.2%, new ramayan 1.7% | ahalya 1.2%, ramayan 0.9% |

Per Short, since published (feed / search): EP5 Tataka 11.5 / 88.4 ("ramayan" = 53.5% of its search); EP3 83.3 / 15.8; EP12 83.8 / 15.6; EP15 68.6 / 30.8; EP19 73.5 / 26.3.
Stay to watch / avg % viewed: EP3 57.3 / 52.9 (best on both); EP5 36.1 / 34.1; EP12 34.5 / 39.1; EP15 19.3 / 39.3.

Read:
1. Feed distribution is the biggest gap (~100x English). Cause of YouTube's choice is inferred: Hindi audience match.
2. EP5 ranked for the broad search "ramayan": ~1,300 of ~2,956 search views. One-off so far: ~1,200 views Dec 21, ~270 Dec 22.
3. EP3 earned its feed push with the best retention. But EP15 got views at 19% stay, so retention does not explain everything.
4. 8 posts a day = more tries, not a proven boost (YouTube says volume itself doesn't help).
5. Film Ramayana: Part 1 (Nov 5) probably lifts "ramayan" searches; "new ramayan" / "nai wali ramayan" show up but are small. Unproven.
Not the cause: subscribers (0% of watch time) or a better hook (English has the higher stay rate, on very few feed views).
Caution: only ~2.6K of 7.7K are engaged views; +10 subscribers; ~100% new viewers.
Method: Studio opens in Browser 1 with `?authuser=1` on /channel/<id>/analytics/hub_content, no account switch needed. Per video: /video/<id>/analytics/tab-reach_viewers.

### 2026-12-23 19:55 UTC · Test started: "Ramayan" in English letters in every Hindi YouTube title
Pankaj asked for it on scheduled and public Shorts. All 52 titles now end "| रामायण Ramayan" (EP1-34 edited or uploaded that way, EP35-52 on upload). Baseline: search = 38.0% of Hindi views (2,956 of 7,779, 28 days to Dec 22). Compare the search share around Dec 27.
How: Studio > Content > Shorts, tick, Edit > Title > "Insert at end" (never "Replace all", it overwrites the whole title).

### 2026-12-23 20:00 UTC · Test: EP3-style opening on 3 scheduled Hindi episodes (Pankaj's card pick)
Copies `ep48-jatayu-last-words-v2-hi`, `ep49-jatayu-funeral-v2-hi`, `ep52-shabari-v2-hi`; only line 0 and shot 0 changed. NOT in the queue: Pankaj sees them first, then `video` in schedule/autopost-hi.json is pointed at the v2 file before the Dec 27 slots.
What EP3 does (57% stayed): one concrete odd fact plus its result ("drank it twice, that is why twins"), an action with a prop from the first frame, two cuts inside the hook, a huge glowing word on the key word.
New hooks: EP48 "both wings cut, yet it lived until it gave one name"; EP49 "Ram could not light his father's pyre, but lit this bird's himself"; EP52 "she tasted every berry first, that is why Ram got only sweet ones" (popular retelling, the episode says so).

### 2026-12-23 23:30 UTC · EP3-style openings approved and queued
Pankaj picked "Use all 3": EP48, 49, 52 now use the -v2 files in schedule/autopost-hi.json (YouTube Dec 27, same slots; Instagram takes the same `video` field). Compare from Dec 29: stayed-to-watch of EP48/49/52 against EP46/47/50/51 (old openings). Win = +10 points on average.

### 2026-12-24 00:10 UTC · Story and voice check of everything not live yet (Pankaj's ask)
Pankaj: EP52's line did not make sense, and every voice must be checked against the story before upload. Read all queued scripts and transcribed all 37 waiting videos (Hindi EP25-52, English EP47-55). English: all fine. Hindi: unclear lines fixed and re-rendered in EP27, 30, 38, 39, 43, 48, 49, 50, 51, 52 (EP52 now "इसीलिए राम को मीठे फल मिले"). EP35 line 9 had about 2 s of made-up words after the sentence (a voice model slip the script check cannot see): re-rendered. Old YouTube copies of EP27 and EP30 set to Private (`ytPrev`), new ones upload in the same slots. Rule: docs/HINDI.md "Story and voice check".

### 2026-12-24 03:25 UTC · Numbers check, all four channels (public counts)
| Channel | Views | Since Dec 23 16:45 UTC | Videos | Followers |
|---|---|---|---|---|
| Hindi YouTube | ~11,143 | +1,118 | 25 | 11 |
| English Instagram | 8,684 | +124 | 48 | 1 |
| Hindi Instagram | 2,456 | +124 | 19 | 1 |
| English YouTube | 920 | +35 | 48 | 5 |

Hindi Instagram EP1 and EP4 still at 0, EP15 at 1 (cause unknown). No channel gained a follower.

### 2026-12-24 03:50 UTC · Four-channel audit (docs/AUDIT_2026-12-24.md)
Hindi YouTube audience (Studio, 28 days to Dec 22): India 91.5%, age 25-44 68%, male 67%, **TV 24% of watch time**, 100% new viewers, 35% stayed, avg 41% watched, 2,668 engaged of 7,779 views, ~1 subscriber per 1,000 views. Stay rate per Short runs 17% to 57% (EP3 best). Hindi Ramayan Shorts that reach crores are standalone secrets about Hanuman, Ravan, Jatayu. Plan and Dec 29 win rule are in the audit file.

### 2026-12-24 · Pankaj on the joined Bal Kand (EP1-12, 11:14)
"It's little disconnected, but as a story, it looks good." Wants 125% of its speaking speed, story-wise sections, horizontal format, good props and movement, script and emotions, animation and music effects. "The script should be more engaging. People should stay to watch." Sample made: `episodes/long01-bal-kand-hi`, waiting for his review.

### 2026-12-24 · Pankaj on the horizontal sample (first 2.5 minutes)
"This is good". Full version made in the same style (8:06, ten chapters), waiting for his review.

### 2026-12-24 · Pankaj on EP46 A (synth music) vs B (recorded cinematic music)
Picked B: "Yeah, lock that in." Recorded music is now the default for new renders; queued videos are unchanged.

### 2026-12-24 14:30 UTC · Numbers check, all four channels (public counts)
| Channel | Views | Since 03:25 UTC | Videos | Followers |
|---|---|---|---|---|
| Hindi YouTube | ~12,025 | +882 | 30 (+5) | 11 |
| English Instagram | 8,698 | +14 | 48 | 1 |
| Hindi Instagram | 2,575 | +119 | 20 (+1) | 1 |
| English YouTube | 969 | +49 | 48 | 5 |

Hindi YouTube counts over 1,000 are rounded by YouTube, so its total is approximate. Hindi Instagram EP1 and EP4 still at 0, EP15 at 1. No follower change.

### 2026-12-26 · Pankaj on the drama sound scene, version 3
"Voices are great. Audio is great. Everything is great except the script. Make them interesting: hook, then some change, reward." Also asked for market research. Result: `docs/SCRIPT_METHOD.md` (5 steps) and three sample scripts in `docs/SAMPLE_SCRIPTS_2026-12-26.md`, waiting for his pick. Nothing recorded or scheduled.

### 2026-12-26 · Pankaj picked "Ravan's fear"
First full Hindi Short with the 5-step script and the drama sound: `episodes/fm04-ravan-fear-hi` (50 s), project files `reels/hindi/famous-moments/HI-SAMPLE-4-ravan-fear.mp4`. For his review; not scheduled.

### 2026-12-28 16:15 UTC · Numbers check, all four channels
| Channel | Views | Since Dec 24 14:30 UTC | Videos | Followers |
|---|---|---|---|---|
| Hindi YouTube | ~29,135 | +~17,100 | 55 Shorts + 1 long (14 views) | 23 (was 11) |
| English Instagram | 11,269 | +2,571 | 56 reels | 1 |
| Hindi Instagram | 2,888 | +313 | 23 reels | 1 |
| English YouTube | 1,386 | +417 | 56 | 6 (was 5) |

Hindi YouTube, 28 days (Studio): search 61.6% of views, Shorts feed 37.3%, 31.9% stayed to watch. Top: EP35 Shurpanakha ~2,900, EP27 sandals ~1,700.
English Instagram: EP55 1,071 in ~15 h, EP51 703; the rest stay around 110-200.

Famous moments (win = 50% stayed, or 3x same-day episodes): fm01 1,000 views, 54.4% stayed (4.5x the average of that day's EP39-45); fm02 707 views, 67.9% stayed (1.8x EP46-52). Both pass on stay rate. fm03 39 views after 4 h, too early.
New openings (win = +10 points; live ~1 day, early): EP49 42.4%, EP52 27.3%, EP48 only 5 views (no reading). Old openings: EP46 35.6%, EP47 27.0%, EP50 32.5%, EP51 35.1% (average 32.6%). No clear win so far.
Queue files: no English video after EP55 (Dec 28); Hindi YouTube has nothing between fm03 (Dec 28) and the vertical Bal Kand (Jan 3).

### 2026-12-28 17:40 UTC · Every video on all four channels, and the 10-day plan (docs/PLAN_2026-12-29.md)
- Hindi YT stay rate by story type: famous secret (fm01-02) 61%, strange foe or creature (13 eps) 39%, exile and family drama EP13-28 24%. Views and stay rate do not correlate (0.02).
- Views are mostly the search word "ramayan": EP35 77% search / 11.5% feed, EP27 84 / 15, EP49 93 / 7. Famous moments are feed-driven: fm01 66% feed, fm02 83%.
- Unique viewers: fm01 509 and fm02 405 in 1-2 days, against EP35 616 (3.0K views), EP27 392, EP49 347.
- Likes per 1,000 views: fm01 21, channel 9. Subscribers under 1 per 1,000.
- Midday slots (05:30-09:30Z): median 1,064 views (15 Shorts) against 335 at other slots (35). Confounded by topic and late uploads: a hint only.
- Comments from viewers: 2 in total ("Useless things" on Hindi fm02; a Hanuman/Wukong remark on English YT EP55).
- English IG 11,361 views; breakouts EP55 1,160, EP4 1,130, EP36 1,119, EP51 703, EP41 548. Hindi IG 2,905.
- Method: Studio "Advanced mode" gives the whole table in one page: /channel/<id>/analytics/tab-overview/period-lifetime/explore with dimension=VIDEO and t_metrics EXTERNAL_VIEWS, SHORTS_FEED_IMPRESSIONS_VTR (stayed), AVERAGE_WATCH_PERCENTAGE, SUBSCRIBERS_NET_CHANGE, RATINGS_LIKES, SHARINGS. Top 50 rows only.

### 2027-01-01 15:05 UTC · January 1 check: squirrel, EP53, Kumbhakarna (Hindi YouTube, public pages only)
Pankaj's Chrome was offline, so **stayed to watch, traffic source and unique viewers are missing**, and Instagram was not checked.

| Video | Lane | Live for | Views | Likes |
|---|---|---|---|---|
| fm03 squirrel | famous | 4.1 days | 95 | not shown |
| EP53 Sugriva pact | story | 3.3 days | 799 | 10 |
| fm05 Kumbhakarna | famous | 2.1 days | 60 | not shown |
| EP54 seven trees | story | 1.3 days | 204 | 4 |
| fm06 sindoor | famous | 3 hours | 40 | 2 |

- On views, story is ahead: both newer famous videos are far below fm01 (1,062) and fm02 (754). fm01 added only 5 views since Dec 28 and fm02 80, while EP35 went from 2,769 to 5,633 and EP49 from 1,064 to about 1,300.
- Not proof that famous moments fail: views did not track stay rate on Dec 28, big story counts came mostly from search, and the lanes use different slots (07:30Z story, 12:00Z famous).
- Decision: **plan unchanged** for Jan 4-7. The plan's switch to two famous per story needs famous > 50% and story < 35% stayed, which cannot be read yet, and the views do not support it. Read stay rate for fm03, fm05, fm06, EP53, EP54 on Jan 4 or as soon as Chrome is online.
- Channel totals: Hindi YouTube ~33,700 on 59 Shorts (was ~29,135 on 55), 25 subscribers (was 23); about 2,900 of the gain is EP35. English YouTube 1,550 on 59 (was 1,386 on 56), 7 subscribers (was 6). Long video not counted.
- Method without Chrome: curl of /@handle/shorts from the sandbox works (48 Shorts, then a youtubei/v1/browse continuation for the rest); /shorts/<id> gives exact views. Counts over 1,000 in the list are rounded.
