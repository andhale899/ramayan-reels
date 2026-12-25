# Sound framework: natural, emotional voice + studio sound, all free (2026-12-22)

Pankaj asked for a more natural voice with emotion, plus studio effects and sound effects, all free, as a framework.
This is the research and the plan. **Nothing in the engine or any scheduled episode has changed yet.**
It builds on `docs/VOICE_COMPARE.md` (voices 1-28), `docs/HINDI_VOICES.md` (29-39) and his voice playbook (one line at a time, pauses, mood per line).

## The main finding

The voice model is only one of five things that make narration feel alive. Today we use about two of them.

| Layer | What it does | Today | Gap |
|---|---|---|---|
| 1. Direction | Each line gets an emotion, a strength, and a pause | 4 moods (`grave/urgent/wonder/calm`) that map to only 3 Turbo tags | Too few moods, no strength, same pause everywhere |
| 2. Performance | The voice model acts the line | Chatterbox Turbo clone (voice 18), one take, one neutral reference clip | No emotional reference, no retakes, no intensity knob |
| 3. Voice studio chain | Makes the voice sound recorded in a studio | **Nothing** (`tools/mix.py` has no EQ, compressor, reverb or limiter on the voice) | Biggest cheap win |
| 4. Sound design | Ambience, foley, impacts, silence | 17 files in `assets/sfx/`, beds + cues in `mix.py` | Small library, no impacts/risers, silence not used on purpose |
| 5. Music + master | Music follows the scene, final loudness | Scene music, ducking | No loudness target (-14 LUFS), no true-peak limit |

So the framework is: **direct each line, perform it with several takes, polish it like a studio, then design the sound around it.**

## Layer 1: Direction sheet (who: Sonnet/Haiku writer with a brief; Fable only writes the brief and reviews samples)

Extend each line in `script.json` (all optional, old scripts keep working):

```json
{"text": "Sita! Where are you?", "mood": "grief", "intensity": 0.8, "pause_after": 1.1, "fx": "none"}
```

- `mood`: calm, wonder, grave, urgent, grief, rage, tender, fear, triumph, whisper (10 instead of 4).
- `intensity`: 0 to 1. Drives the model's emotion knob and how loud/close the line is mixed.
- `pause_after`: seconds. A long pause before a reveal is the cheapest emotion there is.
- `fx`: `divine` (big bright hall reverb for gods), `demon` (pitch down a little + low rumble for Ravan-type lines), `whisper` (close and dry), `memory` (soft echo), `none`.
- Writing rules for the ear: short sentences, one feeling per line, a spoken question or a name called out at least once, numbers said slowly.

## Layer 2: Performance (free voice models, checked 2026-12-22)

Usable (licence allows a monetised channel):

| Option | Emotion control | Indian English / Hindi | Licence | Note |
|---|---|---|---|---|
| **A. Chatterbox Turbo, upgraded (current voice 18)** | Inline tags (`[laugh]`, `[sigh]`, `[dramatic]`...) + clone follows the mood of the reference clip | Indian clone yes / no Hindi | MIT | Keep the voice Pankaj picked. Add: one reference clip per mood (same voice, made once), 3 takes per line, auto-pick the best |
| **B. Chatterbox original (500M)** | Real knob: `exaggeration` 0.3-1.0 + `cfg_weight` | Same clone / Hindi via Multilingual (already our Hindi voice) | MIT | Same family, so the same voice can be more or less intense per line |
| **C. ZONOS3-Mini (new, Nov 2026)** | Steers emotion (happy, angry, scared...), pace and energy; clones a voice | Hindi listed; Indian English only via cloning our reference | Apache 2.0 | Untested by us. Could be one model for English and Hindi |
| **D. Qwen3-TTS (CustomVoice / VoiceDesign)** | Plain-language instruction per line ("speak with quiet grief") | No Hindi; Indian accent only by design prompt | Apache 2.0 | We used it for voices 20-21; best use is making the mood reference clips for A |
| **E. Svara-TTS v1** | Tags `<happy> <sad> <anger> <fear>` | Indian English + Hindi + 17 more | Apache 2.0 | Fixed voices (no clone). 3B model, needs Kaggle GPU |

Ruled out because the weights are not free for commercial use: Higgs Audio v3, Fish Audio S2, Breeze TTS 2, IndexTTS-2 (bilibili licence), F5-TTS, XTTS. MisoTTS (8B) is too heavy for free GPUs. ElevenLabs free tier forbids commercial use.

Risk to know: the Chatterbox GitHub repo is now an archive (still MIT, still works, but no updates). Pin the version; option C is the backup.

**Take picking (automatic, no tokens):** make 3 takes per line with different seeds on Kaggle. Drop any take where Whisper does not hear the exact words. Among the rest pick the one whose pitch range and energy best match the line's mood and intensity (wide for rage/wonder, low and slow for grief). This removes flat or glitchy lines without anyone listening.

## Layer 3: Voice studio chain (free: `pedalboard` by Spotify, or scipy/ffmpeg)

Applied to the narration before mixing, in this order:
1. High-pass 70 Hz (remove rumble), optional DeepFilterNet clean-up of model hiss.
2. EQ: small warmth lift near 150 Hz, presence lift near 3-4 kHz, cut harshness near 7 kHz (de-ess).
3. Compressor about 3:1 so quiet words stay clear on phone speakers.
4. A touch of room reverb (5-8 % wet) so the voice sits in a space instead of sounding pasted on.
5. Per-line `fx` from the direction sheet (divine / demon / whisper / memory).
6. Limiter at -1 dBTP.

## Layer 4: Sound design

- **Library first** (free, safe): grow `assets/sfx/` from 17 to ~60 files using CC0 sources (Freesound CC0 filter, Sonniss GDC free bundles, Kenney). Missing today: impacts/booms, risers, swords, crowd, chariot/horses, thunder/rain, conch, temple bell, demon roar, heartbeat.
- **Generate what we can't find:** Stable Audio 3 Small SFX (459M, runs on Kaggle or even CPU). Licence: Stability Community, free for commercial use under US$1M yearly revenue. It is gated on Hugging Face, so Pankaj must tap "accept" once on the model page. Sony's Woosh is not usable (weights are non-commercial).
- **Code-made** (`tools/sfx_synth.py`): whooshes, sub drops, shimmer. Already there.
- **Rules:** one ambience bed per place; one foley sound per visible action; one impact on the biggest beat; 0.3-0.5 s of near-silence before the reveal; never more than 2 effects at once under the voice.

## Layer 5: Music + master

- Music ducks 8-10 dB under the voice and swells in the pauses.
- Final mix to -14 LUFS, true peak -1 dB (what YouTube and Instagram expect), so reels are not quieter than others in the feed.

## Where it runs (all free)

| Job | Where |
|---|---|
| Voice takes, take picking, SFX generation | Kaggle T4 GPU (30 h/week), via the existing `kaggle-audio` Action |
| Studio chain, mix, master, video render | GitHub Actions CPU (repo is public, so minutes are free) |
| Direction sheet per episode | Sonnet/Haiku from a brief; Kaggle AI credits for bulk |
| Fable | Only this plan, the brief, and judging the samples |

## Test plan (small samples first, next 3 days)

1. **Day 1, voice bake-off:** one 15 s passage with three feelings (grief, rage, wonder), in one numbered video: current voice 18 as is, then options A, B, C, E, each raw and with the studio chain. Pankaj picks by number.
2. **Day 2, one full sample reel:** the next unrendered episode with the full framework (direction sheet, picked voice, studio chain, wider SFX, master) next to the current-style render.
3. **Day 3:** if he approves, make it the default for new episodes only. Already scheduled posts stay as they are.

## Not sure yet (say so, don't guess)

- Whether ZONOS3-Mini keeps our Indian narrator's accent when it clones. Only the test will tell.
- Whether Svara's fixed voices are good enough for a deep male narrator.
- Stable Audio 3 Small SFX quality for Indian sounds (conch, temple bell). Library files may be better for those.

## Sources

- Chatterbox (tags, exaggeration, archive notice): https://github.com/resemble-ai/chatterbox
- ZONOS3-Mini: https://huggingface.co/blog/Zyphra/zonos3-mini
- Qwen3-TTS: https://github.com/QwenLM/Qwen3-TTS
- Svara-TTS: https://huggingface.co/kenpath/svara-tts-v1
- IndexTTS-2 licence: https://github.com/index-tts/index-tts
- Higgs Audio v3 licence: https://github.com/boson-ai/higgs-audio
- Breeze TTS 2: https://www.mindstudio.ai/blog/breeze-tts-2-open-weight-release
- MisoTTS: https://www.marktechpost.com/2026/06/04/miso-labs-releases-misotts-an-8b-emotive-text-to-speech-model-with-open-weights/
- Stable Audio 3: https://the-decoder.com/stability-ai-launches-stable-audio-3-0-with-up-to-six-minute-tracks-and-open-weights/ and https://huggingface.co/stabilityai/stable-audio-3-small-sfx
- Woosh (Sony): https://github.com/SonyResearch/Woosh

## Bake-off result (2026-12-22, test only)

Pankaj picked "Studio polish + voice bake-off". One passage with three feelings (grief, rage, wonder), 8 numbered clips:
`docs/voice-compare/emotion/voice-bakeoff-emotion.mp4` (3.4 min; also project files `reels/voice-compare/`), list in `numbers.md`.

| # | Option | Pitch movement (semitones) | Words correct |
|---|---|---|---|
| 40 / 41 | Voice 18 exactly as today (raw / with studio polish) | 7.7 | yes |
| 42 / 43 | Voice 18 upgraded: mood reference clip per line + best of 3 takes + pause per line | 11.3 | yes |
| 44 / 45 | Chatterbox original, same reference, exaggeration knob per line + best of 3 | 16.2 | yes |
| 46 / 47 | ZONOS3-Mini, our reference cloned (embedding) + emotion steering | 23.7 | 1 slip ("three" heard as "free") |

Pitch movement is a rough machine measure of how much the voice moves (more is not always better; very high can mean the voice cracks or overacts). Ears decide.
The video levels every clip to the same loudness, so the studio versions differ in tone and clarity, not volume.

How it was made (cloud sandbox, 4 CPU cores, no GPU):
- `tools/soundlab/bakeoff.py` (`turbo_now`, `cb_orig`, `turbo_plus`, `studio`, `check`, `assemble`), `tools/soundlab/zonos.py`, studio chain `tools/soundlab/studio.py`.
- Chatterbox venv: `uv venv -p 3.12 /tmp/cb && VIRTUAL_ENV=/tmp/cb uv pip install --torch-backend cpu chatterbox-tts scipy soundfile faster-whisper pedalboard pyloudnorm pillow`. **Use `--torch-backend cpu`**: the default pulls GBs of CUDA wheels and takes 30+ min here.
- ZONOS3: clone `Zyphra/ZONOS3-Mini` + `git submodule update --init third_party/fusealign-multilingual`, then `uv pip install --torch-backend cpu -e model` (`uv sync --locked` wants CUDA). Steering needs this native runtime; the `-hf` Transformers port has no steering.
- Speed on CPU per line: Turbo ~25 s, Chatterbox original ~75 s, ZONOS3 ~10 s (after a slow first line). Run one model at a time (two at once ran out of the 15 GB memory).
- Svara-TTS was left out: 3B model, needs a Kaggle GPU, and it has fixed voices (not our narrator).
- Mood reference clips for 42/43 were made by Chatterbox original from the same narrator reference (`ref_<mood>.wav`), so no real person is cloned.

## Voice 44 picked + EP53 sample (2026-12-22)

Pankaj: "44 is best" = Chatterbox original, emotion knob, best of 3 takes, **no studio polish**. It is now `"engine": "cb"` in `tools/voice.py` (PR 157, AGENTS.md "Voice 44").
Sample reel: `episodes/test-ep53-emotion` (copy of EP53 with a mood, intensity and pause per line), project files `reels/samples-voice44/SAMPLE-EP53-voice44-emotion.mp4`.
- All 17 lines passed the Whisper word check on the kept take (`data/takes.json`).
- This voice reads slower than Turbo: 84.7 s raw for the same script. The sample uses `"tempo": 1.1` (77.0 s). To stay inside 65-70 s, write about 12 % fewer words per script for this voice (about 150 words), or raise tempo.
- Final file is levelled to -14 LUFS with ffmpeg `loudnorm=I=-14:TP=-1` at the encode step.
- Recording took about 30 min on 4 CPU cores (45 takes).
- Stable Audio 3 Small SFX: access granted on Pankaj's Hugging Face account 2026-12-22 (he approved the form), so the repo secret HF_TOKEN can download it. Not used yet.

## Full framework sample (2026-12-22, EP53, awaiting Pankaj's ears)

`episodes/test-ep53-full`, project files `reels/samples-voice44/SAMPLE-EP53-full-sound.mp4`. Same voice 44 narration and pictures as the approved sample, plus:
- `tools/mix.py` switches in script.json (all off by default, old mixes are byte-identical): `"studio": 0.7` (polish blended with the raw voice; needs
  pedalboard + pyloudnorm), per line `"fx"` + `"fx_amount"`, `"duck_db": 7` / `"swell_db": 1.5` (music follows the narration), per line `"hush": 0.4` (music and beds drop out before a reveal).
- 31 new effects `assets/sfx/sa3_*.ogg` (Action `sfxgen`, about 45 min on CPU). `sa3_scores.json` = CLAP match. Poor matches, do not use: hand_grip, anklet_bells, shimmer, armor_bow.

**v1 rejected by Pankaj ("something wrong" with the audio).** Measured faults, now lessons:
- Studio polish blended with the raw voice: +3 to +5 dB above 2 kHz and only 0.88 correlation (phase colouring) = sharp, hollow. Keep the voice raw.
- Deep thumps (drum, heartbeat, boom) and the generated wind bed (99 % below 150 Hz) sat under the voice as rumble. Do not use thumps.
- Generated effects can start with silence (fire: 1.0 s), so they land late. `tools/soundlab/sfxclean.py` trims, high-passes and tames them; run it after every `sfxgen`.
- The -30 dB hush sounded like a dropout. Pitched effects (bell, conch) can clash with the music.
**v2** (`SAMPLE-EP53-full-sound-v2.mp4`, waiting for his OK): voice and music stems identical to the approved voice 44 sample, plus 14 quiet foley sounds.
- Final level: plain gain to -14 LUFS + `alimiter`, not one-pass `loudnorm`.

## Junk after a line (found 2026-12-22)
Chatterbox sometimes adds 1-2 s of squeal, groan or mumble after a line's last word. The Whisper word check misses it, because
Whisper stretches the last word over the noise. It hit EP46, 47, 48, 51, 52 and the EP53 samples. `tools/voice.py` (engine cb) now
cuts it from every take. For a finished narration run `tools/soundlab/junkcheck.py [--fix] episodes/<id>`, then words.py,
capture cues, mix.py and render again. Always run junkcheck before posting a voice 44 episode.

## Four-voice scene sample (2026-12-25, awaiting Pankaj's ears)
Version 2 (stronger acting, question tones) replaced version 1 after his feedback the same day. Same Hindi dialogue, four people, four sound worlds, 2:05. Code and steps: `tools/soundlab/scenes/README.md`. ZONOS3-Mini has native Hindi voices and
emotion steering and is about ten times faster on CPU than Chatterbox. 14 new `sa3_*` real-life effects (street, horns, rickshaw, tea, village, rain, thunder, army).
