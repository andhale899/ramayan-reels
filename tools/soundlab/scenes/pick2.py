"""1) rank takes by acting (melody fits the line, movement, loudness swing)  2) Whisper only on the best ones, best first, until one is word-correct."""
import glob,os,json,re,difflib,sys; import numpy as np, soundfile as sf; from scipy.signal import resample_poly
import pm,cast2; from faster_whisper import WhisperModel
REG={'Y':(110,260),'O':(80,200),'W':(190,350),'F':(110,270)}
nm=lambda s:re.sub(r'[^\u0900-\u097f]','',s).replace('़','').replace('ँ','ं')
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=2); out={}; mean={}
def sc(f,k,who):
    lo,hi=REG[who]; s=.9*min(f['sd'],6.5)+.12*min(f['dyn'],22)-max(0,lo-f['med'],f['med']-hi)/12
    return s+{'rise':.55*np.clip(f['end'],-6,8),'lift':.2*np.clip(f['end'],-8,4),'call':0,'fall':-.25*np.clip(f['end'],-8,4)}[k]
for w in sys.argv[1].split(','):
  for i,(who,text,kind) in enumerate(cast2.PH):
    c=[]
    for p in glob.glob(f'/tmp/snd/z2/{w}_{i}_*.wav'):
        x,sr=sf.read(p); f=pm.feats(x,sr)
        if f: c.append((sc(f,kind,who),p,f))
    c.sort(key=lambda q:-q[0]); best=None
    for s,p,f in c[:7]:
        a,sr=sf.read(p,dtype='float32'); a16=resample_poly(a,160,441).astype(np.float32); a16=np.r_[np.zeros(3200,np.float32),a16,np.zeros(8000,np.float32)]
        seg,_=m.transcribe(a16,language='hi',beam_size=2,word_timestamps=True,condition_on_previous_text=False); W=[q for z in seg for q in z.words]
        if not W: continue
        h=''.join(q.word for q in W); r=difflib.SequenceMatcher(None,nm(h),nm(text)).ratio()
        hh=int(.02*sr); e=np.array([np.sqrt(np.mean(a[j:j+hh]**2)) for j in range(0,len(a)-hh,hh)]); on=np.flatnonzero(e>.03*e.max())*.02
        we,ws=W[-1].end-.2,W[0].start-.2; b=on[on<=we+.35].max()+.09; st=max(0,on[on>=ws-.45].min()-.04); tail=float((on>we+.4).sum()*.02)
        q=s-(0 if r>=.92 else (.92-r)*40)-tail*3
        if best is None or q>best[0]: best=(q,p,r,h,f,st,b)
        if r>=.95 and tail<.05: break
    q,p,r,h,f,st,b=best; out[f'{w}_{i}']=dict(p=p,a=float(st),b=float(b),kind=kind,r=round(r,2)); print(w,i,who,kind,os.path.basename(p),'r',round(r,2),{k:round(float(f[k]),1) for k in('med','sd','end','dyn')},h,flush=True)
  json.dump(out,open(f'pick2_{sys.argv[1].replace(",","-")}.json','w'))
