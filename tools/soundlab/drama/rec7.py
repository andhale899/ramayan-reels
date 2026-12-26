import os,sys,torch,soundfile as sf; sys.path.insert(0,'/tmp/v7'); from dlg7 import D,R
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f
from voxcpm import VoxCPM
m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False); sr=m.tts_model.sample_rate
def go(p,t,f,ref,seed):
    if os.path.exists(p): return
    torch.manual_seed(seed); a=m.generate(text=f'({f}){t}',reference_wav_path=ref,cfg_value=2.0,inference_timesteps=10,max_len=int(6.3*(3+len(t)/8))); sf.write(p,a,sr); print(p,round(len(a)/sr,1),flush=True)
for j,(n,(w,f,t)) in enumerate(R.items()): go(f'/tmp/v7/emo/{n}.flac',t,f,f'/tmp/v5/ref/ref_{w}.flac',700+j)
for k in range(4):
    for j,(w,t,f,e) in D.items(): go(f'/tmp/v7/vox/s_{j}_{k}.flac',t.replace('!','।'),f,f'/tmp/v7/emo/{e}.flac' if k%2==0 else f'/tmp/v5/ref/ref_{w}.flac',21000+k*100+j)
