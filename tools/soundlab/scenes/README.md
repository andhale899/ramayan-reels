# Four-voice scenes (Hindi sound sample, 2026-12-25)

One dialogue (idea from Kalidas, Meghdoot 2.49: fortune turns like a wheel), four speakers, played in four sound worlds:
city street, village morning, stormy night, battlefield. Test only, no episode uses it yet. Pankaj's feedback decides what moves into the Ramayan episodes.

Voices: ZONOS3-Mini (Apache 2.0, CPU, 2-6 s a line, 44.1 kHz). Son = its Hindi voice Arjun, mother = Ananya,
father = our `hindi_ref_omega.wav` made older and deeper, friend = `narrator_ref_hm_psi.wav`. No real person is cloned on purpose.
Emotion = steering doses per line in `cast.py`. Words are the same in every scene, only the doses change.

Work folder is `/tmp/snd` (takes in `/tmp/snd/z`, stills in `/tmp/snd/v`); run the scripts from there. Clone ZONOS3-Mini to `/tmp/zonos`, venv as in docs/SOUND_FRAMEWORK.md.
1. `record.py street,village,storm,epic 0 6` (zonos venv): six takes of each line.
2. `asr.py 0 1` then `pick.py`: hear every take with Whisper large-v3-turbo, keep the correct one with lively pitch in the speaker's range. Do not run it while recording (out of memory).
3. `mix.py` (`worlds.py` = beds, effects, music, pauses, room per scene): writes `master.wav` at -14 LUFS, -1.3 dBTP.
4. `page.js` (stills), `vid.py` (video), `chk.py` (hears the finished mix again).

Lessons: serial EQ on the voice (no blending with the raw copy), effects sit in the pauses, music ducks 6-7 dB under speech, a short hush before the key line,
each person has a fixed place left to right, each scene has its own room reverb.

## Version 2: stronger acting (2026-12-25)
Pankaj on version 1: backgrounds and studio sound good, but not enough emotion, high tones and question tones. Measured: the son's question ended on a FALLING tone in 3 of 4 scenes.
- Write to be acted: 12 short phrases (`cast2.py`), each with one feeling and a shape: `rise` question, `lift` excited, `call` shout, `fall` sad.
- `record2.py street,village,storm,epic 0 9`: takes at three emotion strengths (full strength sometimes garbles or returns an empty clip, 0.55-0.7 is safer). One process only: two run out of 16 GB.
- `pick2.py` ranks by melody first (`pm.py`: rise at the end, movement, loudness swing), then checks words. Read what was heard: rising endings can add a stray syllable.
- `shape.py` (Praat, needs `praat-parselmouth`): widens the melody 1.2x and lifts question endings by at most 6 semitones, voice unchanged.
- `mix2.py`: loudness contrast between phrases; everything else is the version 1 mix. Then `page2.js`, `vid2.py`, `chk2.py`.
