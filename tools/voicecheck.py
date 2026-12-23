"""Voice check: transcribe a finished video line by line and compare it with the script (Pankaj's rule, 2026-12-23).

  python3 tools/voicecheck.py <episode id> <video.mp4> [model=large-v3-turbo]

Prints one row per line: score (0-1 letter similarity), what the script says, what was heard. "LOOK" = under 0.7 or a word
heard twice that the script has once. A LOOK row is a hint, not a verdict: the model mishears names and Hindi vowels.
Someone still has to READ the lines against the story (docs/HINDI.md "Story and voice check"). Needs faster-whisper + ffmpeg.
Writes <video>.voicecheck.json next to the video.
"""
import difflib, json, re, subprocess, sys
from pathlib import Path
import numpy as np
from faster_whisper import WhisperModel

ROOT = Path(__file__).resolve().parents[1]
eid, video = sys.argv[1], sys.argv[2]
model = sys.argv[3] if len(sys.argv) > 3 else 'large-v3-turbo'
HI = eid.endswith('-hi')
d = json.loads((ROOT / 'episodes' / eid / 'data' / 'lines.json').read_text())
lines = d['lines'] if isinstance(d, dict) else d
raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', video, '-ac', '1', '-ar', '16000', '-f', 's16le', '-'], capture_output=True, check=True).stdout
audio = np.frombuffer(raw, np.int16).astype('float32') / 32768
m = WhisperModel(model, device='cpu', compute_type='int8')
norm = lambda s: re.sub(r'[^\w\u0900-\u097F]+', ' ', s.lower().replace('\u093c', '').replace('\u0901', '\u0902')).split()

rows = []
for l in lines:
    a = audio[int(max(0, l['start'] - 0.15) * 16000):int((l['end'] + 0.25) * 16000)]
    a = np.concatenate([np.zeros(4800, 'float32'), a, np.zeros(8000, 'float32')])
    heard = ' '.join(s.text.strip() for s in m.transcribe(a, language='hi' if HI else 'en', beam_size=5, condition_on_previous_text=False)[0])
    w, h = norm(l['text']), norm(heard)
    score = difflib.SequenceMatcher(None, ''.join(w), ''.join(h)).ratio()
    twice = [x for i, x in enumerate(h[1:]) if difflib.SequenceMatcher(None, x, h[i]).ratio() > 0.8 and not any(difflib.SequenceMatcher(None, p, q).ratio() > 0.8 for p, q in zip(w, w[1:]))]
    look = score < 0.7 or bool(twice)
    rows.append(dict(i=l['i'], score=round(score, 2), look=look, twice=twice, text=l['text'], heard=heard))
    print(f"{'LOOK' if look else 'ok  '} {l['i']:>2} {score:.2f} | {l['text']} | {heard}", flush=True)
Path(video + '.voicecheck.json').write_text(json.dumps(rows, ensure_ascii=False, indent=1))
print(f"VOICECHECK {eid}: {sum(r['look'] for r in rows)} of {len(rows)} lines to look at")
