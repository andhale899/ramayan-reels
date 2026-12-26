"""How strongly a take is acted: pitch height and movement, vocal effort (energy above 1 kHz), loudness swings; plus likeness to the character's own voice."""
import sys,numpy as np,soundfile as sf,torch; sys.path.insert(0,'/tmp/snd'); import pm; from scipy.signal import welch,resample_poly
from chatterbox.models.voice_encoder import VoiceEncoder; from huggingface_hub import hf_hub_download; from safetensors.torch import load_file
ve=VoiceEncoder(); ve.load_state_dict(load_file(hf_hub_download('ResembleAI/chatterbox','ve.safetensors'))); ve.eval(); _c={}
def emb(p,a=None,sr=None):
    if a is None: a,sr=sf.read(p,dtype='float32')
    g=np.gcd(sr,16000); e=ve.embeds_from_wavs([resample_poly(a,16000//g,sr//g).astype(np.float32)],sample_rate=16000); e=np.asarray(e).reshape(-1); return e/np.linalg.norm(e)
def base(w):
    if w not in _c: _c[w]=emb(f'/tmp/v5/ref/ref_{w}.flac')
    return _c[w]
def feel(p,w,a0=0,b0=None):
    a,sr=sf.read(p,dtype='float32'); a=a[int(a0*sr):int(b0*sr) if b0 else None]; f=pm.feats(a.astype(float),sr); F,X=welch(a,sr,nperseg=4096); eff=10*np.log10(X[(F>1000)&(F<5000)].sum()/X[(F>60)&(F<1000)].sum())
    h=int(.05*sr); e=np.array([np.sqrt(np.mean(a[j:j+h]**2)) for j in range(0,len(a)-h,h)]); e=20*np.log10(e/e.max()+1e-4); e=e[e>-35]
    return dict(med=float(f['med']) if f else 0,sd=float(f['sd']) if f else 0,eff=float(eff),dyn=float(e.std()),like=float(emb(None,a,sr)@base(w)))
if __name__=='__main__':
    import glob,os
    for w in 'NRTLV': b=feel(f'/tmp/v5/ref/ref_{w}.flac',w); print('BASE',w,{k:round(v,2) for k,v in b.items()})
    for p in sorted(glob.glob(sys.argv[1])): print(os.path.basename(p),{k:round(v,2) for k,v in feel(p,os.path.basename(p)[0]).items()})
