// Post data. Each post: { slot (UTC, '' = sample only), slides: [{ t: template, ...fields }], caption, poll? }
// Templates in posts.js: fact, character, verse, quiz, carousel = hook + list + cta. Cast names: src/kit/characters.js.
// Week of Dec 14-20 2026: one post a day at 5 PM IST (11:30Z), between the 1 PM and 8 PM reels; styles mixed; topic = that day's reels.
const RAMK = { kid: 0.2, noQuiver: true, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0.15 };
const TAGS = '#ramayan #ramayanretold #valmikiramayan #hindumythology';
export const POSTS = {
  // ── samples (2026-12-11, PR 65) ──
  'p1-secret-fact': { slot: '', slides: [{ t: 'fact', bg: { place: 'lanka' }, accent: '#FF3B3B',
    cast: [{ c: 'RAVAN', o: { eyes: 'angry', mouth: 'grin', brow: -1, armR: 'up' }, x: 540, y: 400, s: 1.1 }],
    title: [['HIS BOON HAD', 104], ['ONE GAP', 118, 'hi']], body: 'Ravan asked Brahma: no god, demon or spirit could kill him. He skipped humans. Too weak to matter, he thought.' }] },
  'p2-character': { slot: '', slides: [{ t: 'character', accent: GOLD_(), name: 'VISHWAMITRA',
    cast: [{ c: 'VISHWAMITRA', o: { eyes: 'n', mouth: 'flat', brow: -0.3, armR: 'bless' }, x: 540, y: 360, s: 1.5 }],
    rows: [['WAS', 'A proud king who lost a fight to a sage'], ['BECAME', 'A sage himself, after thousands of years of penance'], ['SECRET', 'He gave teenage Ram 2 mantras: no hunger, no tiredness']] }] },
  'p3-verse': { slot: '', slides: [{ t: 'verse', bg: { place: 'hermitage', o: { mood: 'dawn', hut: false } }, dim: 0.35,
    cast: [{ c: 'VALMIKI', o: { eyes: 'closed', mouth: 'flat', armR: 'chest' }, x: 540, y: 470, s: 1.35 }],
    title: [['HIS GRIEF', 110], ['BECAME A POEM', 110, 'hi']], body: "A hunter shot a singing bird. Valmiki's pain came out in perfect rhythm. That verse was the world's first poem, and the start of the Ramayan." }] },
  'p4-quiz': { slot: '', slides: [{ t: 'quiz', q: ['HOW MANY MEN', "MOVED SHIVA'S BOW?"], opts: ['50', '500', '5,000', '50,000'],
    cast: [{ c: 'JANAKA', o: { eyes: 'wide', mouth: 'o', brow: 0.8, armR: 'bless', noQuiver: true }, x: 540, y: 610, s: 0.95 }] }] },
  'p5-carousel': { slot: '', slides: [
    { t: 'hook', bg: { place: 'hermitage', o: { mood: 'dawn', hut: false } }, cast: [{ c: 'VISHWAMITRA', o: { eyes: 'closed', mouth: 'flat', armR: 'bless' }, x: 300, y: 470, s: 1.15, extra: { look: 0.6 } }, { c: 'PRINCE_RAM', o: RAMK, x: 730, y: 560, s: 1.4, extra: { flip: true } }],
      title: [['2 SECRET WORDS', 112, 'hi'], ['THAT KILLED HUNGER', 84]] },
    { t: 'list', title: [['BALA', 130, 'hi'], ['& ATIBALA', 130, 'hi']], body: 'On the bank of the Sarayu, Vishwamitra taught Ram two mantras before the hunt for demons.', rows: ['No hunger', 'No thirst', 'No tiredness', 'No one his equal'] },
    { t: 'cta', bg: { place: 'forest', o: { dark: 1 } }, dim: 0.55, accent: '#FF5A3C', cast: [{ c: 'TATAKA', o: { eyes: 'angry', mouth: 'shout', brow: -1, armR: 'up' }, x: 540, y: 480, s: 1.3 }],
      title: [['NEXT, HE NEEDED THEM', 76], ['AGAINST HER', 112, 'hi']] }] },

  // ── week of Dec 14-20 ──
  'w1-mon-quiz-guha': { slot: '2026-12-14T11:30:00Z', poll: ['Guha', 'Lakshman', 'Sumantra', 'Bharat'], slides: [{ t: 'quiz', grad: ['#2F6A4A', '#0A1A12'], accent: '#7FD8FF',
    q: ['WHO FERRIED RAM', 'ACROSS THE GANGA?'], opts: ['GUHA', 'LAKSHMAN', 'SUMANTRA', 'BHARAT'],
    cast: [{ c: 'RAM', o: { eyes: 'n', mouth: 'smile' }, x: 540, y: 610, s: 0.95 }] }],
    caption: `Exiled, at the edge of the Ganga, Ram needed a boat. Who took him across? 🛶\nA) Guha  B) Lakshman  C) Sumantra  D) Bharat\nComment your answer 👇 Answer tomorrow.\n${TAGS} #guha` },
  'w2-tue-fact-curse': { slot: '2026-12-15T11:30:00Z', slides: [{ t: 'fact', bg: { place: 'forest', o: { dark: 1 } }, dim: 0.45, accent: '#B06BFF',
    cast: [{ c: 'DASHARATHA', o: { eyes: 'wide', mouth: 'o', brow: 0.9, armR: 'draw' }, x: 540, y: 420, s: 1.1 }],
    title: [['HE SHOT AT', 104], ['A SOUND', 118, 'hi']], body: 'Young Dasharatha could hit a target by sound alone. One night he heard an elephant drink. It was a boy filling a pot.' }],
    caption: `Dasharatha's greatest skill became his curse. 🏹 One arrow in the dark, aimed at a sound, decided how he would die years later.\nWould you call it fate or karma? 👇\n${TAGS} #dasharatha` },
  'w3-wed-carousel-sandals': { slot: '2026-12-16T11:30:00Z', slides: [
    { t: 'hook', bg: { place: 'ayodhyaCourt', o: { mood: 'dusk' } }, accent: '#FFD36B',
      cast: [{ c: 'BHARAT', o: { eyes: 'closed', mouth: 'flat', armR: 'up' }, x: 540, y: 470, s: 1.3 }],
      title: [['A PAIR OF SANDALS', 96, 'hi'], ['RULED A KINGDOM', 92]] },
    { t: 'list', pill: 'WHAT BHARAT DID', accent: '#FFD36B', grad: ['#5A3A08', '#140A02'], title: [['14 YEARS', 130, 'hi']], body: "Ram refused to come back. So Bharat carried Ram's sandals home on his own head.",
      rows: ['Sandals on the throne', 'Lived outside the city', 'Wore bark like Ram', 'Ruled only in Ram\'s name'] },
    { t: 'cta', bg: { place: 'forest', o: {} }, accent: '#FFD36B', cast: [{ c: 'RAM', o: { eyes: 'n', mouth: 'smile' }, x: 540, y: 460, s: 1.2 }],
      title: [['A BROTHER WHO', 80], ['NEVER TOOK THE CROWN', 76, 'hi']] }],
    caption: `Bharat could have been king. Instead he put Ram's sandals on the throne and waited 14 years. 👣\nSwipe to see what he gave up ➡️\nTag your brother 👇\n${TAGS} #bharat #paduka` },
  'w4-thu-character-anasuya': { slot: '2026-12-17T11:30:00Z', slides: [{ t: 'character', name: 'ANASUYA', accent: '#FF9EC2', grad: ['#5A1A4A', '#12040E'],
    cast: [{ c: 'AHALYA', o: { eyes: 'n', mouth: 'smile', armR: 'bless' }, x: 540, y: 360, s: 1.5 }],
    rows: [['WHO', 'Wife of the sage Atri, in a forest ashram'], ['POWER', 'In a 10-year drought her penance made the Ganga flow'], ['GIFT', 'Gave Sita jewels and a scent that would never fade']] }],
    caption: `Meet Anasuya. 🌸 When the land went dry for ten years, her penance brought water and fruit back. Then she gave Sita a gift for the hard road ahead.\nWhich forest sage should we introduce next? 👇\n${TAGS} #anasuya #sita` },
  'w5-fri-verse-promise': { slot: '2026-12-18T11:30:00Z', slides: [{ t: 'verse', bg: { place: 'forest', o: { mood: 'dusk' } }, dim: 0.4, accent: '#FFB03B',
    cast: [{ c: 'RAM', o: { eyes: 'n', mouth: 'flat', brow: -0.3 }, x: 540, y: 470, s: 1.3 }],
    title: [['ONE PROMISE', 110], ['TO THE SAGES', 110, 'hi']], body: 'Forest sages showed Ram the bones of those killed by demons. He promised to protect them. That vow put him on the road to Ravan.' }],
    caption: `Every war starts with a promise. 🔥 This was Ram's, made in front of a hill of bones.\nSave this one.\n${TAGS} #shriram` },
  'w6-sat-fact-agastya': { slot: '2026-12-19T11:30:00Z', slides: [{ t: 'fact', bg: { place: 'hermitage', o: { mood: 'day', hut: false } }, dim: 0.4, accent: '#FFC83B',
    cast: [{ c: 'VISHWAMITRA', o: { eyes: 'closed', mouth: 'grin', armR: 'chest' }, x: 540, y: 420, s: 1.1 }],
    title: [['HE DIGESTED', 104], ['A DEMON', 118, 'hi']], body: 'Demon Vatapi turned into food, got eaten, then burst out of his victims. Sage Agastya ate him and simply digested him.' }],
    caption: `The trick had killed many sages. Then Vatapi met Agastya. 😮\nFull story in our reel this week.\nDid you know this one? 👇\n${TAGS} #agastya` },
  'w7-sun-quiz-14000': { slot: '2026-12-20T11:30:00Z', poll: ['140', '1,400', '14,000', '140,000'], slides: [{ t: 'quiz', grad: ['#4A1A7A', '#0E0620'], accent: '#C86BFF',
    q: ['HOW MANY DEMONS', 'DID RAM FIGHT ALONE?'], opts: ['140', '1,400', '14,000', '140,000'],
    cast: [{ c: 'RAM', o: { eyes: 'angry', mouth: 'flat', brow: -0.6, armR: 'draw' }, x: 540, y: 610, s: 0.95 }] }],
    caption: `Khara's army came for Ram. Lakshman took Sita to a cave. Ram stood alone. How many came? ⚔️\nA) 140  B) 1,400  C) 14,000  D) 140,000\nComment your answer 👇 Answer tomorrow.\n${TAGS} #shriram` },
};
function GOLD_() { return '#FFB03B'; }
