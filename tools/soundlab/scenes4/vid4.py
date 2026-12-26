import json,subprocess
t=json.load(open('/tmp/v4/timeline.json')); FPS=30; ev=[]
for w in t:
    ev.append((w['start']+(.27 if w['start'] else 0),w['world'],-1))
    for i,(a,b) in enumerate(w['lines']): ev.append((a-.05,w['world'],i))
    ev.append((w['lines'][-1][1]+.4,w['world'],-1))
import soundfile as sf; D=sf.info('/tmp/v4/master.wav').duration
L=[]
for j,(a,w,i) in enumerate(ev):
    b=ev[j+1][0] if j+1<len(ev) else D
    n=round(b*FPS)-round(a*FPS); L.append(f"file '/tmp/v4/v/{w}_{i}.png'\nduration {n/FPS:.6f}")
L.append(L[-1].split('\n')[0]); open('/tmp/v4/list.txt','w').write('\n'.join(L))
subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i','/tmp/v4/list.txt','-i','/tmp/v4/master.wav','-filter_complex',"[1:a]aformat=channel_layouts=mono,volume=2,showwaves=s=960x150:mode=cline:rate=30:colors=white@0.85:draw=full[w];[0:v]fps=30,format=yuv420p[v];[v][w]overlay=60:1690:shortest=1,format=yuv420p[o]",'-map','[o]','-map','1:a','-t',f'{D:.3f}','-c:v','libx264','-preset','veryfast','-crf','20','-c:a','aac','-b:a','320k','-ar','48000','-movflags','+faststart','/tmp/v4/out4.mp4'],check=True)
