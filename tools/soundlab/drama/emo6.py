"""Emotional reference clips: the same character, performing a feeling at full strength. Later used as the reference for that feeling's lines."""
import os,sys,torch,soundfile as sf
if not hasattr(torch.jit,'script'): torch.jit.script=lambda f:f
from voxcpm import VoxCPM
m=VoxCPM.from_pretrained('openbmb/VoxCPM2',load_denoiser=False,optimize=False); sr=m.tts_model.sample_rate
E={'T_panic':('T',"A terrified young woman, panicking, screaming, crying, gasping for breath, very high pitch","नहीं! नहीं! ये क्या हो गया? कोई है? जल्दी आओ! मेरी मदद करो!"),
'T_rage':('T',"A furious young woman, shouting in rage through tears, voice breaking, very loud","चुप रहो! बस, बहुत हो गया! मुझे तुम पर ज़रा भी भरोसा नहीं है! चले जाओ यहाँ से!"),
'T_fear':('T',"A frightened young woman, whispering nervously, trembling voice","कौन है वहाँ? मैं यहाँ अकेली हूँ। मुझे बहुत डर लग रहा है।"),
'L_hurt':('L',"A heartbroken young man, sobbing, voice cracking, crying quietly","मैंने क्या गलत किया? आपने ऐसा कैसे कह दिया? मेरा दिल टूट गया।"),
'L_firm':('L',"A serious intense young man, urgent warning, tense, strong","रुको! मेरी बात ध्यान से सुनो। यहाँ बहुत बड़ा ख़तरा है, सावधान रहो!"),
'R_pain':('R',"A dying man screaming in agony, desperate loud cry for help, very long drawn out","आह! बचाओ! कोई मुझे बचाओ! मैं मर रहा हूँ!"),
'V_evil':('V',"A very deep evil villain, slow, mocking, menacing, cruel smile in the voice","हा हा हा! अब तुझे मुझसे कोई नहीं बचा सकता। तू अकेली है, बिल्कुल अकेली।"),
'N_dread':('N',"A storyteller telling a horror story at night, hushed, tense, dramatic whisper, chilling","और उस रात, जंगल में सब कुछ शांत था। लेकिन कोई था, जो अंधेरे में छिपकर देख रहा था।")}
for k in range(3):
  for j,(n,(w,d,t)) in enumerate(E.items()):
    p=f'emo/{n}_{k}.flac'
    if os.path.exists(p): continue
    torch.manual_seed(500+k*50+j); a=m.generate(text=f'({d}){t}',reference_wav_path=f'/tmp/v5/ref/ref_{w}.flac',cfg_value=[2.0,2.8,3.4][k],inference_timesteps=10,max_len=int(6.3*(3+len(t)/8))); sf.write(p,a,sr); print('EMO',n,k,round(len(a)/sr,1),flush=True)
