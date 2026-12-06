# Feedback log (read this FIRST before writing any new episode script)

How to use: after each reel, add one entry. Pankaj's comments + Instagram numbers. Then update "Rules learned". Weekly, also log the per-platform metrics listed in `docs/GROWTH_PLAYBOOK.md` (viewed-vs-swiped %, avg % viewed, IG skip rate, sends, saves, follows per 1k views, top countries).

## Rules learned (the script writer must follow these)
- Hook in the first 2 s: a surprising claim about what is on screen ("This golden deer was not a deer at all").
- One cut every 1.5 to 3.5 s; end on a cliffhanger + "part N" card.
- Pankaj: realistic proportions + period clothes (classic Indian comic style), deep male narrator, music follows the scene, camera moves fit the scene, captions small (92px).
- (add rules here as data comes in: which hooks, lengths and pacing get the best watch time and shares)

## Entries
| date | reel | length | views | avg watch time | % watched full | shares | saves | follows | Pankaj's comments |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 | ep00 Sita Haran test v1 | 31 s | - | - | - | - | - | - | Better character sizing and motion, period Indian clothes, bigger asset library, better audio, smaller subtitles and Part 2 text, camera moves per scene |
| 2026-12-06 | ep00 test v2 | 29 s | - | - | - | - | - | - | (waiting for review) |

## 2026-12-06 · ep00 test v4 (Chatterbox voice + ACE-Step music)
- Pankaj: "correct the pronunciations, Indian English. Ravan is pronounced wrongly. Pace is a little high."
- Done: Indian spellings in every script's pron map (Ravan->Raavun, Lakshman->Lukshmun, Sita->Seeta, Ram->Raam);
  chatterbox tempo 0.9 (ffmpeg atempo, pitch kept) + cfg_weight 0.3 for a calmer pace.
- Offered Indian-accent narrators (Kokoro hm_omega / hm_psi as Chatterbox reference, assets/voice/narrator_ref_hm_*.wav;
  pick via script.json chatterbox.ref). Sampler: /mnt/project-files/reels/voice-samples-indian-english.mp4.
- Rule learned: narration must sound Indian English, names said the Indian way, unhurried pace.

## 2026-12-06 · ep01 v1 (69 s)
- Pankaj: "Make it shorter". Trimmed to 117 words (~50 s at tempo 0.9).
- Rule learned: at the slower Indian-English pace (~2.3 words/s incl. gaps), keep scripts at ~110-120 words for ~50 s.
