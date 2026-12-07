# Kaggle GPU job: narration with Chatterbox (MIT) in the narrator's voice, Whisper word timing, and three
# instrumental mood tracks (calm / tense / epic) with ACE-Step 1.5 (MIT). Built by kaggle/build_kernel.py, which
# inlines the episode's script.json, the narrator reference clip and tools/words.py below the markers.
# Output: /kaggle/working/out/{narration.wav, lines.json, words.json, music_calm.mp3, music_tense.mp3, music_epic.mp3, log.txt}
import base64, json, os, re, subprocess, sys, time, traceback
from pathlib import Path

SCRIPT_B64 = "__SCRIPT_B64__"
REF_B64 = "__REF_B64__"
WORDS_PY_B64 = "__WORDS_PY_B64__"
DO_VOICE = "__DO_VOICE__".lower() in ("1", "true", "yes")
DO_MUSIC = "__DO_MUSIC__".lower() in ("1", "true", "yes")

OUT = Path('/kaggle/working/out'); OUT.mkdir(parents=True, exist_ok=True)
PROJ = Path('/kaggle/working/proj'); (PROJ / 'data').mkdir(parents=True, exist_ok=True)
S = json.loads(base64.b64decode(SCRIPT_B64))
(PROJ / 'script.json').write_text(json.dumps(S))
REF = Path('/kaggle/working/ref.wav'); REF.write_bytes(base64.b64decode(REF_B64))
Path('/kaggle/working/words.py').write_bytes(base64.b64decode(WORDS_PY_B64))
LOG = open(OUT / 'log.txt', 'a')
def log(*a):
    s = ' '.join(str(x) for x in a); print(s, flush=True); LOG.write(s + '\n'); LOG.flush()
def sh(cmd):
    log('$', cmd); r = subprocess.run(cmd, shell=True, capture_output=True, text=True); log(r.stdout[-3000:], r.stderr[-3000:]); return r.returncode

def voice():
    import numpy as np, torch, torchaudio
    from chatterbox.tts import ChatterboxTTS
    import perth  # resemble-perth's native watermarker is missing on Kaggle -> None; use a no-op
    if getattr(perth, 'PerthImplicitWatermarker', None) is None:
        class _NoWM:
            def apply_watermark(self, wav, sample_rate=None, **k): return wav
            def get_watermark(self, *a, **k): return 0.0
        perth.PerthImplicitWatermarker = getattr(perth, 'DummyWatermarker', None) or _NoWM
    model = ChatterboxTTS.from_pretrained(device='cuda')
    sr = model.sr
    V = S.get('chatterbox', {}); ex = V.get('exaggeration', 0.6); cfg = V.get('cfg_weight', 0.4); temp = V.get('temperature', 0.8)
    pron = S.get('pron', {})
    def fix(t):
        for a, b in pron.items(): t = re.sub(r'\b' + re.escape(a) + r'\b', b, t)
        return t
    def trim(x, thr=0.01):
        idx = np.where(np.abs(x) > thr)[0]
        return x[max(0, idx[0] - int(0.03 * sr)): idx[-1] + int(0.08 * sr)] if len(idx) else x
    groups, cur = [], []
    for i, ln in enumerate(S['lines']):
        cur.append(i)
        if re.search(r'[.?!]["\')]*$', ln['text'].strip()) or ln.get('break') or i == len(S['lines']) - 1: groups.append(cur); cur = []
    parts = [np.zeros(int(S.get('lead', 0.35) * sr))]
    for g in groups:
        text = fix(' '.join(S['lines'][i]['text'] for i in g))
        torch.manual_seed(V.get('seed', 7))
        wav = model.generate(text, audio_prompt_path=str(REF), exaggeration=ex, cfg_weight=cfg, temperature=temp)
        x = trim(wav.squeeze(0).cpu().numpy().astype(np.float64))
        parts.append(x); parts.append(np.zeros(int(S['lines'][g[-1]].get('gap', S.get('gap', 0.25)) * sr)))
        log('voiced', round(len(x) / sr, 2), 's:', text)
    parts.append(np.zeros(int(S.get('outro', 1.2) * sr)))
    y = np.concatenate(parts); y = y / (np.abs(y).max() + 1e-9) * 0.9
    import scipy.io.wavfile as wf
    tempo = float(V.get('tempo', 1.0))  # <1 = slower narration (pitch kept), Pankaj asked for a calmer pace
    if abs(tempo - 1) > 1e-3:
        wf.write('/tmp/nr_fast.wav', sr, (y * 32767).astype(np.int16))
        sh(f'ffmpeg -v error -y -i /tmp/nr_fast.wav -filter:a atempo={tempo} {OUT / "narration_raw.wav"}')
    else:
        wf.write(str(OUT / 'narration_raw.wav'), sr, (y * 32767).astype(np.int16))
    del model; torch.cuda.empty_cache()
    # word timing with Whisper (rebuilds lines.json from what was actually said)
    rc = sh(f'cd /kaggle/working && {sys.executable} words.py {PROJ} --audio {OUT / "narration_raw.wav"}')
    for f in ['narration.wav', 'lines.json', 'words.json']:
        if (PROJ / 'data' / f).exists(): (OUT / f).write_bytes((PROJ / 'data' / f).read_bytes())
    log('voice done, words.py rc', rc)

def music():
    dur = json.loads((OUT / 'lines.json').read_text())['duration'] + 1 if (OUT / 'lines.json').exists() else S.get('music_duration', 40)
    sys.path.insert(0, ACE)
    from acestep.handler import AceStepHandler
    from acestep.inference import GenerationParams, GenerationConfig, generate_music
    dit = AceStepHandler()
    dit.initialize_service(project_root='/tmp/ACE-Step-1.5', config_path='acestep-v15-turbo', device='cuda')
    llm = None
    try:
        from acestep.llm_inference import LLMHandler
        llm = LLMHandler(); llm.initialize(checkpoint_dir='/tmp/ACE-Step-1.5/checkpoints', lm_model_path='acestep-5Hz-lm-0.6B', backend='pt', device='cuda')
    except Exception as e:
        log('LM not available, continuing without it:', e); llm = None
    # default = devotional set Pankaj picked for EP1 (2026-12-07)
    moods = S.get('music_prompts') or {
        "calm": "serene Indian devotional instrumental, bansuri flute melody, sitar, soft tanpura drone, temple bells, gentle tabla, spiritual, warm, cinematic",
        "tense": "mysterious Indian devotional underscore, low tanpura drone, slow tabla, sarangi lament, temple bell hits, suspense, instrumental",
        "epic": "grand Indian temple music, conch shell, big dhol and mridangam, shehnai melody, bells, joyous divine, cinematic, instrumental"
    }
    # music_styles: {style: {calm, tense, epic}} makes one full mood set per style (for A/B picks) -> music_<style>_<mood>.mp3
    styles = S.get('music_styles')
    if styles: moods = {f'{st}_{md}': cap for st, ms in styles.items() for md, cap in ms.items()}
    for name, cap in moods.items():
        try:
            params = GenerationParams(task_type='text2music', caption=cap, lyrics='[Instrumental]', instrumental=True, duration=float(dur), bpm={'calm': 76, 'tense': 84, 'epic': 120}.get(name.split('_')[-1]), shift=3.0, seed=11)
            cfg = GenerationConfig(batch_size=1, audio_format='wav', use_random_seed=False, seeds=[11])
            res = generate_music(dit, llm, params, cfg, save_dir=f'/tmp/music_{name}')
            if not res.success: log('music', name, 'failed:', res.error); continue
            p = res.audios[0]['path']
            sh(f'ffmpeg -v error -y -i "{p}" -ac 2 -ar 44100 -b:a 192k {OUT / ("music_" + name + ".mp3")}')
            log('music', name, 'ok', p)
        except Exception:
            log('music', name, 'error', traceback.format_exc())

# Kaggle's image moves fast (Python 3.13, torch 2.11 / CUDA 13 in Dec 2026) and both models pin older stacks, so each
# step runs in its own uv-managed Python 3.11 env; this file re-runs itself inside that env with the step name.
VENV_VOICE = '/tmp/v_voice'; ACE = '/tmp/ACE-Step-1.5'
def setup_envs():
    sh('pip install -q uv')
    if DO_VOICE:
        sh(f'uv venv -q -p 3.11 {VENV_VOICE} && uv pip install -q --python {VENV_VOICE}/bin/python chatterbox-tts faster-whisper scipy')
    if DO_MUSIC:
        sh(f'cd /tmp && git clone -q --depth 1 https://github.com/ace-step/ACE-Step-1.5.git && cd {ACE} && uv sync -q -p 3.11 && uv pip install -q --python {ACE}/.venv/bin/python scipy')

if len(sys.argv) > 1 and sys.argv[1] in ('voice', 'music'):
    step = voice if sys.argv[1] == 'voice' else music
    try:
        import torch; log(sys.argv[1], 'env GPU:', torch.cuda.is_available(), torch.__version__)
        step()
    except Exception: log(sys.argv[1], 'FAILED', traceback.format_exc())
else:
    t0 = time.time()
    me = os.path.abspath(__file__)
    setup_envs()
    if DO_VOICE: sh(f'{VENV_VOICE}/bin/python {me} voice')
    if DO_MUSIC: sh(f'{ACE}/.venv/bin/python {me} music')
    log('done in', round(time.time() - t0), 's; outputs:', sorted(p.name for p in OUT.iterdir()))
