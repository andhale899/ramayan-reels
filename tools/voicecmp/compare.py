"""Voice comparison sample (test only, does not touch the engine).
Usage: python compare.py <engine> <outdir>    -> writes <outdir>/<key>.wav for every voice of that engine
       python compare.py assemble <clipdir> <out.mp4>
"""
import sys, os, subprocess, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REF = ROOT / 'assets/voice/narrator_ref.wav'
# Indian-English voices get the real names; other voices get phonetic spellings (same map the engine uses).
PLAIN = ("Valmiki tells us that Ravan, the ten-headed king of Lanka, stole Sita from the forest. "
         "Ram and Lakshman searched for her everywhere. Then Hanuman, the monkey hero, found them, "
         "and lifted both brothers onto his shoulders.")
PRON = {'Valmiki': 'Vaalmeeki', 'Ravan': 'Raavun', 'Lanka': 'Lunkaa', 'Sita': 'Seeta', 'Ram': 'Raam',
        'Lakshman': 'Lukshmun', 'Hanuman': 'Hunumaan'}
PHON = PLAIN
for k, v in PRON.items():
    PHON = PHON.replace(k, v)

# (key, engine, label shown on the card, licence note, text kind)
VOICES = [
    ('edge_prabhat', 'edge', 'Edge TTS - en-IN Prabhat (Indian male)', 'Free, online, Microsoft', 'plain'),
    ('edge_madhur', 'edge', 'Edge TTS - hi-IN Madhur (Indian male)', 'Free, online, Microsoft', 'plain'),
    ('edge_neerja', 'edge', 'Edge TTS - en-IN Neerja (Indian female)', 'Free, online, Microsoft', 'plain'),
    ('edge_andrew', 'edge', 'Edge TTS - en-US Andrew (US male)', 'Free, online, Microsoft', 'phon'),
    ('edge_christopher', 'edge', 'Edge TTS - en-US Christopher (US male)', 'Free, online, Microsoft', 'phon'),
    ('edge_ryan', 'edge', 'Edge TTS - en-GB Ryan (UK male)', 'Free, online, Microsoft', 'phon'),
    ('kokoro_bm_george', 'kokoro', 'Kokoro - bm_george (CURRENT, UK male)', 'Free, offline, commercial OK', 'phon'),
    ('kokoro_bm_lewis', 'kokoro', 'Kokoro - bm_lewis (UK male)', 'Free, offline, commercial OK', 'phon'),
    ('kokoro_bm_fable', 'kokoro', 'Kokoro - bm_fable (UK male)', 'Free, offline, commercial OK', 'phon'),
    ('kokoro_am_onyx', 'kokoro', 'Kokoro - am_onyx (US deep male)', 'Free, offline, commercial OK', 'phon'),
    ('kokoro_am_michael', 'kokoro', 'Kokoro - am_michael (US male)', 'Free, offline, commercial OK', 'phon'),
    ('chatterbox_old', 'chatterbox', 'Chatterbox - OLD voice (EP1-52 clone)', 'Free, offline, commercial OK', 'phon'),
    ('chatterbox_default', 'chatterbox', 'Chatterbox - built-in voice', 'Free, offline, commercial OK', 'phon'),
    ('piper_alan', 'piper', 'Piper - en_GB alan (UK male)', 'Free, offline, commercial OK', 'phon'),
    ('piper_ryan', 'piper', 'Piper - en_US ryan (US male)', 'Free, offline, commercial OK', 'phon'),
    ('parler_jon', 'parler', 'Parler-TTS mini - Jon (US male)', 'Free, offline, commercial OK', 'phon'),
    ('xtts_clone', 'xtts', 'XTTS v2 - clone of old narrator', 'Free, but NON-COMMERCIAL licence', 'phon'),
    ('f5_clone', 'f5', 'F5-TTS - clone of old narrator', 'Free, but NON-COMMERCIAL licence', 'phon'),
]
EDGE = {'edge_prabhat': 'en-IN-PrabhatNeural', 'edge_madhur': 'hi-IN-MadhurNeural', 'edge_neerja': 'en-IN-NeerjaNeural',
        'edge_andrew': 'en-US-AndrewMultilingualNeural', 'edge_christopher': 'en-US-ChristopherNeural',
        'edge_ryan': 'en-GB-RyanNeural'}


BIN = Path(sys.executable).parent  # venv CLIs (edge-tts, f5-tts_infer-cli) live here


def sh(c):
    print('+', c, flush=True)
    subprocess.run(c, shell=True, check=True)


def text_for(v):
    return PLAIN if v[4] == 'plain' else PHON


def write_wav(path, audio, sr):
    import numpy as np
    a = np.clip(np.asarray(audio, dtype='float32').squeeze(), -1, 1)
    with wave.open(str(path), 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
        w.writeframes((a * 32767).astype('<i2').tobytes())


def run(engine, out):
    out = Path(out); out.mkdir(parents=True, exist_ok=True)
    for v in [v for v in VOICES if v[1] == engine]:
        try:
            gen(engine, v, out / f'{v[0]}.wav')
        except Exception as e:  # keep going: one broken voice must not kill the rest
            print('FAILED', v[0], repr(e), flush=True)


_cache = {}


def gen(engine, v, path):
    key, t = v[0], text_for(v)
    if engine == 'edge':
        mp3 = path.with_suffix('.mp3')
        sh(f'{BIN}/edge-tts --voice {EDGE[key]} --rate=-8% --text "{t}" --write-media {mp3}')
        sh(f'ffmpeg -v error -y -i {mp3} -ar 24000 -ac 1 {path}')
    elif engine == 'kokoro':
        from kokoro import KPipeline
        import numpy as np
        voice = key.split('_', 1)[1]
        lang = 'b' if voice.startswith('b') else 'a'
        if lang not in _cache:
            _cache[lang] = KPipeline(lang_code=lang)
        parts = [np.asarray(a) for _, _, a in _cache[lang](t, voice=voice, speed=0.9)]
        write_wav(path, np.concatenate(parts), 24000)
    elif engine == 'chatterbox':
        from chatterbox.tts import ChatterboxTTS
        import torch, torchaudio
        import perth  # native watermarker missing on CPU runners -> None; use a no-op (same patch as kaggle/audio_job.py)
        if getattr(perth, 'PerthImplicitWatermarker', None) is None:
            class _NoWM:
                def apply_watermark(self, wav, sample_rate=None, **k): return wav
            perth.PerthImplicitWatermarker = getattr(perth, 'DummyWatermarker', None) or _NoWM
        torch.manual_seed(5252)
        if 'cb' not in _cache:
            _cache['cb'] = ChatterboxTTS.from_pretrained(device='cpu')
        m = _cache['cb']
        kw = dict(exaggeration=0.65, cfg_weight=0.3, temperature=0.8)
        if key == 'chatterbox_old':
            kw['audio_prompt_path'] = str(REF)
        wav = m.generate(t, **kw)
        raw = path.with_name(key + '_raw.wav')
        torchaudio.save(str(raw), wav, m.sr)
        tempo = 0.9 if key == 'chatterbox_old' else 1.0
        sh(f'ffmpeg -v error -y -i {raw} -filter:a atempo={tempo} {path} && rm {raw}')
    elif engine == 'piper':
        sub, name = {'piper_alan': ('en/en_GB/alan/medium', 'en_GB-alan-medium'),
                     'piper_ryan': ('en/en_US/ryan/high', 'en_US-ryan-high')}[key]
        base = f'https://huggingface.co/rhasspy/piper-voices/resolve/main/{sub}/{name}'
        sh(f'curl -sSLf -o /tmp/{name}.onnx {base}.onnx && curl -sSLf -o /tmp/{name}.onnx.json {base}.onnx.json')
        from piper import PiperVoice
        pv = PiperVoice.load(f'/tmp/{name}.onnx')
        with wave.open(str(path), 'wb') as w:
            if hasattr(pv, 'synthesize_wav'):
                from piper import SynthesisConfig
                pv.synthesize_wav(t, w, syn_config=SynthesisConfig(length_scale=1.1))
            else:
                pv.synthesize(t, w, length_scale=1.1)
    elif engine == 'parler':
        import torch
        from parler_tts import ParlerTTSForConditionalGeneration
        from transformers import AutoTokenizer
        torch.manual_seed(7)
        if key.startswith('indic'):
            mid = 'ai4bharat/indic-parler-tts'
            spk = 'Mary' if key.endswith('female') else 'Thoma'
            desc = (f"{spk} speaks in a deep, calm, storytelling voice at a moderate pace with an Indian English accent. "
                    "The recording is very high quality, with no background noise.")
        else:
            mid = 'parler-tts/parler-tts-mini-v1'
            desc = ("Jon's voice is deep and calm, telling a story at a moderate pace. "
                    "The recording is very high quality, with the speaker's voice sounding clear and very close up.")
        if mid not in _cache:
            model = ParlerTTSForConditionalGeneration.from_pretrained(mid)
            tok = AutoTokenizer.from_pretrained(mid)
            dtok = AutoTokenizer.from_pretrained(model.config.text_encoder._name_or_path)
            _cache[mid] = (model, tok, dtok)
        model, tok, dtok = _cache[mid]
        d = dtok(desc, return_tensors='pt'); p = tok(t, return_tensors='pt')
        g = model.generate(input_ids=d.input_ids, attention_mask=d.attention_mask,
                           prompt_input_ids=p.input_ids, prompt_attention_mask=p.attention_mask)
        write_wav(path, g.cpu().numpy(), model.config.sampling_rate)
    elif engine == 'xtts':
        os.environ['COQUI_TOS_AGREED'] = '1'
        from TTS.api import TTS
        tts = TTS('tts_models/multilingual/multi-dataset/xtts_v2')
        tts.tts_to_file(text=t, speaker_wav=str(REF), language='en', file_path=str(path), speed=0.95)
    elif engine == 'f5':
        sh(f'{BIN}/f5-tts_infer-cli --ref_audio {REF} --ref_text "" --gen_text "{t}" '
           f'--output_dir /tmp/f5 --output_file f5.wav --device cpu')
        sh(f'cp /tmp/f5/f5.wav {path}')


def assemble(clipdir, out, voices=None, start=1):
    voices = voices or VOICES
    from PIL import Image, ImageDraw, ImageFont
    clipdir = Path(clipdir); tmp = Path('/tmp/asm'); tmp.mkdir(exist_ok=True)
    font = str(ROOT / 'fonts/Inter-Black.otf')
    big, mid, small = ImageFont.truetype(font, 260), ImageFont.truetype(font, 54), ImageFont.truetype(font, 38)
    segs, rows, n = [], [], start - 1
    for v in voices:
        wav = clipdir / f'{v[0]}.wav'
        if not wav.exists():
            rows.append((None, v)); continue
        n += 1
        img = Image.new('RGB', (1080, 1080), (20, 14, 10)); d = ImageDraw.Draw(img)
        d.text((540, 330), str(n), font=big, fill=(255, 190, 60), anchor='mm')
        eng, _, rest = v[2].partition(' - ')
        d.text((540, 580), eng, font=mid, fill=(255, 255, 255), anchor='mm')
        d.text((540, 660), rest, font=small, fill=(230, 220, 200), anchor='mm')
        d.text((540, 760), v[3], font=small, fill=(255, 120, 100) if 'NON' in v[3] else (150, 220, 150), anchor='mm')
        d.text((540, 1000), 'Ramayan Retold - voice test', font=small, fill=(120, 110, 100), anchor='mm')
        png = tmp / f'{n:02d}.png'; img.save(png)
        seg = tmp / f'{n:02d}.mp4'
        sh(f'ffmpeg -v error -y -loop 1 -framerate 10 -i {png} -i {wav} -filter_complex '
           f'"[1:a]aformat=channel_layouts=mono,loudnorm=I=-16:TP=-1.5,aresample=44100,adelay=1200,apad=pad_dur=0.8[a]" '
           f'-map 0:v -map "[a]" -shortest -c:v libx264 -tune stillimage -pix_fmt yuv420p -r 10 '
           f'-c:a aac -b:a 128k -ar 44100 -ac 1 {seg}')
        segs.append(seg); rows.append((n, v))
    (tmp / 'list.txt').write_text(''.join(f"file '{s}'\n" for s in segs))
    sh(f'ffmpeg -v error -y -f concat -safe 0 -i {tmp}/list.txt -c copy {out}')
    lines = ['| # | voice | licence |', '|---|---|---|']
    lines += [f"| {n or '-'} | {v[2]}{'' if n else ' (failed to generate)'} | {v[3]} |" for n, v in rows]
    Path(out).with_name('numbers.md').write_text('\n'.join(lines) + '\n')
    print('\n'.join(lines))


if __name__ == '__main__':
    if sys.argv[1] == 'assemble':
        assemble(sys.argv[2], sys.argv[3])
    else:
        run(sys.argv[1], sys.argv[2])
