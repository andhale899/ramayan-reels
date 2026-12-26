"""Pick a take per line: words right, no extra words, lively pitch, rising questions, character's own range."""
import glob,os,json,re,difflib,sys; import numpy as np,soundfile as sf; from scipy.signal import resample_poly
sys.path[:0]=['/tmp/snd','/tmp/v6']; sys.path.insert(0,'/tmp/v6'); import pm; from feel import feel; from dlg6 import D; from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4); nm=lambda s:re.sub(r'[^\u0900-\u097f]','',s).replace('़','').replace('ँ','ं').replace('।','')
BASE=dict(N=154,R=119,T=198,L=136,V=99); C='/tmp/v6/an.json'; A=json.load(open(C)) if os.path.exists(C) else {}
for i,(w,t,_,_e) in enumerate(D):
    s='s'
    c=[]
    for p in sorted(glob.glob(f'/tmp/v6/vox/{s}_{i}_*.flac')):
        if p not in A:
            a,sr=sf.read(p,dtype='float32'); x=np.r_[np.zeros(3200),resample_poly(a,16000,sr),np.zeros(8000)].astype(np.float32)
            W=[(q.word,q.start-.2,q.end-.2) for z in m.transcribe(x,language='hi',beam_size=2,word_timestamps=True,condition_on_previous_text=False)[0] for q in z.words]; f=pm.feats(a.astype(float),sr)
            h=int(.02*sr); en=[float(np.sqrt(np.mean(a[j:j+h]**2))) for j in range(0,len(a)-h,h)]; A[p]=dict(W=W,f={k:float(f[k]) for k in('med','sd','end')} if f else None,en=en)
        z=A[p]; W,f,en=z['W'],z['f'],np.array(z['en'])
        if not W or not f: continue
        n=max(range(1,len(W)+1),key=lambda n:difflib.SequenceMatcher(None,nm(''.join(q[0] for q in W[:n])),nm(t)).ratio()); hd=''.join(q[0] for q in W[:n]); r=difflib.SequenceMatcher(None,nm(hd),nm(t)).ratio(); extra=len(W)-n
        on=np.flatnonzero(en>.02*en.max())*.02; st=max(0,on.min()-.04); we=W[n-1][2]
        if extra:    # speech runs on: end at the quietest moment before the extra word
            k0,k1=int((we-.1)/.02),max(int((we-.1)/.02)+3,int((W[n][1]+.05)/.02)); q=k0+int(np.argmin(en[k0:k1])); b=q*.02+.02; dip=float(en[q]/en.max())
        else: b=on[on<=we+.6].max()+.1; dip=0
        if 'fe' not in z: z['fe']=feel(p,w,st,b)
        q=z['fe']; LOUD={1,2,3,6,7}; act=(max(-22,q['eff'])*1.0+(q['med']/BASE[w]-1)*12 if i in LOUD else 0)+1.0*min(q['sd'],6)   # acting: effort and height for shouted lines, movement for all
        sc=r*45+act-(extra>0)*(3+40*max(0,dip-.02))+(.3*np.clip(f['end'],-6,8) if t.endswith('?') else 0)-60*max(0,.70-q['like']); f={'med':q['med'],'sd':q['sd'],'end':f['end'],'eff':q['eff'],'like':q['like']}
        c.append((sc,dict(p=p,a=float(st),b=float(b)),r,f,extra,round(dip,3),hd))
    c.sort(key=lambda z:-z[0]); print(f'\n{s} {i} {w} {t}')
    for z in c: print('  ',os.path.basename(z[1]['p'])[:-5],round(z[0],1),round(z[2],2),{k:round(v,2) for k,v in z[3].items()},round(z[1]['b']-z[1]['a'],1),'extra',z[4],z[5],z[6])
    if c: A.setdefault('pick',{})[f'{s}_{i}']=c[0][1]
json.dump(A,open(C,'w')); json.dump(A['pick'],open('/tmp/v6/pick.json','w'))
