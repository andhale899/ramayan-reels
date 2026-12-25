import json,glob,os,re,numpy as np,soundfile as sf
F={'Y':(105,215),'O':(75,150),'W':(185,310),'F':(105,235)}; WHO='YOWYFO'; pick={}
for w in ['street','village','storm','epic']:
  for i in range(6):
    c=[]
    for k in range(9):
      p=f'/tmp/snd/z/{w}_{i}_{k}'
      if not os.path.exists(p+'.json'): continue
      d=json.load(open(p+'.json')); a,sr=sf.read(p+'.wav'); h=int(.02*sr); e=np.array([np.sqrt(np.mean(a[j:j+h]**2)) for j in range(0,len(a)-h,h)]); on=np.flatnonzero(e>.03*e.max())*.02
      ws,we=d['W'][0][1],d['W'][-1][2]; b=on[on<=we+.35].max()+.08; s=max(0,on[on>=ws-.5].min()-.04)
      tail=float((on>we+.4).sum()*.02); lo,hi=F[WHO[i]]; off=max(0,lo-d['f0'],d['f0']-hi)/20
      sc=min(d['r'],.97)*30+d['lp']*4+.25*min(d['rng'],18)-.5*max(0,d['rng']-20)-off*2-tail*2
      c.append((sc,k,round(d['r'],2),round(d['f0']),round(d['rng'],1),round(b-s,2),round(tail,2),s,b,d['h']))
    c.sort(reverse=True); x=c[0]; pick[f'{w}_{i}']=dict(k=x[1],a=x[7],b=x[8]); print(w,i,WHO[i],len(c),x[1:7],x[9],'| next',c[1][1:5] if len(c)>1 else '')
json.dump(pick,open('/tmp/snd/pick.json','w'))
