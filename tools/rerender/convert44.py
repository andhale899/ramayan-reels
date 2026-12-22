"""Switch EP46-52 from voice 18 (Turbo) to voice 44 (Chatterbox original, no studio polish), Pankaj's pick 2026-12-22.
  python3 tools/rerender/convert44.py            Words, scenes, music, ambience and sfx stay as they are; only the
engine and the per-line emotion direction change. D = one "mood intensity [pause_after]" per line, in line order."""
import glob, json
D = {
 46: ['fear .8 .8', 'calm', 'urgent .6', 'fear .7', 'urgent .5', 'rage .4 .8', 'grief .5', 'grave .6', 'grief .7 .8', 'urgent .8',
      'whisper .6', 'fear .5 .8', 'grave .7', 'grief 1 1', 'whisper .8 1', 'grief .7', 'grief .8', 'tender .6 .8', 'calm'],
 47: ['grief .8 .8', 'grave .6', 'urgent .7', 'grief .9', 'grief .8', 'tender .6', 'whisper .8 1', 'wonder .5', 'wonder .7', 'grief .7 .8',
      'fear .7', 'grave .7', 'urgent .8', 'rage 1 .8', 'urgent .7', 'tender .6', 'tender .7 .8', 'calm', 'fear .6 .8', 'calm'],
 48: ['wonder .8 .8', 'calm', 'fear .6', 'urgent .7', 'urgent .6', 'rage .5 .7', 'grave .7', 'grief .7', 'urgent .6', 'whisper .9 .9',
      'grave .8', 'grief .8 .8', 'grave .6', 'tender .7', 'grief .7', 'tender .7', 'whisper .7 1', 'grief .9 .8', 'wonder .7 .8', 'calm'],
 49: ['wonder .7 .8', 'grave .6', 'grave .7', 'grief .7', 'grief .8', 'tender .8 .8', 'grave .7', 'tender .6', 'whisper .6 .8', 'wonder .5',
      'tender .6', 'tender .7', 'grief .5 .8', 'wonder .9 .7', 'tender .5', 'calm', 'fear .8 .8', 'calm'],
 50: ['fear .8 .8', 'calm', 'fear .5', 'urgent .9', 'wonder .7', 'fear .8', 'fear .6', 'grave .8', 'urgent .9', 'urgent .6',
      'grave .7', 'urgent .8', 'triumph .7 .8', 'grief .6', 'calm', 'grave .6', 'whisper .8 .8', 'calm'],
 51: ['wonder .8 .8', 'calm', 'grave .6', 'grief .6 .8', 'wonder .6', 'grave .7', 'grave .6', 'wonder .9', 'triumph .7', 'grave .6',
      'urgent .5', 'calm', 'grave .8', 'triumph .6', 'wonder .7', 'tender .7', 'tender .6 .8', 'calm'],
 52: ['wonder .7 .8', 'calm', 'grave .5', 'tender .7', 'tender .5', 'calm', 'grief .6 .8', 'wonder .7', 'calm', 'grief .6',
      'tender .7', 'tender .6', 'triumph .5', 'calm', 'grief .6', 'wonder .9 .8', 'calm', 'grave .6 .8', 'calm']}
for n, dirs in D.items():
    p = [x for x in glob.glob(f'episodes/ep{n}-*/script.json') if '-hi/' not in x][0]; s = json.load(open(p))
    assert len(dirs) == len(s['lines']), (n, len(dirs), len(s['lines']))
    s.pop('turbo', None); s.update({'engine': 'cb', 'cb': {'takes': 3, 'calm_takes': 2, 'seed': 9000}, 'sound': 'v44-2026-12-22', 'tempo': 1.1})
    for ln, d in zip(s['lines'], dirs):
        for k in ('mood', 'intensity', 'pause_after'): ln.pop(k, None)
        for k, v in zip(('mood', 'intensity', 'pause_after'), d.split()): ln[k] = v if k == 'mood' else float(v)
    open(p, 'w').write(json.dumps(s, indent=1, ensure_ascii=False) + '\n'); print(p)
