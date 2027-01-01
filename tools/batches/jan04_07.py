"""Scripts for Jan 4-7 2027 (docs/PLAN_2026-12-29.md): writes episodes/<id>/script.json, Hindi and English, same lines one to one
(so one shots.js serves both, only the anchor words change).  python3 tools/batches/jan04_07.py
Row: (Hindi, Hindi mood, English meaning or '=' , English "text | mood intensity [pause]")."""
import json, shutil, glob
from pathlib import Path
SUB_STORY = 'आगे की कहानी इसी चैनल पर आएगी, सब्सक्राइब करें।'
SUB_FM = 'रामायण के ऐसे और रहस्यों के लिए चैनल को सब्सक्राइब करें।'
FOLLOW = 'Follow for the next secret of the Ramayan. | calm'
FOLK = 'Folk tradition, NOT in Valmiki Ramayana '
S = {
 'ep56-taras-warning': dict(title="Tara's Warning", title_hi='बाली ने तारा की बात क्यों नहीं मानी?', episode=56, music='sitar',
  sources=['Valmiki Ramayana, Kishkindha Kanda, sargas 14-16 (Sugriva challenges Vali again; Tara warns that he has a strong ally and that Angad\'s scouts reported Ram; Vali trusts Ram\'s dharma and goes out; the fight; Ram\'s arrow)'],
  moods=[(0,'tense'),(2,'calm'),(3,'tense'),(5,'calm'),(6,'tense'),(7,'epic'),(8,'tense'),(9,'epic'),(10,'calm')],
  amb=[('wind_mountain_loop',0,6,-32),('sa3_mountain_wind_loop',7,11,-31)],
  sfx=[('आख़िरी','last',0,'sa3_heartbeat',-26),('ललकार','roaring',1,'sa3_boom_deep',-26),('रोक','stopped',2,'sa3_anklet_bells',-27),('लौट','back',3,'sa3_riser_soft',-28),
       ('छुड़ाकर','hand',6,'cloth_swish',-26),('भिड़','Fists',7,'sa3_leap_land',-25),('बेल','flowers',8,'leaves_rustle',-27),('तीर','arrow',9,'bow_twang',-23),('गिर','fell',10,'sa3_branch_snap',-28)],
  rows=[
  ('बाली ने अपनी पत्नी की एक बात नहीं मानी, और वो उनकी आख़िरी लड़ाई बन गई।','grave',"A king ignored his wife's warning, and it became his last fight. | grave .9 .8"),
  ('बाहर उनका छोटा भाई सुग्रीव उन्हें लड़ने के लिए ललकार रहा था।','urgent','Outside, his brother Sugriva was roaring for a fight! | urgent .9 .7'),
  ('बाली ग़ुस्से में उठे, पर उनकी पत्नी तारा ने रास्ता रोक लिया।','urgent','King Vali jumped up. But his wife, Tara, stopped him. | urgent .8 .7'),
  ('तारा बोलीं, सुग्रीव अभी तो हारकर भागा था। वो इतनी जल्दी कैसे लौट आया?','wonder','You beat him just now. Why is he back so soon? | fear .9 .7'),
  ('ज़रूर कोई उसके साथ है। मैंने सुना है, राम उसके मित्र बन गए हैं।','grave','Someone is helping him. I hear it is Ram. | whisper .9 .9'),
  ('बाली बोले, राम धर्म जानते हैं। वो मुझ पर वार क्यों करेंगे?','calm','Ram is a good man, said Vali. Why would he hurt me? | tender .8 .8'),
  ('और तारा का हाथ छुड़ाकर वो लड़ने निकल पड़े।','grave','He let go of her hand, and walked out. | grave .8 .8'),
  ('दोनों भाई भिड़ गए। मुक्के चले, पेड़ उखड़े, पत्थर उड़े।','urgent','Fists! Trees! Rocks! The two brothers crashed together. | urgent 1.0 .7'),
  ('सुग्रीव फिर हारने लगे, पर इस बार उनके गले में फूलों की बेल थी।','wonder','Sugriva was losing again. But this time, he wore a vine of flowers. | wonder .9 .8'),
  ('उसी बेल से राम ने अपने मित्र को पहचान लिया, और बाली पर तीर चला दिया।','urgent','Now Ram knew his friend. And he let the arrow fly! | triumph .9 .9'),
  ('बाली ज़मीन पर गिर पड़े। तारा की बात सच निकली।','grave','Vali fell. Tara had been right. | grief .9 .9'),
  (SUB_STORY,'calm',FOLLOW)]),
 'ep57-valis-question': dict(title="Dying Vali's Question", title_hi='मरते हुए बाली ने राम से क्या पूछा?', episode=57, music='piano',
  sources=['Valmiki Ramayana, Kishkindha Kanda, sargas 17-18 and 22 (Vali asks why Ram struck him while he fought another; Ram answers that he had taken his younger brother\'s wife Ruma, who is like a daughter; Vali accepts with folded hands and worries for Angad; Ram promises to care for him; Vali gives his golden garland to Sugriva)'],
  moods=[(0,'tense'),(1,'calm'),(2,'tense'),(4,'epic'),(6,'tense'),(7,'calm'),(9,'epic'),(10,'calm')],
  amb=[('wind_mountain_loop',0,6,-32),('birds_forest_loop',7,11,-32)],
  sfx=[('सवाल','question',0,'sa3_heartbeat',-26),('ज़मीन','ground',1,'cloth_rustle',-26),('तीर','hide',2,'sa3_riser_soft',-28),('घर','home',4,'sa3_door_creak',-27),
       ('छीन','took',5,'cloth_swish',-26),('अधर्म','wrong',6,'sa3_boom_deep',-27),('हाथ','hands',7,'sa3_hand_grip',-27),('वचन','promised',9,'sa3_temple_bell',-26),('माला','garland',10,'jewel_clink',-25)],
  rows=[
  ('मरते हुए बाली ने राम से एक ऐसा सवाल पूछा, जो लोग आज भी पूछते हैं।','grave','A dying king asked Ram a question that people still ask today. | grave .9 .8'),
  ('राम के तीर से घायल होकर बाली ज़मीन पर पड़े थे।','grave',"Vali lay on the ground, struck by Ram's arrow. | grief .8 .7"),
  ('उन्होंने पूछा, मैं तो अपने भाई से लड़ रहा था। आपने छिपकर तीर क्यों चलाया?','urgent','I was fighting my brother, not you. Why did you hide, and shoot me? | grief 1.0 .8'),
  ('मैंने आपका क्या बिगाड़ा था?','wonder','What did I ever do to you? | grief 1.0 1.0'),
  ('राम बोले, तुमने अपने छोटे भाई सुग्रीव को घर से निकाल दिया।','grave','Ram answered. You drove your younger brother from his home. | grave .9 .7'),
  ('और उसके जीते जी, उसकी पत्नी को उससे छीन लिया।','grave','And while he lived, you took his wife. | grave .9 .8'),
  ('छोटे भाई की पत्नी बेटी जैसी होती है। ये अधर्म था, और ये उसी का दंड है।','grave','She should have been like a daughter to you. That was wrong, and this is the price. | grave 1.0 1.0'),
  ('बाली चुप हो गए। फिर हाथ जोड़कर बोले, आप सही कह रहे हैं।','calm','Vali was silent. Then he joined his hands. You are right. | tender .9 .9'),
  ('अब उन्हें बस एक ही चिंता थी, अपने बेटे अंगद की।','calm','Only one worry was left. His young son, Angad. | tender .9 .7'),
  ('राम ने वचन दिया, अंगद को हमेशा पिता जैसा प्यार मिलेगा।','calm',"Ram promised him, your son will always have a father's love. | tender .9 .8"),
  ('तब बाली ने अपनी सोने की माला उसी भाई को दे दी, जिससे वो लड़ रहे थे।','wonder','Then Vali gave his golden garland to the brother he had fought. | tender 1.0 .9'),
  (SUB_STORY,'calm',FOLLOW)]),
 'fm08-lakshman-sleep': dict(title="Who Slept for Lakshman", title_hi='लक्ष्मण चौदह साल क्यों नहीं सोए?', episode=None, music='bansuri',
  sources=[FOLK+'(popular telling, e.g. the Telugu "Urmila Devi Nidra" songs; the boon that only one who had not slept for fourteen years could kill Meghnad is from later retellings such as the Bengali Krittivasi Ramayan)'],
  moods=[(0,'epic'),(1,'calm'),(2,'tense'),(3,'calm'),(4,'tense'),(6,'calm'),(8,'tense'),(9,'epic'),(10,'calm')],
  amb=[('sa3_night_loop',0,8,-33),('sa3_mountain_wind_loop',9,9,-32),('sa3_night_loop',10,11,-34)],
  sfx=[('नींद','sleep',0,'sa3_shimmer',-26),('धनुष','bow',1,'bow_handle',-26),('देवी','goddess',2,'sa3_shimmer',-25),('छोड़','leave',3,'sa3_hand_grip',-28),
       ('नींद','sleep',4,'sa3_riser_soft',-28),('उर्मिला','Urmila',6,'sa3_anklet_bells',-27),('सोती','slept',8,'cloth_rustle',-27),('मेघनाद','Meghnad',9,'sa3_thunder_crack',-27),('जीत','victory',10,'sa3_temple_bell',-26)],
  rows=[
  ('लक्ष्मण चौदह साल तक नहीं सोए, क्योंकि उनकी नींद कोई और सो रहा था।','wonder','Lakshman did not sleep for fourteen years, because someone else slept for him! | wonder .9 .8'),
  ('वनवास की पहली रात, लक्ष्मण धनुष लेकर राम और सीता का पहरा दे रहे थे।','calm','The first night in the forest, he took his bow and guarded Ram and Sita. | grave .8'),
  ('तभी उनके सामने नींद की देवी आईं।','wonder','Then the goddess of sleep came to him. | whisper .8 .7'),
  ('लक्ष्मण बोले, देवी, मुझे चौदह साल के लिए छोड़ दीजिए।','calm','Please, leave me for fourteen years. | tender .9 .7'),
  ('देवी बोलीं, तो तुम्हारे हिस्से की नींद किसी और को लेनी होगी।','grave','Then someone else must take your sleep. | grave .9 .8'),
  ('लक्ष्मण बोले, अयोध्या में मेरी पत्नी उर्मिला से पूछिए।','calm','Ask my wife, he said. Ask Urmila. | tender .9 .8'),
  ('देवी उर्मिला के पास गईं। उर्मिला ने एक पल भी नहीं सोचा।','wonder','Far away in the palace, Urmila did not wait one moment. | wonder .8 .7'),
  ('वो बोलीं, उनकी सारी नींद मुझे दे दीजिए।','calm','Give me all of his sleep. | tender 1.0 .9'),
  ('कहते हैं, उर्मिला चौदह साल तक सोती रहीं, ताकि लक्ष्मण जागते रहें।','calm','People say she slept for fourteen years, so that he could stay awake. | tender .9 .8'),
  ('रावण के बेटे मेघनाद को वही मार सकता था, जो चौदह साल से न सोया हो।','urgent',"And Ravan's son, Meghnad, could only be beaten by a man who had not slept for fourteen years! | urgent 1.0 .9"),
  ('इसलिए लक्ष्मण की वो जीत, उर्मिला की भी जीत थी।','wonder',"So Lakshman's greatest victory was Urmila's too. | triumph .9 .9"),
  (SUB_FM,'calm',FOLLOW)]),
 'fm09-nandi-curse': dict(title="Nandi's Curse on Ravan", title_hi='रावण को नंदी ने क्या शाप दिया?', episode=None, music='cinematic',
  sources=['Valmiki Ramayana, Uttara Kanda, sarga 16 (Pushpak stops near Shiva\'s mountain; Nandi, with a monkey-like face, turns Ravan back; Ravan laughs; Nandi curses that monkeys as strong as he is will be born to destroy his clan; Ravan pays no heed); Sundara Kanda 54 (Hanuman burns Lanka)'],
  moods=[(0,'epic'),(1,'calm'),(2,'tense'),(4,'epic'),(6,'tense'),(8,'calm'),(9,'epic'),(10,'epic'),(11,'calm')],
  amb=[('sa3_mountain_wind_loop',0,8,-31),('fire_crackle_loop',9,10,-31),('wind_mountain_loop',11,11,-33)],
  sfx=[('हँसी','laughed',0,'sa3_demon_roar',-27),('रुक','stopped',1,'sa3_boom_deep',-25),('नंदी','Nandi',2,'sa3_staff_tap',-25),('लौट','back',3,'sa3_staff_tap',-26),
       ('हँस','laughed',4,'sa3_demon_roar',-27),('अंत','end',6,'sa3_thunder_crack',-26),('वानर','Monkeys',7,'sa3_monkeys_call',-27),('समुद्र','sea',9,'sa3_whoosh_air',-24),('हनुमान','Hanuman',10,'fire_whoosh',-25)],
  rows=[
  ('रावण एक चेहरे पर हँसा था, और उसी हँसी ने उसकी सोने की लंका जला दी।','grave','Ravan laughed at a face, and that laugh burned down his golden city. | grave .9 .8'),
  ('कैलाश पर्वत के पास रावण का उड़ता हुआ विमान अचानक रुक गया।','wonder','He was flying near Mount Kailash, when his sky chariot suddenly stopped! | wonder .9 .7'),
  ('वहाँ शिव जी के सेवक नंदी पहरा दे रहे थे।','calm',"There stood Nandi, Lord Shiva's guard. | grave .8 .6"),
  ('नंदी बोले, लौट जाओ। यहाँ से आगे कोई नहीं जा सकता।','grave','Go back. No one may pass. | grave .9 .7'),
  ('पर रावण उनका चेहरा देखकर ज़ोर से हँस पड़ा।','urgent','But Ravan looked at him, and laughed out loud. | urgent .9 .7'),
  ('क्योंकि नंदी का चेहरा वानर जैसा दिख रहा था।','wonder','Because Nandi had the face of a monkey. | whisper .8 .8'),
  ('नंदी ने शाप दिया, जिस चेहरे पर तुम हँसे हो, वही तुम्हारा अंत बनेगा।','grave','You laugh at this face? This face will be your end! | rage 1.0 .9'),
  ('मेरे जैसे बलवान वानर जन्म लेंगे, और तुम्हारे कुल का नाश करेंगे।','grave','Monkeys as strong as me will be born, and destroy your family. | rage .9 .9'),
  ('पर रावण ने उस शाप पर ध्यान ही नहीं दिया।','calm','Ravan did not care. | whisper .8 .9'),
  ('सालों बाद एक वानर समुद्र लाँघकर आया, और रावण की सोने की लंका जल उठी।','urgent',"Years later, one monkey jumped across the sea, and Ravan's golden Lanka was on fire! | urgent 1.0 .8"),
  ('वो वानर थे हनुमान।','wonder','His name was Hanuman. | triumph 1.0 .9'),
  (SUB_FM,'calm',FOLLOW)]),
}
SURASA_EN = dict(title="Surasa's Mouth", episode=None, rows=[
  "Hanuman flew straight into a demon's mouth, and that is how he won! | wonder .9 .8",
  "He was flying over the sea, looking for Sita. | tender .8",
  "Then Surasa rose up. No one passes, until they enter my mouth! | rage .9 .8",
  "So Hanuman grew as big as a mountain. | wonder .9 .7",
  "But Surasa opened her mouth even wider. | fear .9 .7",
  "He grew again! And her mouth grew too. | urgent 1.0 .8",
  "Strength was not working. So he used his mind. | whisper .8 .8",
  "Suddenly, he became as small as a thumb. | wonder .9 .7",
  "He flew into her mouth, and out again, before she could close it! | triumph 1.0 .9",
  "Surasa smiled. She was the mother of serpents, sent by the gods to test him. | tender .9 .8", FOLLOW],
  sfx_words=['into','flying','Surasa','mountain','opened','grew','small','into','smiled'])
def parse(r):
    t, d = [x.strip() for x in r.split('|')]; d = d.split(); ln = {'text': t, 'mood': d[0]}
    if len(d) > 1: ln['intensity'] = float(d[1])
    if len(d) > 2: ln['pause_after'] = float(d[2])
    return ln
E = Path('episodes')
hi0 = json.loads((E/'fm07-surasa-mouth-hi/script.json').read_text()); en0 = json.loads((E/'fm05-kumbhakarna-sleep/script.json').read_text())
PRON = {**en0['pron'], 'Tara': 'Taara', 'Angad': 'Ungud', 'Urmila': 'Oormila', "Urmila's": "Oormila's", 'Meghnad': 'Meghnaad', 'Nandi': 'Nundee', 'Kailash': 'Kylaash', 'Surasa': 'Soorusa', 'Shiva': 'Shiva', "Shiva's": "Shiva's", "Lakshman's": "Lukshmun's", "Ravan's": "Raavun's"}
def save(ep, s, src):
    d = E/ep; (d/'data').mkdir(parents=True, exist_ok=True); n = len(s['lines'])
    for x in s['sfx']:
        assert x['word'] in s['lines'][x['line']]['text'], (ep, x)
        assert Path(f"assets/sfx/{x['file']}.ogg").exists() or Path(f"assets/sfx/sa3_{x['file']}.ogg").exists(), x
        if not Path(f"assets/sfx/{x['file']}.ogg").exists(): x['file'] = 'sa3_' + x['file']
    for a in s['ambience']:
        if a['to_line'] == n-1: a.update(fade=2.0, tail=2.0)
    (d/'script.json').write_text(json.dumps(s, indent=1, ensure_ascii=False)+'\n')
    print(ep, n, 'lines', sum(len(l['text'].split()) for l in s['lines']), 'words')
def english(ep, title, episode, lines, src):
    s = {**en0, 'title': title, 'episode': episode, 'pron': PRON, **src, 'lane': 'story' if episode else 'famous-moment', 'lines': lines}
    save(ep, s, None)
    for m in ('calm','tense','epic'): shutil.copy(E/f"ep02-ravan-boon/data/music_{s['music_style']}_{m}.mp3", E/ep/'data')
for ep, v in S.items():
    en = [parse(r[2]) for r in v['rows']]
    common = dict(sources=v['sources'], music_style=v['music'], moods=[{'line': a, 'mood': b} for a, b in v['moods']])
    amb = lambda: [{'file': f, 'from_line': a, 'to_line': b, 'db': db} for f, a, b, db in v['amb']]
    hi = {**hi0, 'title': v['title'], 'title_hi': v['title_hi'], 'episode': v['episode'], **common, 'ambience': amb(),
          'lines': [{'text': r[0], 'mood': r[1], 'en': e['text']} for r, e in zip(v['rows'], en)],
          'sfx': [{'word': w, 'line': i, 'dt': -0.1, 'file': f, 'db': db} for w, _, i, f, db in v['sfx']],
          'lane': 'story' if v['episode'] else 'famous-moment', 'en_id': ep}
    save(ep+'-hi', hi, None)
    english(ep, v['title'], v['episode'], en, {**common, 'ambience': amb(), 'sfx': [{'word': w, 'line': i, 'dt': -0.1, 'file': f, 'db': db, 'pan': .25*(-1)**j} for j, (_, w, i, f, db) in enumerate(v['sfx'])]})
v = SURASA_EN
english('fm07-surasa-mouth', v['title'], None, [parse(r) for r in v['rows']], dict(sources=hi0['sources'], music_style='cinematic', moods=hi0['moods'], ambience=hi0['ambience'],
    sfx=[{**x, 'word': w, 'pan': .25*(-1)**j} for j, (x, w) in enumerate(zip(hi0['sfx'], v['sfx_words']))]))
