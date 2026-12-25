"""Kaggle GPU job: turn a plain 3D "clay" clip into realistic footage (render-to-real).

Model: LTX-2.3 (distilled, open weights) + the open 3DREAL IC-LoRA from fal, run with Lightricks' own
pipeline (github.com/Lightricks/LTX-2, `ltx_pipelines.ic_lora`). The clay clip fixes camera, layout and
timing; the prompt fixes the look. Built by kaggle/build_video_kernel.py, started by the kaggle-video Action.
Outputs land in /kaggle/working/out/ (<run>.mp4 + log.txt).
"""
import base64, json, os, shutil, subprocess, time

SHOT = json.loads(base64.b64decode("__SHOT_B64__"))
CLAY_B64 = "__CLAY_B64__"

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

clay = f"{WORK}/clay.mp4"
open(clay, "wb").write(base64.b64decode(CLAY_B64))
open(f"{WORK}/prompt.txt", "w").write(SHOT["prompt"])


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
        f" --output-path {out}"
    )
    rc = sh(cmd, cwd=f"{WORK}/LTX-2", check=False, tail=80,
            env=dict(os.environ, PYTORCH_CUDA_ALLOC_CONF="expandable_segments:True"))
    return rc == 0 and os.path.exists(out)


sh(f"{PY} -m ltx_pipelines.ic_lora --help | head -120", cwd=f"{WORK}/LTX-2", check=False, tail=120)
for r in SHOT["runs"]:
    t = time.time()
    ok = run(r)
    if not ok:
        say(f"{r['name']}: full run failed, retrying at half size (stage 1 only)")
        r = dict(r, name=r["name"] + "-half")
        ok = run(r, "--skip-stage-2")
    say(f"RESULT {r['name']}: {'ok' if ok else 'FAILED'} in {(time.time() - t) / 60:.1f} min")
    sh("nvidia-smi --query-gpu=memory.used --format=csv,noheader; free -g | sed -n 2p", check=False)
sh(f"ls -la {OUT}", check=False)
