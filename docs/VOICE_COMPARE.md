# Free voice comparison (2026-12-14, test only)

Pankaj felt the audio is lagging and asked for one sample narrated by every free voice, in one numbered MP4, so he can pick by number.
Nothing in the engine or any episode changed.

- Video: `docs/voice-compare/voice-compare.mp4` (also in project files `reels/voice-compare/`). Number list: `docs/voice-compare/numbers.md`.
- Re-run: push a change to `tools/voicecmp/**` on a non-main branch, or dispatch the `voice-compare` Action. Each engine runs in its own
  GitHub CPU job (`tools/voicecmp/compare.py <engine> clips`), then `assemble` adds a numbered title card per clip, loudness-matches them and commits the MP4.

## Sample passage (~15 s)
"Valmiki tells us that Ravan, the ten-headed king of Lanka, stole Sita from the forest. Ram and Lakshman searched for her everywhere.
Then Hanuman, the monkey hero, found them, and lifted both brothers onto his shoulders."

## Pronunciation
- Indian voices (Edge en-IN Prabhat/Neerja, hi-IN Madhur) read the real names: they already say them the Indian way.
- All other voices read phonetic spellings (same idea as the engine's `pron` map): Vaalmeeki, Raavun, Lunkaa, Seeta, Raam, Lukshmun, Hunumaan.
- Edge TTS ignores custom SSML phonemes (Microsoft blocks them on the free endpoint), so spelling is the only lever there.

## Options and licences
| engine | runs | licence / risk |
|---|---|---|
| Edge TTS (Microsoft neural voices) | online, CPU, instant | Free, but an unofficial use of Microsoft's read-aloud service; it can be rate-limited or blocked any time. Widely used for Shorts. |
| Kokoro (current from EP53: bm_george) | offline, CPU | Apache 2.0, commercial OK |
| Chatterbox (old EP1-52 voice) | offline, GPU best | MIT, commercial OK |
| Piper | offline, CPU, very fast | MIT; voice datasets vary (alan/ryan are fine for use) |
| Parler-TTS mini | offline, CPU/GPU | Apache 2.0 |
| XTTS v2 (Coqui) | offline, GPU best | Coqui Public Model Licence = NON-commercial. Not usable once the channel earns. Failed to install on the CPU runner (torch version clash); left out since the licence rules it out anyway. |
| F5-TTS | offline, GPU best | Weights CC-BY-NC = NON-commercial. |
| Indic Parler-TTS (AI4Bharat, Indian English) | offline | Apache 2.0 but the model is gated on Hugging Face (needs a free HF account + accept + token). Skipped in this run. |

## Result
17 clips made (numbers 1-17, see numbers.md; each ~18-20 s at a calm pace). Pankaj's pick: (pending)

## Indian voices (2026-12-16, numbers 18-28)
Pankaj asked for Indian voices using the emotion techniques from his voice playbook (one line at a time, 0.6 s gaps, mood per line, Turbo tags).
Same passage, split into 3 lines (moods: grave / worried-urgent / rising wonder). Real Indian names, no respelling.
- Video: `docs/voice-compare/indian/voice-compare-indian.mp4` (project files `reels/voice-compare/voice-compare-indian.mp4`), list in `numbers.md`.
- Script: `tools/voicecmp/indian.py` (`kokoro_hi`, `qwen`, `turbo`, `indic_parler`, `assemble`). Run order: kokoro_hi, qwen, then turbo (it clones from their WAVs).
- Ran in the Claude cloud sandbox on CPU (4 cores): Kokoro ~5 s/voice, Qwen3 1.7B VoiceDesign ~30 s/line, Turbo ~10 s/line. Python 3.12 venvs (uv). Kokoro needs espeak-ng and VIRTUAL_ENV set.
- Indic Parler is gated: runs in the `indic-parler` Action with repo secret HF_TOKEN (Pankaj's HF account accepted the terms Dec 16). Needs protobuf>=5.28 forced after install. Clips land in `docs/voice-compare/indian-clips/`.
- Turbo clones use only Apache-2.0 generated voices as reference (Kokoro hm_omega, Qwen3-designed voice), so no real person's voice is cloned.
- All 11 clips checked with faster-whisper small.en: every word present, no tags read aloud. Whisper heard "Valmiki" as "Balmiki/Vomiki" (Qwen) and "While Miki" (Indic Parler male), so watch that name.
- Pankaj's pick (2026-12-16): Chatterbox Turbo Indian clone (18 or 19, exact one not yet chosen). Next: test on 2-3 sample reels only; nothing scheduled changes.
