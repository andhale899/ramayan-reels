"""Version 4 mix: four scenes, one story. Reuses /tmp/snd/mix.py (tools/soundlab/scenes/mix.py)."""
import sys,json; sys.path[:0]=['/tmp/snd','/tmp/v4']; import types,numpy as np,soundfile as sf; from dlg4 import SCENES
src=open('/tmp/snd/mix.py').read().replace('range(6)','range(len(WORLDS[w]["pause"]))').replace("PICK=json.load(open('/tmp/snd/pick.json'))","").replace("from worlds import WORLDS","WORLDS={}").replace('cast.WHO[i]','WHO[w][i]').replace('/tmp/snd/master.wav','/tmp/v4/master.wav').replace('/tmp/snd/voice_only.wav','/tmp/v4/vo.wav').replace('/tmp/snd/timeline.json','/tmp/v4/timeline.json')
M=types.ModuleType('M'); M.__file__='/tmp/snd/mix.py'; exec(compile(src.replace("if __name__=='__main__': main()",""),'mix4','exec'),M.__dict__)
M.WHO={k:''.join(x[0] for x in v) for k,v in SCENES.items()}; M.VPAN={'S':-.22,'F':.2,'M':.02,'B':-.08}; P=json.load(open('/tmp/v4/pick.json')); S='sa3_'
def voice(w,i):
    p=P[f'{w}_{i}']; x,sr=sf.read(p['p']); x=x[int(p['a']*sr):int(p['b']*sr)]; g=np.gcd(sr,M.SR); x=M.signal.resample_poly(x,M.SR//g,sr//g); x=M.fade(x,.008,.06).astype(np.float32); lu=lambda a:M.met.integrated_loudness(np.r_[a,a,a].astype(np.float64))
    x=M.Pedalboard([M.HighpassFilter(75),M.PeakFilter(300,gain_db=-1,q=.9),M.PeakFilter(3400,gain_db=1.5,q=.8)])(x,M.SR); x=x*M.db(-18-lu(x)); x=M.Pedalboard([M.Compressor(threshold_db=-16,ratio=2,attack_ms=15,release_ms=150)])(x,M.SR)
    if (w,i)==('storm',4): x=M.Pedalboard([M.LowpassFilter(1900),M.Reverb(room_size=.35,damping=.7,wet_level=.18,dry_level=.8)])(np.pad(x,(0,int(.4*M.SR))),M.SR)   # father, outside the closed door
    return x*M.db(-18-lu(x))
M.voice=voice
M.WORLDS.update({
'street':dict(lead=2.0,pause=[0,.25,.3,.45,.45],tail=1.9,gain=[1,1,0,-.5,.5],rev=(.12,.7,.05,.012,.03),duck=7,bedduck=4,beds=[(S+'india_street_loop.ogg',-24,120,11000)],
 sfx=[(S+'car_horns.ogg',.35,-17,{'pan':(-.8,-.2)}),('footsteps_gravel.ogg',.5,-24,{'pan':(-.7,.1),'dur':1.6,'rate':1.25}),(S+'rickshaw_pass.ogg','e1-.3',-25,{'pan':(-1,1),'fi':.8,'fo':1.2}),(S+'bicycle_bell.ogg','e2+.05',-22,{'pan':(-.6,-.2)}),(S+'scooter_horn.ogg','e4+.15',-20,{'pan':(.4,.9)}),(S+'car_horns.ogg','e4+.7',-22,{'pan':(.3,1),'rate':.93,'lp':6000})],
 music=[('sitar_calm','s3-.4','end',4,-24,1.2,1.2)]),
'home':dict(lead=2.1,pause=[0,.6,.5,.4,.7],tail=1.9,gain=[0,-1,0,.5,.5],rev=(.22,.65,.05,.015,0),duck=6,bedduck=3,beds=[('birds_forest_loop.ogg',-27,400,11000),('stream_water_loop.ogg',-34,300,9000)],
 sfx=[(S+'cow_bells.ogg',.3,-24,{'pan':(.9,.4),'fo':1}),(S+'door_creak.ogg',.9,-24,{'pan':(-.8,-.5)}),(S+'tea_glasses.ogg','e2+.1',-22,{'pan':(.45,.45)}),(S+'tea_pour.ogg','e3+.0',-23,{'pan':(.4,.4),'dur':2.2})],
 music=[('bansuri_calm',.8,'end',2,-22,1.5,1.4)]),
'storm':dict(lead=2.2,pause=[0,.4,.3,.12,1.3,.6],tail=2.2,gain=[.5,-1.5,1,1.5,-1,.5],rev=(.32,.75,.09,.008,0),duck=6,bedduck=4,beds=[(S+'rain_roof_loop.ogg',-26,200,7000)],
 sfx=[(S+'thunder_crack.ogg',.3,-13,{'pan':(-.3,.4),'hp':60,'fo':2}),(S+'thunder_crack.ogg','e1+.0',-22,{'pan':(.6,.2),'hp':80,'lp':2500,'rate':.85,'fo':2}),(S+'thunder_crack.ogg','e3+.1',-15,{'pan':(.3,-.4),'hp':60,'fo':2}),(S+'staff_tap.ogg','s4-.55',-17,{'pan':(.6,.6)}),(S+'door_creak.ogg','e4+.05',-20,{'pan':(.6,.5)})],
 music=[('cinematic_tense',.8,'e3+.3',10,-24,1.2,.8),('piano_calm','s5-.3','end',0,-22,.9,1.6)],hush=[('e3+.2','s4')]),
'joy':dict(lead=1.8,pause=[0,.2,.3,.35,.6,.6],tail=3.6,gain=[1,0,1.5,.5,-.5,.5],rev=(.2,.6,.05,.015,0),duck=6.5,bedduck=4,beds=[('birds_forest_loop.ogg',-27,400,11000)],
 sfx=[(S+'rooster.ogg',.25,-23,{'pan':(-.7,-.7),'lp':7000}),('footsteps_gravel.ogg',.8,-23,{'pan':(-.9,-.2),'dur':1.2,'rate':1.3}),(S+'army_cheer.ogg','e2-.15',-21,{'fi':.3,'fo':1.2}),(S+'temple_bell.ogg','e3+.05',-22,{'pan':(.4,.4)}),(S+'anklet_bells.ogg','e5+.3',-24,{'pan':(-.4,.4)}),(S+'army_cheer.ogg','e5+.5',-21,{'fi':.6,'fo':1.4}),(S+'temple_bell.ogg','e5+.6',-23,{'pan':(-.3,-.3)})],
 music=[('santoor_calm','s0+.3','s4-.1',4,-24,1,.8),('bansuri_calm','s4-.4','end',2,-20,1.2,2)])})
if __name__=='__main__': M.main()
