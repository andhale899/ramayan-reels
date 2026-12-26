# Spoken drama: Ramayan scenes where the characters talk (test, Dec 26, 2026)

Test scene: `episodes/test-forest-voice-scene-hi` (59 s, "The stolen voice", Valmiki Aranya Kanda 44-46). NOT for upload.
Voices are invented with VoxCPM2 (`refs/`): N narrator and L Lakshman come from the set Pankaj picked, T Sita, R Ram, V Ravan are new.

1. Write `dialogue.py`: (who, Hindi line, acting note). Copy it to `/tmp/v5/dlg5.py`.
2. `refs5.py` designs new voices, `rec5.py 0 4` records four takes a line (~11 s each on 4 CPUs). Don't run the word check at the same time: both starve.
3. `pick5.py` picks takes (words, pitch movement, rising questions, each character's range). Re-record what was heard wrong:
   "भाभी" came out as "भावी" every time, so Lakshman says "देवी" (as in Valmiki).
4. `mix5.py <episode dir>` writes `data/mix.wav`, `lines.json`, `words.json`. It needs `../scenes` in `/tmp/snd`.
5. `EP=<id> node tools/capture.mjs check`, `sheet`, `video` as usual (do not run voice.py, words.py or mix.py). `shots.js` has `talk()`: mouths move on the words.
6. Transcribe the finished video and read it against the story.
