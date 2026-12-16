"""Switch an older episode to the approved 2026-12-16 sound (voice 18 + scene music + SFX + exact-word captions).
  python3 tools/rerender/convert.py episodes/ep26-ram-refuses
Keeps the words, music_style, moods and any "opening". Sets the Turbo voice (Indian Qwen-clone ref), drops the summary
"caps" (captions = spoken words), turns off the synthetic comic cues. Per-line voice "mood", "ambience" beds and
word-anchored "sfx" are written per episode (see tools/rerender/README.md)."""
import json, sys
from pathlib import Path
p = Path(sys.argv[1]) / 'script.json'; s = json.loads(p.read_text())
for k in ('voice', 'speed', 'chatterbox'): s.pop(k, None)
for ln in s['lines']: ln.pop('caps', None)
s.update({'engine': 'turbo', 'ref': 'assets/voice/narrator_ref_qwen_indian.wav', 'turbo': {'seed': 5353}, 'gap': 0.6,
          'lead': 0.3, 'outro': max(2.8, s.get('outro', 0)), 'music': 'kaggle', 'music_xfade': 1.4, 'music_boom': False,
          'music_db': -14, 'mix_skip': 'alarm,sparkle,tock,pop,slam,whoosh,thud,boom,ding', 'sound': 'v18-2026-12-16'})
p.write_text(json.dumps(s, indent=2, ensure_ascii=False) + '\n'); print(p, 'converted')
