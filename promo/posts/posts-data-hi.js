// Hindi channel image posts (@ramayan.retold.hindi + Hindi YT). Same templates as posts-data.js; lang: 'hi' switches
// the handle, "swipe" and "comment" text to Hindi (posts.js STR). Devanagari font: fonts/NotoSansDevanagari.ttf (post.html).
// Topics follow the Hindi reels already out (catch-up EP1-52, Dec 20-27). Hindi IG has no web scheduling yet, so these go LIVE.
const RAMK = { kid: 0.2, noQuiver: true, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0.15 };
const TAGS = '#रामायण #ramayan #ramayanhindi #valmikiramayan #jaishriram';
export const POSTS_HI = {
  // ── samples (2026-12-21) ──
  'hi1-fact-ravan-boon': { lang: 'hi', slot: '', slides: [{ t: 'fact', bg: { place: 'lanka' }, accent: '#FF3B3B', pill: 'रामायण का रहस्य',
    cast: [{ c: 'RAVAN', o: { eyes: 'angry', mouth: 'grin', brow: -1, armR: 'up' }, x: 540, y: 400, s: 1.1 }],
    title: [['उसके वरदान में', 96], ['एक कमी थी', 112, 'hi']], body: 'रावण ने ब्रह्मा से माँगा: कोई देव, दानव या यक्ष उसे न मार सके। मनुष्य को उसने छोड़ दिया। उसे लगा, इंसान तो बहुत कमज़ोर है।' }],
    caption: `रावण ने अमर होने जैसा वरदान माँगा, पर एक चीज़ भूल गया। 😮\nवही भूल उसकी मौत बनी।\nक्या आप यह जानते थे? 👇\n${TAGS} #रावण` },
  'hi2-quiz-tataka': { lang: 'hi', slot: '', slides: [{ t: 'quiz', grad: ['#4A1A7A', '#0E0620'], accent: '#C86BFF',
    q: ['ताड़का में कितने', 'हाथियों का बल था?'], opts: ['10', '100', '1,000', '10,000'],
    cast: [{ c: 'TATAKA', o: { eyes: 'angry', mouth: 'shout', brow: -1 }, x: 540, y: 610, s: 0.95 }] }],
    caption: `विश्वामित्र ने राम को बताया: इस राक्षसी में इतने हाथियों का बल है। कितने? 🐘\nA) 10  B) 100  C) 1,000  D) 10,000\nकमेंट में जवाब दें 👇\n${TAGS} #ताड़का` },
  'hi3-carousel-bala-atibala': { lang: 'hi', slot: '', slides: [
    { t: 'hook', bg: { place: 'hermitage', o: { mood: 'dawn', hut: false } }, cast: [{ c: 'VISHWAMITRA', o: { eyes: 'closed', mouth: 'flat', armR: 'bless' }, x: 300, y: 470, s: 1.15, extra: { look: 0.6 } }, { c: 'PRINCE_RAM', o: RAMK, x: 730, y: 560, s: 1.4, extra: { flip: true } }],
      title: [['दो गुप्त मंत्र', 112, 'hi'], ['जिनसे भूख मिट गई', 84]] },
    { t: 'list', pill: 'रहस्य', title: [['बला', 130, 'hi'], ['और अतिबला', 120, 'hi']], body: 'सरयू के किनारे, राक्षसों से लड़ने से पहले, विश्वामित्र ने राम को दो मंत्र सिखाए।', rows: ['न भूख', 'न प्यास', 'न थकान', 'कोई बराबर नहीं'] },
    { t: 'cta', bg: { place: 'forest', o: { dark: 1 } }, dim: 0.55, accent: '#FF5A3C', pill: 'पूरी रील हमारे पेज पर देखें', cast: [{ c: 'TATAKA', o: { eyes: 'angry', mouth: 'shout', brow: -1, armR: 'up' }, x: 540, y: 480, s: 1.3 }],
      title: [['और फिर ज़रूरत पड़ी', 76], ['उसके ख़िलाफ़', 112, 'hi']] }],
    caption: `बला और अतिबला: दो मंत्र जो विश्वामित्र ने किशोर राम को दिए। 🔱\nस्वाइप करें और जानें इनकी शक्ति ➡️\nइसे किसी राम भक्त को भेजें 👇\n${TAGS} #विश्वामित्र` },
  // ── week 1 (Dec 21-27, one a day, order in schedule/posts-hi.json) ──
  'hi4-character-vishwamitra': { lang: 'hi', slot: '', slides: [{ t: 'character', accent: '#FFD36A', name: 'विश्वामित्र', pill: 'किरदार से मिलिए',
    cast: [{ c: 'VISHWAMITRA', o: { eyes: 'n', mouth: 'flat', brow: -0.3, armR: 'bless' }, x: 540, y: 360, s: 1.5 }],
    rows: [['पहले', 'एक घमंडी राजा, जो एक ऋषि से हार गया'], ['फिर', 'हज़ारों साल की तपस्या से ख़ुद ऋषि बने'], ['रहस्य', 'किशोर राम को दिए दो मंत्र: न भूख, न थकान']] }],
    caption: `राजा से ब्रह्मर्षि तक: विश्वामित्र की कहानी। 🔥\nहार ने उन्हें इतिहास का सबसे बड़ा तपस्वी बना दिया।\nअगला किरदार कौन हो? कमेंट करें 👇\n${TAGS} #विश्वामित्र` },
  'hi5-verse-first-poem': { lang: 'hi', slot: '', slides: [{ t: 'verse', bg: { place: 'hermitage', o: { mood: 'dawn', hut: false } }, dim: 0.35,
    cast: [{ c: 'VALMIKI', o: { eyes: 'closed', mouth: 'flat', armR: 'chest' }, x: 540, y: 470, s: 1.35 }],
    title: [['उनका दुख', 110], ['कविता बन गया', 104, 'hi']], body: 'एक शिकारी ने गाते हुए पक्षी को मार दिया। वाल्मीकि का दर्द छंद में निकला। वही दुनिया की पहली कविता थी, और रामायण की शुरुआत।' }],
    caption: `रामायण एक आँसू से शुरू हुई। 🕊️\nक्रौंच पक्षी का दुख, वाल्मीकि का पहला श्लोक।\nइसे सेव करें।\n${TAGS} #वाल्मीकि` },
  'hi6-quiz-shiva-bow': { lang: 'hi', slot: '', slides: [{ t: 'quiz', grad: ['#8E2230', '#1A0608'], accent: '#FFD36A',
    q: ['शिव का धनुष कितने', 'लोग खींचकर लाए?'], opts: ['50', '500', '5,000', '50,000'],
    cast: [{ c: 'JANAKA', o: { eyes: 'wide', mouth: 'o', brow: 0.8, armR: 'bless', noQuiver: true }, x: 540, y: 610, s: 0.95 }] }],
    caption: `राजा जनक के पास शिव का धनुष था, जिसे कोई उठा भी नहीं पाता था। उसे लाने के लिए कितने लोग लगे? 🏹\nA) 50  B) 500  C) 5,000  D) 50,000\nकमेंट में जवाब दें 👇\n${TAGS} #शिवधनुष #सीतास्वयंवर` },
  'hi7-fact-dasharatha-curse': { lang: 'hi', slot: '', slides: [{ t: 'fact', bg: { place: 'forest', o: { dark: 1 } }, dim: 0.45, accent: '#B06BFF', pill: 'रामायण का रहस्य',
    cast: [{ c: 'DASHARATHA', o: { eyes: 'wide', mouth: 'o', brow: 0.9, armR: 'draw' }, x: 540, y: 420, s: 1.1 }],
    title: [['उसने आवाज़ पर', 96], ['तीर चलाया', 112, 'hi']], body: 'युवा दशरथ सिर्फ़ आवाज़ सुनकर निशाना लगा सकते थे। एक रात लगा कि हाथी पानी पी रहा है। वह एक लड़का था, जो घड़ा भर रहा था।' }],
    caption: `दशरथ का सबसे बड़ा हुनर ही उनका श्राप बन गया। 🏹\nअँधेरे में चला एक तीर, और सालों बाद उनकी मौत का कारण।\nइसे आप भाग्य कहेंगे या कर्म? 👇\n${TAGS} #दशरथ` },
  'hi8-carousel-sandals': { lang: 'hi', slot: '', slides: [
    { t: 'hook', bg: { place: 'ayodhyaCourt', o: { mood: 'dusk' } }, accent: '#FFD36B',
      cast: [{ c: 'BHARAT', o: { eyes: 'closed', mouth: 'flat', armR: 'up' }, x: 540, y: 470, s: 1.3 }],
      title: [['एक जोड़ी खड़ाऊँ', 100, 'hi'], ['ने राज किया', 96]] },
    { t: 'list', pill: 'भरत ने क्या किया', accent: '#FFD36B', grad: ['#5A3A08', '#140A02'], title: [['14 साल', 130, 'hi']], body: 'राम लौटने को तैयार नहीं हुए। तो भरत राम की खड़ाऊँ अपने सिर पर रखकर घर लाए।',
      rows: ['खड़ाऊँ सिंहासन पर', 'शहर के बाहर रहे', 'राम जैसे वल्कल पहने', 'सिर्फ़ राम के नाम पर राज'] },
    { t: 'cta', bg: { place: 'forest', o: {} }, accent: '#FFD36B', pill: 'पूरी रील हमारे पेज पर देखें', cast: [{ c: 'RAM', o: { eyes: 'n', mouth: 'smile' }, x: 540, y: 460, s: 1.2 }],
      title: [['ऐसा भाई जिसने', 84], ['कभी ताज नहीं पहना', 80, 'hi']] }],
    caption: `भरत राजा बन सकते थे। पर उन्होंने राम की खड़ाऊँ सिंहासन पर रखी और 14 साल इंतज़ार किया। 👣\nस्वाइप करें ➡️\nअपने भाई को टैग करें 👇\n${TAGS} #भरत #खड़ाऊँ` },
};
