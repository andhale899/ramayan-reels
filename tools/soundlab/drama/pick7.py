"""Version 3 pick: clear words first, then pitch close to a natural target (between flat and shouted), low vocal effort, same character."""
import glob,os,json,re,difflib,sys; import numpy as np,soundfile as sf; from scipy.signal import resample_poly
sys.path[:0]=['/tmp/snd','/tmp/v6']; import pm; from feel import feel; from faster_whisper import WhisperModel; sys.path.insert(0,'/tmp/v7'); from dlg7 import D
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4); nm=lambda s:re.sub(r'[^\u0900-\u097f]','',s).replace('़','').replace('ँ','ं').replace('।','')
TGT={0:122,1:180,2:235,3:240,6:228,7:232,8:135,9:140,10:120,13:128}; BAD=1.15
A={};P={}
for i,(w,t,_,_e) in D.items():
    c=[]
    for p in sorted(glob.glob(f'/tmp/v7/vox/s_{i}_*.flac')):
        a,sr=sf.read(p,dtype='float32'); x=np.r_[np.zeros(3200),resample_poly(a,16000,sr),np.zeros(8000)].astype(np.float32)
        W=[(q.word,q.start-.2,q.end-.2) for z in m.transcribe(x,language='hi',beam_size=2,word_timestamps=True,condition_on_previous_text=False)[0] for q in z.words]
        if not W: continue
        h=int(.02*sr); en=np.array([float(np.sqrt(np.mean(a[j:j+h]**2))) for j in range(0,len(a)-h,h)]); n=max(range(1,len(W)+1),key=lambda n:difflib.SequenceMatcher(None,nm(''.join(q[0] for q in W[:n])),nm(t)).ratio()); hd=''.join(q[0] for q in W[:n]); r=difflib.SequenceMatcher(None,nm(hd),nm(t)).ratio(); extra=len(W)-n
        on=np.flatnonzero(en>.02*en.max())*.02; st=max(0,on.min()-.04); we=W[n-1][2]; b=min(on[on<=we+.6].max()+.1,W[n][1] if extra else 99)
        q=feel(p,w,st,b); A[p]=dict(W=W); sc=r*45-abs(q['med']/TGT[i]-1)*40+min(q['sd'],4)*1-max(0,q['eff']+13)*.7-extra*6-60*max(0,.70-q['like'])
        c.append((sc,dict(p=p,a=float(st),b=float(b)),r,q,extra,hd))
    c.sort(key=lambda z:-z[0]); print(f'\n{i} {w} {t}')
    for z in c: print('  ',os.path.basename(z[1]['p'])[:-5],round(z[0],1),round(z[2],2),{k:round(v,2) for k,v in z[3].items()},round(z[1]['b']-z[1]['a'],1),'extra',z[4],z[5])
    P[f's_{i}']=c[0][1]
json.dump(P,open('/tmp/v7/pick.json','w')); json.dump(A,open('/tmp/v7/an.json','w'))
