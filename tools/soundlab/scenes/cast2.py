from cast import REF,ID
# phrase: (who, text, shape)  shape: rise = question, lift = excited statement that climbs, fall = sinks, call = shout up and out
PH=[('Y',"बाबा! सब ख़त्म हो गया!",'call'),('Y',"मैं हार गया, बाबा...",'fall'),
('O',"क्या? तू हार गया?",'rise'),('O',"अच्छा, ये बता, किसे मिला है हमेशा सुख?",'rise'),('O',"और किसे मिला है हमेशा दुख?",'rise'),
('W',"कालिदास कह गए हैं, वक़्त एक पहिया है!",'lift'),('W',"आज नीचे है ना?",'rise'),('W',"तो कल ऊपर होगा!",'lift'),
('Y',"सच में? मेरा वक़्त भी बदलेगा?",'rise'),('F',"बदलेगा? अरे, बदल गया समझ!",'lift'),('F',"चल, उठ! मैं हूँ ना!",'call'),('O',"देख! पहिया घूम रहा है!",'lift')]
E_='expressive.expressive';S='emotions.sad';H='emotions.happy';V='mood.valence';A='mood.arousal';L='delivery.loud';WH='delivery.whisper';TP='delivery.tempo';PR='pitch.pitch_range';SC='emotions.scared';AN='emotions.angry';AU='texture.authoritative';SO='texture.soft'
base=[{S:4,A:2.5,V:-2},{S:6,TP:-.5,V:-2},{A:2.5,V:-.5},{A:1,V:1},{A:.5,V:-1,TP:-.3},{V:2.5,A:1.5},{V:1,A:1},{H:2.5,V:3,A:2},{V:1.5,A:2.5},{H:2,V:3,A:2.5},{V:3,A:3,L:.8},{V:3,A:2,H:1.5}]
W={'street':{L:.4},'village':{A:-.7,SO:1},'storm':{A:-.2,TP:-.3},'epic':{L:.9,A:.7}}
extra={('storm',1):{WH:.8,S:1},('storm',4):{S:3,WH:.4},('storm',8):{SC:6},('storm',11):{WH:.8,A:-1.5},('epic',11):{AU:3},('epic',10):{AN:.7}}
def line(w,i):
    who,t,sh=PH[i]; c=dict(ID[who])
    for d in ({E_:8,PR:1.5},base[i],W[w],extra.get((w,i),{})):
        for k,v in d.items(): c[k]=round(c.get(k,0)+v,2)
    return who,t,{k:v for k,v in c.items() if v}
