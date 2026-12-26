"""fm04 mix (Ravan's fear): python3 mix8.py episodes/fm04-ravan-fear-hi -> data/mix.wav, lines.json, words.json. Reads /tmp/v7/pick.json + an.json."""
import sys,json,re,types; from pathlib import Path; import numpy as np,soundfile as sf
H=Path(__file__).resolve().parent; SC=H.parent/'scenes'; sys.path[:0]=[str(H),str(SC),str(H.parent)]; from dlg8 import D
EP=str(Path(sys.argv[1]).resolve()); P=json.load(open('/tmp/v7/pick.json')); A=json.load(open('/tmp/v7/an.json'))
src=(SC/'mix.py').read_text().replace('range(6)','range(len(WORLDS[w]["pause"]))').replace("PICK=json.load(open('/tmp/snd/pick.json'))","").replace("from worlds import WORLDS","WORLDS={}").replace('cast.WHO[i]','WHO[i]').replace('/tmp/snd/master.wav',EP+'/data/mix.wav').replace('/tmp/snd/voice_only.wav','/tmp/v7/vo.wav').replace('/tmp/snd/timeline.json','/tmp/v7/timeline.json')
M=types.ModuleType('M'); M.__file__=str(SC/'mix.py'); exec(compile(src.replace("if __name__=='__main__': main()",""),'mix8','exec'),M.__dict__)
M.WHO=''.join(d[0] for d in D); M.VPAN={'N':0,'T':-.15,'V':.15}; S='sa3_'; SR=M.SR; LEN={}
norm=lambda w:re.sub(r'[^\u0900-\u097F]+','',w)
def voice(w,i):
    p=P[f's_{i}']; x,sr=sf.read(p['p']); x=x[int(p['a']*sr):int(p['b']*sr)]; g=np.gcd(sr,SR); x=M.signal.resample_poly(x,SR//g,sr//g); x=M.fade(x,.008,.06).astype(np.float32); lu=lambda a:M.met.integrated_loudness(np.r_[a,a,a].astype(np.float64)); LEN[i]=len(x)/SR
    eq=[M.HighpassFilter(70),M.PeakFilter(300,gain_db=-1,q=.9),M.PeakFilter(3400,gain_db=1.5,q=.8)]+([M.LowShelfFilter(180,gain_db=2)] if M.WHO[i] in 'NV' else [])
    x=M.Pedalboard(eq)(x,SR); x=x*M.db(-18-lu(x)); x=M.Pedalboard([M.Compressor(threshold_db=-16,ratio=2,attack_ms=15,release_ms=150)])(x,SR); return x*M.db(-18-lu(x))
M.voice=voice
def spread(i):     # word times inside the clip: heard times when the count matches, else spread by word length
    t=D[i][1]; p=P[f's_{i}']; e=p['b']-p['a']; tk=[w for w in t.split() if norm(w)]; W=[q for q in A[p['p']]['W'] if norm(q[0])]
    if len(W)>=len(tk) and all(norm(a)[:1]==norm(b[0])[:1] for a,b in zip(tk,W)): return [(w,max(0,q[1]-p['a']),min(e,q[2]-p['a'])) for w,q in zip(tk,W)]
    # align on the heard pauses: match each script word to the closest heard position
    chars=[(c,q[1]+(q[2]-q[1])*k/max(1,len(norm(q[0])))-p['a']) for q in W for k,c in enumerate(norm(q[0]))]; import difflib
    a=''.join(norm(w) for w in tk); b=''.join(c for c,_ in chars); mp={}
    for x,y,n in difflib.SequenceMatcher(None,a,b,autojunk=False).get_matching_blocks():
        for k in range(n): mp[x+k]=chars[y+k][1]
    pos=0; st=[]
    for w in tk: ks=[mp[k]-(k-pos)*.05 for k in range(pos,pos+len(norm(w))) if k in mp]; st.append(ks[0] if ks else None); pos+=len(norm(w))
    st[0]=0 if st[0] is None else max(0,st[0]); k=len(st)
    for j in range(1,k):
        if st[j] is None: nx=next((q for q in range(j,k) if st[q] is not None),None); hi=st[nx] if nx else e; st[j]=st[j-1]+(hi-st[j-1])/((nx or k)-j+1)
        st[j]=max(st[j],st[j-1]+.06)
    print('aligned',i); return [(w,s,min(e,(st[j+1] if j+1<k else e))) for j,(w,s) in enumerate(zip(tk,st))]
WT=[spread(i) for i in range(len(D))]
def at(word,i,o=0): x=next(s for w,s,_ in WT[i] if norm(w).startswith(norm(word))); return f's{i}+{x+o:.3f}'
_load=M.load
def load(p,mono=True): a=_load(p,mono); return np.concatenate([a]*4) if mono and any(k in str(p) for k in ('wind_mountain','night_loop')) else a
M.load=load; WIND='wind_mountain_loop.ogg'
# SOUND PLAN: each sound belongs to one moment. No birds, no bed under the whole film.
M.WORLDS['scene']=dict(lead=.35,pause=[0,.45,.45,.55,.6,.5,.65,.95,.6,1.0,.75],tail=2.6,gain=[0,0,0,-.5,-.5,.5,.5,0,-.5,-.5,0],rev=(.3,.65,.05,.015,0),duck=6.5,bedduck=0,beds=[],
 sfx=[
  # hook: the blow that beat the gods, their crowns fall; then his hand stops and only his heart is heard
  (S+'boom_deep.ogg',0,-13,{'hp':30}),(S+'taiko_hit.ogg',.02,-15,{'hp':50}),(S+'jewels_spill.ogg',.45,-23,{'dur':1.5,'fo':.7}),(S+'heartbeat.ogg',at('पर',0,.1),-18,{'dur':3,'hp':35,'fo':.6}),
  # the garden at night: crickets, and they stop when Ravan steps in
  (S+'night_loop.ogg','s1-.3',-30,{'dur':3,'fi':.5,'fo':.3,'hp':400}),('footsteps_gravel.ogg','s1+.1',-23,{'pan':(.8,.4),'dur':1.3}),
  # carried off: air rushing past; then each gift lands
  (S+'whoosh_air.ogg','s2-.25',-18,{}),(WIND,'s2-.1',-26,{'dur':2.4,'fi':.2,'fo':.6,'hp':150}),('jewel_clink.ogg',at('सोना',2),-19,{'pan':(-.4,-.4)}),(S+'boom_deep.ogg',at('महल',2),-23,{'hp':45}),(S+'jewels_spill.ogg',at('ताज',2),-21,{'pan':(.4,.4),'dur':1}),
  # the blade of grass: only a small rustle, everything else is still
  ('leaves_rustle.ogg',at('तिनका',3,-.1),-24,{'dur':.8,'pan':(-.1,.1)}),
  # Ram is coming: one far conch
  (S+'conch.ogg',at('राम',4,.1),-27,{'lp':3500,'fo':1.2,'dur':2.4}),
  # rage, then the foot that stops
  (S+'demon_roar.ogg','s5-.25',-23,{'rate':.8,'fo':.8,'dur':1.8}),(S+'taiko_hit.ogg',at('फिर',5,.32),-15,{'hp':45}),('leaves_rustle.ogg',at('फिर',5,.3),-25,{'dur':.6}),
  (S+'boom_deep.ogg',at('बस',6,.02),-18,{'hp':35}),
  # the secret: a door closes, a cup, his heart
  (S+'shimmer.ogg','s7',-28,{'fo':1}),(S+'door_creak.ogg',at('वजह',7,-.1),-28,{'dur':1.3,'fo':.4,'pan':(.6,.6)}),(S+'heartbeat.ogg','s8-.2',-20,{'dur':5,'hp':35,'fi':.4,'fo':.6}),
  (S+'thunder_crack.ogg',at('सौ',8),-17,{'hp':45,'fo':1.6}),(S+'tea_glasses.ogg','e8+.1',-26,{'dur':.7}),
  # last question: his laugh turns into a low drum; one bell closes
  (S+'taiko_hit.ogg','s10-.12',-17,{'hp':45}),(S+'temple_bell.ogg','e10+.15',-24,{'fo':1.8})],
 music=[('cinematic_epic',0,at('पर',0),34,-20,.05,.35),('cinematic_tense',at('पर',0,.3),'s2-.1',10,-25,1,.5),('cinematic_tense','s2-.1','s3-.15',22,-22,.3,.4),('bansuri_calm','s3+.1','e4+.3',2,-22,.8,.6),('cinematic_tense','s5-.2','s7-.2',26,-21,.2,.5),('cinematic_tense',at('वजह',7),at('सौ',8),10,-24,1.2,.2),('bansuri_calm','s9-.5','s10-.1',18,-20,.8,.4),('cinematic_epic','s10-.1','end',34,-20,.1,1.8)],hush=[])
M.main()
tl=json.load(open('/tmp/v7/timeline.json'))[0]; dur=sf.info(EP+'/data/mix.wav').duration; LN=[];WD=[]
for i,(who,t,*_) in enumerate(D):
    s=tl['lines'][i][0]; LN.append(dict(i=i,text=t,start=round(s,3),end=round(s+LEN[i],3))); WD+=[dict(w=w,line=i,s=round(s+a,3),e=round(s+max(b,a+.08),3)) for w,a,b in WT[i]]
json.dump(dict(duration=round(dur,3),voice='voxcpm2 drama',speed=1.0,lines=LN),open(EP+'/data/lines.json','w'),ensure_ascii=False,indent=1); json.dump(WD,open(EP+'/data/words.json','w'),ensure_ascii=False,indent=1)
