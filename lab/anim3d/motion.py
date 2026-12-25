"""Gentle motion on sharp stills: depth parallax camera + mist, light motes, light breathing, grain.

Everything is deterministic code (no AI video), so nothing can morph: every frame is the still, re-projected
through a slowly moving camera using a depth map (Depth Anything V2, runs on CPU), with soft atmosphere on top.

  python lab/anim3d/motion.py depth <image> <depth.png>              # make the depth map once per still
  python lab/anim3d/motion.py render <plan.json> <out.mp4>           # render the scene described in the plan

plan.json: {"w":1080,"h":1920,"fps":30,"shots":[{"image":..,"depth":..,"dur":3.5,
            "zoom":[1.04,1.12],"pan":[x0,y0,x1,y1] (fraction of frame, camera travel),"parallax":14 (px for the nearest point),
            "focus":[fx,fy] (zoom centre, fraction), "mist":0.5,"motes":0.6,"xfade":0.4}]}
"""
import json
import subprocess
import sys

import cv2
import numpy as np


def make_depth(img_path, out_path):
    import torch
    from PIL import Image
    from transformers import pipeline
    pipe = pipeline("depth-estimation", model="depth-anything/Depth-Anything-V2-Small-hf", device="cpu")
    im = Image.open(img_path).convert("RGB")
    d = np.array(pipe(im)["depth"]).astype(np.float32)          # bright = near
    d = (d - d.min()) / max(float(d.max() - d.min()), 1e-6)
    d = cv2.resize(d, im.size, interpolation=cv2.INTER_CUBIC)
    cv2.imwrite(out_path, (np.clip(d, 0, 1) * 65535).astype(np.uint16))


def ease(t):
    return t * t * (3 - 2 * t)


def noise_tex(h, w, scale, seed):
    """Soft tileable-ish cloud texture in 0..1, made at low size and blurred up."""
    r = np.random.default_rng(seed)
    acc = np.zeros((h, w), np.float32)
    amp, tot = 1.0, 0.0
    for o in range(4):
        s = max(2, int(scale / (2 ** o)))
        small = r.random((h // s + 2, w // s + 2)).astype(np.float32)
        acc += amp * cv2.resize(small, (w, h), interpolation=cv2.INTER_CUBIC)
        tot += amp
        amp *= 0.5
    acc /= tot
    return np.clip((acc - 0.35) / 0.4, 0, 1)


class Shot:
    def __init__(self, sp, W, H, fps, idx):
        self.sp, self.W, self.H, self.fps = sp, W, H, fps
        img = cv2.imread(sp["image"], cv2.IMREAD_COLOR)
        dep = cv2.imread(sp["depth"], cv2.IMREAD_UNCHANGED).astype(np.float32) / 65535.0
        # work at 1.0x output height with spare margin handled by zoom >= 1.03
        s = max(W / img.shape[1], H / img.shape[0])
        img = cv2.resize(img, (round(img.shape[1] * s), round(img.shape[0] * s)), interpolation=cv2.INTER_LANCZOS4)
        x0, y0 = (img.shape[1] - W) // 2, (img.shape[0] - H) // 2
        self.img = img[y0:y0 + H, x0:x0 + W]
        dep = cv2.resize(dep, (img.shape[1], img.shape[0]), interpolation=cv2.INTER_CUBIC)[y0:y0 + H, x0:x0 + W]
        # smooth the depth so the warp bends gently at edges instead of tearing
        self.dep = cv2.GaussianBlur(dep, (0, 0), W / 90)
        self.far = np.clip(1.0 - dep, 0, 1)                      # 1 = far (sky, sea), sharp version for mist
        self.n = int(round(sp["dur"] * fps))
        yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
        self.xx, self.yy = xx, yy
        self.mist = noise_tex(H // 4, W, W // 3, 100 + idx)      # wide strip, scrolled sideways
        r = np.random.default_rng(500 + idx)
        k = int(70 * sp.get("motes", 0.6))
        self.motes = dict(x=r.random(k) * W, y=r.random(k) * H, z=r.random(k) * 0.8 + 0.2, ph=r.random(k) * 6.28,
                          vx=(r.random(k) - 0.3) * 26, vy=-(r.random(k) * 14 + 4))
        v = np.hypot((xx - W / 2) / (W / 2), (yy - H / 2) / (H / 2))
        self.vig = np.clip(1.0 - 0.16 * np.clip(v - 0.55, 0, 1) ** 1.6 * 2.2, 0.6, 1).astype(np.float32)[..., None]

    def frame(self, i):
        sp, W, H = self.sp, self.W, self.H
        t = i / max(self.n - 1, 1)
        e = ease(t) * 0.6 + t * 0.4                               # mostly steady drift, soft start and stop
        z = sp["zoom"][0] + (sp["zoom"][1] - sp["zoom"][0]) * e
        pan = sp.get("pan", [0, 0, 0, 0])
        px = (pan[0] + (pan[2] - pan[0]) * e) * W
        py = (pan[1] + (pan[3] - pan[1]) * e) * H
        fx, fy = sp.get("focus", [0.5, 0.5])
        cx, cy = fx * W, fy * H
        par = sp.get("parallax", 12)
        # the camera slides a little: near things shift more than far things (depth parallax)
        sx = par * (2 * e - 1) * sp.get("par_dir", [1, 0.25])[0]
        sy = par * (2 * e - 1) * sp.get("par_dir", [1, 0.25])[1]
        mx = (self.xx - cx) / z + cx + px
        my = (self.yy - cy) / z + cy + py
        for _ in range(2):                                        # backward warp: refine with the depth found there
            d = cv2.remap(self.dep, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE) - 0.5
            mx2 = (self.xx - cx) / z + cx + px - sx * d
            my2 = (self.yy - cy) / z + cy + py - sy * d
            mx, my = mx2, my2
        out = cv2.remap(self.img, mx, my, cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_REFLECT101).astype(np.float32)
        far = cv2.remap(self.far, mx, my, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        sec = i / self.fps
        # drifting sea mist: only over far areas, strongest in a band around the horizon
        m = sp.get("mist", 0.5)
        if m > 0:
            off = int(sec * 22) % W
            strip = np.roll(self.mist, off, axis=1)
            mist = cv2.resize(strip, (W, H), interpolation=cv2.INTER_LINEAR)
            a = (mist * np.clip(far * 1.3 - 0.35, 0, 1) * 0.22 * m)[..., None]
            out = out * (1 - a) + np.array([225, 232, 240], np.float32) * a
        # light motes: small soft warm specks drifting up in the wind
        mo = self.motes
        layer = np.zeros((H, W), np.float32)
        for k in range(len(mo["x"])):
            x = (mo["x"][k] + mo["vx"][k] * sec * mo["z"][k] * 2) % W
            y = (mo["y"][k] + mo["vy"][k] * sec * mo["z"][k] * 2) % H
            tw = 0.55 + 0.45 * np.sin(mo["ph"][k] + sec * 2.2)
            r = 1.2 + 2.6 * mo["z"][k]
            cv2.circle(layer, (int(x), int(y)), int(round(r)), float(0.5 * tw * mo["z"][k]), -1, cv2.LINE_AA)
        layer = cv2.GaussianBlur(layer, (0, 0), 1.6)
        out += layer[..., None] * np.array([150, 205, 255], np.float32) * sp.get("motes", 0.6)
        # the light "breathes" very slightly, like sun through moving cloud
        out *= 1.0 + 0.018 * np.sin(sec * 1.3 + 0.7)
        out *= self.vig
        return out


def render(plan_path, out_path):
    plan = json.load(open(plan_path))
    W, H, fps = plan["w"], plan["h"], plan["fps"]
    shots = [Shot(sp, W, H, fps, k) for k, sp in enumerate(plan["shots"])]
    only = plan.get("only_frames")                                # e.g. [0, 60] -> write PNGs instead of a video, for checks
    ff = None
    if not only:
        ff = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(fps),
                               "-i", "-", "-c:v", "libx264", "-crf", "15", "-preset", "slow", "-pix_fmt", "yuv420p", out_path], stdin=subprocess.PIPE)
    rng = np.random.default_rng(7)
    # timeline: each shot starts where the previous one ends minus its cross-dissolve
    starts, t0 = [], 0
    for k, sh in enumerate(shots):
        starts.append(t0)
        xf = int(round(sh.sp.get("xfade", 0) * fps)) if k + 1 < len(shots) else 0
        t0 += sh.n - xf
    total = starts[-1] + shots[-1].n
    for g in range(total):
        if only and g not in only:
            continue
        f = None
        acc_w = 0.0
        for k, sh in enumerate(shots):
            i = g - starts[k]
            if not 0 <= i < sh.n:
                continue
            if k + 1 < len(shots) and g >= starts[k + 1]:
                w = 1.0 - ease((g - starts[k + 1] + 1) / (starts[k] + sh.n - starts[k + 1] + 1))
            else:
                w = 1.0 - acc_w
            fr = sh.frame(i)
            f = fr * w if f is None else f + fr * w
            acc_w += w
        f += rng.normal(0, 2.2, (H, W, 1)).astype(np.float32)     # fine film grain
        f8 = np.clip(f, 0, 255).astype(np.uint8)
        if only:
            cv2.imwrite(f"{out_path}_{g:04d}.jpg", f8, [cv2.IMWRITE_JPEG_QUALITY, 92])
        else:
            ff.stdin.write(f8.tobytes())
    g = total
    if ff:
        ff.stdin.close()
        ff.wait()
    print("frames", g)


if __name__ == "__main__":
    if sys.argv[1] == "depth":
        make_depth(sys.argv[2], sys.argv[3])
    else:
        render(sys.argv[2], sys.argv[3])
