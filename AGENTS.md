# AGENTS.md: handoff for any agent working on Ramayan Retold

Goal: grow the Instagram account **@ramayan.retold** ("Ramayan Retold") with short animated Ramayan reels in English,
made fully in code (code-to-video), posted as numbered episodes that tell the story in order and end on cliffhangers.
Owner: Pankaj. He wants low token use, questions asked as short multiple-choice picks, and a warning before large work.

## Read first, every time
1. `feedback/FEEDBACK.md`: his comments and Instagram numbers, plus the "Rules learned". Every new script must follow them.
2. `docs/DECISIONS.md`: every pick he has made so far (style, voice, music, brand). Don't re-ask these.
3. `docs/GROWTH_PLAYBOOK.md`: what makes reels grow and earn (hooks, cadence, policy risks, monetization, 90-day plan, metrics).
4. `docs/PLAN_NEXT_3_DAYS.md`: the current short-term launch plan (who does what, what to post when).
5. `docs/DASHBOARD.md`: Pankaj's one-page view of every episode (status, music, slot, links, stats, open asks). Auto-built by `tools/dashboard.py` via the `dashboard` Action; never edit it by hand. To feed it: slots/ids in `schedule/autopost.json` (EP1 in `schedule/extra.json`), stats in `schedule/stats.json`, open asks for him in `schedule/needs-pankaj.md`.

## Pipeline
Repo made PUBLIC 2026-12-11 (Pankaj) so GitHub Actions minutes are free. Never commit secrets, tokens or passwords; Actions logs are public too.

| step | where | command |
|---|---|---|
| write the episode | `episodes/<id>/script.json` (narration lines, caption chunks, pron map, music moods) + `shots.js` (one shot per cut) | by hand / agent |
| voice + word timing + music (best quality) | Kaggle free GPU via GitHub Action `kaggle-audio` (Chatterbox voice cloned from `assets/voice/narrator_ref.wav`, Whisper timing, ACE-Step mood tracks) | Actions tab → kaggle-audio → episode id. Results are committed to `episodes/<id>/data/` |
| auto-fallback | If Kaggle's GPU queue stays stuck ~100 min, `kaggle-audio` now starts `cpu-voice` for that episode by itself and ends green (warning, no failure email). `dashboard` retries its push up to 5 times when other Actions push to main at the same moment. | nothing to do |
| voice (quick local fallback) | Kokoro on CPU | `python tools/voice.py episodes/<id> && python tools/words.py episodes/<id>` |
| check + sound cues | headless Chrome | `EP=<id> node tools/capture.mjs check` then `EP=<id> node tools/capture.mjs cues` |
| mix | numpy | `python tools/mix.py episodes/<id>` (music "kaggle" = recorded ACE-Step tracks crossfaded by `moods`, **the default sound since 2026-12-24**, style from `music_style`; the log must say `recorded music: ...`; "score" = built-in synth, not used) |
| QA | contact sheet, look at every frame | `EP=<id> node tools/capture.mjs sheet review/all.jpg 0.5 10` |
| render | 1080x1920 30 fps MP4 | `EP=<id> node tools/capture.mjs video episodes/<id>/renders/<name>.mp4` |

Needs: Node 22+, ffmpeg, Google Chrome, Python 3.11 with numpy, scipy, kokoro-onnx, faster-whisper.
Kokoro model files are downloaded by `tools/voice.py --download`.

## Free Kaggle resources (use them to cut Claude token cost)
Pankaj's Kaggle account (2026-12-06): ~211 GB private datasets + 211 GB private models storage, 30 GPU h/week, 20 TPU h/week,
Kaggle AI model credits $10/day and $100/month.
- Cache installed packages and model weights (Chatterbox, ACE-Step, Whisper) as a private Kaggle dataset; attach it instead of re-downloading.
- Batch several episodes per GPU run; reuse music when only the voice changes.
- Offload bulk text work (script drafts, captions, hashtags, descriptions) to Kaggle's AI models where quality allows.
- Kaggle sometimes leaves a new version on "Starting..." (API status QUEUED) forever. The kaggle-audio Action has a watchdog: if the kernel stays QUEUED for 5 min it tries a fresh push (up to 3); if Kaggle refuses with the GPU cap it keeps waiting instead of failing. If a batch still fails, cancel the stuck version (kernel page > ⋮ > View versions > ⋯ > Cancel) and re-dispatch the failed episodes as one batch. Stuck versions DO count: Kaggle allows max 2 batch GPU sessions, and a push then fails with "Maximum batch GPU session count of 2 reached" (the Action now stops with that error instead of waiting on an old version). The CLI has no cancel command (the SDK has cancel_kernel_session, but push/status give no session id), so cancel leftovers by hand on the kernel's Versions page (Browser 1 is signed in).
- Action inputs voice/music take 1/0 (true/false also accepted). `episode` takes a comma-separated batch; episodes run one after another (matrix, max-parallel 1), and a push that hits the GPU-session cap waits and retries for up to 40 min. Runs share a concurrency group, so dispatch ONE batch, not several single runs (GitHub keeps only one pending run per group).
- If Kaggle versions sit on "Queued" for 20+ min (seen 2026-12-07 with quota unused), use the `cpu-voice` Action instead: same Chatterbox voice + Whisper timing on GitHub CPU runners, all episodes in parallel, ~25 min each; music is copied from a donor episode (default ep03). Then `tools/batch_render.sh <ids>` renders, writes QA sheets and upload copies.
- Posting schedule and status: docs/DASHBOARD.md (docs/SCHEDULE.md is stale).
- YouTube Analytics (read-only): `yt-analytics` Action -> `schedule/yt-analytics.json` (views, engagedViews, avg view %, traffic sources). Needs the `YT_ANALYTICS_TOKEN` secret; see docs/AUTOPOST.md "YouTube Analytics". Use it for test reads instead of raw view counts.
- Kaggle's image is Python 3.13 / CUDA 13 (Dec 2026); the audio job runs Chatterbox and ACE-Step in their own uv Python 3.11 envs.
- Confirm jobs actually run on the GPU (log torch.cuda.is_available()); the Kaggle panel should show GPU hours used.

## Posting and browser rules (Pankaj, 2026-12-07)
- Posting times: what is already queued stays (English EP46-55, 2 a day, through Dec 28 01:30Z; Hindi YouTube catch-up through Dec 27). **After that 1 a day at 8 PM IST (14:30Z = 11:30 AM Buenos Aires) on every channel; English is a dub of the Hindi episode.** Slot plan: `docs/SCHEDULE.md`, "From Dec 28". Hindi Instagram: 1 reel a day since Dec 24.
- Always close unneeded Chrome tabs once a browser job is done.
- Claude in Chrome caveat: closing tabs down to one (or moving them) can drop the whole tab group, losing any files picked in those tabs. Keep at least 2 tabs in the group while working; close the extra ones only at the very end. Recreate a lost group with tabs_context_mcp createIfEmpty.
- YouTube upload dialog: don't press Escape inside it (it closes the dialog); click a heading to dismiss hashtag suggestions.

## Code map
- `src/kit/characters.js`: the cast in classic Indian comic style (realistic proportions, ink outlines, period clothes):
  RAM, LAKSHMAN, SITA, RAVAN (ten heads), SAGE (Ravan disguised), HANUMAN via `hero(K.X, {x, y, s, walk, run, armR, armL, eyes, mouth, look, holdR...})`.
  Creatures and props: deer (golden deer / Maricha), demonShadow, jatayu, chariotBack/Front (Pushpak), bow, arrow, bowl, staff, mace, kamandal.
  A person stands on ground line g at `y = g - K.FEET * s`.
- `src/kit/places.js`: panchavati (day/dusk/dark + Lakshman Rekha), forest (parallax scroll), sky (sunset/storm), lanka, redSky, ayodhya, ashokVatika.
- `src/kit/fx.js`: sparkles, smoke, sound rings, pills, shock lines, flash, vignette. `src/kit/brand.js`: logo badge (name from script.json "brand").
- `src/main.js`: per-shot camera: `punch`, `zoom`, `pan: [dx0,dy0,dx1,dy1]`, `shake: (lt) => px`.
- `episodes/library/`: preview sheet of every asset (`EP=library node tools/capture.mjs frames review/lib "0.5,1.5,..."`).
- `promo/<id>/`: teaser posts and short promo clips (`teaser.js` draws every format, `post.md` captions); render with `node tools/promo.mjs <id> stills|video`.
- `promo/covers/`: episode thumbnails (style B used on every post, picked 2026-12-09), `node tools/covers.mjs build B epNN`; see promo/covers/README.md.
- `kaggle/`: Kaggle job source + kernel builder. Kaggle token: GitHub secret `KAGGLE_API_TOKEN` (never print or commit it).

## Episode order
Sita Haran (`episodes/ep00-test`) is ONLY a style test, not an upload. Real uploads follow the actual story in order from the very beginning (Episode 1 = start of the Ramayan), as numbered episodes with cliffhangers. Scripts written so far (2026-12-06, not yet voiced or rendered): `episodes/ep01-first-poem` (Valmiki and the first verse), `ep02-ravan-boon` (Ravan's boon, Vishnu agrees, Dasharatha's fire ritual), `ep03-four-princes` (payasam split, four princes born, Vishwamitra asks for Ram). Each has `post.md` with captions, hashtags and YouTube title. Kit gaps: `episodes/NEW_ASSETS.md`. Next is Episode 4: Ram and Lakshman leave with Vishwamitra (Tataka). Posting to Instagram @ramayan.retold and a YouTube channel (being set up).

## Next episode recipe
1. Read FEEDBACK.md and DECISIONS.md. 2. Copy `episodes/ep00-test` to `episodes/epNN-<name>`. 3. Write script.json:
   hook in the first 2 s, cuts every 1.5-3.5 s, cliffhanger then a CALM soft CTA end ("Continue in Part N" / "Follow for more parts", no loud sting; see docs/EPISODE_WRITER_BRIEF.md "Ending rules"), facts from Valmiki Ramayana (list sources).
4. Write shots.js reusing the kit; add new characters/places to the kit (not to the episode) so they're reusable.
5. Run the kaggle-audio Action, pull, then cues → mix → sheet QA → render. 6. Show Pankaj, log his feedback in FEEDBACK.md.

## Turbo voice + scene sound (DEFAULT since 2026-12-16; EP26-53 re-rendered with it, see tools/rerender/README.md)
- Batch tools: `tools/rerender/convert.py` (switch an old script.json), `run.sh` (voice -> words -> mix -> render -> videos/EPNN-*-v18.mp4), `publish.sh` (commit + queue in autopost.json + PR + merge + start the autopost Action; its cron lags hours, so dispatch it), `BROWSER_BRIEF.md` (YT old-to-Private + IG swap steps, with tips). Word-anchored SFX can live in script.json `"sfx"` (mix.py), no shots.js edit.
- Close-ups: keep s <= ~1.15 so crowns stay in frame (EP53 heads were cropped at s 1.4-1.5).
- **Turbo voice**: script.json `"engine": "turbo", "ref": "assets/voice/narrator_ref_hm_omega.wav"` (or `narrator_ref_qwen_indian.wav`), `"gap": 0.6`, per line `"mood": grave|urgent|wonder|calm` (or `"tag": "[dramatic]"`), `"turbo": {"seed": 5353}`. Run `python tools/voice.py episodes/<id> [--ref wav]` in a Python 3.12 venv with `chatterbox-tts faster-whisper scipy soundfile` (CPU, ~10 s/line), then `tools/words.py`. The `pron` map still applies. Refs are generated voices (no real person cloned).
- **Scene music**: `"music": "kaggle"`, `"music_style"`, `moods` re-checked per story beat, `"music_xfade": 1.4` (s), `"music_boom": false`, `"music_db": -14` (audible bed ~15 dB under speech).
- **SFX library** `assets/sfx/` (licences in LICENSES.md; regenerate synth files with `python tools/sfx_synth.py`). In shots.js: `cue(t, 'sfx', {file, db, dur, pan})`, db relative to the voice (-22..-33). Beds in script.json `"ambience": [{"file", "from_line", "to_line", "db": -28..-33, "fade", "tail"}]`. Set `"mix_skip": "alarm,sparkle,tock,pop,slam,whoosh"` to drop the synthetic comic cues. `MIX_STEMS=1` writes data/stems.npz for level checks.
- Sample files: `episodes/ep53-sugriva-pact/data/voice18|19/` hold each voice's narration/lines/words/mix; copy one into `data/` before cues/mix/render. Renders are git-ignored.

## Rules
- **Story and voice check before ANY upload (Pankaj, 2026-12-23), English and Hindi:** read the script for sense line by line, then compare the rendered voice with it (`voice-check` Action, `tools/voicecheck.py`), fix, re-render, and only then queue. Steps: `docs/HINDI.md` "Story and voice check".
- Depict revered figures respectfully. No gore. Popular-retelling details (e.g. Lakshman Rekha) are labelled in sources.
- No AI images/video for characters (they must stay identical); backgrounds are code-drawn.
- Everything lives in this repo: code, assets, decisions, feedback, renders. Never commit secrets.

## Pankaj's PC
Project folder on his Windows laptop: `C:\Users\andha\Videos\ramayan-reels` (a clone of this repo; use it for renders and files to upload). Claude can write there through the linked-device folder tools. On that PC, computer use can only *view* Chrome, so the Windows file picker needs Pankaj's click; Claude in Chrome can't upload real files (only its own screenshots).

## Channels
- Instagram: `docs/INSTAGRAM.md`
- YouTube Shorts: `docs/YOUTUBE.md`
- Growth and monetization: `docs/GROWTH_PLAYBOOK.md`
- **How to write a script that holds viewers (5 steps, market research 2026-12-26): `docs/SCRIPT_METHOD.md`**, samples in `docs/SAMPLE_SCRIPTS_2026-12-26.md` (Pankaj picked no. 3, made as `episodes/fm04-ravan-fear-hi`, waiting for his review)
- What performs (pattern study, re-check after EP7-12): `docs/PERFORMANCE_STUDY.md`
- Why reach is stuck + 3-day fix plan (2026-12-11): `docs/REACH_DIAGNOSIS.md`
- **Latest audit + strategy (2026-12-24): `docs/AUDIT_2026-12-24.md`** (Hindi YouTube first, hold viewers and win subscribers, famous-moment samples, one long video test; next read Dec 29).
- Why every reel stalls at ~150 views, other creators compared, top 3 causes + tests (2026-12-13): `docs/WHY_STALLED_2026-12-13.md`
- Cheap IG stats: on instagram.com in Browser 2, JS `fetch("/api/v1/media/<numeric id>/info/", {headers: {"x-ig-app-id": "936619743392459"}})` returns play_count, like_count, comment_count as JSON for every reel in one call (no page loads).
- Auto-poster (YouTube automated by the autopost Action): `docs/AUTOPOST.md`. **YouTube: post ONLY to the English channel UCX6-yo5ABbBrcWcnQAiCSTA. The same Google account has a Hindi channel; a token made with it picked uploads there (happened 2026-12-09, see AUTOPOST.md 'Wrong-channel incident'). The uploader now refuses the wrong channel.**
- **Instagram rule (Pankaj, 2026-12-09): every IG post/schedule is done by the Chrome JS script method in `tools/ig-web/README.md` (Claude in Chrome, Browser 2, IG + GitHub logged in), never "by hand" and never left for Pankaj.** Video must be in `videos/` on main, cover `thumbs/EPNN.jpg`. Check https://www.instagram.com/scheduled_content/ first (read as text) so nothing is scheduled twice, then set `ig: "scheduled"` in `schedule/autopost.json`.
- Hindi accounts: `docs/HINDI_ACCOUNTS.md`. Free Hindi voice comparison (29-39) + EP53 sample: `docs/HINDI_VOICES.md`. **Since 2026-12-19 (Pankaj) the Hindi channel gets every episode in Hindi**: `docs/HINDI.md` (episodes `epNN-*-hi`, Action `hindi-render` -> `videos/hi/`, queue `schedule/autopost-hi.json`, Action `autopost-hi` uploads to the Hindi YouTube channel with secret `YT_REFRESH_TOKEN`; Instagram @ramayan.retold.hindi by the Chrome JS method). The English autopost still refuses the Hindi channel and vice versa.

## Sound framework (research 2026-12-22, NOT built yet)
- Plan for emotional voice + studio chain + wider SFX, all free: `docs/SOUND_FRAMEWORK.md`. Five layers (direction sheet, multi-take performance, voice studio chain, sound design, master). Test on small samples first; scheduled posts unchanged.
- **Voice 44 = Chatterbox ORIGINAL with emotion (Pankaj picked it 2026-12-22 in the bake-off, raw, no studio polish)**: script.json `"engine": "cb"`, same `"ref"` as voice 18 (`assets/voice/narrator_ref_qwen_indian.wav`), `"cb": {"takes": 3, "calm_takes": 2, "seed": 9000}`. Per line: `"mood"` = calm, tender, whisper, grave, grief, wonder, triumph, urgent, fear, rage (table `CB_MOODS` in tools/voice.py sets exaggeration / cfg_weight), optional `"intensity"` 0-1 (default 0.7), `"pause_after"` seconds (longer pause before a reveal). Each line is recorded several times; takes with wrong words (Whisper) are dropped and the best-fitting take is kept (log in `data/takes.json`). Run `python tools/voice.py episodes/<id>` in a venv made with `uv pip install --torch-backend cpu chatterbox-tts scipy soundfile faster-whisper librosa` (CPU ~50 s per take, ~40 min per episode; a GPU is much faster), then `tools/words.py` as usual. Example: `episodes/test-ep53-emotion/script.json`.

## Emotion format (DEFAULT for new English episodes since 2026-12-23, Pankaj loved EP46 e2)
- Write scripts like `tools/soundlab/emotion_e3.py` (EP51-55; one line = "text | mood intensity [pause_after]"): 17-19 acted lines, short sentences, a spoken question or a name called out, intensity 0.7-1.0, few `calm` lines, no `tempo`, `gap` 0.5, `music_db` -17. **Aim for 130-135 words: 138-141 words gave 67-69 s, 146-148 words gave 74-77 s.**
- New episode: add it to `NEW` in that script (it writes script.json and copies music), a Sonnet agent writes shots.js + post.md, add a cover entry, `thumbs/EPNN.jpg`, merge, then Action `render44` with the ids (about 1 h, all in parallel).
- Before posting: `junkcheck.py`, transcribe the final mp4 against the script, look at `docs/voice-compare/v44/<id>.jpg`. Then add to `schedule/autopost.json` and dispatch `autopost` (YouTube); Instagram via `tools/ig-web`.
- **Posting slots: EP46-55 go out 2 a day through Dec 28 01:30Z, then English is 1 a day** as a dub of the Hindi episode (Pankaj, Dec 24, audit plan). Slots: `docs/SCHEDULE.md`, "From Dec 28". Write the Hindi script first, then dub it.

## 3D realistic animation experiment (research 2026-12-25, NOT part of the episode pipeline)
- Pankaj asked for a new method: 3D, real-life look, full control. Findings, sample result, costs and limits: `docs/ANIMATION_RESEARCH_2026-12-25.md`.
- Recipe: Blender scene in code (`lab/anim3d/scene_*.py`, `pip install bpy`) -> plain "clay" clip -> realistic first picture (FLUX.2 klein 4B) -> LTX-2.3 + 3DREAL LoRA repaint. Kaggle job `kaggle/video_job.py`, Action `kaggle-video` (input: shot id under `lab/anim3d/shots/`). About 70 min of free T4 per 4 s shot.
- After Pankaj called the repainted sample "very bad" he picked stills with gentle motion: FLUX pictures (`kaggle/stills_job.py`, shot `ram-stills`, only 576x1024 fits the T4) -> `lab/anim3d/upscale.py` -> `lab/anim3d/motion.py` (depth parallax camera, mist, light). Audit every sample at full size before showing it.
- Open: fixed faces across shots, and the rule "No AI images/video for characters" above still stands for real episodes until Pankaj changes it.
