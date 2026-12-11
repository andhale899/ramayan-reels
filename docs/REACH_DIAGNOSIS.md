# Why the reels aren't reaching people: diagnosis, 2026-12-11

Asked by Pankaj: a detailed analysis of why @ramayan.retold (IG) and Ramayan Retold (YT Shorts) are not reaching
people or going viral. Built on the existing studies (docs/PERFORMANCE_STUDY.md, feedback/REFERENCE_REELS.md,
feedback/FEEDBACK.md, schedule/stats.json, PR 73), not redone. New evidence added here: frame grabs of the first
seconds of EP4 v2 and EP11 v3, and the current public statements on how IG ranks reels.

## The numbers in one paragraph
13 IG reels: ~2,780 views, 36 likes, 1 save, **0 shares**, **1 follower**. Every reel except EP4 stopped at 114-173
views, which is Instagram's first test batch (it shows each new reel to ~100-200 non-followers and only pushes it
further if that batch reacts well). EP4 got one second push (1,130) and then froze. EP1 average watch time: **2 s**
(phone app). YouTube: 96 views on 13 Shorts, 4 subs, 56-67% of viewers swiped away on EP3-5, most views from search,
not the Shorts feed. Changing captions, hashtags, music style, length and post time made no difference.

**Plain answer: the reels lose people in the first 1-2 seconds, and the few who stay find nothing worth sending to a
friend. Instagram reads that as "not interesting" and stops showing them.** Copy, hashtags and timing are not the
problem; the video opening and the "why would I share this" are.

## Root causes, ranked (most likely first)

### 1. The first 1-2 seconds don't stop the thumb (high confidence)
- Evidence: frames 0, 15 and 45 (0.0 s, 0.5 s, 1.5 s) of EP11 and EP4 are **almost identical**: a still, full-body
  character standing in the middle, a hook text block at the top AND a caption at the bottom (two things to read at
  once). Nothing moves for 1.5 s. The face is small (full body in frame), so there is no emotion to catch.
- EP1 average watch 2 s; YT 56-67% swiped away. IG's three ranking signals are watch time, likes per reach and sends
  per reach; if people swipe in 1-2 s, the first two fail, and the reel never leaves the test batch. That matches
  "every reel stops at 114-173" exactly.
- The hook words are fine (we fixed those). The picture under them is what people see first, and it is calm.

### 2. Nothing makes people send it (high confidence)
- 0 shares on 2,780 views. Sends per reach is the signal IG weights most for reach to non-followers.
- The story is told in order from the start (Valmiki, the yagna, the princes' childhood). These are "what happened
  next" facts, which a cold viewer has no reason to forward. EP4 (a secret that removes hunger) is the only one with
  a "you'd want this" angle, and it is the only one that got pushed.
- The reference reel (@hunbanimations, 24K shares) is a curiosity gap about the viewer's own world, answered at the
  end. Ours answers a plot question nobody asked yet.

### 3. The look reads as low-budget next to the niche (medium confidence, this is my judgement, not measured)
- Our characters are flat, jointed "paper puppet" figures shown full-body, with simple backgrounds. Big mythology
  pages in the feed today mostly use rich painted or cinematic art: close-up faces, dramatic light, fire, armies,
  slow camera pushes, epic music. Next to those, ours looks like a children's explainer, so mythology fans scroll
  past, and kids' audiences aren't on English mythology reels.
- I can't prove this from our numbers alone. A test (one reel in a richer style) would settle it.

### 4. English + robotic-adjacent voice narrows the audience (medium confidence)
- Most people who watch Ramayan reels are in India and watch in Hindi. English mythology is a much smaller pool,
  and the narrator is an AI voice. 100% of our viewers are non-followers, and the like rate (1-3%) is low.
- Hindi is already planned for month 2 (docs/HINDI_ACCOUNTS.md). It is the biggest lever on audience size, but it
  doesn't fix causes 1-2: a weak opening fails in Hindi too.

### 5. Brand-new, repurposed accounts with no seed activity (low-medium confidence)
- IG was an old "Alpha" account, YT was a pet-Shorts channel (30 Shorts deleted). Both now have ~0 followers, no
  stories, no highlights, no comments from other accounts. New accounts get small test batches anyway; a topic
  switch may make the first batches less well targeted. This slows things but doesn't explain the 2 s watch time.
- Cheap fixes: post 2-3 stories a week (phone), reply to every comment, comment on bigger Ramayan pages daily
  from the account (phone, 10 min), pin EP4 + EP1 on the grid.

### 6. Three posts a day (low confidence it hurts)
- Each reel still got its own ~120-view test batch, and EP4 broke out on a 2/day day, so there's no sign of
  cannibalization. But 3/day of the same format spreads effort; 1-2 stronger reels beat 3 average ones.

### 7. Not the cause (tested): captions, hashtags, post time, length, music style
- Payoff-first captions: EP10-11 avg 140 vs 139 before. Post time: EP2 and EP4 same slot, 127 vs 1,130.
  Length 43-61 s: no pattern. Music styles A-E: all in the same 114-173 band.

### YouTube Shorts specifics
- The Shorts feed is barely testing us (1-16 views each); most views come from search. YT ranks Shorts mostly on
  "viewed vs swiped away"; we lose 56-67% at the start (same cause 1). The channel's old pet audience doesn't help.
- YT can't be fixed separately: once the opening holds people, YT will test more. Keep uploading the same files.

## What we still don't know (and how to get it)
- Average watch time and 3-second hold for EP4 vs one flop: **only in the IG phone app** (Reel > View insights).
  Pankaj reading EP4, EP8 and EP11 once tells us whether EP4 held people longer or was luck. This is the single most
  useful number we're missing.

## Fix plan, next 3 days (Dec 12-14)
1. **Day 1 (Dec 12): "Opening v2" in the engine** (Sonnet subagent, code only, no new voice):
   frame 1 = close-up face or action already moving (zoom/shake in the first 0.3 s), ONE text block only (the hook,
   big, mid-screen; drop the bottom caption for the first 2 s), a hard visual change at ~1 s, the voice starting at
   0.0 s on the payoff. Re-cut the next 3 not-yet-live episodes with it (keep the rest of each video).
2. **Day 2 (Dec 13): test it fairly.** Post the re-cuts in their normal slots, and post EP4-style "sendable" standalone
   versions as **IG Trial reels** (shown only to non-followers, not on the grid) so a test can't hurt the page.
   Pankaj reads avg watch time on the phone for EP4, EP8, EP11 (5 minutes).
3. **Day 3 (Dec 14): read the result** (scripted stats check). Rule: if an Opening v2 reel passes ~300 views or gets a
   share, roll v2 to every future render; if not, the next test is the visual style (cause 3) on one reel.
- Meanwhile, every new script (EP46+): hook must be something the viewer can use or would forward (secret, rule,
  life lesson, "why we still do X today"), not a plot fact. Already in docs/EPISODE_WRITER_BRIEF.md.

Sources: IG ranking signals (watch time, likes per reach, sends per reach):
https://www.socialpilot.co/blog/instagram-reels-algorithm ,
https://uppbeat.io/blog/creator-news/whats-working-on-instagram-right-now-carousels-and-sends-says-adam-mosseri

## Update 2026-12-11: Opening v2 built, tried on 3 samples only
Pankaj chose a small test, not a bulk re-render. `src/main.js` now has Opening v2 + ending v2, switched on per episode by
`"opening": { "hook"?, "next", "share"? }` in script.json (no new voice needed): moving face close-up from frame 1 with a
push-in + shake, a hard re-frame at ~1 s, one big hook text (no caption/brand) until line 0 ends; at the last line the
scene dims to a "NEXT: ..." tease (the next episode's hook), a pulsing + FOLLOW button, "SEND THIS TO A RAMAYAN LOVER",
and the last 0.5 s dissolve into frame 1 so the reel loops. Samples: `episodes/test-ep32-agastya-vatapi`,
`test-ep37-one-vs-14000`, `test-ep42-golden-deer` (renders in the project files folder reels/samples-opening-v2/).
Not scheduled anywhere. Next step only after Pankaj reviews them.
