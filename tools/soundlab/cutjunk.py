"""Remove voice-model junk from a finished narration and close the gap: python tools/soundlab/cutjunk.py episodes/<id> <line> <cut_from_s> [--head]
Cuts from cut_from_s to that line's end, shifts the later lines, rewrites narration.wav + lines.json. --head cuts from the line's start to that time instead. Then: words.py, capture cues, mix.py, render."""
import json, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
d = Path(sys.argv[1]) / 'data'; i, c = int(sys.argv[2]), float(sys.argv[3]); sr, a = wavfile.read(d / 'narration.wav'); L = json.loads((d / 'lines.json').read_text())
l = L['lines'][i]; assert l['start'] < c < l['end'], (l, c); head_cut = '--head' in sys.argv; e = c if head_cut else l['end']; c = l['start'] if head_cut else c; cut = e - c; k = int(c * sr); f = int(.02 * sr)
head = a[:k].astype(np.float64); head[-f:] *= np.linspace(1, 0, f)
wavfile.write(d / 'narration.wav', sr, np.concatenate([head.astype(np.int16), a[int(e * sr):]]))
l['end'] = round(l['end'] - cut, 3)
for m in L['lines'][i + 1:]: m['start'] = round(m['start'] - cut, 3); m['end'] = round(m['end'] - cut, 3)
L['duration'] = round(L['duration'] - cut, 3); (d / 'lines.json').write_text(json.dumps(L, indent=1)); print(sys.argv[1], 'line', i, f'cut {cut:.2f} s, now', L['duration'])
