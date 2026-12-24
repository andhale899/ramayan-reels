"""Narration for $0 on this computer: Kokoro-82M text-to-speech (Apache-2.0) via kokoro-onnx. No account, no API.

  scripts/py scripts/voice.py <project>          script.json -> data/narration.wav + data/lines.json (exact line times)
  scripts/py scripts/voice.py --list             voices that narrate well
  scripts/py scripts/voice.py --download         only fetch the model files (~340 MB, once)

Chatterbox Turbo (Indian clone, per-line emotion): script.json "engine": "turbo", "ref": "assets/voice/narrator_ref_hm_omega.wav",
"gap": 0.6, per line "mood": grave|urgent|wonder|calm (or "tag": "[dramatic]"). Run with the chatterbox venv; see AGENTS.md "Turbo voice".

script.json: { "voice": "am_michael", "speed": 1.05, "lead": 0.45, "outro": 0.9, "gap": 0.32,
               "lines": [ { "text": "What if you swallow gum?", "caps": "...", "gap": 0.3 }, ... ] }
One line = one CUT, not one sentence: a sentence can run across several lines ("It slides down your throat and lands
in your stomach," / "where acid gets to work on it."). Lines are grouped into whole sentences and each sentence is
spoken in ONE pass, so the intonation flows naturally; then every cut inside a sentence is found in the audio (snapped
to the nearest pause, else placed by length). "gap" (on a sentence's last line) = the pause after that sentence.
Write numbers the way they're SAID. Then run words.py for the word timings.
"""
import argparse, json, os, re, sys, time, urllib.request
from pathlib import Path
import numpy as np
from scipy.io import wavfile

HOME = Path(os.environ.get('FACELESS_HOME', Path.home() / '.faceless-shorts'))
KDIR = HOME / 'kokoro'
FILES = {
    'kokoro-v1.0.onnx': 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx',
    'voices-v1.0.bin': 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin',
}
GOOD = {
    'am_michael': 'US male, steady explainer (default)', 'am_puck': 'US male, lively, playful', 'am_fenrir': 'US male, deeper',
    'am_onyx': 'US male, low', 'af_heart': 'US female, warm (best overall)', 'af_bella': 'US female, bright',
    'af_nicole': 'US female, soft and close', 'bm_george': 'UK male, documentary', 'bm_fable': 'UK male, storyteller',
    'bf_emma': 'UK female, calm',
}
SR = 24000


def ensure_models():
    KDIR.mkdir(parents=True, exist_ok=True)
    for name, url in FILES.items():
        p = KDIR / name
        if p.exists() and p.stat().st_size > 1_000_000: continue
        print(f'downloading {name} (once)...', flush=True)
        tmp = p.with_suffix('.part'); urllib.request.urlretrieve(url, tmp); tmp.rename(p)


def trim(x, thr=0.008):
    """cut leading/trailing silence so line start/end times are exact"""
    idx = np.where(np.abs(x) > thr)[0]
    if not len(idx): return x
    a = max(0, idx[0] - int(0.01 * SR)); b = min(len(x), idx[-1] + int(0.03 * SR)); return x[a:b]


def silences(x, thr=0.012, min_len=0.06):
    """pauses inside speech: [(start_s, end_s)] where the 10 ms RMS stays under thr for >= min_len"""
    hop = int(0.01 * SR); n = len(x) // hop
    rms = np.sqrt(np.mean(x[:n * hop].reshape(n, hop) ** 2, axis=1)); quiet = rms < thr * np.abs(x).max()
    out, st = [], None
    for f, q in enumerate(quiet):
        if q and st is None: st = f
        if (not q or f == n - 1) and st is not None:
            if (f - st) * 0.01 >= min_len: out.append((st * 0.01, f * 0.01))
            st = None
    return out


TURBO_TAGS = {'grave': '[dramatic] ', 'urgent': '[surprised] ', 'wonder': '[surprised] ', 'calm': '[narration] ', 'soft': '[narration] '}


def turbo(P, S):
    """Chatterbox Turbo (MIT, CPU ~10 s/line) cloned from a safe generated reference WAV, ONE LINE AT A TIME with a fixed gap.
    script.json: "engine": "turbo", "ref": "assets/voice/narrator_ref_hm_omega.wav" (path from repo root, or --ref), "gap": 0.6,
    optional "turbo": {"seed": 5353, "lead": 0.3}; per line "mood": grave|urgent|wonder|calm (-> inline tag) or an explicit "tag": "[dramatic]".
    Needs the chatterbox-tts package (python 3.11/3.12 venv). The "pron" spelling map is applied to the text first."""
    import torch, librosa
    _l, _r = librosa.load, librosa.resample   # newer Pythons: force float32
    librosa.load = lambda *a, **k: (lambda w, sr: (w.astype(np.float32), sr))(*_l(*a, **k))
    librosa.resample = lambda *a, **k: _r(*a, **k).astype(np.float32)
    import perth   # native watermarker missing on CPU installs -> None; use a no-op (same patch as tools/voicecmp/compare.py)
    if getattr(perth, 'PerthImplicitWatermarker', None) is None:
        class _NoWM:
            def apply_watermark(self, wav, sample_rate=None, **k): return wav
        perth.PerthImplicitWatermarker = getattr(perth, 'DummyWatermarker', None) or _NoWM
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    from scipy.signal import resample_poly
    cfg = S.get('turbo', {}); ref = Path(os.environ.get('TURBO_REF') or S['ref'])
    if not ref.is_absolute(): ref = Path(__file__).resolve().parent.parent / ref
    m = ChatterboxTurboTTS.from_pretrained(device='cpu')
    PRON = S.get('pron', {})
    def fix(text):
        for a_, b_ in PRON.items(): text = re.sub(r'\b' + re.escape(a_) + r'\b', b_, text)
        return text
    gap, lead = float(S.get('gap', 0.6)), float(cfg.get('lead', S.get('lead', 0.3)))
    out, lines, t = [np.zeros(int(lead * SR))], [], lead; target = None
    for i, ln in enumerate(S['lines']):
        torch.manual_seed(int(cfg.get('seed', 5353)) + i)
        tag = ln.get('tag') or TURBO_TAGS.get(ln.get('mood', 'calm'), '[narration] ')
        tag = tag if tag.endswith(' ') else tag + ' '
        t0 = time.time()
        w = m.generate(tag + fix(ln['text']), audio_prompt_path=str(ref)).squeeze(0).numpy().astype(np.float64)
        if m.sr != SR: w = resample_poly(w, SR, m.sr)
        w = trim(w); rms = np.sqrt(np.mean(w ** 2) + 1e-12); target = target or rms; w = w * min(2.0, target / rms)   # even loudness line to line
        g = float(ln.get('gap', gap)) if i < len(S['lines']) - 1 else 0.0
        lines.append({'i': i, 'text': ln['text'], 'start': round(t, 3), 'end': round(t + len(w) / SR, 3)})
        print(f'{i:2d} {lines[-1]["start"]:6.2f}-{lines[-1]["end"]:6.2f} ({time.time() - t0:.0f}s) {tag}{ln["text"]}', flush=True)
        out += [w, np.zeros(int(g * SR))]; t += len(w) / SR + g
    out.append(np.zeros(int(float(S.get('outro', 0.9)) * SR)))
    y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9
    (P / 'data').mkdir(exist_ok=True)
    wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
    (P / 'data/lines.json').write_text(json.dumps({'duration': round(len(y) / SR, 3), 'voice': 'turbo:' + ref.name, 'speed': 1.0, 'lines': lines}, indent=1))
    print(f'data/narration.wav ({len(y) / SR:.2f} s, turbo clone of {ref.name}) + data/lines.json. Next: words.py')

CB_MOODS = {  # mood -> (exaggeration, cfg_weight, pick rule) for Chatterbox original (voice 44, picked 2026-12-22)
    'calm': (0.5, 0.5, 'even'), 'tender': (0.55, 0.35, 'low'), 'whisper': (0.4, 0.3, 'low'), 'grave': (0.6, 0.35, 'low'), 'grief': (0.65, 0.3, 'low'),
    'wonder': (0.75, 0.4, 'lift'), 'triumph': (0.85, 0.45, 'lift'), 'urgent': (0.8, 0.4, 'high'), 'fear': (0.8, 0.35, 'high'), 'rage': (0.95, 0.35, 'high')}


def cb(P, S):
    """Chatterbox ORIGINAL (MIT, CPU ~60 s/take), cloned from the same safe reference as Turbo, one line at a time.
    Emotion: per line "mood" (see CB_MOODS) + optional "intensity" 0-1 (default 0.7) -> exaggeration / cfg_weight
    (or explicit "exaggeration" / "cfg"). Several takes per line ("cb": {"takes": 3, "calm_takes": 2, "seed": 9000}); takes whose
    words Whisper does not hear are dropped, then the take that fits the mood best is kept (tools/soundlab/bakeoff.py).
    Per line "pause_after" (s) overrides "gap". script.json: "engine": "cb", "ref": "assets/voice/narrator_ref_qwen_indian.wav"."""
    import torch
    sys.path.insert(0, str(Path(__file__).resolve().parent / 'soundlab')); import bakeoff as B
    B.patch()
    from chatterbox.tts import ChatterboxTTS
    from scipy.signal import resample_poly
    cfg = S.get('cb', {}); ref = Path(os.environ.get('TURBO_REF') or S['ref'])
    if not ref.is_absolute(): ref = Path(__file__).resolve().parent.parent / ref
    m = ChatterboxTTS.from_pretrained(device='cpu')
    from faster_whisper import WhisperModel
    from junkcheck import junk_from, lead_until; asr = WhisperModel('small.en', device='cpu', compute_type='int8')
    PRON = S.get('pron', {}); names = {k.lower().replace("'s", '') for k in PRON} | {v.lower().replace("'s", '') for v in PRON.values()}
    def fix(text):
        for a_, b_ in PRON.items(): text = re.sub(r'\b' + re.escape(a_) + r'\b', b_, text)
        return text
    gap, lead = float(S.get('gap', 0.6)), float(cfg.get('lead', S.get('lead', 0.3)))
    out, lines, t, target, log = [np.zeros(int(lead * SR))], [], lead, None, []
    for i, ln in enumerate(S['lines']):
        mood = ln.get('mood', 'calm'); ex, cw, rule = CB_MOODS.get(mood, CB_MOODS['calm'])
        ex = float(ln.get('exaggeration', ex + 0.3 * (float(ln.get('intensity', 0.7)) - 0.7))); cw = float(ln.get('cfg', cw))
        n = int(cfg.get('calm_takes', 2) if rule == 'even' else cfg.get('takes', 3)); t0 = time.time(); cands = []
        for k in range(n):
            torch.manual_seed(int(cfg.get('seed', 9000)) + 10 * i + k)
            w = B.trim(m.generate(fix(ln['text']), audio_prompt_path=str(ref), exaggeration=ex, cfg_weight=cw).squeeze(0).numpy(), m.sr)
            j = junk_from(w, m.sr, ln['text'], asr)   # squeal / groan / mumble after the last word: Whisper's word check never hears it
            if j is not None:
                w = w[:int((j + .04) * m.sr)].copy(); q = min(len(w), int(.02 * m.sr)); w[-q:] *= np.linspace(1, 0, q); print(f'   line {i} take {k}: cut junk after {j:.2f} s', flush=True)
            h = lead_until(w, m.sr, ln['text'], asr)   # stray syllable before the first word
            if h is not None: w = w[int(h * m.sr):]; print(f'   line {i} take {k}: cut stray start {h:.2f} s', flush=True)
            err = B.word_err(w, m.sr, ln['text'], names); f = B.feel(w, m.sr)
            cands.append((err > 0.12, round(err, 2), -B.score(f, rule), k, w, f))
        cands.sort(key=lambda c: c[:4]); bad, err, _, k, w, f = cands[0]
        log.append({'i': i, 'mood': mood, 'exaggeration': round(ex, 2), 'take': k, 'err': err, 'ok': not bad, **{a: round(b, 2) for a, b in f.items()}})
        w = w.astype(np.float64)
        if m.sr != SR: w = resample_poly(w, SR, m.sr)
        if float(S.get('tempo', 1.0)) != 1.0:   # "tempo": 1.1 = 10% faster, same pitch (this voice reads slower than Turbo)
            import subprocess
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f"atempo={S['tempo']}", '-f', 'f32le', '-'],
                                 input=w.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
            w = np.frombuffer(raw, np.float32).astype(np.float64)
        w = trim(w); rms = np.sqrt(np.mean(w ** 2) + 1e-12); target = target or rms; w = w * min(2.0, max(0.6, target / rms))
        g = float(ln.get('pause_after', ln.get('gap', gap))) if i < len(S['lines']) - 1 else 0.0
        lines.append({'i': i, 'text': ln['text'], 'start': round(t, 3), 'end': round(t + len(w) / SR, 3)})
        print(f'{i:2d} {lines[-1]["start"]:6.2f}-{lines[-1]["end"]:6.2f} ({time.time() - t0:.0f}s) [{mood} ex {ex:.2f} take {k}/{n} err {err}] {ln["text"]}', flush=True)
        out += [w, np.zeros(int(g * SR))]; t += len(w) / SR + g
    out.append(np.zeros(int(float(S.get('outro', 0.9)) * SR)))
    y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9
    (P / 'data').mkdir(exist_ok=True)
    wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
    (P / 'data/lines.json').write_text(json.dumps({'duration': round(len(y) / SR, 3), 'voice': 'cb:' + ref.name, 'speed': 1.0, 'lines': lines}, indent=1))
    (P / 'data/takes.json').write_text(json.dumps(log, indent=1))
    print(f'data/narration.wav ({len(y) / SR:.2f} s, chatterbox original clone of {ref.name}) + data/lines.json. Next: words.py')


def from_lines(P, S):
    """"engine": "lines": narration from ready-made per-line WAVs (e.g. Hindi voices from tools/hindi/voices.py).
    script.json "voice_dir": "data/voices/<key>" holding 00.wav, 01.wav ... (one per line). Same lead/gap/outro/trim as turbo."""
    import soundfile as sf
    from scipy.signal import resample_poly
    vd = P / S['voice_dir']; gap, lead = float(S.get('gap', 0.6)), float(S.get('lead', 0.3))
    out, lines, t, target = [np.zeros(int(lead * SR))], [], lead, None
    for i, ln in enumerate(S['lines']):
        w, sr = sf.read(vd / f'{i:02d}.wav', dtype='float64')
        if w.ndim > 1: w = w.mean(axis=1)
        if sr != SR: w = resample_poly(w, SR, sr)
        if ln.get('pitch'):   # per line "pitch": -2 = two semitones lower at the same speed (a character speaking)
            import subprocess
            k = 2 ** (float(ln['pitch']) / 12)
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f"asetrate={int(SR * k)},aresample={SR},atempo={1 / k:.5f}", '-f', 'f32le', '-'],
                                 input=w.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
            w = np.frombuffer(raw, np.float32).astype(np.float64)
        if float(S.get('tempo', 1.0)) != 1.0:   # "tempo": 1.15 = 15% faster, same pitch (ffmpeg atempo)
            import subprocess
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', f"atempo={S['tempo']}", '-f', 'f32le', '-'],
                                 input=w.astype(np.float32).tobytes(), capture_output=True, check=True).stdout
            w = np.frombuffer(raw, np.float32).astype(np.float64)
        w = trim(w); rms = np.sqrt(np.mean(w ** 2) + 1e-12); target = target or rms; w = w * min(2.0, target / rms)
        g = float(ln.get('gap', gap)) if i < len(S['lines']) - 1 else 0.0
        lines.append({'i': i, 'text': ln['text'], 'start': round(t, 3), 'end': round(t + len(w) / SR, 3)})
        out += [w, np.zeros(int(g * SR))]; t += len(w) / SR + g
    out.append(np.zeros(int(float(S.get('outro', 0.9)) * SR)))
    y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9
    wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
    (P / 'data/lines.json').write_text(json.dumps({'duration': round(len(y) / SR, 3), 'voice': 'lines:' + vd.name, 'speed': 1.0, 'lines': lines}, indent=1, ensure_ascii=False))
    print(f'data/narration.wav ({len(y) / SR:.2f} s, from {vd}) + data/lines.json. Next: words.py')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('project', nargs='?'); ap.add_argument('--list', action='store_true'); ap.add_argument('--download', action='store_true')
    ap.add_argument('--voice'); ap.add_argument('--ref', help='turbo: reference WAV overriding script.json "ref"'); ap.add_argument('--speed', type=float)
    a = ap.parse_args()
    if a.list:
        for k, v in GOOD.items(): print(f'{k:12s} {v}')
        return
    if not a.download and a.project and json.loads((Path(a.project) / 'script.json').read_text()).get('engine') == 'lines':
        return from_lines(Path(a.project), json.loads((Path(a.project) / 'script.json').read_text()))
    if not a.download and a.project and json.loads((Path(a.project) / 'script.json').read_text()).get('engine') == 'cb':
        if a.ref: os.environ['TURBO_REF'] = a.ref
        return cb(Path(a.project), json.loads((Path(a.project) / 'script.json').read_text()))
    if not a.download and a.project and json.loads((Path(a.project) / 'script.json').read_text()).get('engine') == 'turbo':
        if a.ref: os.environ['TURBO_REF'] = a.ref
        return turbo(Path(a.project), json.loads((Path(a.project) / 'script.json').read_text()))   # no Kokoro download needed
    ensure_models()
    if a.download: return
    if not a.project: ap.error('project folder missing')
    from kokoro_onnx import Kokoro
    P = Path(a.project); S = json.loads((P / 'script.json').read_text())
    voice = a.voice or S.get('voice', 'am_michael'); speed = a.speed or S.get('speed', 1.0)
    k = Kokoro(str(KDIR / 'kokoro-v1.0.onnx'), str(KDIR / 'voices-v1.0.bin'))
    lang = 'en-gb' if voice.startswith('b') else 'en-us'
    PRON = S.get('pron', {})   # spoken spellings for Indian names, e.g. {"Ram": "Raam"}
    def fix(text):
        for a_, b_ in PRON.items(): text = re.sub(r'\b' + re.escape(a_) + r'\b', b_, text)
        return text
    say = lambda text: trim(np.asarray(k.create(fix(text), voice=voice, speed=speed, lang=lang)[0], dtype=np.float64))
    # group the lines into whole sentences (a line ending in . ? ! closes one; "break": true forces a close)
    groups, cur = [], []
    for i, ln in enumerate(S['lines']):
        cur.append(i)
        if re.search(r'[.?!]["\')]*$', ln['text'].strip()) or ln.get('break') or i == len(S['lines']) - 1: groups.append(cur); cur = []
    out = [np.zeros(int(S.get('lead', 0.4) * SR))]; t = len(out[0]) / SR; lines = [None] * len(S['lines'])
    for g in groups:
        x = say(' '.join(S['lines'][i]['text'] for i in g))
        cuts = [0.0]
        if len(g) > 1:                                    # find each cut inside the sentence
            lens = np.array([len(say(S['lines'][i]['text'])) for i in g], dtype=float)
            pauses = silences(x)
            for c in np.cumsum(lens)[:-1] / lens.sum() * len(x) / SR:
                near = [p for p in pauses if abs((p[0] + p[1]) / 2 - c) < 0.4]
                if near: p = min(near, key=lambda p: abs((p[0] + p[1]) / 2 - c)); cuts.append((p[0], p[1]))
                else: cuts.append((c, c))
        n = len(x) / SR
        for j, i in enumerate(g):
            a = 0.0 if j == 0 else cuts[j][1]; b = n if j == len(g) - 1 else cuts[j + 1][0]
            lines[i] = {'i': i, 'text': S['lines'][i]['text'], 'start': round(t + a, 3), 'end': round(t + b, 3)}
            print(f'{i:2d} {lines[i]["start"]:6.2f}-{lines[i]["end"]:6.2f}  {S["lines"][i]["text"]}', flush=True)
        gap = np.zeros(int(float(S['lines'][g[-1]].get('gap', S.get('gap', 0.3))) * SR))
        out += [x, gap]; t += (len(x) + len(gap)) / SR
    outro = np.zeros(int(float(S.get('outro', 0.9)) * SR)); out.append(outro)
    y = np.concatenate(out); y = y / (np.abs(y).max() + 1e-9) * 0.9
    (P / 'data').mkdir(exist_ok=True)
    wavfile.write(P / 'data/narration.wav', SR, (y * 32767).astype(np.int16))
    dur = len(y) / SR
    (P / 'data/lines.json').write_text(json.dumps({'duration': round(dur, 3), 'voice': voice, 'speed': speed, 'lines': lines}, indent=1))
    print(f'data/narration.wav ({dur:.2f} s, {voice} x{speed}) + data/lines.json. Next: words.py')


if __name__ == '__main__':
    main()
