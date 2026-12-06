# Ramayan Reels

Code-to-video engine for short animated Ramayan reels (1080x1920, English, free local AI voice, word-synced captions, built-in raga music, channel logo). Everything is drawn in code, so characters look identical in every episode.

- `src/kit/characters.js`: the cast (Ram, Sita, Lakshman, Ravan with ten heads, Sage disguise, Hanuman, golden deer / Maricha, Jatayu, Pushpak chariot) + props
- `src/kit/places.js`: Panchavati hut (day/dusk/dark, Lakshman Rekha), forest, sky, Lanka, red reveal sky
- `src/kit/fx.js`, `src/kit/brand.js`: effects, logo badge (name in each script.json "brand")
- `episodes/<id>/script.json` + `shots.js`: the only files written per episode
- `feedback/FEEDBACK.md`: comments + Instagram numbers; read before writing each new script
- `tools/`: voice (Kokoro), word timing (Whisper, falls back to even spread), capture (headless Chrome), mix (music + effects)

Render one episode (Node 22, ffmpeg, Chrome, Python venv with kokoro-onnx, faster-whisper):
```
python tools/voice.py episodes/ep00-test && python tools/words.py episodes/ep00-test
EP=ep00-test node tools/capture.mjs check && EP=ep00-test node tools/capture.mjs cues
python tools/mix.py episodes/ep00-test
EP=ep00-test node tools/capture.mjs video episodes/ep00-test/renders/out.mp4
```
Asset preview: `EP=library node tools/capture.mjs frames review/lib "0.5,1.5,2.5,3.5,4.5,5.5,6.5,7.5"`
