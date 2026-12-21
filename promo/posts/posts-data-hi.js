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
    caption: `विश्वामित्र ने राम को बताया: इस राक्षसी में इतने हाथियों का बल है। कितने? 🐘\nA) 10  B) 100  C) 1,000  D) 10,000\nकमेंट में जवाब दें 👇 जवाब कल।\n${TAGS} #ताड़का` },
  'hi3-carousel-bala-atibala': { lang: 'hi', slot: '', slides: [
    { t: 'hook', bg: { place: 'hermitage', o: { mood: 'dawn', hut: false } }, cast: [{ c: 'VISHWAMITRA', o: { eyes: 'closed', mouth: 'flat', armR: 'bless' }, x: 300, y: 470, s: 1.15, extra: { look: 0.6 } }, { c: 'PRINCE_RAM', o: RAMK, x: 730, y: 560, s: 1.4, extra: { flip: true } }],
      title: [['दो गुप्त मंत्र', 112, 'hi'], ['जिनसे भूख मिट गई', 84]] },
    { t: 'list', pill: 'रहस्य', title: [['बला', 130, 'hi'], ['और अतिबला', 120, 'hi']], body: 'सरयू के किनारे, राक्षसों से लड़ने से पहले, विश्वामित्र ने राम को दो मंत्र सिखाए।', rows: ['न भूख', 'न प्यास', 'न थकान', 'कोई बराबर नहीं'] },
    { t: 'cta', bg: { place: 'forest', o: { dark: 1 } }, dim: 0.55, accent: '#FF5A3C', pill: 'पूरी रील हमारे पेज पर देखें', cast: [{ c: 'TATAKA', o: { eyes: 'angry', mouth: 'shout', brow: -1, armR: 'up' }, x: 540, y: 480, s: 1.3 }],
      title: [['और फिर ज़रूरत पड़ी', 76], ['उसके ख़िलाफ़', 112, 'hi']] }],
    caption: `बला और अतिबला: दो मंत्र जो विश्वामित्र ने किशोर राम को दिए। 🔱\nस्वाइप करें और जानें इनकी शक्ति ➡️\nइसे किसी राम भक्त को भेजें 👇\n${TAGS} #विश्वामित्र` },
};
