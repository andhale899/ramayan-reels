from pathlib import Path
V=str(Path(__file__).resolve().parents[3]/'assets/voice')+'/'; H='/tmp/zonos/assets/default_voices/Hindi/'
REF={'Y':H+'Arjun_hi_M_1.wav','O':V+'hindi_ref_omega.wav','W':H+'Ananya_hi_F_1.wav','F':V+'narrator_ref_hm_psi.wav'}
WHO='YOWYFO'
T=["बाबा... सब ख़त्म हो गया। मैं हार गया।",
"हार गया? बेटा, किसे मिला है हमेशा सुख? और किसे मिला है हमेशा दुख?",
"कालिदास ने कहा था, वक़्त एक पहिया है। कभी नीचे, कभी ऊपर।",
"तो क्या... मेरा वक़्त भी बदलेगा?",
"बदलेगा! चल, उठ! मैं तेरे साथ हूँ।",
"देख... पहिया घूम रहा है।"]
ID={'Y':{'identity.age':-0.5},'O':{'identity.age':2,'texture.deep':2.5,'texture.husky':1.5},'W':{},'F':{'pitch.pitch':-0.8}}
E='expressive.expressive';S='emotions.sad';AN='emotions.angry';V_='mood.valence';AR='mood.arousal';L='delivery.loud';WH='delivery.whisper';TP='delivery.tempo';C='emotions.serene';SC='emotions.scared'
M={
'street':[{S:3,AR:2,E:5},{E:6,L:.7,AR:1},{E:6,V_:1.5,L:.5},{E:5,AR:1.5},{E:5,V_:2.5,AR:1.5,L:1},{E:6,V_:2}],
'village':[{S:4,E:4},{C:3,E:5,TP:-.4},{C:3,V_:2,E:5,TP:-.3},{E:5,V_:1,'texture.soft':1.5},{V_:3,AR:1,E:6},{C:3,V_:2,E:5,TP:-.5}],
'storm':[{S:6,E:6,TP:-.6,'texture.soft':1},{S:3,E:5,TP:-.6},{S:4,E:5,'texture.soft':2,TP:-.5},{SC:7,E:5,WH:.7},{AR:1.5,E:5,L:.7,V_:1},{WH:1.2,E:5,TP:-.5}],
'epic':[{S:4,AR:2.5,E:7},{'texture.authoritative':3,E:6,L:1,AR:1.5},{'texture.authoritative':2,E:7,V_:2,L:.7},{E:7,AR:2,V_:1},{AN:1,AR:1,E:4,L:1.2,V_:1.5,'pitch.pitch':-1.8},{'texture.authoritative':3,E:7,V_:2,L:1,TP:-.4}],
}
def line(w,i):
    c=dict(ID[WHO[i]]); c.update(M[w][i]); return WHO[i],T[i],c
