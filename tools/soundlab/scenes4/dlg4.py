"""Version 4: one short story in four scenes. (who, words, acting note). S son, F father, M mother, B friend."""
SCENES={
'street':[
 ('B',"अरे रुक! कहाँ भागा जा रहा है तू?","shouting loudly across a noisy street, worried and out of breath"),
 ('S',"छोड़ मुझे! सब ख़त्म हो गया, यार!","very upset and angry, almost crying, loud voice"),
 ('B',"क्या ख़त्म हो गया? बता तो सही!","confused and concerned, asking a question with rising tone"),
 ('S',"मैं फिर से फ़ेल हो गया। अब घर कैसे जाऊँगा?","broken, close to tears, voice trembling, asking helplessly"),
 ('B',"पैदल जाएगा क्या? चल, बैठ पीछे!","teasing and playful, laughing, cheering up a friend")],
'home':[
 ('M',"आ गया बेटा? इतनी देर कहाँ लगा दी?","loving but worried mother, asking a question with rising tone"),
 ('S',"माँ, मुझसे नहीं होगा। मैं हार गया।","very sad, quiet, defeated, sobbing softly"),
 ('F',"हार गया? किसने कहा तुझसे?","surprised, firm and warm, asking with a clearly rising tone"),
 ('F',"देख, जब तक तू कोशिश कर रहा है ना, तब तक तू हारा नहीं है।","wise and tender, slow, full of feeling, encouraging"),
 ('M',"और सुन, भूखे पेट कोई नहीं जीतता। चल, पहले खाना खा ले!","affectionate scolding, smiling, playful")],
'storm':[
 ('S',"माँ! पापा अभी तक घर नहीं आए?","frightened, raised voice over a storm, asking urgently"),
 ('M',"नहीं बेटा, और नदी का पानी भी बढ़ रहा है।","very scared, trembling voice, almost whispering"),
 ('S',"मैं जा रहा हूँ उन्हें ढूँढने!","determined, urgent, shouting"),
 ('M',"नहीं! इस तूफ़ान में मत जा!","screaming in panic, desperate mother"),
 ('F',"अरे, दरवाज़ा खोलो! मैं आ गया!","shouting loudly from outside in the rain, out of breath"),
 ('S',"पापा! आप ठीक तो हैं ना?","huge relief, almost crying with joy, asking with rising tone")],
'joy':[
 ('B',"अरे सुनो! सब बाहर आओ! रिज़ल्ट आ गया!","extremely excited, shouting with joy"),
 ('F',"क्या हुआ? बोल ना जल्दी!","nervous and impatient, asking quickly with rising tone"),
 ('B',"आपका बेटा पास हो गया, अंकल! पूरे ज़िले में पहला नंबर!","bursting with pride and happiness, very excited, loud"),
 ('M',"सच? हे भगवान, तेरा लाख लाख शुक्र है!","overwhelmed with joy, crying happy tears"),
 ('S',"पापा, मैंने कर दिखाया!","emotional, proud, voice breaking with happiness"),
 ('F',"मैंने कहा था ना, बेटा? तू कभी हारा नहीं था।","deeply moved, tender, proud, voice full of emotion")]}
D=[(s,i,*x) for s,L in SCENES.items() for i,x in enumerate(L)]
