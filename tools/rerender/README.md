# Re-render with the approved sound (2026-12-16)
Pankaj approved the EP53 sample (voice 18 + scene music + SFX + exact-word captions) and asked to re-render every
not-yet-published episode that way, soonest-airing first, at the same slots.

Per episode:
1. `python3 tools/rerender/convert.py episodes/<id>` (voice/caps/mix settings).
2. Write the sound design into script.json (an agent can do this from the text alone):
   - per line `"mood"`: `grave` | `urgent` | `wonder` | `calm` (voice emotion; line 0 hook usually `wonder` or `urgent`, the end line `calm`).
   - `"ambience"`: looped beds `{"file", "from_line", "to_line", "db": -28..-33}`, add `"fade": 2.0, "tail": 2.4` on the last bed. 1-2 beds at once.
   - `"sfx"`: word-anchored one-shots `{"word": "<prefix of a word in that line>", "line": i, "dt": -0.1, "file", "db": -22..-33, "dur"?, "pan"?}`. 8-14 per episode, only where the words show an action or object (no SFX for abstract lines).
   - Files (assets/sfx): loops `birds_forest_loop crickets_loop fire_crackle_loop stream_water_loop wind_mountain_loop`;
     one-shots `arrow_nock bow_handle bow_twang climb_steps_gravel cloth_rustle fire_whoosh footsteps_gravel footsteps_leaves hand_clasp jewel_clink leaves_rustle monkey_chatter`.
   - Reference: episodes/ep53-sugriva-pact (script.json ambience + shots.js sfx list).
3. `tools/rerender/run.sh <id>`: Turbo voice (CPU) -> Whisper words -> cues -> mix -> render -> upload copy in
   /mnt/project-files/reels/upload-v18/.
4. Re-schedule: YouTube = clear `yt` (old id -> `ytOld`) in schedule/autopost.json so the autopost Action uploads the new
   file to the same slot; set the old one Private in Studio. Instagram = delete the old scheduled post and schedule the
   new file (tools/ig-web). Video file name gets a `-v18` suffix in videos/.

## Voice 44 swap (2026-12-22)
Pankaj picked voice 44 for all unreleased English episodes. `convert44.py` sets the engine + per-line emotion for EP46-52;
the `render44` Action renders `videos/EPNN-<slug>-v44.mp4` (posts nothing). EP53 comes from episodes/test-ep53-emotion.
Order: EP46 + EP47 as samples -> Pankaj's OK -> the rest -> swap at the same slots, soonest first. Never remove an old
scheduled post until its replacement file exists; if it is not ready in time, the old post stays.
