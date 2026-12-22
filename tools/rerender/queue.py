"""Point autopost.json at the re-rendered -v44 files (V=v18 for the old ones): python3 tools/rerender/queue.py ep26-ram-refuses ...
Old YouTube id -> ytPrev (to set Private in Studio), yt cleared so the autopost Action uploads the new file at the
same slot. ig -> "replace" (old IG scheduled post still to delete + new one to schedule via tools/ig-web), then
"scheduled-<suffix>" once done."""
import json, os, sys
V = os.environ.get('V', 'v44'); SOUND = {'v18': 'v18-2026-12-16', 'v44': 'v44-2026-12-22'}.get(V, V)   # file suffix
p = 'schedule/autopost.json'; d = json.load(open(p))
for e in d['episodes']:
    if e['id'] not in sys.argv[1:]: continue
    new = e['id'].replace('ep', 'EP', 1).split('-', 1); new = f"{new[0]}-{new[1]}-{V}.mp4"
    if e['video'] == new: continue
    if e.get('yt'): e.setdefault('ytPrev', []).append(e.pop('yt'))
    for k in ('thumb', 'thumbErr', 'ytLate'): e.pop(k, None)
    e['video'] = new; e['ig'] = 'replace'; e['sound'] = SOUND
    print(e['id'], '->', new)
open(p, 'w').write(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
