import sys,os,time,soundfile as sf,torch; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from dlg4 import D
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f
from voxcpm import VoxCPM
REF,OUT=sys.argv[3],sys.argv[4]; m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False); sr=m.tts_model.sample_rate
for k in range(int(sys.argv[1]),int(sys.argv[2])):
  for j,(s,i,w,t,f) in enumerate(D):
    p=f'{OUT}/{s}_{i}_{k}.flac'
    if os.path.exists(p): continue
    torch.manual_seed(7000+k*100+j); t0=time.time()
    a=m.generate(text=f'({f}){t}',reference_wav_path=f'{REF}/ref_{w}.flac',cfg_value=2.0,inference_timesteps=10,max_len=int(6.3*(2.5+len(t)/9)))   # cap: some takes run on into gibberish
    sf.write(p,a,sr); print('TAKE',s,i,k,round(len(a)/sr,1),round(time.time()-t0),flush=True)
