# Why every reel stalls at ~150 views (2026-12-13)

Pankaj asked: "what is going wrong, find answers". Two earlier diagnoses exist and are not repeated here:
`docs/REACH_DIAGNOSIS.md` (static first 1-2 s, 0 shares) and `docs/AUDIT_2026-12-12.md` (strict story order,
65-70 s length, flat look). This file adds **new evidence**: what other English Ramayan Shorts get, and what our
own Instagram posts look like from the inside.

Tags: **[seen]** = a number I read myself on 2026-12-13. **[inferred]** = my judgement from that evidence.

## Our numbers (stats check, PR 91)
IG: 18 reels, ~3,550 views, every reel 113-173 except EP4 (1,130). 0 shares, followers 1 -> 0. YT: ~190 views,
4 subs, best Short 22 views. Hooks, captions, music, hashtags and post times all changed over 2 weeks, and the
113-173 floor did not move once. **[seen]**

## New evidence 1: other English Ramayan Shorts (YouTube search, read as text)

| Channel (subs) | Short | Length | Views | Format |
|---|---|---|---|---|
| Claude the Narrator (9.1K) | "Vishnu's Daily Routine Covers All 4 Corners of India" | ~60 s | 341K | myth linked to today |
| Claude the Narrator | "At Tirupati, a Door Around God Stays Shut 355 Days a Year" | ? | 270K | myth linked to today |
| Claude the Narrator | "December 14 Is Ram and Sita's Wedding Day. Families Won't Marry on It." | ? | 203K | myth linked to today |
| Claude the Narrator | "Ravana Cut Off 9 of His Own Heads. Here's His Whole Life in..." | 102 s | 90K | one famous character |
| DiamondDash (1.3K) | "The Squirrel Who Helped Rama" (animated) | 60 s | 622K | famous, emotional moment |
| Kaal Pothi Official (209) | "Lakshmana's Forgotten Wife Did Not Know Him" (Urmila) | 73 s | 208K in 2 days | hidden side of a famous character |
| Historywithady | "The Ramayana in 60 Seconds" | 59 s | 196K | whole story, one Short |
| Claude the Narrator | "The Entire Ramayana in 60 Seconds" | 60 s | 189K | whole story, one Short |
| ViralClips | "Jatayu's Goosebumps Entry vs Ravana" | 27 s | 785K | famous action clip |
| **2DWorld English** | "The Sage Asked For... Rama! / Ramayana Episode 2", "Rama Was Born... Episode 2" | ? | **1-20 each** | **serial, in story order** |
| "Unsung Heroes of Ramayana EP3" | Trijata | ? | 21 | serial |

All **[seen]**. Claude the Narrator's last 24 Shorts all got 15K-750K; its titles connect the myth to something the
viewer has or does today (Ganga jal in your home, wedding cards, a temple you can visit, a date on the calendar).

What this shows:
- **English is not the blocker.** English Ramayan Shorts reach 200K-750K, even on 209- and 1,300-sub channels.
  **[seen]** (This weakens cause #4 in REACH_DIAGNOSIS.)
- **Length is not the blocker.** Winners run 27-102 s; 60-73 s is normal. **[seen]**
- **Tiny channels break out**, so a new account is not stuck by itself. **[seen]**
- **Serial "Episode N, in order" channels get the same dead result as us, or worse** (1-20 views). Every winner is
  standalone: a famous moment, a hidden side of a famous character, a link to today, or the whole story at once.
  **[seen titles; the cause is inferred]**

## New evidence 2: inside our Instagram posts (media info JSON, Browser 2)
- All 12 grid reels: `product_type` clips, original audio, no originality flag, `is_shared_to_fb` = **false** on every
  reel, stored at **720x1280** (we render 1080x1920 at ~1.9-2.9 Mbps). **[seen]**
- No sign of a restriction in the post data (no warning, no originality flag). IG's "Account Status" and
  "recommendation eligibility" pages are **app-only**; web returns "page not available". So I could not rule out a
  restriction. **[seen]** Pankaj must check this on the phone.
- 3 posts a day, same template, same opening shape. **[seen]**

## Top 3 causes, ranked by confidence

### 1. The topics are "next chapter" plot, which strangers don't care about (high)
Each reel is a chapter of a series, about a moment most people don't know (Viradha, Akampana, Sharabhanga...).
A cold viewer in the feed has no reason to stay or send. Every winner above is a standalone hook about a moment or
person people already love, or a link to their own life; the one other serial English channel is as dead as ours.
EP4, our only hit, was the only reel that promised the viewer something for themselves. **[seen + inferred]**
- **Cheap test (3 reels):** render the 3 famous-moment Shorts already scripted (`episodes/hit01-03`), but retitle them
  in the winners' styles: one "link to today" (Diwali lamps: "Why every Indian home lights lamps on one night"), one
  "hidden side of a famous character" (Lakshman Rekha), one famous emotional moment (Hanuman's leap). Post as extras,
  YT first, then IG. **Win = any reel over 1,000 views on either app, or any share, within 3 days.**

### 2. The first second still looks like a kids' explainer, so people swipe (medium-high)
Average watch on EP1 was 2 s, and the floor never moved while the words changed, so it is the picture, not the text.
REACH_DIAGNOSIS covers this; the Opening v2 YT test (EP32 Dec 18, EP37 Dec 19, EP42 Dec 21) is already live.
**[seen + inferred]**
- **Cheap test (0 extra cost):** read the Opening v2 YT result on Dec 22 vs the episodes around them. Give the 3
  famous-moment Shorts in cause 1 the dark close-up opening, so the two tests share the work.

### 3. The account sends weak trust signals (medium-low, partly unknown)
0 followers, a repurposed account, every reel kept off Facebook, 3 template posts a day (the pattern YouTube's July
2026 rule flags as "repetitive"), and an Account Status nobody has checked. None of these alone explains a 2 s watch,
but together they can keep each reel in a small test batch. **[inferred]**
- **Cheap test (10 min, phone):** (a) IG app > Settings > Account Status: screenshot "Can your content be
  recommended?"; (b) turn on "Share reels to Facebook" for the next 3 reels; (c) 1 post/day from Dec 26 is already
  set. **Win = Account Status all green (rules this out), or the next 3 reels clear 300 views.**

## What I could not check
- I did not watch the winners frame by frame (text only, no screenshots), so their visual style is unverified.
- No share or retention numbers for other creators, only views.
- YT Analytics (viewed vs swiped) still needs the `YT_ANALYTICS_TOKEN` secret.
