import sys,os,numpy as np,torch,soundfile as sf,time; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); OUT=sys.argv[4]; os.makedirs(OUT,exist_ok=True); from dlg import D
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f
from llama_cpp import Llama; from snac import SNAC; from transformers import AutoTokenizer; from huggingface_hub import hf_hub_download
eng=sys.argv[1]; takes=range(int(sys.argv[2]),int(sys.argv[3]))
if eng=='svara': g=hf_hub_download('mradermacher/svara-tts-v1-GGUF','svara-tts-v1.Q8_0.gguf'); tok=AutoTokenizer.from_pretrained('kenpath/svara-tts-v1'); V={'S':'Maithili (Male)','F':'Hindi (Male)','M':'Hindi (Female)','B':'Bhojpuri (Male)'}
else: g=hf_hub_download('shinshekai/Veena-Q8_0-GGUF',[f for f in __import__('huggingface_hub').list_repo_files('shinshekai/Veena-Q8_0-GGUF') if f.endswith('.gguf')][0]); tok=AutoTokenizer.from_pretrained('maya-research/Veena'); V={'S':'vinaya','F':'agastya','M':'kavya','B':'agastya'}
m=Llama(g,n_ctx=4096,n_threads=4,verbose=False,seed=1); sn=SNAC.from_pretrained('hubertsiuzdak/snac_24khz').eval()
for k in takes:
  for i,(w,t,_,tag) in enumerate(D):
    p=f'{OUT}/{i}_{k}.flac'
    if os.path.exists(p): continue
    if eng=='svara': ids=[128000,128259,156939]+tok.encode(f"{V[w]}: {t}"+(f' <{tag}>' if tag else ''),add_special_tokens=False)+[128260,128009,128261,128257]
    else: ids=[128259]+tok.encode(f"<spk_{V[w]}> {t}",add_special_tokens=False)+[128260,128261,128257]
    m.reset(); m.set_seed(100+k*10+i); out=[]; t0=time.time()
    for x in m.generate(ids,temp=.75 if eng=='svara' else .6,top_p=.9,top_k=40 if eng=='svara' else 0,repeat_penalty=1.1 if eng=='svara' else 1.05):
        if x in (128258,128262,128009) or len(out)>1100: break
        if x>=128266: out.append(x-128266)
    out=out[:len(out)//7*7]; c=[[],[],[]]; ok=True
    for a in range(0,len(out),7):
        q=[out[a+j]-4096*j for j in range(7)]
        if min(q)<0 or max(q)>4095: continue
        c[0].append(q[0]); c[1]+= [q[1],q[4]]; c[2]+=[q[2],q[3],q[5],q[6]]
    if len(c[0])<5: print('BAD',p,len(out)); continue
    with torch.no_grad(): a=sn.decode([torch.tensor(z)[None] for z in c]).squeeze().numpy()
    sf.write(p,a,24000); print(p,f'{len(a)/24000:.1f}s in {time.time()-t0:.0f}s',flush=True)
