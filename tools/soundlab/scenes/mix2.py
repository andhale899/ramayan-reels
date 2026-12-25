"""Version 2: same worlds, 12 separately acted phrases. Reuses mix.py (chain, beds, effects, music, master)."""
import json,glob,numpy as np,soundfile as sf,mix as M,cast,cast2,shape,worlds
P={}
for f in sorted(glob.glob('/tmp/snd/pick2_*.json')): P.update(json.load(open(f)))
# turn -> phrases; gap before each later phrase of the turn
TURN=[(0,1),(2,3,4),(5,6,7),(8,),(9,10),(11,)]; GAP={1:.45,3:.4,4:.35,6:.3,7:.35,10:.22}
GMUL={'storm':1.5,'village':1.15,'epic':1.0,'street':.9}
LVL={0:1.5,1:-2,2:1.5,3:0,4:-1,5:.5,6:-1,7:2,8:0,9:1,10:2.5,11:1.5}     # real loudness contrast between phrases, dB
_chain=M.voice
def chain(a):   # same studio chain as v1 but on raw samples, normalised per phrase
    from pedalboard import Pedalboard,HighpassFilter,LowShelfFilter,PeakFilter,HighShelfFilter,Compressor
    a=Pedalboard([HighpassFilter(80),HighpassFilter(70),LowShelfFilter(170,gain_db=-1.5),PeakFilter(320,gain_db=-1.5,q=.9),PeakFilter(3400,gain_db=2,q=.8),HighShelfFilter(10000,gain_db=1.5)])(a.astype(np.float32),M.SR)
    lu=lambda x:M.met.integrated_loudness(np.r_[x,x,x].astype(np.float64)[:max(len(x)*3,M.SR)])
    a=a*M.db(-18-lu(a)); a=M.deess(a.astype(np.float64),M.SR,thresh_db=-26,ratio=3).astype(np.float32)
    a=Pedalboard([Compressor(threshold_db=-16,ratio=2,attack_ms=15,release_ms=150)])(a,M.SR); return a*M.db(-18-lu(a))
SEG={}
def voice(w,t):
    out=[];k=0;seg=[]
    for j in TURN[t]:
        p=P[f'{w}_{j}']; x,sr=sf.read(p['p']); x=x[int(p['a']*sr):int(p['b']*sr)]; who,_,kind=cast2.PH[j]
        if j!=0 and kind=='call': pass
        y,add=shape.shape(x,sr,kind,who); y=M.signal.resample_poly(y,160,147); y=chain(M.fade(y,.008,.05))*M.db(LVL[j])
        if j in GAP: g=int(GAP[j]*GMUL[w]*M.SR); out.append(np.zeros(g)); k+=g
        seg.append((j,k/M.SR,(k+len(y))/M.SR)); out.append(y); k+=len(y)
    SEG[f'{w}_{t}']=seg; return np.concatenate(out).astype(np.float32)
M.voice=voice
if __name__=='__main__':
    M.main(); t=json.load(open('/tmp/snd/timeline.json'))
    for w in t: w['ph']=[(j,round(w['lines'][i][0]+a,3),round(w['lines'][i][0]+b,3)) for i in range(6) for j,a,b in SEG[f"{w['world']}_{i}"]]
    json.dump(t,open('/tmp/snd/timeline.json','w'))
