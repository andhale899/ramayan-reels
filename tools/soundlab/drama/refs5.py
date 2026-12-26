import torch,soundfile as sf
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f
from voxcpm import VoxCPM
m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False); sr=m.tts_model.sample_rate
DES={'T':("A 25-year-old Indian woman, native Hindi speaker, clear gentle graceful voice, classical film heroine, emotional","मैं हर जगह आपके साथ चलूँगी। वन हो या महल, मेरा घर वहीं है जहाँ आप हैं।"),
'R':("A 35-year-old Indian man, native Hindi speaker, noble resonant heroic voice, calm king in an epic film","मैंने अपना वचन दिया है, और मैं उसे निभाऊँगा। यही मेरा धर्म है।"),
'V':("A 50-year-old Indian man, native Hindi speaker, very deep, slow, dark, menacing voice, villain king in an epic film","तीनों लोकों में ऐसा कोई नहीं है, जो मेरे सामने खड़ा हो सके।")}
for w,(d,t) in DES.items():
    for k in range(3):
        torch.manual_seed(20+k); a=m.generate(text=f'({d}){t}',cfg_value=2.0,inference_timesteps=10,max_len=int(6.3*(2.5+len(t)/9))); sf.write(f'/tmp/v5/ref/cand_{w}{k}.flac',a,sr); print('REF',w,k,round(len(a)/sr,1),flush=True)
