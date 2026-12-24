# Hindi channel: past episodes in Hindi (started 2026-12-19)

Pankaj (2026-12-19, voice call): make EVERY past episode (EP1-52) in Hindi with the EP53 Hindi sample's sound
(Chatterbox Multilingual Hindi voice, scene music, SFX, exact-word Devanagari captions) and schedule them on the Hindi
accounts (YouTube @ramayanretoldhindi, Instagram @ramayan.retold.hindi), catching up in about ONE week, then 1 a day.

## Files
- `episodes/epNN-<slug>-hi/`: Hindi copy of `episodes/epNN-<slug>/` (made by `tools/hindi/make_hi.py`).
  `script.json` lines: `text` = Hindi (Devanagari) narration, `en` = the English original, `mood` = voice emotion.
  `shots.js`: same pictures; shot anchors, `Wd()`/`at()` words and on-screen text in Hindi. `post.md`: Hindi captions.
- `tools/hindi/voices.py cbmulti <ep dir>`: per-line WAVs (Chatterbox Multilingual, `language_id='hi'`, clone of
  `assets/voice/hindi_ref_omega.wav`, a Kokoro hm_omega Hindi line, Apache 2.0; mood -> exaggeration).
- `tools/voice.py` (`"engine": "lines"`, `"tempo": 1.15`) joins them; `tools/words.py` spreads words over the exact
  line times (Whisper small.en can't read Hindi); then the usual cues -> mix -> render.
- `tools/hindi/check_hi.py <id>|all`: checks a Hindi copy before voicing (anchors, leftover English, length).
- Covers: `promo/covers/episodes-hi.js` (Hindi words), `node tools/covers.mjs build B all hi` -> `promo/covers/out/epNN-B-hi.png`, JPGs in `thumbs/hi/HI-EPNN.jpg` (YouTube via autopost-hi, Instagram cover via tools/ig-web).
- Uploads use the same no-double-upload guard as English (`ytClaim` / `ytCheck`, see docs/AUTOPOST.md "No double uploads").
- Action `hindi-render`: renders a batch on GitHub CPU runners (public repo = free minutes) and commits
  `videos/hi/HI-EPNN-<slug>.mp4`. Music tracks are copied at run time from `episodes/ep02-ravan-boon/data` (all 5 styles).

## Translation brief (for the agent that writes a Hindi copy)
1. Natural spoken Hindi for a storyteller (Hindustani, warm and respectful, simple words; not heavy Sanskrit, not
   English words). Devanagari only, no Latin letters. Numbers as Hindi words (चौदह, not 14).
   Names: राम, सीता, लक्ष्मण, भरत, शत्रुघ्न, दशरथ, कैकेयी, कौशल्या, सुमित्रा, रावण, हनुमान, सुग्रीव, बाली, जटायु,
   वाल्मीकि, नारद, ब्रह्मा, विष्णु, शिव, विश्वामित्र, वशिष्ठ, अयोध्या, लंका, मिथिला, जनक, अगस्त्य, शूर्पणखा, मारीच.
2. SAME number of lines, same order and meaning per line (line indices drive shots, music moods, ambience, sfx).
   Keep it as short as the English or shorter: the reel must stay <= ~70 s (check_hi: estimate <= 80 s).
   Last line, **EP53 onwards (audit 2026-12-24): a spoken subscribe line**, calm: "आगे की कहानी इसी चैनल पर आएगी, सब्सक्राइब करें।"
   and the end pill "आगे की कहानी के लिए सब्सक्राइब करें" (anchor the last shot on 'सब्सक्राइब'). check_hi.py fails without it.
   EP53 to do before rendering: it estimates 77 s real, so shorten lines (each changed line: delete its old
   `data/voices/cbmulti_omegaref/NN.wav`, voices.py skips existing files), and write its `post.md`.
   EP1-52 keep their old "फ़ॉलो करें" line, no re-render. No "Part N", no loud sting.
3. Every line gets `"mood"`: grave | urgent | wonder | calm. EP1-25 have no `ambience`/`sfx` yet: add them as in
   `tools/rerender/README.md` step 2 (1-2 beds, 8-14 word-anchored sfx, only real actions/objects). EP26-52 already
   have them: just change each sfx `word` to the Hindi word in that line.
4. `shots.js`: change the 2nd arg of every `shot(i, '<word>', ...)` and every `Wd('<word>', i)` / `at('<word>', i)` to a
   Hindi word (or its first letters) that really occurs in Hindi line i. Translate on-screen text (name pills, labels,
   big words, end pill) to short Hindi; Sanskrit verse text goes in Devanagari (मा निषाद...). Don't touch code, colours,
   `note:` texts or comments. Keep pills short so they fit (about the same number of letters as the English).
5. `title_hi` in script.json = Hindi title. `post.md` in Hindi with the same headings (`## Instagram caption`,
   `## YouTube Shorts title (under 70 chars)`, `## YouTube description`, `## Pinned comment idea`); handle
   @ramayan.retold.hindi; title like "<Hindi hook> | रामायण Ramayan" (Latin "Ramayan" since Dec 23: most viewers search it that way); hashtags #रामायण #ramayan #ramayanhindi #shorts + 2 topic tags;
   say "रामायण क्रम से, भाग N" (episode number) in the caption.
6. Run `python3 tools/hindi/check_hi.py <id>` until it prints OK.

## Story and voice check (Pankaj's standing rule, 2026-12-23: nothing is uploaded before it passes)
1. Before rendering: read every line aloud in order, as a listener who does not know the story. Each line must make sense
   by itself AND follow from the line before: who is speaking, who "वो/उन्हें/इन्होंने" is, a cause joined to its result, whole
   phrases ("इसीलिए राम को मीठे फल मिले", not "सिर्फ़ मीठे मिले"), no word-for-word English. Fix the script first.
2. After rendering: read the "Voice check" step of the `hindi-render` log (or run the `voice-check` Action, any language,
   `items: <episode id>=<video under videos/>`). It writes what was heard next to the script. Look at every LOOK row, and check
   for doubled or dropped words. Whisper mishears names and Hindi vowels, so judge the sense, not the letters.
3. Wrong or unclear? Fix the line, render again, check again. Only then put the video in `schedule/autopost*.json`.

## Famous-moment lane (samples 2026-12-24)
Standalone Hindi-first Shorts `episodes/fmNN-<slug>-hi/` (brief: docs/FAMOUS_MOMENT_BRIEF.md; same `hindi-render` Action ->
`videos/hi/HI-fmNN-<slug>-hi.mp4`). About 105-113 words = ~45 s. script.json `"no_fadein": true` makes frame 0 the picture;
`en_id` is its own id (there is no English original yet). Spoken subscribe line at the end.
