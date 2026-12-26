import torch,soundfile as sf
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f
from voxcpm import VoxCPM
m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False); sr=m.tts_model.sample_rate
def g(p,note,t,ref,seed,cfg): torch.manual_seed(seed); a=m.generate(text=f'({note}){t}',reference_wav_path=ref,cfg_value=cfg,inference_timesteps=10,max_len=int(6.3*(3+len(t)/8))); sf.write(p,a,sr); print('X',p,flush=True)
g('emo/N_shock_0.flac',"A powerful storyteller at the climax of an epic, loud, shocked, thundering voice, very dramatic","सावधान! वो आ गया था! लंका का राजा, दस सिरों वाला राक्षस!",'/tmp/v5/ref/ref_N.flac',71,2.8)
for k in range(5,9): g(f'vox/s_13_{k}.flac',"powerful dramatic storyteller, shocked, loud and thundering at the end","वो साधु नहीं था... वो रावण था!",'emo/N_shock_0.flac',800+k,2.0 if k%2 else 2.6)
for k in range(5,8): g(f'vox/s_11_{k}.flac',"slow, very deep, fake sweetness hiding evil, sinister, mocking","भिक्षा दे दो, देवी!",'/tmp/v5/ref/ref_V.flac',900+k,2.6)
