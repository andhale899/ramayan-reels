# Decisions made by Pankaj (newest last)

- 2026-12-06: English reels, Instagram growth goal, code-to-video explainer style, Kaggle for heavy processing, minimal tokens.
- 2026-12-06: Flat 2D illustrated; free AI voice; story told in order as numbered episodes with cliffhangers.
- 2026-12-06: Order of work: reusable character avatars + place backgrounds, then one small test (Sita Haran), then full episode; viral hooks, music, logo; self-improving from a feedback log.
- 2026-12-06: Built-in royalty-free music; hybrid assets considered (code characters stay identical).
- 2026-12-06 (test v1 review): improve character sizing and motion, period Indian clothes, bigger asset library, better audio, smaller subtitles and Part 2 text, camera moves per scene.
- 2026-12-06: Narrator: deep male storyteller. Look: classic Indian comic style (realistic proportions, dhoti, angavastram, jewellery, crowns). Music: changes with the scene (calm, tense, epic).
- 2026-12-06: Channel name: Ramayan Retold, handle @ramayan.retold (logo uses RAMAYAN RETOLD).
- 2026-12-06: Audio rework: voice = Chatterbox on Kaggle (free, MIT); music = ACE-Step 1.5 AI score on Kaggle (free, MIT).
- 2026-12-06: Keep everything in the repo so agents can be switched later.
- 2026-12-06: Instagram: old account renamed to @ramayan.retold / Ramayan Retold, public Creator, old posts deleted, bow-and-arrow badge as profile picture, "Grandma told it at bedtime" bio. Details in docs/INSTAGRAM.md.
- 2026-12-06: Sita Haran is only the test. Real uploads go in story order from the beginning (Episode 1 = start of the Ramayan). Also a YouTube channel (rebranding his old account) alongside Instagram.
- 2026-12-06: Hindi versions from month 2: same visuals with a Hindi voice, posted on separate Hindi Instagram and YouTube accounts (English channel stays English). See docs/GROWTH_PLAYBOOK.md.
- 2026-12-07: Music = "devotional" (bansuri, sitar, tanpura, temple bells, tabla; conch/dhol/shehnai for epic beats). Default ACE-Step prompts in kaggle/audio_job.py. Picked over epic-trailer and soft from a 3-way sampler.
- 2026-12-07: Narrator = Voice 1 (Chatterbox clone of narrator_ref.wav), Indian name spellings, tempo 0.9. No text over faces. Hook in the first line, tension beats, ~50-60 s.
- 2026-12-09: Music: devotional tune and the "dum-dum" alert sound were irritating. Now 5 styles (bansuri, cinematic, santoor, sitar, piano) rotate, one per episode, chosen by story, to A/B test. Alert/sparkle/tock sound effects off. Log: docs/MUSIC_LOG.md. EP5-12 re-rendered as v3 and swapped in the schedule.
- 2026-12-09: New bio on IG and first line of YT description: "🏹 Valmiki's Ramayan, retold in 60 seconds. Follow for a new episode daily 👇" (Pankaj's pick).

- 2026-12-09: Episode thumbnails = style B "Cinematic" on every post (A "Comic burst" kept as backup) (promo/covers, tools/covers.mjs). Every new episode gets one.
- 2026-12-10: Pankaj chose STANDALONE reels: no "Part N" in voice/screen/title, each reel understandable alone, secret/power hook; story order kept. From EP25 (EP13-24 already scheduled). Rule in docs/EPISODE_WRITER_BRIEF.md. Why: only EP4 (standalone secret hook) broke out; EP7-9 secret hooks inside Part framing stalled at ~120-156 IG views.
- 2026-12-11: Pankaj: focus on YouTube (it pays), leave Instagram aside for now. **Test every change on a small sample first (2-3 sample reels), never bulk re-render or swap scheduled posts unless he asks**, to save tokens and resources. Opening v2 + ending v2 tried as 3 sample reels only (EP32, EP37, EP42 copies in episodes/test-*); scheduled posts untouched. Waiting on his review.
- 2026-12-13: Audit follow-ups (Pankaj said yes to all three): 1) from Dec 26, 1 post a day at 8 PM IST (14:30Z), IG + YT, episode order; everything through Dec 25 unchanged. 2) Delete the stray wrong-channel uploads on the Hindi channel; keep the private old EP32/37/42 versions on the English channel (kept on purpose for the Opening v2 comparison). 3) Read-only YouTube Analytics: tried on the current key; it is upload-only, so a new read-only key is needed (docs/AUTOPOST.md "YouTube Analytics").
- 2026-12-13: DONE. Deleted forever in YouTube Studio (Pankaj tapped yes): all 20 private videos on the Hindi channel (UChUBWQw9a-ZUILid1BQTYmg), i.e. every `ytHindi` id in schedule/autopost.json plus the test `ytHindiTest` CSLU81nWNHs. The Hindi channel is now empty. Those ids are dead; ignore them. English channel untouched (old EP32/37/42 `ytOld` stay private). YouTube Analytics key: Pankaj will do it later.

- 2026-12-16 test: scene music + sample SFX + Turbo Indian voice on EP53 sample, awaiting Pankaj's pick (voice 18 Qwen-clone vs 19 omega-clone). Nothing scheduled changed.
- 2026-12-16 Pankaj picked voice 18 (Chatterbox Turbo clone of assets/voice/narrator_ref_qwen_indian.wav) + scene music + SFX (PR 97 sample) as the default for new episodes from EP53. Keep episodes at 65-70 s (the EP53 sample ran 78 s, so tighten the script).
- 2026-12-16 Pankaj: captions must match the spoken words. EP53 dropped the summary "caps" so captions show the exact narration, 2-3 words at a time, timed by Whisper (pip faster-whisper + scipy before words.py/mix.py, else timing silently falls back).
- 2026-12-16 Pankaj: re-render ALL not-yet-published episodes (EP26-52) with the approved EP53 sound (voice 18 + scene music + SFX + exact-word captions) and re-schedule at the same slots, soonest first (overrides the small-sample rule for this). Current lengths are fine ("timing is fine"). Keep the test openings on in EP32/37/42 (Opening v2) and EP47/49/52 (v3), now on IG too. DONE same day: EP26-53 rendered (63-78 s), YouTube re-uploaded (old ids in `ytPrev`, set Private), Instagram old posts deleted and new scheduled (`ig: scheduled-v18`). EP53 (close-ups fixed so heads aren't cropped) goes out Dec 26 8 PM IST. Tools: tools/rerender/.
- 2026-12-20 Pankaj: never share or cross-post anything to Facebook (Dec 13 suggestion dropped).

- 2026-12-22 (Pankaj): narrator = **voice 44** (Chatterbox original, `"engine": "cb"`, emotion per line, best of 3 takes, no studio polish), `"tempo": 1.1`. He approved the EP53 sample (`episodes/test-ep53-emotion`, 77 s) and chose to keep this pace, so reels of about 75-80 s are OK with this voice. Details: docs/SOUND_FRAMEWORK.md.
- 2026-12-22 (Pankaj, card): swap EP46 + EP47 to voice 44 at the same slots. EP48-53 wait for his answer on the full-sound sample.
