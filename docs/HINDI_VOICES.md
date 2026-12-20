# Hindi EP53 sample + free Hindi voice comparison (2026-12-19, test only)

Pankaj asked for a sample of the latest episode (EP53, Sugriva pact) in Hindi, and then for every free Hindi voice that can carry emotion,
as a numbered video so he can pick by number. Nothing was uploaded or scheduled. The Hindi accounts stay empty until he decides.

## Files
- Episode: `episodes/ep53-sugriva-pact-hi/` (script.json = spoken Hindi, the English line kept in `"en"`; shots.js = EP53's shots with Hindi key words and labels).
- Full reel (Chatterbox Multilingual, about 76 s): project files `reels/samples-hindi/SAMPLE-EP53-hindi-chatterbox.mp4`.
- Comparison (lines 0, 9, 14: hook, the friendship vow, Lakshman and the anklets): `docs/voice-compare/hindi/voice-compare-hindi.mp4`,
  number list `docs/voice-compare/hindi/numbers.md` (numbers continue from 29; 1-28 are the English/Indian-English tests). Also in project files `reels/samples-hindi/`.
- Per-line voice WAVs: `episodes/ep53-sugriva-pact-hi/data/voices/<key>/NN.wav`.

## How Hindi works in the engine
- `script.json` `"lang": "hi"`: words.py spreads words inside the exact line times (Whisper small.en can't read Hindi).
- `"engine": "lines"` + `"voice_dir": "data/voices/<key>"`: tools/voice.py builds narration.wav from ready-made per-line WAVs
  (trim, even loudness, `"gap"`, `"tempo"` 1.15 = 15% faster with ffmpeg atempo, same pitch).
- Captions and labels: `fonts/NotoSansDevanagari.ttf` (OFL) is loaded as part of the "Inter" family for Devanagari only (index.html unicode-range),
  so no drawing code changed. Word matching in timing.js / captions.js is Unicode-aware now.
- Hindi is about 20% longer to say than English: the script was tightened and the voice set to tempo 1.15 to stay near the English length.

## Make a voice / switch the reel's voice
```
uv venv -p 3.12 /tmp/k  && VIRTUAL_ENV=/tmp/k  uv pip install kokoro "misaki[en]" soundfile scipy edge-tts gTTS pillow   # + apt espeak-ng
uv venv -p 3.12 /tmp/cb && VIRTUAL_ENV=/tmp/cb uv pip install chatterbox-tts scipy soundfile
/tmp/k/bin/python tools/hindi/voices.py kokoro|gtts            # SSL_CERT_FILE=~/.ccr/ca-bundle.crt for edge in the Claude sandbox
/tmp/k/bin/python tools/hindi/voices.py omega_ref               # Hindi reference for the cbmulti_omegaref clone
/tmp/cb/bin/python tools/hindi/voices.py cbmulti                # ~20-35 s per line on CPU; CB_KEYS=cbmulti_omegaref for one
# Indic Parler (gated): push a change to .github/indic-parler.run starting with "hindi" on a non-main branch -> Action commits the WAVs
/tmp/k/bin/python tools/hindi/voices.py assemble episodes/ep53-sugriva-pact-hi episodes/ep53-sugriva-pact-hi/data/voices docs/voice-compare/hindi/voice-compare-hindi.mp4
```
To render in another voice: set `"voice_dir"` in script.json, then voice.py -> words.py -> capture.mjs check/cues -> mix.py -> capture.mjs video (AGENTS.md pipeline).
Deleting a line's WAV makes voices.py regenerate only that line.

## Voices and notes
| engine | emotion | licence / risk |
|---|---|---|
| Chatterbox Multilingual (Resemble AI) | per line via `exaggeration` (grave 0.7, urgent 0.8, wonder 0.65, calm 0.45), cloned from a generated reference | MIT, offline, commercial OK |
| Indic Parler-TTS (AI4Bharat), Rohit / Divya | per line via the text description (sad, tense, amazed, calm) | Apache 2.0, gated on HF (HF_TOKEN secret) |
| Edge TTS hi-IN Madhur / Swara | only pace and pitch per line (the free endpoint has no speaking styles) | Free but unofficial Microsoft service |
| Kokoro Hindi hm_omega, hm_psi, hf_alpha, hf_beta | none (steady) | Apache 2.0 |
| Google Translate voice (gTTS) | none | Free but unofficial Google service |

Not included: Chatterbox Turbo (English only), Qwen3-TTS VoiceDesign (no Hindi in its language list), MMS-TTS Hindi and F5/IndicF5-style
models with non-commercial or unclear licences. Faster-whisper (small, Hindi) heard every tested voice correctly on lines 0, 9 and 14.
Indic Parler (31-32) was made for the 3 comparison lines only (`only=0,9,14` in .github/indic-parler.run); Divya (32) slurs a few words.
The voice-18 clone (29) carries some English accent into Hindi; the clone of a Hindi reference (30) sounds more native.

Pankaj's pick: (pending)
