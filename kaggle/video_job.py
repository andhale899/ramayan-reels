"""Kaggle GPU job: turn a plain 3D "clay" clip into realistic footage (render-to-real).

Model: LTX-2.3 (distilled, open weights) + the open 3DREAL IC-LoRA from fal, run with Lightricks' own
pipeline (github.com/Lightricks/LTX-2, `ltx_pipelines.ic_lora`). The clay clip fixes camera, layout and
timing; the prompt fixes the look. Built by kaggle/build_video_kernel.py, started by the kaggle-video Action.
Outputs land in /kaggle/working/out/ (<run>.mp4 + log.txt).
"""
import base64, json, os, shutil, subprocess, time

SHOT = json.loads(base64.b64decode("__SHOT_B64__"))
CLAY_B64 = "__CLAY_B64__"
KEY_B64 = "__KEY_B64__"

OUT = "/kaggle/working/out"
os.makedirs(OUT, exist_ok=True)
LOG = open(f"{OUT}/log.txt", "a")


def say(*a):
    s = " ".join(str(x) for x in a)
    print(s, flush=True)
    LOG.write(s + "\n"); LOG.flush()


def sh(cmd, cwd=None, check=True, tail=60, env=None):
    say(f"$ {cmd}")
    t = time.time()
    p = subprocess.run(cmd, shell=True, cwd=cwd, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, env=env)
    lines = p.stdout.splitlines()
    for ln in lines[-tail:]:
        say("  " + ln[:400])
    say(f"  -> exit {p.returncode} in {time.time() - t:.0f}s")
    if check and p.returncode:
        raise SystemExit(f"failed: {cmd}")
    return p.returncode


sh("nvidia-smi --query-gpu=name,memory.total --format=csv; free -g | head -2; df -h / /kaggle/working /kaggle/tmp /tmp 2>/dev/null", check=False)

# biggest scratch disk: the models are ~72 GB, /kaggle/working is capped at 20 GB
cands = []
for d in ("/kaggle/tmp", "/tmp", "/kaggle/working"):
    try:
        os.makedirs(d, exist_ok=True)
        cands.append((shutil.disk_usage(d).free, d))
    except Exception as e:
        say("skip", d, e)
free, WORK = max(cands)
WORK = f"{WORK}/ltx"
os.makedirs(WORK, exist_ok=True)
say(f"work dir {WORK}, free {free / 1e9:.0f} GB")

sh("pip install -q uv huggingface_hub hf_transfer")
HFENV = dict(os.environ, HF_HUB_ENABLE_HF_TRANSFER="1", HF_HUB_DISABLE_PROGRESS_BARS="1")
clay = f"{WORK}/clay.mp4"
open(clay, "wb").write(base64.b64decode(CLAY_B64))
open(f"{WORK}/prompt.txt", "w").write(SHOT["prompt"])

# ---- optional keyframe: an open image model (FLUX.2 klein 4B, Apache 2.0) repaints clay frame 0 as a realistic
# still. LTX then uses it as the look of the first frame, so the whole clip takes its colours, clothes and set from it.
KEY = None
if KEY_B64:                                   # a keyframe already picked and saved in the shot folder (key.jpg; kept small, Kaggle rejects kernel sources over about 1 MB)
    KEY = f"{WORK}/key.jpg"
    open(KEY, "wb").write(base64.b64decode(KEY_B64))
elif SHOT.get("keyframe_prompt"):
    try:
        sh(f"ffmpeg -v error -y -i {clay} -frames:v 1 {WORK}/clay0.png")
        open(f"{WORK}/key_prompt.txt", "w").write(SHOT["keyframe_prompt"])
        open(f"{WORK}/key.py", "w").write(f"""
import torch
from PIL import Image
from diffusers import Flux2KleinPipeline
pipe = Flux2KleinPipeline.from_pretrained("black-forest-labs/FLUX.2-klein-4B", torch_dtype=torch.bfloat16)
pipe.enable_model_cpu_offload()
src = Image.open("{WORK}/clay0.png").convert("RGB")
W, H = {SHOT['width']}, {SHOT['height']}
for i, seed in enumerate({SHOT.get('keyframe_seeds', [0])}):
    img = pipe(prompt=open("{WORK}/key_prompt.txt").read(), image=[src], height=H, width=W, guidance_scale=1.0,
               num_inference_steps=4, generator=torch.Generator(device="cuda").manual_seed(seed)).images[0]
    img.save(f"{OUT}/key_{{i}}.png")
    print("saved key", i, img.size)
""")
        sh(f"uv venv -q --python 3.12 {WORK}/kvenv")
        sh(f"uv pip install -q --python {WORK}/kvenv/bin/python torch torchvision transformers accelerate sentencepiece protobuf pillow"
           " git+https://github.com/huggingface/diffusers.git", tail=10)
        if sh(f"{WORK}/kvenv/bin/python {WORK}/key.py", check=False, tail=40, env=HFENV) == 0 and os.path.exists(f"{OUT}/key_0.png"):
            KEY = f"{OUT}/key_{SHOT.get('keyframe_pick', 0)}.png"
    except BaseException as e:   # the keyframe is a bonus: never let it stop the video run
        say("keyframe step failed:", repr(e))
say("keyframe:", KEY)


if SHOT.get("only_keyframes"):
    sh(f"ls -la {OUT}", check=False)
    raise SystemExit(0)

sh(f"git clone --depth 1 https://github.com/Lightricks/LTX-2 {WORK}/LTX-2")
# The repo's `uv sync` needs a lockfile and a wheel index that are not always reachable, so install the two
# packages into a plain venv with the torch build the repo is pinned to (2.13 + CUDA 13.2).
PY = f"{WORK}/venv/bin/python"
sh(f"uv venv -q --python 3.12 {WORK}/venv")
sh(f"uv pip install -q --python {PY} --no-sources --index-strategy unsafe-best-match"
   " --extra-index-url https://download.pytorch.org/whl/cu132 --extra-index-url https://download.pytorch.org/whl/test/cu132/"
   " 'torch==2.13.0' -e packages/ltx-core -e packages/ltx-pipelines", cwd=f"{WORK}/LTX-2", tail=15)
sh(f"{PY} -c \"import torch;print(torch.__version__, torch.cuda.is_available(), torch.cuda.get_device_name(0))\"", cwd=f"{WORK}/LTX-2")

M = f"{WORK}/models"
env = dict(os.environ, HF_HUB_ENABLE_HF_TRANSFER="1", HF_HUB_DISABLE_PROGRESS_BARS="1")
dl = "hf download"
sh(f"{dl} Lightricks/LTX-2.3 ltx-2.3-22b-distilled-1.1.safetensors ltx-2.3-spatial-upscaler-x2-1.1.safetensors --local-dir {M}/ltx", env=env, tail=5)
sh(f"{dl} Lightricks/gemma-3-12b-it-qat-q4_0-unquantized --local-dir {M}/gemma", env=env, tail=5)
sh(f"{dl} fal/LTX-2.3-3DREAL-LoRA --include '*.safetensors' --local-dir {M}/lora", env=env, tail=5)
sh(f"du -sh {M}/*; df -h {WORK} | tail -1", check=False)



def run(r, extra=""):
    out = f"{OUT}/{r['name']}.mp4"
    cmd = (
        f"{PY} -m ltx_pipelines.ic_lora"
        f" --distilled-checkpoint-path {M}/ltx/ltx-2.3-22b-distilled-1.1.safetensors"
        f" --spatial-upsampler-path {M}/ltx/ltx-2.3-spatial-upscaler-x2-1.1.safetensors"
        f" --gemma-root {M}/gemma"
        f" --lora {M}/lora/{r['lora']} 1.0"
        f" --video-conditioning {clay} 1.0"
        f" --prompt \"$(cat {WORK}/prompt.txt)\""
        f" --height {SHOT['height']} --width {SHOT['width']} --num-frames {SHOT['frames']} --frame-rate {SHOT['fps']}"
        f" --seed {r['seed']} --quantization fp8-cast --offload disk {extra}"
        + (f" --image {KEY} 0 1.0" if KEY else "")
        +
        f" --output-path {out}"
    )
    rc = sh(cmd, cwd=f"{WORK}/LTX-2", check=False, tail=80,
            env=dict(os.environ, PYTORCH_CUDA_ALLOC_CONF="expandable_segments:True"))
    return rc == 0 and os.path.exists(out)


sh(f"{PY} -m ltx_pipelines.ic_lora --help | head -120", cwd=f"{WORK}/LTX-2", check=False, tail=120)
for r in SHOT["runs"]:
    t = time.time()
    ok = run(r, r.get("extra", ""))
    if not ok:
        say(f"{r['name']}: full run failed, retrying at half size (stage 1 only)")
        r = dict(r, name=r["name"] + "-half")
        ok = run(r, "--skip-stage-2")
    say(f"RESULT {r['name']}: {'ok' if ok else 'FAILED'} in {(time.time() - t) / 60:.1f} min")
    sh("nvidia-smi --query-gpu=memory.used --format=csv,noheader; free -g | sed -n 2p", check=False)
sh(f"ls -la {OUT}", check=False)
