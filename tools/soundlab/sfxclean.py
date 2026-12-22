"""Clean the generated sa3_* effects after sfxgen: cut dead air before the sound starts (it made effects land late), remove sub-bass
rumble and piercing highs, soften peaks.  python tools/soundlab/sfxclean.py assets/sfx [name ...]  (run once per generated file)"""
import subprocess, sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy import signal
D = Path(sys.argv[1]); LOW = {'jewels_spill': 7000, 'walk_forest': 5000, 'branch_snap': 6000, 'climb_rock': 7000, 'cloth_unwrap': 7000, 'sword_draw': 7000}
for f in sorted(D.glob('sa3_*.ogg')):
    n = f.stem[4:]
    if len(sys.argv) > 2 and n not in sys.argv[2:]: continue
    a, sr = sf.read(f)
    a = signal.sosfiltfilt(signal.butter(2, 60 if n in ('boom_deep', 'taiko_hit', 'heartbeat', 'demon_roar') else 110, 'high', fs=sr, output='sos'), a)
    a = signal.sosfiltfilt(signal.butter(2, LOW.get(n, 10000), 'low', fs=sr, output='sos'), a); cut = 0
    if not n.endswith('_loop') and n != 'riser_soft':
        w = int(.02 * sr); e = np.sqrt(np.convolve(a ** 2, np.ones(w) / w, 'same')); on = int(np.argmax(e > .18 * e.max())); cut = max(0, on - int(.03 * sr)); a = a[cut:]
    a = a / np.abs(a).max() * .7; k = int(.005 * sr); a[:k] *= np.linspace(0, 1, k)
    sf.write('/tmp/c.wav', a, sr); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/c.wav', '-c:a', 'libvorbis', '-q:a', '6', str(f)], check=True)
    print(n, f'cut {cut / sr:.2f}s, {len(a) / sr:.2f}s left')
