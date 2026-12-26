"""Version 3: felt but restrained. (who, line, acting note, restrained emotional reference). Only re-recorded lines are listed; TTS text drops '!' because it makes the voice shout."""
S="natural film acting, low natural speaking pitch, not shouting"
D={0:('N',"मरते हुए राक्षस ने आख़िरी चाल चली। उसने राम की आवाज़ चुरा ली।","calm deep storyteller, quiet and serious",'N_grave'),
1:('R',"हा सीते! हा लक्ष्मण!","wounded man calling out in pain, deep chest voice, weak and breathless",'R_hurt'),
2:('T',"सुना तुमने? ये... ये उनकी आवाज़ है! वो संकट में हैं!","worried and shaken, breathless, "+S,'T_worry'),
3:('T',"जाओ लक्ष्मण! जाओ! अपने भाई को बचाओ!","urgent pleading, holding back tears, "+S,'T_worry'),
6:('T',"भाई संकट में है, और तुम यहाँ खड़े हो?","hurt disbelief, controlled anger, "+S,'T_cold'),
7:('T',"तुम उनके भाई नहीं, शत्रु हो!","cold quiet anger, bitter, "+S,'T_cold'),
8:('L',"ऐसा... ऐसा मत कहिए, देवी। ठीक है... मैं जाता हूँ।","deeply hurt but composed, quiet, "+S,'L_sad'),
9:('L',"हे वन के देवताओ, इनकी रक्षा करना!","quiet sincere prayer, low voice, worried",'L_sad'),
10:('N',"अब कुटिया में सीता अकेली थीं। और तभी, द्वार पर कोई आया।","quiet, tense storyteller, deep and slow",'N_grave'),
13:('N',"वो साधु नहीं था... वो रावण था!","deep grave storyteller, slow, heavy, low pitch",'N_grave')}
R={'N_grave':('N',"A deep-voiced storyteller, quiet, grave, slow, low pitch","उस रात जंगल में सब कुछ शांत था। लेकिन कोई था, जो अंधेरे में छिपकर देख रहा था।"),
'R_hurt':('R',"A wounded man speaking with pain, deep chest voice, weak, breathless","आह। मुझे बहुत दर्द हो रहा है। कोई है? मेरी मदद करो।"),
'T_worry':('T',"A worried young woman, shaken, breath trembling slightly, natural low speaking voice","ये क्या हो गया? मुझे बहुत चिंता हो रही है। हमें अभी कुछ करना होगा।"),
'T_cold':('T',"A hurt angry young woman, controlled, firm, low natural voice, not shouting","बस, बहुत हो गया। मुझे तुमसे ये उम्मीद नहीं थी। तुमने मेरा भरोसा तोड़ा है।"),
'L_sad':('L',"A hurt young man, quiet, sad, composed, low voice","मैंने क्या गलत किया? आपने ऐसा कैसे कह दिया? मुझे बहुत दुख हुआ।")}
