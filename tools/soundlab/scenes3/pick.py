import glob,os,json,re,difflib,sys; import numpy as np,soundfile as sf; from scipy.signal import resample_poly
sys.path[:0]=['/tmp/snd','/tmp/v3']; import pm; from dlg import D; from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4); nm=lambda s:re.sub(r'[^\u0900-\u097f]','',s).replace('़','').replace('ँ','ं'); out={}
Q={4}; REG={'S':(100,195),'F':(85,150),'M':(185,300),'B':(120,230)}
for e in sys.argv[1].split(','):
  for i,(w,t,_,_) in enumerate(D):
    c=[]
    for p in sorted(glob.glob(f'/tmp/v3/{e}/{i}_*.*')):
        a,sr=sf.read(p,dtype='float32'); a=a if a.ndim==1 else a.mean(1); g=np.gcd(sr,16000); x=np.r_[np.zeros(3200),resample_poly(a,16000//g,sr//g),np.zeros(8000)].astype(np.float32)
        seg,_=m.transcribe(x,language='hi',beam_size=2,word_timestamps=True,condition_on_previous_text=False); W=[q for z in seg for q in z.words]; f=pm.feats(a.astype(float),sr)
        if not W or not f: print('drop',p); continue
        h=''.join(q.word for q in W); r=difflib.SequenceMatcher(None,nm(h),nm(t)).ratio(); hh=int(.02*sr); en=np.array([np.sqrt(np.mean(a[j:j+hh]**2)) for j in range(0,len(a)-hh,hh)]); on=np.flatnonzero(en>.02*en.max())*.02
        we=W[-1].end-.2; b=on[on<=we+.5].max()+.09; st=max(0,on.min()-.04); tail=float((on>we+.6).sum()*.02)
        s=min(r,.97)*30+.7*min(f['sd'],6)-tail*2+(.3*np.clip(f['end'],-6,8) if i in Q else 0); lo,hi=REG[w]; s-=max(0,lo-f['med'],f['med']-hi)/8+max(0,len(nm(h))-len(nm(t)))*1.0; c.append((s,p,r,h,f,st,b))
    if not c: continue
    c.sort(key=lambda z:-z[0]); s,p,r,h,f,st,b=c[0]; out[f'{e}_{i}']=dict(p=p,a=float(st),b=float(b)); print(e,i,os.path.basename(p),round(r,2),{k:round(float(f[k]),1) for k in('med','sd','end')},round(b-st,1),h,flush=True)
json.dump(out,open(f'/tmp/v3/pick_{sys.argv[1]}.json','w'))
