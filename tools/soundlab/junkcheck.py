"""Find voice-model junk (squeals, groans, mumbling after a line's last word) that a plain Whisper word check misses, because Whisper stretches
the last word over it.  python tools/soundlab/junkcheck.py [--fix] episodes/<id> [...]
Method: split each line at silences >= 0.1 s. If the audio BEFORE an island already holds the whole sentence (Whisper), everything from that
silence on is junk. --fix cuts it (tools/soundlab/cutjunk.py) and closes the gap. Needs faster-whisper, scipy, soundfile. Exit 1 if found."""
import json, re, subprocess, sys
from difflib import SequenceMatcher
from pathlib import Path
import numpy as np
_n = lambda s: re.sub(r"[^a-z0-9 ]", '', s.lower().replace('-', ' ')).split()

def islands(x, sr, min_gap=0.1, floor=-38):
    """[(silence_start_s, sound_start_s)] for every sound that follows a silence of >= min_gap"""
    h = sr // 100; n = len(x) // h; r = 20 * np.log10(np.sqrt((x[:n * h].reshape(n, h) ** 2).mean(1)) + 1e-7); on = r > r.max() + floor; out, q = [], 0
    for i, o in enumerate(on):
        if o:
            if q >= min_gap * 100 and i > q: out.append(((i - q) * .01, i * .01))
            q = 0
        else: q += 1
    return out

def junk_from(x, sr, text, model):
    """seconds into x where junk starts, or None"""
    from scipy.signal import resample_poly
    want = _n(text); last = want[-1]
    for a, b in islands(x, sr):
        if len(x) / sr - b < 0.06: continue
        y = resample_poly(x[:int(a * sr)], 16000, sr).astype(np.float32); y = np.concatenate([np.zeros(3200, np.float32), y, np.zeros(8000, np.float32)])
        got = _n(' '.join(s.text for s in model.transcribe(y, beam_size=3, language='en', condition_on_previous_text=False)[0]))
        if len(got) >= len(want) - 1 and got and max(SequenceMatcher(None, last, g).ratio() for g in got[-2:]) >= .6 and SequenceMatcher(None, want, got).ratio() > .6: return a
    return None

if __name__ == '__main__':
    import soundfile as sf
    from faster_whisper import WhisperModel
    fix = '--fix' in sys.argv; m = WhisperModel('small.en', device='cpu', compute_type='int8'); bad = 0
    for ep in [a for a in sys.argv[1:] if a != '--fix']:
        d = Path(ep) / 'data'; a, sr = sf.read(d / 'narration.wav'); found = []
        for l in json.loads((d / 'lines.json').read_text())['lines']:
            t = junk_from(a[int(l['start'] * sr):int(l['end'] * sr)], sr, l['text'], m)
            if t is not None: found.append((l['i'], round(l['start'] + t + .04, 2))); print(ep, 'line', l['i'], f'junk {l["start"] + t:.2f}-{l["end"]:.2f}', l['text'], flush=True)
        for i, c in reversed(found):
            if fix: subprocess.run([sys.executable, str(Path(__file__).with_name('cutjunk.py')), ep, str(i), str(c)], check=True)
        bad += len(found); print(ep, 'checked,', len(found), 'found', flush=True)
    sys.exit(bool(bad) and not fix)
