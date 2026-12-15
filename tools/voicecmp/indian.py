"""Indian-voice samples on CPU. Usage: python indian.py <kokoro_hi|qwen> <outdir>  -> <outdir>/<key>.wav"""
import os, sys, time
from pathlib import Path
from compare import PLAIN, write_wav

LINES = ["Valmiki tells us that Ravan, the ten-headed king of Lanka, stole Sita from the forest.",
         "Ram and Lakshman searched for her everywhere.",
         "Then Hanuman, the monkey hero, found them, and lifted both brothers onto his shoulders."]
BASE = "Indian English male narrator, deep and warm voice, clear Indian accent, slow storytelling pace"
MOODS = ["grave and serious, a hint of menace", "worried, urgent", "rising wonder and hope"]
CALM = ["calm, devotional, steady"] * 3


def kokoro_hi(out):
    import numpy as np
    from kokoro import KPipeline
    jobs = [('kokoro_hi_hm_omega', 'b', 'hm_omega'), ('kokoro_hi_hm_psi', 'b', 'hm_psi'),
            ('kokoro_hi_hf_alpha', 'b', 'hf_alpha'), ('kokoro_hi_hf_beta', 'b', 'hf_beta'),
            ('kokoro_hi_hm_omega_hindig2p', 'h', 'hm_omega')]
    pipes = {}
    for key, lang, voice in jobs:
        t = time.time()
        p = pipes.setdefault(lang, KPipeline(lang_code=lang, repo_id='hexgrad/Kokoro-82M'))
        a = np.concatenate([np.asarray(x[2]) for x in p(PLAIN, voice=voice, speed=0.9)])
        write_wav(out / f'{key}.wav', a, 24000)
        print(key, f'{time.time()-t:.1f}s', flush=True)


def qwen(out):
    import numpy as np, torch
    from qwen_tts import Qwen3TTSModel
    name = sys.argv[3] if len(sys.argv) > 3 else 'Qwen/Qwen3-TTS-12Hz-1.7B-VoiceDesign'
    m = Qwen3TTSModel.from_pretrained(name, device_map='cpu', dtype=torch.float32)
    for key, moods in [('qwen_indian_male', MOODS), ('qwen_indian_male_calm', CALM)]:
        parts, sr = [], None
        for line, mood in zip(LINES, moods):
            t = time.time(); torch.manual_seed(7)
            wavs, sr = m.generate_voice_design(text=line, language='English', instruct=f'{BASE}, {mood}')
            parts += [np.asarray(wavs[0]).squeeze(), np.zeros(int(0.6 * sr), dtype='float32')]
            print(key, 'line', f'{time.time()-t:.1f}s', flush=True)
        write_wav(out / f'{key}.wav', np.concatenate(parts[:-1]), sr)


TAGS = ['[dramatic] ', '[surprised] ', '[narration] ']


def turbo(out):
    # Chatterbox Turbo (MIT) cloned from the Kokoro hm_omega clip (Apache 2.0, safe reference), emotion via inline tags.
    import numpy as np, librosa, soundfile as sf
    _l, _r = librosa.load, librosa.resample  # Python 3.13: force float32
    librosa.load = lambda *a, **k: (lambda w, sr: (w.astype(np.float32), sr))(*_l(*a, **k))
    librosa.resample = lambda *a, **k: _r(*a, **k).astype(np.float32)
    from chatterbox.tts_turbo import ChatterboxTurboTTS
    m = ChatterboxTurboTTS.from_pretrained(device='cpu')
    # refs: Kokoro hm_omega, and the Qwen3-designed Indian narrator (both Apache 2.0); run kokoro_hi + qwen first
    for src in ['kokoro_hi_hm_omega', 'qwen_indian_male_calm']:
        ref, parts = out / f'{src}.wav', []
        if not ref.exists():
            continue
        for tag, line in zip(TAGS, LINES):
            t = time.time()
            w = m.generate(tag + line, audio_prompt_path=str(ref)).squeeze(0).numpy()
            parts += [w, np.zeros(int(0.6 * m.sr), np.float32)]
            print('turbo', src, f'{time.time()-t:.1f}s', flush=True)
        name = 'turbo_clone_hm_omega' if src.startswith('kokoro') else 'turbo_clone_qwen_indian'
        sf.write(out / f'{name}.wav', np.concatenate(parts[:-1]), m.sr)


def indic_parler(out):
    # Gated on Hugging Face: needs HF_TOKEN from an account that accepted the model's terms.
    import numpy as np, torch
    from parler_tts import ParlerTTSForConditionalGeneration
    from transformers import AutoTokenizer
    mid, tok_ = 'ai4bharat/indic-parler-tts', os.environ['HF_TOKEN']
    model = ParlerTTSForConditionalGeneration.from_pretrained(mid, token=tok_)
    tok = AutoTokenizer.from_pretrained(mid, token=tok_)
    dtok = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)
    sr = model.config.sampling_rate
    for key, spk in [('indic_parler_male', 'Thoma'), ('indic_parler_female', 'Mary')]:
        parts = []
        for line, mood in zip(LINES, MOODS):
            torch.manual_seed(7)
            desc = (f"{spk} speaks in a deep, slow and serious storytelling voice with an Indian English accent, "
                    f"sounding {mood}. The recording is very high quality, with no background noise.")
            d, p = dtok(desc, return_tensors='pt'), tok(line, return_tensors='pt')
            g = model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask,
                               prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
            parts += [g.cpu().numpy().squeeze(), np.zeros(int(0.6 * sr), 'float32')]
        write_wav(out / f'{key}.wav', np.concatenate(parts[:-1]), sr)


OK = 'Free, offline, commercial OK'
VOICES = [  # numbered 18+ so they don't clash with the Dec 14 video (1-17)
    ('turbo_clone_qwen_indian', '', 'Chatterbox Turbo - Indian clone (Qwen voice) + emotion tags', OK, ''),
    ('turbo_clone_hm_omega', '', 'Chatterbox Turbo - Indian clone (Kokoro omega) + emotion tags', OK, ''),
    ('qwen_indian_male', '', 'Qwen3 VoiceDesign - Indian male, mood per line', OK, ''),
    ('qwen_indian_male_calm', '', 'Qwen3 VoiceDesign - Indian male, calm devotional', OK, ''),
    ('indic_parler_male', '', 'Indic Parler (AI4Bharat) - Thoma, deep slow serious', OK, ''),
    ('indic_parler_female', '', 'Indic Parler (AI4Bharat) - Mary, deep slow serious', OK, ''),
    ('kokoro_hi_hm_omega', '', 'Kokoro Hindi - hm_omega (male)', OK, ''),
    ('kokoro_hi_hm_psi', '', 'Kokoro Hindi - hm_psi (male)', OK, ''),
    ('kokoro_hi_hf_alpha', '', 'Kokoro Hindi - hf_alpha (female)', OK, ''),
    ('kokoro_hi_hf_beta', '', 'Kokoro Hindi - hf_beta (female)', OK, ''),
    ('kokoro_hi_hm_omega_hindig2p', '', 'Kokoro Hindi - hm_omega, Hindi pronunciation', OK, ''),
]

if __name__ == '__main__':
    if sys.argv[1] == 'assemble':
        import compare
        compare.assemble(sys.argv[2], sys.argv[3], VOICES, start=18); sys.exit()
    eng, out = sys.argv[1], Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
    {'kokoro_hi': kokoro_hi, 'qwen': qwen, 'turbo': turbo, 'indic_parler': indic_parler}[eng](out)
