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

## Version 2 (Dec 26): real emotion and a sound plan
Pankaj on version 1: "pretty great", but the voices must carry the emotion of their lines, and birdsong only where the scene needs it.

- **Emotion:** a neutral reference clip keeps the acting neutral, whatever the note says. So first record an emotional clip of the same
  character (`emo6.py`: panic, rage, fear, hurt, warning, agony, menace, dread; shock in `ext6.py`), then use THAT clip as the reference for
  the lines with that feeling (`dlg6.py` = `dialogue.py`, 4th column; `rec6.py`). Clips: `refs/emotion/`. Sita's panic went from about 270 to 320-360 Hz.
- `feel.py` measures acting (pitch height and movement, vocal effort above 1 kHz) and likeness to the character's base voice. `pick6.py` uses it.
- Break the text the way fear or tears break it: "ये... ये उनकी आवाज़ है!", "ऐसा... ऐसा मत कहिए".
- Don't level all lines to the same loudness: shouted lines +2 to +3 dB, quiet lines -1 to -2 dB.
- **Sound plan** (`mix6.py`): every sound has a story reason and lasts only for its moment. No bed runs through the whole scene.
  Keep big hits off the key word: thunder over "रावण" hid it, so it now lands as the word ends.
- Always check each line in the finished mix, not only the clean take.

## Version 3 (Dec 26): felt but restrained
Pankaj on version 2: "Too much emotion", shrill voice tone. So full-strength emotional references are too much; don't use `refs/emotion/` for shouting.

- Ask for "natural film acting, low natural speaking pitch, not shouting" plus a quiet feeling (worried, hurt, controlled anger): `dlg7.py`.
- Reference clips: restrained feeling (`refs/restrained/`) or the neutral clip. Both work; the neutral one won most lines.
- Give the voice model "।" instead of "!" ("!" makes it shout). Captions keep "!".
- Pitch guide (median): Sita 210-250 Hz (version 2 was 295-360), narrator 115-130 (was 233 on the last line), Lakshman 125-140, Ram's cry about 115.
- `pick7.py` scores clear words first, then closeness to that pitch, then low vocal effort.
- No bird sounds at all in this scene.

## fm04 "Ravan's fear" (Dec 26): first full Short in this sound
`episodes/fm04-ravan-fear-hi` (50 s, 5-step script). Same recipe as version 3, shorter tools: `dlg8.py` (lines + notes) > `rec8.py` (44 takes, ~11 min on 4 CPUs)
> `pick8.py` (~3 min; no Chatterbox needed) > `mix8.py <episode dir>` > `capture.mjs check`, then `video` in 3 parallel parts (~40 s) joined with `data/mix.wav`.
Work folder: `/tmp/v7/vox` (takes), `/tmp/v7/emo` = `refs/restrained`, `/tmp/v5/ref` = `refs/ref_*.flac`. To re-mix only, use `takes/` (chosen takes, pick.json, an.json; put them back under `/tmp/v7`).
Pick 4 was changed by hand from take 2 to take 0: "राम" was garbled in take 2. Captions: `caps` with the exact words, split at sentence ends.
Whisper on the whole film can skip a line (it dropped Ravan's secret): transcribe that part alone before worrying.
