# "Famous moments, 30 s" test: next steps (2026-12-12)

Pankaj approved this test on a card (docs/AUDIT_2026-12-12.md). Scripts are done; nothing is voiced, rendered or posted.
Rendering and posting can happen later, in a NEW short thread.

Scripts (script.json + post.md, voice Kokoro bm_george, `"variant": "hit-30s"`):
- `episodes/hit01-hanuman-leap` (86 words)
- `episodes/hit02-lakshman-rekha` (79 words)
- `episodes/hit03-diwali-lamps` (86 words)

To do, in order:
1. Write `shots.js` for each (copy the pattern from `episodes/ep53-sugriva-pact/shots.js`). Cut every 2-3 s, vary scale
   (extreme close-up, wide, insert), no "two puppets standing" shot. Kit has HANUMAN, SITA, LAKSHMAN, RAM, ayodhya,
   panchavati (with Lakshman Rekha), sky, forest. Missing: Bharat, Jambavan (bear), ocean, lamps: add to the kit.
2. Engine: add a dark "cinematic" hook-shot switch (dark palette, vignette, rim light, true face close-up with eyes
   ~40% of frame, motion from frame 0). `"opening"` (Opening v2) is already set in each script; check the `next` text
   fits, or drop it.
3. Voice: `python tools/voice.py episodes/<id> && python tools/words.py episodes/<id>`; music from the donor tracks
   (`music_style` set per script). Check length is 25-35 s (`tools/estimate.py`); trim words if over.
4. Check, cues, mix, QA sheet, render (AGENTS.md pipeline table).
5. Post as EXTRA uploads, YouTube first, then Instagram (docs/AUTOPOST.md). Do not move or replace any scheduled post.
   Add each to `schedule/stats.json` with `"variant": "hit-30s"`.
6. Ask Pankaj to send each one to 2-3 people. Read 3 days after posting: win = beats same-day scheduled episodes on
   YouTube "stayed to watch" by 10+ points, or 300+ IG views, or any share.

Fact notes: the Lakshman Rekha and the Diwali lamps are later tradition, not Valmiki (scripts say so). Hanuman's
forgetting curse is from the Uttara Kanda.
