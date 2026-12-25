S='sa3_'
# sfx: (file, time expr, level dB, options)   s0..s5 / e0..e5 = start / end of each spoken line
WORLDS={
'street':dict(lead=2.1,pause=[0,.35,.4,.5,.25,.6],tail=2.1,gain=[0,0,0,0,1,0],rev=(.12,.7,.05,.012,.03),duck=7,bedduck=4,
 beds=[(S+'india_street_loop.ogg',-27,120,11000)],
 sfx=[(S+'car_horns.ogg',.35,-21,{'pan':(-.8,-.2)}),(S+'tea_pour.ogg',.9,-24,{'pan':(.45,.45),'dur':2.6}),(S+'rickshaw_pass.ogg','e0-.4',-29,{'pan':(-1,1),'fi':.8,'fo':1.2}),
  (S+'tea_glasses.ogg','e1+.05',-25,{'pan':(.5,.5)}),(S+'scooter_horn.ogg','e2+.1',-25,{'pan':(.7,.9)}),(S+'bicycle_bell.ogg','e4+.1',-25,{'pan':(-.6,-.2)}),(S+'car_horns.ogg','e5+.5',-25,{'pan':(.3,1),'rate':.93,'lp':6000})],
 music=[('sitar_calm','s2-.2','end',4,-24,1.5,1.2)]),
'village':dict(lead=2.1,pause=[0,.5,.45,.55,.35,.7],tail=2.0,gain=[-.5,0,0,-.5,0,0],rev=(.25,.6,.05,.02,0),duck=6,bedduck=3,
 beds=[('birds_forest_loop.ogg',-29,400,12000),('stream_water_loop.ogg',-35,300,9000)],
 sfx=[(S+'rooster.ogg',.5,-27,{'pan':(-.7,-.7),'lp':7000}),(S+'cow_bells.ogg','e0-.2',-30,{'pan':(.9,.3),'fi':.4,'fo':1}),('leaves_rustle.ogg','e2+.05',-30,{'pan':(-.5,.4)}),
  ('footsteps_leaves.ogg','e3-.2',-29,{'pan':(-.8,-.3),'dur':1.6}),(S+'cart_wheel.ogg','e4+.1',-30,{'pan':(-.6,.6),'fi':.3,'fo':.8})],
 music=[('bansuri_calm',.6,'end',2,-23,1.5,1.4)]),
'storm':dict(lead=2.3,pause=[0,.5,.5,.75,.35,.9],tail=2.2,gain=[-1,-.5,-.5,-1,0,-1],rev=(.32,.75,.10,.008,0),duck=6,bedduck=3,
 beds=[(S+'rain_roof_loop.ogg',-30,200,7000)],
 sfx=[(S+'thunder_crack.ogg',.3,-17,{'pan':(-.3,.4),'hp':60,'fo':2}),(S+'door_creak.ogg',1.2,-27,{'pan':(-.8,-.6)}),(S+'thunder_crack.ogg','e2+.0',-27,{'pan':(.6,.2),'hp':80,'lp':2500,'rate':.85,'fo':2}),
  ('footsteps_gravel.ogg','e3-.1',-32,{'pan':(-.9,-.3),'dur':1.4,'lp':4000}),(S+'thunder_crack.ogg','e5+.15',-20,{'pan':(.3,-.4),'hp':60,'fo':2})],
 music=[('piano_calm',1.2,'end',0,-23,1.5,1.6)],hush=[('s5-.85','s5+.1')]),
'epic':dict(lead=2.4,pause=[0,.45,.45,.5,.3,.9],tail=3.3,gain=[0,0,0,0,1,.5],rev=(.72,.45,.13,.03,.05),duck=6.5,bedduck=4,fxrev=.12,
 beds=[(S+'crowd_loop.ogg',-33,200,6000),('wind_mountain_loop.ogg',-37,200,8000)],
 sfx=[(S+'conch.ogg',.3,-20,{'pan':(-.2,.1),'fo':1.2}),(S+'horses_chariot.ogg','e0-.3',-30,{'pan':(-1,1),'fi':.4,'fo':1}),(S+'sword_draw.ogg','e3+.05',-25,{'pan':(-.3,-.1)}),
  (S+'army_cheer.ogg','e4-.1',-25,{'pan':(-.1,.2),'fi':.2,'fo':.7,'dur':1.3}),(S+'taiko_hit.ogg','e5+.12',-19,{'hp':70}),(S+'army_cheer.ogg','e5+.35',-22,{'fi':.3,'fo':1}),(S+'temple_bell.ogg','e5+.15',-26,{'pan':(.3,.3)})],
 music=[('cinematic_calm',1.4,'e3+.4',8,-23,1.5,.8),('cinematic_epic','e3-.3','end',34,-19,.8,1.6)],hush=[('s5-.8','s5+.1')]),
}

for k,v in WORLDS.items():
    v['beds']=[(b[0],b[1]+3,*b[2:]) for b in v['beds']]
    v['sfx']=[(f,t,l+4,*o) for f,t,l,*o in v['sfx']]
