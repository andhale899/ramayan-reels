import sys,time,json,base64,os; from pathlib import Path
import numpy as np, torch, soundfile as sf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import cast
from zonos3.reference.lm import Zonos3LM
from zonos3.reference.synth import ReferenceAssets, synthesize
from zonos3.utils import release
Z3=Path('/tmp/zonos'); dev=torch.device('cpu')
lm=Zonos3LM.load(release.RELEASE_LM,device=dev,dtype=torch.float32)
A=ReferenceAssets.load(steer_bundle=str(Z3/'assets/steering/studio_bundle_mect60k_x10.json'),accent_adapters=None,laci_heads={}); A.grow(lm)
if release.RELEASE_TEXT_ROWS:
    from zonos3.models.text_extra import TextExtraRows
    lm.append_text_rows(TextExtraRows.load(release.RELEASE_TEXT_ROWS))
R={k:base64.b64encode(Path(v).read_bytes()).decode() for k,v in cast.REF.items()}
os.makedirs('/tmp/snd/z',exist_ok=True)
for k in range(int(sys.argv[2]),int(sys.argv[3])):
  for w,i in [(w,i) for w in sys.argv[1].split(',') for i in range(6)]:
    p=f'/tmp/snd/z/{w}_{i}_{k}.wav'
    if os.path.exists(p): continue
    who,text,ctrl=cast.line(w,i); t0=time.time()
    r=synthesize(lm,{'text':text,'language':'hi','speaker_audio_base64':R[who],'speaker_mode':'embedding','seed':4100+17*k+i,'controls':ctrl},assets=A,device=dev,dtype=torch.float32)
    x=np.asarray(r.pcm,dtype=np.float32); x=x/32768 if np.abs(x).max()>2 else x
    sf.write(p,x,44100); print(p,f'{len(x)/44100:.1f}s in {time.time()-t0:.0f}s',flush=True)
