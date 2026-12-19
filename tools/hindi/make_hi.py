"""Start the Hindi copy of an English episode (2026-12-19, Pankaj: all past episodes in Hindi with the EP53 sound).

  python3 tools/hindi/make_hi.py ep01-first-poem [ep02-...]   -> episodes/ep01-first-poem-hi/{script.json,shots.js,post.md}

Sets the Hindi sound (Chatterbox Multilingual, clone of assets/voice/hindi_ref_omega.wav, built by tools/hindi/voices.py
as per-line WAVs, then "engine": "lines"), scene music, SFX/ambience, Devanagari exact-word captions, Hindi brand handle.
Each line keeps the English as "en"; "text" is left in English for the translator to replace (see docs/HINDI.md).
Never overwrites an existing Hindi episode.
"""
import json, re, shutil, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DROP = ('voice', 'speed', 'chatterbox', 'pron', 'engine', 'ref', 'turbo', 'approved', 'opening', 'music_styles', 'sound', 'caps')

for eid in sys.argv[1:]:
    src, dst = ROOT / 'episodes' / eid, ROOT / 'episodes' / (eid + '-hi')
    if dst.exists(): print(dst, 'exists, skipped'); continue
    s = json.loads((src / 'script.json').read_text())
    for k in DROP: s.pop(k, None)
    for ln in s['lines']:
        ln.pop('caps', None); ln.pop('tag', None); ln['en'] = ln['text']; ln.setdefault('mood', 'calm')
    if s.get('music_style') == 'devotional': s.pop('music_style')   # devotional = the default tracks data/music_{calm,tense,epic}.mp3
    s.update({'lang': 'hi', 'engine': 'lines', 'voice_dir': 'data/voices/cbmulti_omegaref', 'tempo': 1.15, 'gap': 0.45,
              'lead': 0.3, 'outro': max(2.8, s.get('outro', 0)), 'music': 'kaggle', 'music_xfade': 1.4, 'music_boom': False,
              'music_db': -14, 'mix_skip': 'alarm,sparkle,tock,pop,slam,whoosh,thud,boom,ding', 'sound': 'hi-cbmulti-2026-12-19',
              'brand': {'name': 'RAMAYAN RETOLD', 'handle': '@ramayan.retold.hindi'}, 'title_hi': '', 'en_id': eid})
    s.setdefault('ambience', []); s.setdefault('sfx', [])
    dst.mkdir(parents=True)
    (dst / 'script.json').write_text(json.dumps(s, indent=2, ensure_ascii=False) + '\n')
    js = (src / 'shots.js').read_text()
    (dst / 'shots.js').write_text(re.sub(r'^// ', f'// HINDI copy of ../{eid}/shots.js (anchors + on-screen text in Hindi). ', js, count=1))
    if (src / 'post.md').exists(): shutil.copy(src / 'post.md', dst / 'post.md')
    print(dst, 'made')
