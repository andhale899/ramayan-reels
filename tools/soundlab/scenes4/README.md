# Sound sample v4: one story, four scenes, VoxCPM2 voices (Dec 26, 2026)

Pankaj picked voice set 3 (VoxCPM2) from the v3 comparison on Dec 25. v4 uses those four invented voices
(`docs/voice-compare/scenes3/vox/ref_*.flac`) in a 1.5-minute story: traffic, home, storm, good news.

1. `dlg4.py`: lines with an acting note each. The note goes in brackets before the text: `(shouting, worried)अरे रुक!...`
2. `rec4.py 0 4 <refs> /tmp/v4/vox`: four takes a line, about 10 s a take on 4 CPUs. `max_len` caps takes that run on into gibberish.
3. `pick4.py`: word check, extra words, pitch movement, rising questions, and a pitch range for each character so the voice
   does not jump. Results are cached in `/tmp/v4/an.json`; edit `pick.json` to override (v4 used take 2 for home_2 and take 1 for storm_2).
4. `mix4.py` (needs `../scenes` in `/tmp/snd`), `node page4.js`, `vid4.py`. Master: -14 LUFS, -1.3 dBTP.

Word choice matters: "चल, उठ अब" was unclear in every tool, so v4 avoids clusters like that. "ढूँढने" is still soft.
