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
