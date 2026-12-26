"""Ramayan test scene mix: writes mix.wav + lines.json + words.json into the episode, ready for tools/capture.mjs."""
import sys,json,re; sys.path[:0]=['/tmp/snd','/tmp/v5']; import types,numpy as np,soundfile as sf; from dlg5 import D
EP=sys.argv[1]
src=open('/tmp/snd/mix.py').read().replace('range(6)','range(len(WORLDS[w]["pause"]))').replace("PICK=json.load(open('/tmp/snd/pick.json'))","").replace("from worlds import WORLDS","WORLDS={}").replace('cast.WHO[i]','WHO[i]').replace('/tmp/snd/master.wav',EP+'/data/mix.wav').replace('/tmp/snd/voice_only.wav','/tmp/v5/vo.wav').replace('/tmp/snd/timeline.json','/tmp/v5/timeline.json')
M=types.ModuleType('M'); M.__file__='/tmp/snd/mix.py'; exec(compile(src.replace("if __name__=='__main__': main()",""),'mix5','exec'),M.__dict__)
M.WHO=''.join(d[0] for d in D); M.VPAN={'N':0,'R':-.1,'T':-.2,'L':.22,'V':.15}; P=json.load(open('/tmp/v5/pick.json')); S='sa3_'; SR=M.SR; LEN={}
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
M.WORLDS['scene']=dict(lead=1.7,pause=[0,.45,.1,.35,.6,.5,.45,.45,1.7,.7,1.3,1.1,.7,.9],tail=3.4,gain=[0,1,1,1,-.5,0,.5,1.5,-1.5,-.5,0,1,-1,1],rev=(.3,.65,.05,.015,0),duck=6,bedduck=4,
 beds=[(S+'jungle_day_loop.ogg',-29,300,9000),('wind_mountain_loop.ogg',-32,150,6000)],
 sfx=[(S+'demon_roar.ogg',.15,-20,{'fo':1.2,'lp':5000,'pan':(.2,.2)}),('leaves_rustle.ogg','e0-.4',-22,{'pan':(-.5,.5)}),(S+'eagle_cry.ogg','s1+1.7',-24,{'pan':(.3,.9),'lp':6000}),
  (S+'anklet_bells.ogg','s2-.35',-25,{'pan':(-.4,-.1),'dur':.9}),(S+'heartbeat.ogg','s2',-20,{'dur':4,'hp':35,'fi':.3,'fo':1}),('cloth_rustle.ogg','s4-.35',-24,{'pan':(.3,.2)}),(S+'branch_snap.ogg','e5+.05',-20,{'pan':(.8,.8)}),
  (S+'heartbeat.ogg','s6',-18,{'dur':6,'hp':35,'fi':.3,'fo':.6}),(S+'boom_deep.ogg','e7+.05',-14,{'hp':30}),('footsteps_leaves.ogg','e8-.1',-20,{'pan':(.2,.9),'dur':2}),(S+'temple_bell.ogg','s9-.2',-26,{'pan':(.3,.3)}),
  (S+'night_loop.ogg','s10-.6',-27,{'fi':1.5,'fo':3,'hp':300}),('footsteps_gravel.ogg','e10-1.3',-19,{'pan':(.95,.3),'dur':2.2}),(S+'staff_tap.ogg','e10+.55',-17,{'pan':(.3,.3)}),
  (S+'riser_soft.ogg','s13-.3',-21,{'fi':.4}),(S+'thunder_crack.ogg','e13-.55',-13,{'hp':45,'fo':2}),(S+'taiko_hit.ogg','e13-.5',-13,{'hp':50}),(S+'demon_roar.ogg','e13+.35',-19,{'rate':.8,'fo':1.4})],
 music=[('cinematic_tense',.3,'e7+.15',10,-22,1.2,.35),('bansuri_calm','s8-.5','s10-.1',2,-21,1,1),('cinematic_tense','s10-.5','e13-.45',26,-22,1.5,.3),('cinematic_epic','e13-.5','end',34,-18,.1,2)],hush=[('e7+.3','s8-.4')])
M.main()
tl=json.load(open('/tmp/v5/timeline.json'))[0]; dur=sf.info(EP+'/data/mix.wav').duration; A=json.load(open('/tmp/v5/an.json')); LN=[];WD=[]
norm=lambda w:re.sub(r'[^\u0900-\u097F]+','',w)
for i,(who,t,_) in enumerate(D):
    s=tl['lines'][i][0]; e=s+LEN[i]; LN.append(dict(i=i,text=t,start=round(s,3),end=round(e,3))); tk=[w for w in t.split() if norm(w)]; p=P[f's_{i}']; W=[q for q in A[p['p']]['W'] if norm(q[0])][:len(tk)] if len([q for q in A[p['p']]['W'] if norm(q[0])])>=len(tk) else None
    if W and len(W)==len(tk): r=[(s+max(0,q[1]-p['a']),min(e,s+q[2]-p['a'])) for q in W]
    else:
        wt=[len(norm(w))+2+(5 if w[-1] in '।?!' and k<len(tk)-1 else 2 if w[-1]==',' else 0) for k,w in enumerate(tk)]; c=s; r=[]
        for w,x in zip(tk,wt): d=(e-s)*x/sum(wt); r.append((c,c+(e-s)*(len(norm(w))+1)/sum(wt))); c+=d
        print('spread',i)
    WD+=[dict(w=w,line=i,s=round(a,3),e=round(max(b,a+.08),3)) for w,(a,b) in zip(tk,r)]
json.dump(dict(duration=round(dur,3),voice='voxcpm2 drama',speed=1.0,lines=LN),open(EP+'/data/lines.json','w'),ensure_ascii=False,indent=1); json.dump(WD,open(EP+'/data/words.json','w'),ensure_ascii=False,indent=1)
