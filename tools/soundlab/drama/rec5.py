import sys,os,time,soundfile as sf,torch; sys.path.insert(0,'/tmp/v5'); from dlg5 import D
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f
from voxcpm import VoxCPM
m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False); sr=m.tts_model.sample_rate
for k in range(int(sys.argv[1]),int(sys.argv[2])):
  for j,(w,t,f) in enumerate(D):
    p=f'/tmp/v5/vox/s_{j}_{k}.flac'
    if os.path.exists(p): continue
    torch.manual_seed(9000+k*100+j); a=m.generate(text=f'({f}){t}',reference_wav_path=f'/tmp/v5/ref/ref_{w}.flac',cfg_value=2.0,inference_timesteps=10,max_len=int(6.3*(3+len(t)/8.5))); sf.write(p,a,sr); print('TAKE',j,k,round(len(a)/sr,1),flush=True)
