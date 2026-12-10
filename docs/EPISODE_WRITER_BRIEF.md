# Brief for an agent drafting one episode (script.json + shots.js + post.md)

1. Read: `feedback/FEEDBACK.md` (rules learned), `docs/EPISODES_04_12_OUTLINE.md` (your row), and copy the FORMAT of
   `episodes/ep03-four-princes/` (script.json keys, shots.js imports/structure/cues, post.md sections).
   Skim `src/kit/characters.js` exports (hero configs at the bottom incl. the ep04-12 cast), `src/kit/places.js`, `src/kit/fx.js`.
2. script.json: same keys as ep03 (`episode` = N, `music: "kaggle"`, same `chatterbox` block but a different `seed`).
   15-18 lines, **110-125 words total**. Line 0 = the hook from the outline (you may sharpen it). A turn, surprise or
   tension beat every 2-3 lines; no reflective filler. Short spoken sentences, simple English. Last line = calm
   soft call to action (see "Ending rules"), e.g. "Continue in Part <N+1>." `caps`: 1-3 chunks per line split by " | ", `*` before the key word, CAPITALS.
   `pron` map: every name used, Indian spellings like ep03 (Raam, Raavun, Lukshmun, Seeta, Vishvaamitra, Dusharuth...),
   include possessive forms ("Ram's"). `moods` follow the scene (calm / tense / epic). `sources`: Valmiki Bala Kanda
   sarga numbers; label popular-retelling details as such.
3. shots.js: one shot per cut, a cut every 1.5-3.5 s, timed with `L(i)`, `Wd(word, line)`. Reuse kit characters with
   `K.hero(K.X, {...})`, places from PL, effects from FX. Camera moves per shot (punch/zoom/pan/shake) to fit the mood.
   Keep action above y 1250 (captions below). New places/props: write them as local functions in your shots.js
   (like ep03's `wheel`), do NOT edit src/kit. Respectful depiction of gods and sages, no gore, no blood, no politics.
   Final shot: calm end card (slow fade/zoom, no shake or punch) with "PART <N+1>" text + "FOLLOW FOR MORE PARTS" pill.
   Hold it 2-3 s so the ending is not rushed. Make the look distinct from other
   episodes (use the outline's palette and signature visual).
4. post.md: same sections as ep03 (Instagram caption with a question to drive comments, 5 hashtags, YouTube Shorts
   title under 70 chars, YouTube description, pinned comment idea).
5. Verify (from the repo root):
   `python3 tools/estimate.py episodes/<id> --wps 2.3` then
   `EP=<id> NODE_PATH=$(npm root -g) node tools/capture.mjs check` must print CHECK OK, then
   `EP=<id> NODE_PATH=$(npm root -g) node tools/capture.mjs sheet review/<id>.jpg 1 8` and LOOK at the sheet:
   fix blank frames, characters off screen, overlapping or tiny figures, text over faces. Then `rm -rf episodes/<id>/data`.
   Do not git commit. Only write inside `episodes/<id>/`.
6. Reply in under 150 words: word count, estimated seconds, CHECK result, and any new place/prop/character the build
   thread should add to the kit (one line each).

## Standalone rule (Pankaj, 2026-12-10, from stats)
Every reel must make sense to someone who has never seen another episode.
- No "Part N" in the voice-over, on screen or in the title. Keep the episode number only in the caption (e.g. "Ramayan in order, ep 25") and the playlist.
- Line 0 = a secret, power or surprising fact a stranger wants (EP4 pattern), not "last time..." or story setup.
- Name who people are in a few words ("Ram, a prince sent to the forest") instead of assuming the viewer knows.
- End with a soft follow CTA ("Follow for the next secret of the Ramayan"), not "Continue in Part N".
- Story order of uploads stays the same. Applies to new scripts/renders (EP25+); EP13-24 are already rendered and scheduled.

## Hook rule (2026-12-09, from stats)
EP4 broke out on Instagram (496 views in 2 h vs ~120 for EP1-3). Its line 0 is one concrete, surprising payoff, stated
as a fact: "Two secret words, and these boys never felt hunger or tiredness again." Write line 0 like that: a specific
object/number/event + an impossible-sounding result, in under 15 words, no setup, no names the viewer must know first.
EP5-12 already open this way (v2 re-cut). Still one data point: re-check per episode in feedback/FEEDBACK.md.
Update 2026-12-09 (docs/PERFORMANCE_STUDY.md): EP5 and EP6 used the same format and flopped, so the TOPIC matters too.
Prefer a secret, power, rule or lesson the viewer would want for themselves (EP4: no hunger, no tiredness) over a
character's strength or a plot fact. It must make sense to someone who has never heard the Ramayan.

## Ending rules (Pankaj, 2026-12-09, FUTURE renders only; already-rendered episodes stay as they are)
- Calm, unhurried ending. No loud, rushed "Part 7!" sting: the old punchy 2-4 word end question rule is REPLACED.
- Last line = narrator's gentle cliffhanger + soft call to action, spoken slowly, for example:
  "Continue in Part 7.", "Follow for more parts.", "Next, in Part 7." Keep the music soft under it (no hit/stinger).
- If an on-screen comment question (`recut.ask`) is used, keep it gentle and short, shown mid-video or calmly on the end card.
- It is fine if the episode runs a few seconds longer to land the ending calmly (aim 45-60 s; add ~2-3 s of end hold).
- Never mix a character's quote into the final CTA line. Put any dialogue one line earlier.
