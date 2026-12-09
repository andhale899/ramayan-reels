// One entry per episode cover. words = 2-4 big words (line breaks = array items), hi = which line is highlighted.
// hero / side = cast names from src/kit/characters.js plus pose options. place = function in src/kit/places.js (po = extra options).
// bg = gradient for style C, accent = glow / highlight colour. Add the next episode here, then: node tools/covers.mjs build <style> epNN
const RAMK = { c: 'PRINCE_RAM', o: { kid: 0.2, noQuiver: true, eyes: 'wide', mouth: 'o', brow: 0.6, look: 0.15 } };
const ramk = (o) => ({ c: 'PRINCE_RAM', o: { ...RAMK.o, ...o } });
const SAGE = { c: 'VISHWAMITRA', o: { eyes: 'closed', mouth: 'flat', armR: 'bless' } };
export const EPISODES = {
  ep01: { n: 1, words: ['ONE ARROW', 'FIRST POEM'], hi: 1, place: 'forest', mood: 'dawn', accent: '#FFD36A', bg: ['#2E7D5B', '#0B2A1E'],
    hero: { c: 'VALMIKI', o: { eyes: 'wide', mouth: 'o', brow: 0.6, armR: 'chest' } }, side: { c: 'HUNTER', o: { eyes: 'n', mouth: 'flat', armR: 'draw' } } },
  ep02: { n: 2, words: ['NO GOD', 'COULD KILL HIM'], hi: 1, place: 'lanka', accent: '#FF3B3B', bg: ['#8E2230', '#1A0608'],
    hero: { c: 'RAVAN', o: { eyes: 'angry', mouth: 'grin', brow: -1, armR: 'up' } }, side: { c: 'BRAHMA', o: { eyes: 'closed', mouth: 'flat', armR: 'bless' } } },
  ep03: { n: 3, words: ['A GOLDEN POT', 'FROM FIRE'], hi: 0, place: 'yajnaShala', accent: '#FFB03B', bg: ['#E8742C', '#3A1408'],
    hero: { c: 'FIRE_BEING', o: { eyes: 'n', mouth: 'smile', armR: 'up' } }, side: { c: 'DASHARATHA', o: { eyes: 'wide', mouth: 'o', brow: 0.8 } } },
  ep04: { n: 4, words: ['2 SECRET', 'WORDS'], hi: 0, place: 'hermitage', mood: 'dawn', accent: '#FFD36A', bg: ['#1FA8A0', '#0E3B44'], hero: RAMK, side: SAGE },
  ep05: { n: 5, words: ['1000', 'ELEPHANTS'], hi: 0, place: 'forest', po: { dark: 1 }, accent: '#FF5A3C', bg: ['#3A6A3A', '#0E1A12'],
    hero: { c: 'TATAKA', o: { eyes: 'angry', mouth: 'shout', brow: -1, armR: 'up' } }, side: ramk({ eyes: 'n', mouth: 'flat', brow: -0.4 }) },
  ep06: { n: 6, words: ['WEAPONS', 'WITH FACES'], hi: 1, place: 'hermitage', mood: 'dusk', accent: '#FFB03B', bg: ['#E8742C', '#3A1408'], hero: RAMK, side: SAGE },
  ep07: { n: 7, words: ['RAM SPARED', 'THIS DEMON'], hi: 1, place: 'hermitage', mood: 'dark', accent: '#B06BFF', bg: ['#4A1A6A', '#120820'],
    hero: { c: 'MARICHA', o: { eyes: 'angry', mouth: 'grin', brow: -1 } }, side: ramk({ eyes: 'n', mouth: 'flat', brow: -0.4, armR: 'draw' }) },
  ep08: { n: 8, words: ['RIVER FROM', 'HEAVEN'], hi: 1, place: 'heaven', accent: '#7FD8FF', bg: ['#2F8FC0', '#0A2440'],
    hero: { c: 'SHIVA', o: { eyes: 'closed', mouth: 'smile', armR: 'up' } }, side: { c: 'GANGA', o: { mouth: 'smile', armR: 'beg' } } },
  ep09: { n: 9, words: ['NOT TURNED', 'TO STONE'], hi: 0, place: 'hermitage', mood: 'day', accent: '#FFE08A', bg: ['#8A8A9A', '#1E1E2A'],
    hero: { c: 'AHALYA', o: { eyes: 'closed', mouth: 'flat', armR: 'chest' } }, side: { c: 'GAUTAMA', o: { eyes: 'angry', mouth: 'flat', brow: -1, armR: 'point' } } },
  ep10: { n: 10, words: ['5000 MEN', 'ONE BOW'], hi: 0, place: 'ayodhyaCourt', accent: '#FFD36A', bg: ['#C8283C', '#3A0A12'], hero: ramk({ eyes: 'n', mouth: 'smile', brow: 0 }),
    side: { c: 'JANAKA', o: { eyes: 'wide', mouth: 'o', brow: 0.8, armR: 'bless', noQuiver: true } } },
  ep11: { n: 11, words: ['THE BOW', 'BREAKS'], hi: 1, place: 'ayodhyaCourt', accent: '#FFF4DC', bg: ['#F2B632', '#5A2A08'], hero: ramk({ eyes: 'angry', mouth: 'flat', brow: -0.6, armR: 'draw' }),
    side: { c: 'BRIDE_SITA', o: { eyes: 'n', mouth: 'smile', armR: 'chest' } } },
  ep12: { n: 12, words: ['HE WANTED', 'RAM'], hi: 1, place: 'hermitage', mood: 'dark', accent: '#FF3B3B', bg: ['#8E2230', '#1A0608'],
    hero: { c: 'PARASHURAMA', o: { eyes: 'angry', mouth: 'shout', brow: -1, armR: 'up' } }, side: ramk({ eyes: 'n', mouth: 'flat', brow: -0.3 }) },
};
