import sys,os,json,soundfile as sf,torch; sys.path.insert(0,'/tmp/v6'); from dlg6 import D
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f
from voxcpm import VoxCPM
R=json.load(open('/tmp/v6/refs.json')); m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False); sr=m.tts_model.sample_rate; only=[int(x) for x in sys.argv[3].split(',')] if len(sys.argv)>3 else range(99)
for k in range(int(sys.argv[1]),int(sys.argv[2])):
  for j,(w,t,f,e) in enumerate(D):
    p=f'/tmp/v6/vox/s_{j}_{k}.flac'
    if os.path.exists(p) or j not in only: continue
    torch.manual_seed(12000+k*100+j); a=m.generate(text=f'({f}){t}',reference_wav_path=R[e] if e else f'/tmp/v5/ref/ref_{w}.flac',cfg_value=2.0 if k%2==0 else 2.6,inference_timesteps=10,max_len=int(6.3*(3+len(t)/8))); sf.write(p,a,sr); print('TAKE',j,k,round(len(a)/sr,1),flush=True)
