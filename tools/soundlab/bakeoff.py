"""Emotion voice bake-off (2026-12-22, test only). See docs/SOUND_FRAMEWORK.md.

  python tools/soundlab/bakeoff.py <turbo_now|cb_orig|turbo_plus> <outdir>     (chatterbox venv, CPU)
  python tools/soundlab/bakeoff.py studio <outdir>      -> <name>_studio.wav for every <name>.wav
  python tools/soundlab/bakeoff.py check <outdir>       -> Whisper word check of every clip
  python tools/soundlab/bakeoff.py assemble <outdir> <out.mp4>

One passage, three feelings. Each option writes <outdir>/<key>.wav (lines joined with the line's pause).
"""
import json, os, re, sys, time
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
REF = ROOT / 'assets/voice/narrator_ref_qwen_indian.wav'          # voice 18's reference (generated voice, no real person)
LINES = [  # text, mood, intensity, pause_after
    ("Ram came back to an empty hut. He called her name, again and again. Sita! Sita! No one answered.", 'grief', 0.7, 1.0),
    ("Then his grief turned to fire. He swore he would burn the three worlds to find her.", 'rage', 0.9, 0.9),
    ("And far away, on a lonely mountain, a monkey named Hanuman looked up, and felt his destiny arrive.", 'wonder', 0.7, 0.0),
]
NOW_TAGS = {'grief': '[dramatic] ', 'rage': '[surprised] ', 'wonder': '[surprised] '}      # what tools/voice.py does today (grave/urgent/wonder)
PLUS_TAGS = {'grief': '[sigh] ', 'rage': '[angry] ', 'wonder': '[gasp] '}
# text the mood reference clips speak (Chatterbox original, high exaggeration); Turbo then clones the mood from them
MOOD_REF_TEXT = {
    'grief': "She is gone. I looked for her by the river, and under every tree, and she is gone. What do I do now?",
    'rage': "Enough! Whoever has done this will answer to me. I will tear down the sky itself if I must!",
    'wonder': "Look at that. I have never seen anything so bright, so beautiful. Could it really be true?",
}
CB = {'grief': dict(exaggeration=0.65, cfg_weight=0.3), 'rage': dict(exaggeration=0.95, cfg_weight=0.35),
      'wonder': dict(exaggeration=0.75, cfg_weight=0.4)}
TAKES = 3


def patch():
    import librosa, perth
    _l, _r = librosa.load, librosa.resample
    librosa.load = lambda *a, **k: (lambda w, sr: (w.astype(np.float32), sr))(*_l(*a, **k))
    librosa.resample = lambda *a, **k: _r(*a, **k).astype(np.float32)
    if getattr(perth, 'PerthImplicitWatermarker', None) is None:
        class _NoWM:
            def apply_watermark(self, wav, sample_rate=None, **k): return wav
        perth.PerthImplicitWatermarker = getattr(perth, 'DummyWatermarker', None) or _NoWM


def trim(w, sr, pad=0.05):
    e = np.abs(w) > 0.01 * max(np.abs(w).max(), 1e-9); i = np.flatnonzero(e)
    return w if not len(i) else w[max(0, i[0] - int(pad * sr)): i[-1] + int(pad * sr)]


def norm(s): return re.sub(r'[^a-z ]', '', s.lower().replace('-', ' ')).split()


_W = None
def heard(w, sr):
    """Words Whisper hears in a clip (list)."""
    global _W
    from faster_whisper import WhisperModel
    from scipy.signal import resample_poly
    _W = _W or WhisperModel('small.en', device='cpu', compute_type='int8')
    a = resample_poly(w, 16000, sr).astype(np.float32) if sr != 16000 else w.astype(np.float32)
    segs, _ = _W.transcribe(a, beam_size=3, language='en')
    return norm(' '.join(s.text for s in segs))


def word_err(w, sr, text, names=None):
    """Fraction of the script's words Whisper did not hear (names are fuzzy, so compare as bags, ignoring names)."""
    names = names or {'ram', 'sita', 'hanuman'}
    want = [x for x in norm(text) if x not in names]; got = heard(w, sr)
    miss = 0; pool = list(got)
    for x in want:
        if x in pool: pool.remove(x)
        else: miss += 1
    extra = max(0, len(got) - len(norm(text)) - 1)
    return (miss + extra) / max(1, len(want))


def feel(w, sr):
    """Pitch range (semitones, 10-90 percentile), mean pitch (Hz), loudness swing (dB), words-free speed proxy = duration."""
    import librosa
    f0 = librosa.yin(w.astype(np.float32), fmin=60, fmax=400, sr=sr, frame_length=2048)
    rms = librosa.feature.rms(y=w.astype(np.float32), frame_length=2048, hop_length=512)[0]
    n = min(len(f0), len(rms)); f0, rms = f0[:n], rms[:n]; v = rms > 0.25 * rms.max()
    st = 12 * np.log2(f0[v] / 100.0)
    return dict(range=float(np.percentile(st, 90) - np.percentile(st, 10)), pitch=float(np.median(f0[v])),
                swing=float(np.percentile(20 * np.log10(rms[v] + 1e-9), 95) - np.percentile(20 * np.log10(rms[v] + 1e-9), 20)),
                dur=len(w) / sr)


def score(f, mood):
    """Higher = fits the mood better. Simple, explainable rules."""
    if mood == 'even': return -abs(f['range'] - 9.0)                                            # calm: steady, not flat
    if mood in ('grief', 'low'): return -0.02 * f['pitch'] + 0.6 * f['dur'] + 0.2 * f['range']          # lower, slower, still alive
    if mood in ('rage', 'high'): return 0.5 * f['range'] + 0.4 * f['swing'] - 0.2 * f['dur']              # wide, loud swings, driven
    return 0.6 * f['range'] + 0.02 * f['pitch'] + 0.1 * f['swing']                               # wonder: wide and lifted


def best_take(gen, text, mood, sr, log):
    """gen(seed) -> wav. Make TAKES takes, drop the ones with wrong words, keep the one that fits the mood best."""
    cands = []
    for k in range(TAKES):
        t0 = time.time(); w = trim(gen(k), sr); err = word_err(w, sr, text); f = feel(w, sr)
        cands.append((err > 0.12, -score(f, mood), k, w, err, f))
        print(f'   take {k} err {err:.2f} score {score(f, mood):.2f} {f} ({time.time() - t0:.0f}s)', flush=True)
    cands.sort(key=lambda c: (c[0], c[1]))
    _, _, k, w, err, f = cands[0]; log.append(dict(mood=mood, take=k, err=round(err, 3), **{a: round(b, 2) for a, b in f.items()}))
    return w


def join(parts, sr, pauses):
    out = []
    for w, p in zip(parts, pauses): out += [w, np.zeros(int(p * sr), np.float32)]
    return np.concatenate(out).astype(np.float32)


def turbo_now(out):
    """Exactly today's engine: one neutral reference, one take, 0.6 s gaps, 3 tags."""
    import torch, soundfile as sf; patch()
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    m = ChatterboxTurboTTS.from_pretrained(device='cpu'); parts = []
    for i, (text, mood, _, _) in enumerate(LINES):
        torch.manual_seed(5353 + i)
        parts.append(trim(m.generate(NOW_TAGS[mood] + text, audio_prompt_path=str(REF)).squeeze(0).numpy(), m.sr))
    sf.write(out / 'turbo_now.wav', join(parts, m.sr, [0.6, 0.6, 0]), m.sr)


def cb_orig(out):
    """Chatterbox original: exaggeration knob per line, 3 takes, auto-pick. Also writes the mood reference clips."""
    import torch, soundfile as sf; patch()
    from chatterbox.tts import ChatterboxTTS
    m = ChatterboxTTS.from_pretrained(device='cpu'); log = []
    for mood, text in MOOD_REF_TEXT.items():
        p = out / f'ref_{mood}.wav'
        if not p.exists():
            torch.manual_seed(77); sf.write(p, trim(m.generate(text, audio_prompt_path=str(REF), **CB[mood]).squeeze(0).numpy(), m.sr), m.sr)
            print('ref', mood, flush=True)
    parts = []
    for i, (text, mood, _, _) in enumerate(LINES):
        def gen(k):
            torch.manual_seed(9000 + 10 * i + k)
            return m.generate(text, audio_prompt_path=str(REF), **CB[mood]).squeeze(0).numpy()
        parts.append(best_take(gen, text, mood, m.sr, log))
    sf.write(out / 'cb_orig.wav', join(parts, m.sr, [l[3] for l in LINES]), m.sr)
    (out / 'cb_orig.json').write_text(json.dumps(log, indent=1))


def turbo_plus(out):
    """Turbo upgraded: mood reference clip per line (from cb_orig), richer tags, 3 takes, auto-pick, pause per line."""
    import torch, soundfile as sf; patch()
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    m = ChatterboxTurboTTS.from_pretrained(device='cpu'); parts, log = [], []
    for i, (text, mood, _, _) in enumerate(LINES):
        ref = out / f'ref_{mood}.wav'
        def gen(k):
            torch.manual_seed(7000 + 10 * i + k)
            tag = PLUS_TAGS[mood] if k == 0 else ''     # take 0 tries the tag, the others rely on the mood reference alone
            return m.generate(tag + text, audio_prompt_path=str(ref if ref.exists() else REF)).squeeze(0).numpy()
        parts.append(best_take(gen, text, mood, m.sr, log))
    sf.write(out / 'turbo_plus.wav', join(parts, m.sr, [l[3] for l in LINES]), m.sr)
    (out / 'turbo_plus.json').write_text(json.dumps(log, indent=1))


def studio(out):
    import soundfile as sf
    sys.path.insert(0, str(Path(__file__).parent)); from studio import chain
    for p in sorted(out.glob('*.wav')):
        if p.stem.endswith('_studio') or p.stem.startswith('ref_'): continue
        w, sr = sf.read(p, dtype='float32'); w = w.mean(1) if w.ndim > 1 else w
        sf.write(out / f'{p.stem}_studio.wav', chain(w, sr), sr); print('studio', p.stem)


def check(out):
    import soundfile as sf
    full = ' '.join(l[0] for l in LINES)
    for p in sorted(out.glob('*.wav')):
        if p.stem.startswith('ref_') or p.stem.endswith('_studio'): continue
        w, sr = sf.read(p, dtype='float32'); w = w.mean(1) if w.ndim > 1 else w
        print(f'{p.stem:14s} {len(w) / sr:5.1f}s err {word_err(w, sr, full):.2f} | {" ".join(heard(w, sr))}', flush=True)


OK = 'Free, offline, commercial OK'
VOICES = [  # numbered from 40 (1-39 are the earlier comparison videos)
    ('turbo_now', '', 'Voice 18 as it is today - no studio polish', OK, ''),
    ('turbo_now_studio', '', 'Voice 18 as it is today - WITH studio polish', OK, ''),
    ('turbo_plus', '', 'Voice 18 upgraded - mood references + best of 3 takes', OK, ''),
    ('turbo_plus_studio', '', 'Voice 18 upgraded - WITH studio polish', OK, ''),
    ('cb_orig', '', 'Chatterbox original - emotion strength knob + best of 3', OK, ''),
    ('cb_orig_studio', '', 'Chatterbox original - WITH studio polish', OK, ''),
    ('zonos', '', 'ZONOS3-Mini - our narrator cloned + emotion steering', OK, ''),
    ('zonos_studio', '', 'ZONOS3-Mini - WITH studio polish', OK, ''),
]

if __name__ == '__main__':
    cmd, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    if cmd == 'assemble':
        sys.path.insert(0, str(ROOT / 'tools/voicecmp')); import compare
        compare.assemble(out, sys.argv[3], VOICES, start=40)
    else:
        {'turbo_now': turbo_now, 'cb_orig': cb_orig, 'turbo_plus': turbo_plus, 'studio': studio, 'check': check}[cmd](out)
