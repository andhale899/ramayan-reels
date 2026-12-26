"""fm04 pick: clear words, pitch near the character's natural target, low vocal effort. Prints what was heard for every take."""
import glob,os,json,re,difflib,sys; from pathlib import Path; import numpy as np,soundfile as sf; from scipy.signal import resample_poly,welch
H=Path(__file__).resolve().parent; sys.path[:0]=[str(H),str(H.parent/'scenes')]; import pm; from dlg8 import D; from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4); nm=lambda s:re.sub(r'[^\u0900-\u097f]','',s).replace('़','').replace('ँ','ं').replace('।','')
TGT={'N':122,'T':225,'V':100}; A={}; P={}
for i,(w,t,*_) in enumerate(D):
    c=[]
    for p in sorted(glob.glob(f'/tmp/v7/vox/s_{i}_*.flac')):
        a,sr=sf.read(p,dtype='float32'); x=np.r_[np.zeros(3200),resample_poly(a,16000,sr),np.zeros(8000)].astype(np.float32)
        W=[(q.word,q.start-.2,q.end-.2) for z in m.transcribe(x,language='hi',beam_size=2,word_timestamps=True,condition_on_previous_text=False)[0] for q in z.words]
        if not W: continue
        h=int(.02*sr); en=np.array([float(np.sqrt(np.mean(a[j:j+h]**2))) for j in range(0,len(a)-h,h)]); sim=lambda s:difflib.SequenceMatcher(None,nm(s),nm(t)).ratio(); n=max(range(1,len(W)+1),key=lambda n:sim(''.join(q[0] for q in W[:n]))); hd=''.join(q[0] for q in W[:n]); r=sim(hd); extra=len(W)-n
        on=np.flatnonzero(en>.02*en.max())*.02; st=max(0,on.min()-.04); b=min(on[on<=W[n-1][2]+.6].max()+.1,W[n][1] if extra else 99); y=a[int(st*sr):int(b*sr)]; f=pm.feats(y.astype(float),sr)
        if not f: continue
        F,X=welch(y,sr,nperseg=4096); eff=10*np.log10(X[(F>1000)&(F<5000)].sum()/X[(F>60)&(F<1000)].sum())
        A[p]=dict(W=W); sc=r*60-abs(f['med']/TGT[w]-1)*35+min(f['sd'],4)-max(0,eff+13)*.7-extra*6; c.append((sc,dict(p=p,a=float(st),b=float(b)),r,round(float(f['med'])),round(float(f['sd']),1),round(float(eff),1),extra,hd))
    c.sort(key=lambda z:-z[0]); print(f'\n{i} {w} {t}')
    for z in c: print('  ',os.path.basename(z[1]['p'])[:-5],round(z[0],1),'match',round(z[2],2),'pitch',z[3],'move',z[4],'effort',z[5],round(z[1]['b']-z[1]['a'],1),'s extra',z[6],z[7])
    P[f's_{i}']=c[0][1]
json.dump(P,open('/tmp/v7/pick.json','w')); json.dump(A,open('/tmp/v7/an.json','w'))
