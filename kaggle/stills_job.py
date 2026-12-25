"""Kaggle GPU job: make sharp realistic stills with FLUX.2 klein 4B (open, Apache 2.0).

Each still is an "edit" of one or two reference pictures (a clay 3D frame for the pose, a hero picture for the
same man and place). Built by kaggle/build_video_kernel.py when shot.json has "stills". Outputs: /kaggle/working/out/*.jpg
"""
import base64, json, os, time

SHOT = json.loads(base64.b64decode("__SHOT_B64__"))
INLINE = json.loads(base64.b64decode("__INLINE_B64__"))   # name -> base64 jpg

OUT = "/kaggle/working/out"
os.makedirs(OUT, exist_ok=True)
LOG = open(f"{OUT}/log.txt", "a")


def say(*a):
    s = " ".join(str(x) for x in a)
    print(s, flush=True)
    LOG.write(s + "\n"); LOG.flush()


import subprocess, sys
if os.environ.get("STILLS_VENV") != "1":   # first pass: build a clean venv (the same recipe that worked for the keyframes), then re-run inside it
    V = "/tmp/kvenv"
    r = subprocess.run("nvidia-smi --query-gpu=name,memory.total --format=csv,noheader; pip install -q uv && uv venv -q --python 3.12 " + V +
                       " && uv pip install -q --python " + V + "/bin/python torch torchvision transformers accelerate sentencepiece protobuf pillow"
                       " git+https://github.com/huggingface/diffusers.git 2>&1 | tail -5", shell=True, capture_output=True, text=True)
    say(r.stdout, r.stderr[-800:])
    LOG.close()
    raise SystemExit(subprocess.run([V + "/bin/python", os.path.abspath(sys.argv[0])], env=dict(os.environ, STILLS_VENV="1", HF_HUB_ENABLE_HF_TRANSFER="0")).returncode)
import io
import torch
from PIL import Image
from diffusers import Flux2KleinPipeline

refs = {k: Image.open(io.BytesIO(base64.b64decode(v))).convert("RGB") for k, v in INLINE.items()}
pipe = Flux2KleinPipeline.from_pretrained("black-forest-labs/FLUX.2-klein-4B", torch_dtype=torch.bfloat16)
pipe.enable_model_cpu_offload()
W, H = SHOT["width"], SHOT["height"]
for st in SHOT["stills"]:
    prompt = st["prompt"].replace("{who}", SHOT.get("who", "")).replace("{where}", SHOT.get("where", "")).replace("{style}", SHOT.get("style", ""))
    for seed in st["seeds"]:
        t = time.time()
        try:
            kw = dict(image=[refs[r] for r in st["refs"]]) if st.get("refs") else {}
            img = pipe(prompt=prompt, height=H, width=W, guidance_scale=1.0, num_inference_steps=st.get("steps", 4),
                       generator=torch.Generator(device="cuda").manual_seed(seed), **kw).images[0]
            img.save(f"{OUT}/{st['name']}_{seed}.jpg", quality=95)
            say(f"RESULT {st['name']}_{seed}: ok {img.size} in {time.time() - t:.0f}s")
        except Exception as e:
            say(f"RESULT {st['name']}_{seed}: FAILED {e!r}")
            torch.cuda.empty_cache()
