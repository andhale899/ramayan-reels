import json,re,difflib,cast2,shape,pm,soundfile as sf,numpy as np,glob
from faster_whisper import WhisperModel; from scipy.signal import resample_poly
P={}
for f in sorted(glob.glob('pick2_*.json')): P.update(json.load(open(f)))
for w in ['street','village','storm','epic']:
  r=[]
  for j,(who,_,k) in enumerate(cast2.PH):
    p=P[f'{w}_{j}']; x,sr=sf.read(p['p']); x=x[int(p['a']*sr):int(p['b']*sr)]; y,a=shape.shape(x,sr,k,who); f=pm.feats(y,sr); r.append(f"{k}:{f['end']:+.0f}/{f['sd']:.1f}")
  print(w,' '.join(r),flush=True)
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=3)
a,sr=sf.read('master.wav',dtype='float32'); a=resample_poly(a.mean(1),1,3).astype(np.float32)
for t in json.load(open('timeline.json')):
  for i in range(6):
    s,e=t['lines'][i]; seg,_=m.transcribe(np.r_[a[int((s-.3)*16000):int((e+.3)*16000)],np.zeros(6000,np.float32)],language='hi',beam_size=2,condition_on_previous_text=False); print(t['world'],i,' '.join(q.text for q in seg),flush=True)
