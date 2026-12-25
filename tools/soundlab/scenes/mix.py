import sys,json,subprocess; from pathlib import Path
import numpy as np, soundfile as sf; from scipy import signal; from scipy.ndimage import uniform_filter1d, minimum_filter1d
from pedalboard import Pedalboard,HighpassFilter,LowpassFilter,PeakFilter,HighShelfFilter,LowShelfFilter,Compressor,Reverb,Limiter
import pyloudnorm as pyln
sys.path.insert(0,str(Path(__file__).parent)); sys.path.insert(0,str(Path(__file__).resolve().parents[1]))
import cast; from studio import deess
SR=48000; R=Path(__file__).resolve().parents[3]; FX=R/'assets/sfx'; MU=R/'episodes/ep02-ravan-boon/data'
db=lambda x:10**(x/20); met=pyln.Meter(SR,block_size=.4)
def load(p,mono=True):
    raw=subprocess.run(['ffmpeg','-v','error','-i',str(p),'-ac','1' if mono else '2','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout
    a=np.frombuffer(raw,np.float32).copy(); return a if mono else a.reshape(-1,2)
def rmsn(a,t=-20):           # level by the loud part of the sound
    e=np.sqrt(uniform_filter1d(a.astype(np.float64)**2,int(.05*SR))+1e-12); return a*db(t)/np.percentile(e,95)
def pan(a,p0,p1=None):
    p=np.linspace(p0,p0 if p1 is None else p1,len(a)); th=(p+1)*np.pi/4; return np.stack([a*np.cos(th),a*np.sin(th)],1)*1.2
def fade(a,i,o):
    i,o=int(i*SR),int(o*SR); a=a.copy(); g=np.ones(len(a)); 
    if i: g[:i]=np.sin(np.linspace(0,np.pi/2,i))
    if o: g[-o:]*=np.cos(np.linspace(0,np.pi/2,o))
    return a*(g[:,None] if a.ndim>1 else g)
def loop(a,n,off):
    x=int(1.0*SR); L=len(a)-x; b=a[:L].copy(); t=np.linspace(0,np.pi/2,x); b[:x]=a[:x]*np.sin(t)+a[L:]*np.cos(t)
    return np.take(b,(np.arange(n)+int(off*SR))%L)
def bed(name,n,lvl,hp=150,lp=12000):   # mono loop -> wide stereo (two far apart points of the loop)
    a=rmsn(load(FX/name),lvl); a=np.stack([loop(a,n,0),loop(a,n,len(a)/SR*.47)],1).astype(np.float32)
    return Pedalboard([HighpassFilter(hp),LowpassFilter(lp)])(a.T,SR).T
VPAN={'Y':-.28,'O':.25,'W':.05,'F':-.12}
PICK=json.load(open('/tmp/snd/pick.json'))
def voice(w,i):
    p=PICK[f'{w}_{i}']; a=load(f'/tmp/snd/z/{w}_{i}_{p["k"]}.wav'); a=a[int(p['a']*SR):int(p['b']*SR)]; a=fade(a,.01,.06)
    pre=[HighpassFilter(80),HighpassFilter(70),LowShelfFilter(170,gain_db=-2.5 if cast.WHO[i] in 'YO' else -.5),PeakFilter(320,gain_db=-1.5,q=.9),PeakFilter(3400,gain_db=2,q=.8),HighShelfFilter(10000,gain_db=1.5)]
    a=Pedalboard(pre)(a.astype(np.float32),SR); a=a*db(-18-met.integrated_loudness(np.r_[a,a].astype(np.float64)))
    a=deess(a.astype(np.float64),SR,thresh_db=-26,ratio=3).astype(np.float32)
    a=Pedalboard([Compressor(threshold_db=-20,ratio=2.5,attack_ms=12,release_ms=140)])(a,SR)
    return a*db(-18-met.integrated_loudness(np.r_[a,a].astype(np.float64)))
# world: rev = (room, damp, wet), pauses before each line, gain per line
from worlds import WORLDS
def render(w):
    W=WORLDS[w]; vs=[voice(w,i) for i in range(6)]; t=W['lead']; st=[]
    for i,v in enumerate(vs):
        t+=W['pause'][i]; st.append(t); t+=len(v)/SR
    end=t; n=int((end+W['tail'])*SR); dry=np.zeros((n,2)); mono=np.zeros(n)
    for i,(v,s) in enumerate(zip(vs,st)):
        v=v*db(W['gain'][i]); k=int(s*SR); dry[k:k+len(v)]+=pan(v,VPAN[cast.WHO[i]]); mono[k:k+len(v)]+=np.abs(v)>1e-3
    room,damp,wet,predelay,echo=W['rev']; x=dry.astype(np.float32)
    x2=np.pad(x,((int(predelay*SR),0),(0,0)))[:n]
    wetv=Pedalboard([HighpassFilter(220),LowpassFilter(6500),Reverb(room_size=room,damping=damp,wet_level=1,dry_level=0,width=1)])(x2.T,SR).T*wet
    if echo:
        for d,g in ((.31,echo),(.62,echo*.45)): wetv[int(d*SR):]+=x[:-int(d*SR)][:, ::-1]*g
    vo=dry+wetv
    act=np.zeros(n)
    for v,s in zip(vs,st): act[max(0,int((s-.18)*SR)):int((s*SR)+len(v)+.12*SR)]=1
    q=int(.02*SR); env=signal.filtfilt(*signal.butter(1,1.6/(SR/2)),act).clip(0,1)
    T={'s%d'%i:s for i,s in enumerate(st)}; T.update({'e%d'%i:s+len(v)/SR for i,(s,v) in enumerate(zip(st,vs))}); T['end']=n/SR
    at=lambda e:eval(e,{},T) if isinstance(e,str) else e
    amb=sum(bed(f,n,l,*r) for f,l,*r in W['beds'])*db(-W.get('bedduck',4)*env)[:,None]
    fx=np.zeros((n,2))
    for f,tm,l,*o in W['sfx']:
        if not (FX/f).exists(): print("missing",f); continue
        o=o[0] if o else {}; a=load(FX/f); a=a[int(o.get('ss',0)*SR):]; 
        if 'dur' in o: a=a[:int(o['dur']*SR)]
        if 'rate' in o: a=signal.resample(a,int(len(a)/o['rate']))
        a=rmsn(a,l); a=Pedalboard([HighpassFilter(o.get('hp',110)),LowpassFilter(o.get('lp',12000))])(a.astype(np.float32),SR); a=fade(a,o.get('fi',.01),min(o.get('fo',.4),len(a)/SR*.6))
        s=pan(a,*o.get('pan',(0,))); k=int(at(tm)*SR); 
        if k<0 or k>=n: print('skip',f); continue
        s=s[:n-k]; fx[k:k+len(s)]+=s
    if W.get('fxrev'): fx=fx+Pedalboard([Reverb(room_size=.8,damping=.4,wet_level=1,dry_level=0)])(fx.T.astype(np.float32),SR).T*W['fxrev']
    mu=np.zeros((n,2))
    for f,a0,a1,off,l,fi,fo in W['music']:
        a0,a1=at(a0),at(a1); m=load(MU/f'music_{f}.mp3',False); m=m[int(off*SR):int((off+a1-a0)*SR)]; m=m*db(l-met.integrated_loudness(m.astype(np.float64)))
        m=Pedalboard([HighpassFilter(45),PeakFilter(2800,gain_db=-3,q=.7)])(m.T.astype(np.float32),SR).T; m=fade(m,fi,fo); k=int(a0*SR); m=m[:n-k]; mu[k:k+len(m)]+=m
    mu*=db(-W['duck']*env)[:,None]
    for a,b in W.get('hush',[]):    # breath of near silence before the key line
        g=np.ones(n); g[int(at(a)*SR):int(at(b)*SR)]=db(-14); mu*=uniform_filter1d(g,int(.25*SR))[:,None]
    g=np.ones(n)[:,None]
    st_={'vo':vo,'amb':amb,'fx':fx,'mu':mu}
    vi=act>0; lv=lambda s:20*np.log10(np.sqrt(np.mean(s[vi]**2))+1e-9)
    print(w,f'{n/SR:.1f}s',{k:round(lv(s),1) for k,s in st_.items()},'gap music',round(20*np.log10(np.sqrt(np.mean(mu[~vi]**2))+1e-9),1),flush=True)
    return fade(vo+amb+fx+mu,.5,.7),st,[s+len(v)/SR for s,v in zip(st,vs)],st_
def main():
    out=np.zeros((0,2)); tl=[]; X=int(.55*SR); V=np.zeros((0,2))
    for w in WORLDS:
        a,s,e,stm=render(w); b=stm['vo']; o=max(0,len(out)-X)
        z=np.zeros((o+len(a),2)); z[:len(out)]+=out; z[o:]+=a; out=z
        z=np.zeros((o+len(a),2)); z[:len(V)]+=V; z[o:]+=b; V=z
        tl.append(dict(world=w,start=o/SR,lines=[(round(o/SR+x,3),round(o/SR+y,3)) for x,y in zip(s,e)]))
    m=out*db(-14-pyln.Meter(SR).integrated_loudness(out))
    m=Pedalboard([Compressor(threshold_db=-12,ratio=1.6,attack_ms=30,release_ms=250)])(m.T.astype(np.float32),SR).T
    for _ in range(3):
        m=m*db(-14-pyln.Meter(SR).integrated_loudness(m.astype(np.float64)))
        u=signal.resample_poly(m,4,1,axis=0); pk=np.abs(u).max(1).reshape(-1,4).max(1); need=np.minimum(1,db(-1.3)/np.maximum(pk,1e-9)); k=int(.006*SR)|1
        gr=uniform_filter1d(minimum_filter1d(need,2*k+1),k); m=m*gr[:,None]
    tp=20*np.log10(np.abs(signal.resample_poly(m,4,1,axis=0)).max()); print('master LUFS',round(pyln.Meter(SR).integrated_loudness(m.astype(np.float64)),2),'TP',round(tp,2),'len',round(len(m)/SR,2),'max limiting dB',round(20*np.log10(gr.min()),1))
    for t in tl:
        a=m[int(t['start']*SR):int((t['start']+28)*SR)]; print(t['world'],'LUFS',round(pyln.Meter(SR).integrated_loudness(a.astype(np.float64)),1))
    sf.write('/tmp/snd/master.wav',m,SR,subtype='PCM_24'); sf.write('/tmp/snd/voice_only.wav',V*.6,SR); json.dump(tl,open('/tmp/snd/timeline.json','w'))
if __name__=='__main__': main()
