"""One dialogue, one background, several voice tools: numbered casting video for Pankaj."""
import sys,json; sys.path.insert(0,'/tmp/snd')
import re,types,numpy as np,soundfile as sf
src=open('/tmp/snd/mix.py').read().replace('range(6)','range(7)').replace("PICK=json.load(open('/tmp/snd/pick.json'))","").replace("from worlds import WORLDS","WORLDS={}").replace('/tmp/snd/master.wav','/tmp/v3/master.wav').replace('/tmp/snd/voice_only.wav','/tmp/v3/vo.wav').replace('/tmp/snd/timeline.json','/tmp/v3/timeline.json')
M=types.ModuleType('M'); M.__file__='/tmp/snd/mix.py'; exec(compile(src.replace("if __name__=='__main__': main()",""),'mix3','exec'),M.__dict__)
M.cast.WHO='SFMFSBM'; M.VPAN={'S':-.22,'F':.2,'M':.0,'B':-.1}; P=json.load(open('/tmp/v3/pick.json')); LV=[-1,0,-1,0,-1,1.5,.5]
def voice(e,i):
    p=P[f'{e}_{i}']; x,sr=sf.read(p['p']); x=x[int(p['a']*sr):int(p['b']*sr)]; g=np.gcd(sr,M.SR); x=M.signal.resample_poly(x,M.SR//g,sr//g); x=M.fade(x,.008,.05).astype(np.float32)
    x=M.Pedalboard([M.HighpassFilter(75),M.PeakFilter(300,gain_db=-1,q=.9),M.PeakFilter(3400,gain_db=1.5,q=.8)])(x,M.SR); lu=lambda a:M.met.integrated_loudness(np.r_[a,a,a].astype(np.float64)); x=x*M.db(-18-lu(x))
    x=M.Pedalboard([M.Compressor(threshold_db=-16,ratio=2,attack_ms=15,release_ms=150)])(x,M.SR); return x*M.db(-18-lu(x)+LV[i])
M.voice=voice; S='sa3_'
for e in sys.argv[1].split(','):
    M.WORLDS[e]=dict(lead=1.8,pause=[0,.55,.45,.7,.6,.3,.55],tail=1.8,gain=[0]*7,rev=(.2,.65,.045,.012,0),duck=7,bedduck=3,
     beds=[('birds_forest_loop.ogg',-29,400,11000),('stream_water_loop.ogg',-35,300,9000)],
     sfx=[(S+'cow_bells.ogg','e0-.1',-29,{'pan':(.9,.3),'fi':.4,'fo':1}),(S+'tea_glasses.ogg','e2+.1',-25,{'pan':(.4,.4)}),('footsteps_leaves.ogg','e4-.3',-27,{'pan':(-.8,-.3),'dur':1.4})],
     music=[('bansuri_calm',.4,'end',2,-24,1.2,1.4)])
M.main()
