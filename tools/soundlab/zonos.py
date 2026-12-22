"""ZONOS3-Mini (Apache 2.0) for the bake-off: clone our narrator reference + steer emotion per line. CPU works.

  <zonos venv>/python tools/soundlab/zonos.py <outdir>          -> <outdir>/zonos.wav

Setup (see docs/SOUND_FRAMEWORK.md): git clone https://github.com/Zyphra/ZONOS3-Mini z3 (+ submodule
third_party/fusealign-multilingual), uv venv, `uv pip install --torch-backend cpu -e z3/model`; set Z3=/path/to/z3.
"""
import base64, os, sys, time
from pathlib import Path
import numpy as np, torch, soundfile as sf

sys.path.insert(0, str(Path(__file__).parent))
from bakeoff import LINES, REF, join, trim

Z3 = Path(os.environ.get('Z3', '/tmp/z3'))
# doses inside the "safe" ranges of the studio steering bundle
CTRL = {'grief': {'emotions.sad': 6, 'delivery.tempo': -1, 'expressive.expressive': 4},
        'rage': {'emotions.angry': 4, 'delivery.loud': 1.5, 'expressive.expressive': 6},
        'wonder': {'mood.valence': 3, 'mood.arousal': 2, 'expressive.expressive': 8}}

if __name__ == '__main__':
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    from zonos3.reference.lm import Zonos3LM
    from zonos3.reference.synth import ReferenceAssets, synthesize
    from zonos3.utils import release
    dev = torch.device('cpu')
    lm = Zonos3LM.load(release.RELEASE_LM, device=dev, dtype=torch.float32)
    assets = ReferenceAssets.load(steer_bundle=str(Z3 / 'assets/steering/studio_bundle_mect60k_x10.json'), accent_adapters=None, laci_heads={})
    assets.grow(lm)
    if release.RELEASE_TEXT_ROWS:
        from zonos3.models.text_extra import TextExtraRows
        lm.append_text_rows(TextExtraRows.load(release.RELEASE_TEXT_ROWS))
    ref64 = base64.b64encode(REF.read_bytes()).decode(); parts = []
    for i, (text, mood, _, _) in enumerate(LINES):
        t0 = time.time()
        req = {'text': text, 'language': 'en_us', 'speaker_audio_base64': ref64, 'speaker_mode': 'embedding', 'seed': 4100 + i,
               'controls': CTRL[mood] if os.environ.get('Z3_PLAIN') != '1' else {}}
        r = synthesize(lm, req, assets=assets, device=dev, dtype=torch.float32)
        w = np.asarray(r.pcm, dtype=np.float32); w = w / 32768.0 if np.abs(w).max() > 2 else w
        parts.append(trim(w, 44100)); print(mood, f'{len(w) / 44100:.1f}s in {time.time() - t0:.0f}s', flush=True)
    sf.write(out / ('zonos_plain.wav' if os.environ.get('Z3_PLAIN') == '1' else 'zonos.wav'), join(parts, 44100, [l[3] for l in LINES]), 44100)
