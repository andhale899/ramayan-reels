# Music style per episode (A/B test)

Pankaj, 2026-12-09: the old devotional tune (and the code "dum-dum-dum-dum" alert) was irritating. He chose to rotate
5 new music styles, one per episode, picked to fit the story, and compare which performs better.

- Styles (ACE-Step 1.5 on Kaggle, our own AI tracks, no Content ID risk): bansuri, cinematic, santoor, sitar, piano.
  Prompts: `music_styles` in episodes/ep02-ravan-boon/script.json. Master tracks: episodes/ep02-ravan-boon/data/music_<style>_<mood>.mp3
  (58.5 s; tools/mix.py loops a track if the episode is longer). Comparison clip: tools/music_sampler.sh.
- To use a style on an episode: copy the 3 master tracks into episodes/<id>/data/, set script.json `"music": "kaggle"` and
  `"music_style": "<style>"`, then `python3 tools/mix.py episodes/<id>` and render.
- Sound effects alarm, sparkle, tock are OFF by default (tools/mix.py SKIP / script.json `mix_skip`).
- Compare: when logging stats in feedback/FEEDBACK.md, note the style. Look at avg % viewed, likes, shares per style.

| episode | style | why | slot (UTC) |
|---|---|---|---|
| ep01-ep04 | old devotional (with alert) | already live before the change | |
| ep05-tataka | cinematic | demon battle | 2026-12-09 12:30 |
| ep06-divine-weapons | sitar | sage teaching, classical | 2026-12-10 00:30 |
| ep07-maricha-spared | bansuri | mercy, calm | 2026-12-10 12:30 |
| ep08-ganga-falls | santoor | flowing river, wonder | 2026-12-11 00:30 |
| ep09-ahalya | piano | sorrow and redemption | 2026-12-11 12:30 |
| ep10-shiva-bow | bansuri | royal court, suspense | 2026-12-12 00:30 |
| ep11-bow-breaks | cinematic | big heroic moment | 2026-12-12 12:30 |
| ep12-parashurama | santoor | anger turns to blessing | 2026-12-13 00:30 |
