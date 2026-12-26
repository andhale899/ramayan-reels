"""Ramayan test scene mix: writes mix.wav + lines.json + words.json into the episode, ready for tools/capture.mjs."""
import sys,json,re; sys.path[:0]=['/tmp/snd','/tmp/v6']; import types,numpy as np,soundfile as sf; from dlg6 import D
EP=sys.argv[1]
src=open('/tmp/snd/mix.py').read().replace('range(6)','range(len(WORLDS[w]["pause"]))').replace("PICK=json.load(open('/tmp/snd/pick.json'))","").replace("from worlds import WORLDS","WORLDS={}").replace('cast.WHO[i]','WHO[i]').replace('/tmp/snd/master.wav',EP+'/data/mix.wav').replace('/tmp/snd/voice_only.wav','/tmp/v6/vo.wav').replace('/tmp/snd/timeline.json','/tmp/v6/timeline.json')
M=types.ModuleType('M'); M.__file__='/tmp/snd/mix.py'; exec(compile(src.replace("if __name__=='__main__': main()",""),'mix6','exec'),M.__dict__)
M.WHO=''.join(d[0] for d in D); M.VPAN={'N':0,'R':-.1,'T':-.2,'L':.22,'V':.15}; P=json.load(open('/tmp/v6/pick.json')); S='sa3_'; SR=M.SR; LEN={}
def voice(w,i):
    p=P[f's_{i}']; x,sr=sf.read(p['p']); x=x[int(p['a']*sr):int(p['b']*sr)]; g=np.gcd(sr,SR); x=M.signal.resample_poly(x,SR//g,sr//g); x=M.fade(x,.008,.06).astype(np.float32); lu=lambda a:M.met.integrated_loudness(np.r_[a,a,a].astype(np.float64)); LEN[i]=len(x)/SR
    who=M.WHO[i]; eq=[M.HighpassFilter(70),M.PeakFilter(300,gain_db=-1,q=.9),M.PeakFilter(3400,gain_db=1.5,q=.8)]+([M.LowShelfFilter(180,gain_db=2)] if who in 'NV' else [])
    x=M.Pedalboard(eq)(x,SR); x=x*M.db(-18-lu(x)); x=M.Pedalboard([M.Compressor(threshold_db=-16,ratio=2,attack_ms=15,release_ms=150)])(x,SR); x=x*M.db(-18-lu(x))
    if who=='R':      # the cry comes from far away and echoes through the forest
        y=np.zeros(len(x)+int(2.2*SR),np.float32); f=M.Pedalboard([M.HighpassFilter(180),M.LowpassFilter(4200)])(x,SR)
        for d,g in ((0,.9),(.42,.42),(.86,.24),(1.35,.13)): k=int(d*SR); y[k:k+len(f)]+=f*g
        x=M.Pedalboard([M.Reverb(room_size=.85,damping=.4,wet_level=.35,dry_level=.8)])(y,SR); x=M.fade(x,0,.8)
    return x
M.voice=voice
# SOUND PLAN: every sound has a story reason; no birdsong bed (this is a dying forest, a quarrel, then a silent night).
_load=M.load
def load(p,mono=True):      # time-limited background: loop files are repeated so a bed can last as long as its moment
    a=_load(p,mono); return np.concatenate([a]*4) if mono and any(k in str(p) for k in ('wind_mountain','night_loop')) else a
M.load=load
WIND='wind_mountain_loop.ogg'
M.WORLDS['scene']=dict(lead=1.9,pause=[0,.55,.05,.3,.8,.45,.45,.35,2.0,1.0,1.4,1.0,.9,1.0],tail=3.4,gain=[-1,2,1.5,2.5,-1,0,1.5,3,-2,.5,-1,.5,-2,2],rev=(.3,.65,.05,.015,0),duck=6.5,bedduck=0,beds=[],
 sfx=[
  # forest, the demon dies: hollow wind, his last groan, his body falls into the leaves
  (WIND,0,-30,{'dur':14,'fi':1,'fo':3,'hp':120,'lp':3500}),(S+'demon_roar.ogg',.2,-19,{'fo':1.2,'lp':4000,'rate':.85}),('leaves_rustle.ogg','e0-.3',-22,{'pan':(-.3,.3)}),
  # the stolen cry: one startled bird far away, once
  (S+'eagle_cry.ogg','s1+2.4',-30,{'pan':(.4,.95),'lp':4500}),
  # hut: Sita runs out (anklets), her heart races
  (S+'anklet_bells.ogg','s2-.3',-25,{'pan':(-.5,-.1),'dur':.9}),(S+'heartbeat.ogg','s2',-20,{'dur':5,'hp':35,'fi':.3,'fo':1.2}),
  # Lakshman is calm: everything goes still. His warning: a twig snaps in the trees
  (S+'branch_snap.ogg','e5-.05',-21,{'pan':(.85,.85)}),
  # the quarrel: wind rises with her anger, the blow of the last word, then nothing
  (WIND,'s6-.4',-27,{'dur':7,'fi':2.5,'fo':.5,'hp':120,'lp':4500}),(S+'heartbeat.ogg','s6',-19,{'dur':6,'hp':35,'fi':.5,'fo':.5}),(S+'boom_deep.ogg','e7+.05',-14,{'hp':30}),
  # he leaves: his steps go away through dry leaves
  ('footsteps_leaves.ogg','e8+.05',-21,{'pan':(.1,.9),'dur':1.6,'fo':.8}),
  # night: crickets, and they stop the moment a stranger steps close
  (S+'night_loop.ogg','s10-1.1',-29,{'dur':5.2,'fi':1.2,'fo':.25,'hp':400}),('footsteps_gravel.ogg','e10-1.2',-20,{'pan':(.95,.4),'dur':2}),(S+'staff_tap.ogg','e10+.6',-17,{'pan':(.35,.35)}),
  # alone with him: only her heart
  (S+'heartbeat.ogg','e11+.1',-20,{'dur':3.6,'hp':35,'fi':.3,'fo':.5}),
  # the truth: thunder, drum, his roar
  (S+'riser_soft.ogg','s13+.2',-23,{'fi':.4}),(S+'thunder_crack.ogg','e13-.08',-13,{'hp':45,'fo':2}),(S+'taiko_hit.ogg','e13-.05',-13,{'hp':50}),(S+'demon_roar.ogg','e13+.6',-19,{'rate':.8,'fo':1.4})],
 music=[('cinematic_tense','s1+1.5','e3+.6',10,-23,1.5,1),('cinematic_tense','s5-.2','e7+.15',22,-22,1.2,.3),('bansuri_calm','s8-.6','s10-.4',2,-21,1,1.2),('cinematic_tense','s11-.4','e13-.1',26,-23,1.5,.3),('cinematic_epic','e13-.1','end',34,-18,.1,2)],hush=[])
M.main()
tl=json.load(open('/tmp/v6/timeline.json'))[0]; dur=sf.info(EP+'/data/mix.wav').duration; A=json.load(open('/tmp/v6/an.json')); LN=[];WD=[]
norm=lambda w:re.sub(r'[^\u0900-\u097F]+','',w)
for i,(who,t,*_) in enumerate(D):
    s=tl['lines'][i][0]; e=s+LEN[i]; LN.append(dict(i=i,text=t,start=round(s,3),end=round(e,3))); tk=[w for w in t.split() if norm(w)]; p=P[f's_{i}']; W=[q for q in A[p['p']]['W'] if norm(q[0])][:len(tk)] if len([q for q in A[p['p']]['W'] if norm(q[0])])>=len(tk) else None
    if W and len(W)==len(tk): r=[(s+max(0,q[1]-p['a']),min(e,s+q[2]-p['a'])) for q in W]
    else:
        wt=[len(norm(w))+2+(5 if w[-1] in '।?!' and k<len(tk)-1 else 2 if w[-1]==',' else 0) for k,w in enumerate(tk)]; c=s; r=[]
        for w,x in zip(tk,wt): d=(e-s)*x/sum(wt); r.append((c,c+(e-s)*(len(norm(w))+1)/sum(wt))); c+=d
        print('spread',i)
    WD+=[dict(w=w,line=i,s=round(a,3),e=round(max(b,a+.08),3)) for w,(a,b) in zip(tk,r)]
json.dump(dict(duration=round(dur,3),voice='voxcpm2 drama',speed=1.0,lines=LN),open(EP+'/data/lines.json','w'),ensure_ascii=False,indent=1); json.dump(WD,open(EP+'/data/words.json','w'),ensure_ascii=False,indent=1)
