import sys,os,time,soundfile as sf,torch,numpy as np; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); OUT=sys.argv[3]; os.makedirs(OUT,exist_ok=True); from dlg import D
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f   # newest torch dropped it
from voxcpm import VoxCPM
m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False); sr=m.tts_model.sample_rate; print('sr',sr,next(m.tts_model.parameters()).dtype,flush=True)
DES={'S':("A 20-year-old Indian man from Delhi, native Hindi speaker, soft emotional voice","मैंने बहुत कोशिश की थी, सच में। पर समझ नहीं आ रहा कि अब क्या करूँ।"),
'F':("A 58-year-old Indian father, native Hindi speaker, deep warm husky voice, calm film actor","सुनो, ज़िंदगी में घबराना नहीं चाहिए। सब ठीक हो जाएगा, मैं कहता हूँ ना।"),
'M':("A 50-year-old Indian mother, native Hindi speaker, warm caring voice, film actress","अरे बेटा, कब से आवाज़ दे रही हूँ, खाना ठंडा हो रहा है, जल्दी आ जाओ।"),
'B':("A 22-year-old cheerful Indian man, native Hindi speaker, bright energetic voice","अरे यार, टेंशन क्यों लेता है? चल, बाहर घूम कर आते हैं, मज़ा आएगा!")}
for w,(d,t) in DES.items():
    p=f'{OUT}/ref_{w}.flac'
    if not os.path.exists(p):
        torch.manual_seed(11); t0=time.time(); a=m.generate(text=f'({d}){t}',cfg_value=2.0,inference_timesteps=10); sf.write(p,a,sr); print(p,round(len(a)/sr,1),round(time.time()-t0),flush=True)
for k in range(int(sys.argv[1]),int(sys.argv[2])):
  for i,(w,t,f,_) in enumerate(D):
    p=f'{OUT}/{i}_{k}.flac'
    if os.path.exists(p): continue
    torch.manual_seed(300+k*10+i); t0=time.time(); a=m.generate(text=f'({f}){t}',reference_wav_path=f'{OUT}/ref_{w}.flac',cfg_value=2.0,inference_timesteps=10); sf.write(p,a,sr); print(p,round(len(a)/sr,1),round(time.time()-t0),flush=True)
