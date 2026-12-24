"""Free Hindi voices for the EP53 Hindi sample (test only). One WAV per script line, so any voice can become the full reel.

  python tools/hindi/voices.py <engine> [episode_dir] [outroot]     -> <outroot>/<key>/00.wav, 01.wav ...
  python tools/hindi/voices.py assemble [episode_dir] [outroot] out.mp4   numbered comparison video (lines 0, 9, 14)

engines: kokoro (Kokoro-82M Hindi voices), edge (Microsoft Edge read-aloud, hi-IN), gtts (Google Translate voice),
         cbmulti (Chatterbox Multilingual, Hindi, cloned from a safe generated reference, emotion via exaggeration),
         indic_parler (AI4Bharat Indic Parler, gated: needs HF_TOKEN; runs in the indic-parler Action).
Each engine needs its own venv; see docs/HINDI_VOICES.md. Defaults: episodes/ep53-sugriva-pact-hi, <ep>/data/voices.
Then pick one: script.json "engine": "lines", "voice_dir": "data/voices/<key>", and run tools/voice.py + words.py as usual.
"""
import json, os, sys, time
from pathlib import Path
import numpy as np

ROOT = Path(__file__).resolve().parents[2]
EP = Path(sys.argv[2]) if len(sys.argv) > 2 else ROOT / 'episodes/ep53-sugriva-pact-hi'
OUT = Path(sys.argv[3]) if len(sys.argv) > 3 else EP / 'data/voices'
S = json.loads((EP / 'script.json').read_text())
LINES = [(ln['text'], ln.get('mood', 'calm')) for ln in S['lines']]
ONLY = [int(x) for x in os.environ['ONLY'].split(',')] if os.environ.get('ONLY') else None   # e.g. ONLY=0,9,14 for a quick test


def save(key, i, w, sr):
    import soundfile as sf
    d = OUT / key; d.mkdir(parents=True, exist_ok=True)
    sf.write(d / f'{i:02d}.wav', np.asarray(w, dtype=np.float32).squeeze(), sr)


def todo(key):
    return [(i, t, m) for i, (t, m) in enumerate(LINES) if (ONLY is None or i in ONLY) and not (OUT / key / f'{i:02d}.wav').exists()]


def kokoro():
    from kokoro import KPipeline
    p = KPipeline(lang_code='h', repo_id='hexgrad/Kokoro-82M')
    for v in ['hm_omega', 'hm_psi', 'hf_alpha', 'hf_beta']:
        for i, text, mood in todo(f'kokoro_{v}'):
            a = np.concatenate([np.asarray(x[2]) for x in p(text, voice=v, speed=0.9 if mood != 'urgent' else 0.97)])
            save(f'kokoro_{v}', i, a, 24000)
        print('kokoro', v, flush=True)


# Edge free endpoint: no speaking styles, so mood = small rate/pitch changes
EDGE_MOOD = {'grave': ('-12%', '-4Hz'), 'urgent': ('+0%', '+2Hz'), 'wonder': ('-6%', '+3Hz'), 'calm': ('-10%', '-2Hz')}


def edge():
    import asyncio, edge_tts, subprocess, tempfile
    for v in ['hi-IN-MadhurNeural', 'hi-IN-SwaraNeural']:
        key = 'edge_' + v.split('-')[2].replace('Neural', '').lower()
        for i, text, mood in todo(key):
            rate, pitch = EDGE_MOOD.get(mood, EDGE_MOOD['calm'])
            with tempfile.NamedTemporaryFile(suffix='.mp3') as f:
                asyncio.run(edge_tts.Communicate(text, v, rate=rate, pitch=pitch, proxy=os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')).save(f.name))
                raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f.name, '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
            save(key, i, np.frombuffer(raw, np.float32), 24000)
        print('edge', v, flush=True)


def gtts():
    from gtts import gTTS
    import subprocess, tempfile
    for i, text, mood in todo('gtts_hi'):
        with tempfile.NamedTemporaryFile(suffix='.mp3') as f:
            gTTS(text, lang='hi').save(f.name)
            raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f.name, '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout
        save('gtts_hi', i, np.frombuffer(raw, np.float32), 24000)
    print('gtts', flush=True)


# Chatterbox Multilingual (MIT): emotion = exaggeration; cfg_weight low so the reference accent doesn't leak in
CB_MOOD = {'grave': (0.7, 0.3), 'urgent': (0.8, 0.35), 'wonder': (0.65, 0.3), 'calm': (0.45, 0.3),
           'tender': (0.55, 0.3), 'grief': (0.8, 0.3), 'fear': (0.85, 0.35), 'rage': (1.0, 0.4)}   # second row: long horizontal videos


def cbmulti():
    import torch, librosa
    _l, _r = librosa.load, librosa.resample
    librosa.load = lambda *a, **k: (lambda w, sr: (w.astype(np.float32), sr))(*_l(*a, **k))
    librosa.resample = lambda *a, **k: _r(*a, **k).astype(np.float32)
    import perth
    if getattr(perth, 'PerthImplicitWatermarker', None) is None:
        class _NoWM:
            def apply_watermark(self, wav, sample_rate=None, **k): return wav
        perth.PerthImplicitWatermarker = getattr(perth, 'DummyWatermarker', None) or _NoWM
    from chatterbox.mtl_tts import ChatterboxMultilingualTTS
    dev = 'cuda' if torch.cuda.is_available() else 'cpu'
    if dev == 'cpu':   # the checkpoint was saved on CUDA
        _tl = torch.load; torch.load = lambda *a, **k: _tl(*a, **{**k, 'map_location': 'cpu'})
    m = ChatterboxMultilingualTTS.from_pretrained(device=dev)
    # refs: the English channel's voice-18 reference (Qwen3-designed, Apache 2.0) and a Kokoro hm_omega Hindi line (Apache 2.0)
    refs = {'cbmulti_qwenref': ROOT / 'assets/voice/narrator_ref_qwen_indian.wav', 'cbmulti_omegaref': ROOT / 'assets/voice/hindi_ref_omega.wav'}   # = omega_ref below, committed 2026-12-19
    keys = os.environ.get('CB_KEYS', ','.join(refs)).split(',')
    for key in keys:
        ref = refs[key]
        if not ref.exists(): print('skip', key, 'no ref', ref); continue
        for i, text, mood in todo(key):
            torch.manual_seed(int(os.environ.get('SEED', 5353)) + i); t = time.time(); ex, cfg = CB_MOOD.get(mood, CB_MOOD['calm'])
            w = m.generate(text, language_id='hi', audio_prompt_path=str(ref), exaggeration=ex, cfg_weight=cfg)
            save(key, i, w.squeeze(0).numpy(), m.sr)
            print(key, i, f'{time.time() - t:.0f}s', flush=True)


PARLER_MOOD = {'grave': 'sad and serious', 'urgent': 'tense and urgent', 'wonder': 'amazed, full of wonder', 'calm': 'calm and warm'}


def indic_parler():
    import torch
    from parler_tts import ParlerTTSForConditionalGeneration
    from transformers import AutoTokenizer
    mid, tok_ = 'ai4bharat/indic-parler-tts', os.environ['HF_TOKEN']
    model = ParlerTTSForConditionalGeneration.from_pretrained(mid, token=tok_)
    tok = AutoTokenizer.from_pretrained(mid, token=tok_)
    dtok = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)
    sr = model.config.sampling_rate
    for key, spk, voice in [('parler_rohit', 'Rohit', 'a deep male voice'), ('parler_divya', 'Divya', 'a warm female voice')]:
        for i, text, mood in todo(key):
            torch.manual_seed(7 + i)
            desc = (f"{spk} speaks Hindi in {voice}, at a slow storytelling pace, sounding {PARLER_MOOD.get(mood, 'calm')}. "
                    "The recording is very high quality, close-sounding, with no background noise.")
            d, p = dtok(desc, return_tensors='pt'), tok(text, return_tensors='pt')
            g = model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask, prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
            save(key, i, g.cpu().numpy().squeeze(), sr); print(key, i, flush=True)


OK = 'Free, offline, commercial OK'
VOICES = [  # numbered from 29 (1-28 = the English/Indian-English comparisons)
    ('cbmulti_qwenref', '', 'Chatterbox Multilingual - clone of our voice 18, emotion per line', OK, ''),
    ('cbmulti_omegaref', '', 'Chatterbox Multilingual - clone of Kokoro omega, emotion per line', OK, ''),
    ('parler_rohit', '', 'Indic Parler (AI4Bharat) - Rohit, male, emotion per line', OK, ''),
    ('parler_divya', '', 'Indic Parler (AI4Bharat) - Divya, female, emotion per line', OK, ''),
    ('edge_madhur', '', 'Edge TTS - Madhur (hi-IN male), pace/pitch per line', 'Free but unofficial Microsoft service (can be blocked)', ''),
    ('edge_swara', '', 'Edge TTS - Swara (hi-IN female), pace/pitch per line', 'Free but unofficial Microsoft service (can be blocked)', ''),
    ('kokoro_hm_omega', '', 'Kokoro Hindi - hm_omega (male)', OK, ''),
    ('kokoro_hm_psi', '', 'Kokoro Hindi - hm_psi (male)', OK, ''),
    ('kokoro_hf_alpha', '', 'Kokoro Hindi - hf_alpha (female)', OK, ''),
    ('kokoro_hf_beta', '', 'Kokoro Hindi - hf_beta (female)', OK, ''),
    ('gtts_hi', '', 'Google Translate voice - Hindi (flat, no emotion)', 'Free but unofficial Google service', ''),
]
CLIP = [0, 9, 14]   # hook (wonder), the vow (grave), Lakshman and the anklets (grave, emotional)


def assemble(out):
    import soundfile as sf
    from scipy.signal import resample_poly
    sys.path.insert(0, str(ROOT / 'tools/voicecmp')); import compare
    clips = Path('/tmp/hindi-clips'); clips.mkdir(exist_ok=True)
    for v in VOICES:
        d = OUT / v[0]
        if not all((d / f'{i:02d}.wav').exists() for i in CLIP): continue
        parts = []
        for i in CLIP:
            w, sr = sf.read(d / f'{i:02d}.wav', dtype='float64')
            if sr != 24000: w = resample_poly(w, 24000, sr)
            parts += [w, np.zeros(int(0.6 * 24000))]
        compare.write_wav(clips / f'{v[0]}.wav', np.concatenate(parts[:-1]), 24000)
    compare.assemble(clips, out, VOICES, start=29)


if __name__ == '__main__':
    if sys.argv[1] == 'assemble':
        assemble(sys.argv[4] if len(sys.argv) > 4 else 'hindi-voices.mp4'); sys.exit()
    if sys.argv[1] == 'omega_ref':   # 10 s Kokoro hm_omega Hindi reference for the cbmulti clone (needs the kokoro engine first)
        import soundfile as sf
        w = np.concatenate([sf.read(OUT / 'kokoro_hm_omega' / f'{i:02d}.wav')[0] for i in (1, 3)])
        sf.write(OUT / 'omega_ref.wav', w, 24000); sys.exit()
    globals()[sys.argv[1]]()
