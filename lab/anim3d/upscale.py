"""2x upscale with Real-ESRGAN on CPU (about 20 s per 576x1024 picture).
  uv pip install spandrel torch opencv-python-headless; weights: RealESRGAN_x2plus.pth from the xinntao/Real-ESRGAN v0.2.1 release
  python lab/anim3d/upscale.py x2.pth in1.jpg out1.png [in2.jpg out2.png ...]
"""
import sys, torch, numpy as np, cv2, time
from spandrel import ModelLoader
m = ModelLoader().load_from_file(sys.argv[1]).eval()
for src, dst in zip(sys.argv[2::2], sys.argv[3::2]):
    t = time.time()
    im = cv2.cvtColor(cv2.imread(src), cv2.COLOR_BGR2RGB)
    x = torch.from_numpy(im).permute(2, 0, 1)[None].float() / 255
    with torch.no_grad():
        y = m(x)
    out = (y[0].permute(1, 2, 0).clamp(0, 1).numpy() * 255).round().astype(np.uint8)
    cv2.imwrite(dst, cv2.cvtColor(out, cv2.COLOR_RGB2BGR))
    print(dst, out.shape, round(time.time() - t), "s")
