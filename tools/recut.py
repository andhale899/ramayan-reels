#!/usr/bin/env python3
"""Re-cut a finished episode without re-voicing it (2026-12-07 hook re-cut).

script.json "recut": {
  "drop": [3, 5],                 # narration line indexes to cut out (whole lines)
  "hook": "NO GOD COULD *KILL HIM",  # big text on the very first frame ("*" = yellow word, "|" = new line)
  "ask": "WOULD YOU FORGIVE HIM?",   # comment question shown on screen
  "askLine": 9                    # line (original index) where the question appears (default: ~60% in)
}
Reads data/lines.json + data/mix.wav, writes data/recut.json (kept segments of the original timeline)
and data/mix_recut.wav (the same segments spliced with short crossfades). main.js plays the original
shots through that time map, so shots.js needs no change. capture.mjs uses mix_recut.wav when present.
Usage: python3 tools/recut.py episodes/<id>
"""
import json, sys, wave
from pathlib import Path
import numpy as np

ep = Path(sys.argv[1])
script = json.loads((ep / 'script.json').read_text())
rc = script.get('recut')
if not rc:
    sys.exit(f'{ep}: no "recut" in script.json')
lines = json.loads((ep / 'data/lines.json').read_text())
L, dur = lines['lines'], lines['duration']
drop = set(rc.get('drop', []))
keep = [i for i in range(len(L)) if i not in drop]
PAD_IN, PAD_OUT = 0.06, 0.22

segs = []
for k, i in enumerate(keep):
    a = 0.0 if k == 0 else max(L[i]['start'] - PAD_IN, L[i - 1]['end'] if i - 1 >= 0 and (i - 1) not in drop else 0)
    if k == 0:
        a = max(0.0, L[i]['start'] - 0.02)          # voice starts at 0.0
    nxt = i + 1
    b = dur if nxt >= len(L) else (L[nxt]['start'] - PAD_IN if nxt not in drop else min(L[i]['end'] + PAD_OUT, L[nxt]['start']))
    if segs and abs(segs[-1][1] - a) < 1e-3:
        segs[-1][1] = b
    else:
        segs.append([a, b])
segs = [[round(a, 3), round(b, 3)] for a, b in segs]
new_dur = sum(b - a for a, b in segs)

with wave.open(str(ep / 'data/mix.wav')) as w:
    sr, ch, sw = w.getframerate(), w.getnchannels(), w.getsampwidth()
    x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).reshape(-1, ch).astype(np.float32)
fade = int(0.03 * sr)
parts = []
for a, b in segs:
    p = x[int(a * sr):int(b * sr)].copy()
    if len(p) > 2 * fade:
        ramp = np.linspace(0, 1, fade)[:, None]
        if parts: p[:fade] *= ramp
        p[-fade:] *= ramp[::-1]
    parts.append(p)
y = np.concatenate(parts)
with wave.open(str(ep / 'data/mix_recut.wav'), 'wb') as w:
    w.setnchannels(ch); w.setsampwidth(sw); w.setframerate(sr)
    w.writeframes(np.clip(y, -32768, 32767).astype(np.int16).tobytes())

ask_line = rc.get('askLine', keep[int(len(keep) * 0.6)])
(ep / 'data/recut.json').write_text(json.dumps({'segments': segs, 'duration': round(new_dur, 3), 'askAt': L[ask_line]['start']}, indent=1))
words = sum(len(L[i]['text'].split()) for i in keep)
print(f'{ep.name}: {dur:.1f} s -> {new_dur:.1f} s, {len(keep)}/{len(L)} lines, {words} words, {len(segs)} segments')
