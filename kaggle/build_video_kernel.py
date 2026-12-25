"""Build the Kaggle kernel folder for one render-to-real shot.

  python kaggle/build_video_kernel.py <shot-id> <kaggle-username>  ->  build/kernel/{video_job.py, kernel-metadata.json}

A shot lives in lab/anim3d/shots/<shot-id>/ (clay.mp4 = the plain 3D clip, shot.json = prompt, size, runs, optional key.jpg = realistic first frame).
Both are inlined (base64) into the kernel source, like the audio job.
"""
import argparse, base64, json
from pathlib import Path

R = Path(__file__).resolve().parents[1]
ap = argparse.ArgumentParser(); ap.add_argument('shot'); ap.add_argument('user')
a = ap.parse_args()
S = R / 'lab/anim3d/shots' / a.shot
b64 = lambda p: base64.b64encode(Path(p).read_bytes()).decode()
shot = json.loads((S / 'shot.json').read_text())
if 'stills' in shot:   # stills job: shot.json lists the pictures to make; "inline" names small reference jpgs to carry along
    inline = {k: b64(S / f) for k, f in shot.get('inline', {}).items()}
    src = ((R / 'kaggle/stills_job.py').read_text().replace('__SHOT_B64__', b64(S / 'shot.json'))
           .replace('__INLINE_B64__', base64.b64encode(json.dumps(inline).encode()).decode()))
else:
    src = ((R / 'kaggle/video_job.py').read_text().replace('__SHOT_B64__', b64(S / 'shot.json')).replace('__CLAY_B64__', b64(S / 'clay.mp4'))
           .replace('__KEY_B64__', b64(S / 'key.jpg') if (S / 'key.jpg').exists() else ''))
out = R / 'build/kernel'; out.mkdir(parents=True, exist_ok=True)
(out / 'video_job.py').write_text(src)
slug = 'ramayan-video-' + a.shot.lower().replace('_', '-')
(out / 'kernel-metadata.json').write_text(json.dumps({
    'id': f'{a.user}/{slug}', 'title': slug, 'code_file': 'video_job.py', 'language': 'python', 'kernel_type': 'script',
    'is_private': True, 'enable_gpu': True, 'machine_shape': 'NvidiaTeslaT4', 'enable_internet': True, 'dataset_sources': [], 'competition_sources': [], 'kernel_sources': [],
}, indent=1))
print(f'{a.user}/{slug}')
