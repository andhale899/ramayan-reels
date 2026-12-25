import sys,glob,os,json,re,difflib; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); import cast
import soundfile as sf, numpy as np; from scipy.signal import resample_poly
from faster_whisper import WhisperModel
import librosa
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4)
me,n=int(sys.argv[1]),int(sys.argv[2])
nm=lambda s:re.sub(r'[^\u0900-\u097f]','',s).replace('़','').replace('ँ','ं')
idle=0
import time
while idle<3:
  did=0
  for p in sorted(glob.glob('/tmp/snd/z/*.wav')):
    o=p[:-4]+'.json'; w,i,k=os.path.basename(p)[:-4].split('_')
    if os.path.exists(o) or (int(k)*24+['street','village','storm','epic'].index(w)*6+int(i))%n!=me: continue
    time.sleep(.2); a,sr=sf.read(p,dtype='float32'); a16=resample_poly(a,160,441).astype(np.float32)
    seg,_=m.transcribe(a16,language='hi',beam_size=2,word_timestamps=True,condition_on_previous_text=False); seg=list(seg)
    h=' '.join(s.text for s in seg); W=[(x.word,round(x.start,2),round(x.end,2),round(x.probability,2)) for s in seg for x in s.words]
    r=difflib.SequenceMatcher(None,nm(h),nm(cast.T[int(i)])).ratio()
    f0,v,_=librosa.pyin(a16,fmin=60,fmax=500,sr=16000,frame_length=1024,hop_length=256); f=f0[v&~np.isnan(f0)]; st=12*np.log2(f/100)
    json.dump(dict(r=round(r,3),h=h,W=W,dur=len(a16)/16000,f0=float(np.median(f)),rng=float(np.percentile(st,95)-np.percentile(st,5)),lp=float(np.mean([s.avg_logprob for s in seg]))),open(o,'w'),ensure_ascii=False); did=1
  idle=0 if did else idle+1
  if not did: time.sleep(5)
