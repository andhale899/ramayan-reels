import json,re,difflib,cast,numpy as np,subprocess
from faster_whisper import WhisperModel
m=WhisperModel('large-v3-turbo',device='cpu',compute_type='int8',cpu_threads=4)
raw=subprocess.run(['ffmpeg','-v','error','-i','out.mp4','-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout; a=np.frombuffer(raw,np.float32)
nm=lambda s:re.sub(r'[^\u0900-\u097f]','',s).replace('़','').replace('ँ','ं')
for w in json.load(open('timeline.json')):
    s,e=w['lines'][0][0]-.5,w['lines'][-1][1]+.5
    seg,_=m.transcribe(a[int(s*16000):int(e*16000)],language='hi',beam_size=2,condition_on_previous_text=False); h=' '.join(x.text for x in seg)
    print(w['world'],round(difflib.SequenceMatcher(None,nm(h),nm(''.join(cast.T))).ratio(),3),h)
t=json.load(open('timeline.json'))
for w in t:
    s,e=w['lines'][5]; seg,_=m.transcribe(a[int((s-.4)*16000):int((e+.4)*16000)],language='hi',beam_size=3); print(w['world'],'last:',' '.join(x.text for x in seg))
s=t[0]['lines'][4][0]-1; seg,_=m.transcribe(a[int(s*16000):int(t[0]['lines'][5][1]*16000+9000)],language='hi'); print(' '.join(x.text for x in seg))
