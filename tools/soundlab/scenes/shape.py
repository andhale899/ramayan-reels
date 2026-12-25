"""Direct the melody of one phrase: widen it, then make the ending do what the line means (Praat PSOLA; the voice stays the same)."""
import numpy as np, parselmouth; from parselmouth.praat import call; import pm
RANGE={'Y':(88,400),'O':(68,310),'W':(150,500),'F':(85,400)}
END={'rise':7.0,'lift':1.0,'call':0.0,'fall':-5.0}    # wanted height of the last syllable against the phrase median, semitones
def shape(x,sr,kind,who,wide=1.2,maxadd=6.0):
    t,f,s=pm.f0(x,sr); v=f>0
    if v.sum()<15: return x,0
    tt,st=t[v],12*np.log2(f[v]/100); med=np.median(st); ok=abs(st-med)<11; tt,st=tt[ok],st[ok]
    end=np.percentile(st[tt>tt[-1]-.16],80)-med; new=med+(st-med)*wide
    want=END[kind]; have=end*wide; add=np.clip(want-have,-3.5 if kind=='fall' else 0,maxadd) if kind in('rise','lift') else np.clip(want-have,-3.5,0) if kind=='fall' else 0
    D=.42 if kind=='rise' else .5; r=np.clip((tt-(tt[-1]-D))/D,0,1); new=new+add*r**1.3
    if kind in('lift','call'):      # lift the natural peak of the phrase a little more
        p=tt[np.argmax(np.convolve(st,np.ones(5)/5,'same'))]; new=new+2.0*np.exp(-((tt-p)/.16)**2)
    lo,hi=[12*np.log2(q/100) for q in RANGE[who]]; new=np.clip(new,lo,hi)
    m=call(s,'To Manipulation',.01,65,520); T=call('Create PitchTier','p',0,s.duration)
    for a,b in zip(tt,new): call(T,'Add point',float(a),float(100*2**(b/12)))
    call([T,m],'Replace pitch tier'); y=call(m,'Get resynthesis (overlap-add)').values[0]
    y=y[:len(x)] if len(y)>=len(x) else np.pad(y,(0,len(x)-len(y))); return y,float(add)
