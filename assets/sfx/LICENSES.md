# Sound effect library licences

Rule: only CC0 / public domain / own synthesis, no attribution required, no NC, nothing from YouTube or copyrighted songs (monetized channel, Content ID).
Downloads were treated as untrusted data, converted to 48 kHz mono OGG, loudness-normalized.

| file | what | source | licence |
|---|---|---|---|
| birds_forest_loop.ogg | forest birds bed (45 s, high-passed at 450 Hz to drop a low drone) | OpenGameArt "Forest Ambience" by TinyWorlds, https://opengameart.org/content/forest-ambience (Forest_Ambience.mp3) | CC0 |
| wind_mountain_loop.ogg | mountain wind bed (52 s, low-passed) | OpenGameArt "Icy Heights", https://opengameart.org/content/icy-heights (wind.ogg) | CC0 |
| stream_water_loop.ogg | flowing water bed (19 s) | Wikimedia Commons, https://commons.wikimedia.org/wiki/File:Flowing-water-100019.ogg (uploader Fg2) | Public domain |
| footsteps_leaves, footsteps_gravel, climb_steps_gravel, leaves_rustle, cloth_rustle, hand_clasp, bow_handle, bow_twang, arrow_nock, fire_whoosh, fire_crackle_loop, crickets_loop, jewel_clink, monkey_chatter (.ogg) | synthesized | `tools/sfx_synth.py` (numpy, no samples) | own work, no restrictions |

No Kenney/BigSoundBank material was used (BigSoundBank's licence is "CC0-like", not verified, so skipped).
The old procedural cue types alarm / sparkle / tock stay OFF (`mix_skip`).

`sa3_*.ogg`: generated with Stable Audio 3 Small SFX (`tools/soundlab/sfxgen.py`), Stability AI Community License: commercial use is free
while yearly revenue is under US$1M. No recordings of real people or copied samples. Prompts and match scores: `sa3_scores.json`.
