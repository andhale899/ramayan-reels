"""Build the Kaggle kernel folder for one episode's audio job.

  python kaggle/build_kernel.py <episode-id> <kaggle-username> [--voice 1] [--music 1]  ->  build/kernel/{audio_job.py, kernel-metadata.json}

The private repo can't be cloned from Kaggle, so the episode's script.json, the narrator reference clip and
tools/words.py are inlined (base64) into the kernel source.
"""
import argparse, base64, json
from pathlib import Path

R = Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('episode'); ap.add_argument('user'); ap.add_argument('--voice', default='1'); ap.add_argument('--music', default='1')
a = ap.parse_args()
b64 = lambda p: base64.b64encode(Path(p).read_bytes()).decode()
src = (R / 'kaggle/audio_job.py').read_text()
src = (src.replace('__SCRIPT_B64__', b64(R / 'episodes' / a.episode / 'script.json'))
          .replace('__REF_B64__', b64(R / json.loads((R / 'episodes' / a.episode / 'script.json').read_text()).get('chatterbox', {}).get('ref', 'assets/voice/narrator_ref.wav')))
          .replace('__WORDS_PY_B64__', b64(R / 'tools/words.py'))
          .replace('__DO_VOICE__', a.voice).replace('__DO_MUSIC__', a.music))
out = R / 'build/kernel'; out.mkdir(parents=True, exist_ok=True)
(out / 'audio_job.py').write_text(src)
slug = 'ramayan-audio-' + a.episode.lower().replace('_', '-')
(out / 'kernel-metadata.json').write_text(json.dumps({
    'id': f'{a.user}/{slug}', 'title': slug, 'code_file': 'audio_job.py', 'language': 'python', 'kernel_type': 'script',
    'is_private': True, 'enable_gpu': True, 'machine_shape': 'NvidiaTeslaT4', 'enable_internet': True, 'dataset_sources': [], 'competition_sources': [], 'kernel_sources': [],
}, indent=1))
print(f'{a.user}/{slug}')
