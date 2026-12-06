// Asset library preview: one shot per sheet, shot i is on screen at t = i + 0.5 (0..9 original, 10..21 ep01-03 kit).
// Render: EP=library node tools/capture.mjs frames review/lib "0.5,1.5,...,21.5"
import { ctx } from '../../src/core/lib.js';
import * as C from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
import * as FX from '../../src/kit/fx.js';
const lab = (t, x, y) => { ctx.font = '900 40px Inter'; ctx.textAlign = 'center'; ctx.fillStyle = '#22171A'; ctx.fillText(t, x, y); };
export function buildShots() {
  const S = [
    { id: 'cast1', at: 0, zoom: 0, draw(lt) { ctx.fillStyle = '#F4EDE0'; ctx.fillRect(-300, -300, 1700, 2500);
      C.hero(C.RAM, { x: 270, y: 560, s: 0.48, armR: C.ARM.bowHold, holdR: (x, y) => C.bow(x, y, 0, 1) }); lab('RAM', 270, 820);
      C.hero(C.LAKSHMAN, { x: 800, y: 560, s: 0.48, armR: C.ARM.point }); lab('LAKSHMAN', 800, 820);
      C.hero(C.SITA, { x: 270, y: 1180, s: 0.48, armR: C.ARM.bless, mouth: 'smile' }); lab('SITA', 270, 1440);
      C.hero(C.HANUMAN, { x: 800, y: 1180, s: 0.48, armR: C.ARM.up, holdR: (x, y, a) => C.mace(x, y, a - Math.PI, 0.8) }); lab('HANUMAN', 800, 1440);
      C.hero(C.SAGE, { x: 270, y: 1760, s: 0.42, armR: C.ARM.beg, holdR: (x, y) => C.bowl(x, y - 20, 1), holdL: (x, y) => C.staff(x, y, 0) }); lab('SAGE (RAVAN)', 270, 1900);
      C.hero(C.RAVAN, { x: 800, y: 1760, s: 0.36, armR: C.ARM.up, t: lt }); lab('RAVAN', 800, 1900);
    } },
    { id: 'cast2', at: 1, zoom: 0, draw(lt) { ctx.fillStyle = '#F4EDE0'; ctx.fillRect(-300, -300, 1700, 2500);
      C.deer(500, 450, 1.3, null, lt); lab('GOLDEN DEER', 540, 700);
      C.demonShadow(260, 1000, 0.6, 1, lt); C.deer(700, 1100, 0.9, 1.2, lt, 1); lab('MARICHA', 540, 1300);
      C.jatayu(420, 1550, 0.9, 0.7, lt); lab('JATAYU', 760, 1800);
    } },
    { id: 'chariot', at: 2, zoom: 0, draw(lt) { PL.sky(lt); C.chariotBack(540, 1000, 0.9, lt); C.hero(C.RAVAN, { x: 640, y: 800, s: 0.5, t: lt }); C.hero(C.SITA, { x: 420, y: 820, s: 0.48, armL: [-2.4, 0.2], eyes: 'wide', mouth: 'o', look: -0.6 }); C.chariotFront(540, 1000, 0.9, lt); } },
    { id: 'panchavati', at: 3, zoom: 0, draw(lt) { PL.panchavati(lt, { rekha: 1 }); } },
    { id: 'forest', at: 4, zoom: 0, draw(lt) { PL.forest(lt, {}); } },
    { id: 'lanka', at: 5, zoom: 0, draw(lt) { PL.lanka(lt); } },
    { id: 'dusk', at: 6, zoom: 0, draw(lt) { PL.panchavati(lt, { mood: 'dusk' }); } },
    { id: 'red', at: 7, zoom: 0, draw(lt) { PL.redSky(lt); } },
    { id: 'ayodhya', at: 8, zoom: 0, draw(lt) { PL.ayodhya(lt); } },
    { id: 'vatika', at: 9, zoom: 0, draw(lt) { PL.ashokVatika(lt); C.hero(C.SITA, { x: 380, y: 1260 - C.FEET * 0.7, s: 0.7, eyes: 'sad', mouth: 'frown' }); } },
    // ---- kit for episodes 1-3 ----
    { id: 'sages', at: 10, zoom: 0, draw(lt) { ctx.fillStyle = '#F4EDE0'; ctx.fillRect(-300, -300, 1700, 2500);
      C.hero(C.VALMIKI, { x: 270, y: 560, s: 0.48, armR: C.ARM.bless, mouth: 'smile', holdL: (x, y) => C.kamandal(x, y + 20, 0.9) }); lab('VALMIKI', 270, 820);
      C.hero(C.NARADA, { x: 800, y: 560, s: 0.48, armL: [-0.5, -1.2], armR: C.ARM.bless, mouth: 'smile', holdL: (x, y) => C.veena(x + 20, y - 30, 0.15, 0.8) }); lab('NARADA', 800, 820);
      C.hero(C.VISHWAMITRA, { x: 270, y: 1180, s: 0.48, armR: C.ARM.point, eyes: 'angry', brow: -1, mouth: 'frown' }); lab('VISHWAMITRA', 270, 1440);
      C.hero(C.RISHYASHRINGA, { x: 800, y: 1180, s: 0.48, armR: C.ARM.chest, mouth: 'smile', holdL: (x, y) => C.kamandal(x, y + 20, 0.9) }); lab('RISHYASHRINGA', 800, 1440);
      C.hero(C.HUNTER, { x: 270, y: 1760, s: 0.42, armR: C.ARM.draw, holdR: (x, y) => C.bow(x, y, 0, 0.8, 0.4), eyes: 'n', mouth: 'flat' }); lab('HUNTER', 270, 1900);
      C.hero(C.DASHARATHA, { x: 800, y: 1760, s: 0.42, armR: C.ARM.bless, mouth: 'smile', eyes: 'sad' }); lab('DASHARATHA', 800, 1900);
    } },
    { id: 'gods', at: 11, zoom: 0, draw(lt) { ctx.fillStyle = '#F4EDE0'; ctx.fillRect(-300, -300, 1700, 2500);
      C.hero(C.BRAHMA, { x: 270, y: 560, s: 0.48, t: lt, armR: C.ARM.bless, holdL: (x, y) => C.lotus(x, y + 30, 0.5), mouth: 'smile' }); lab('BRAHMA', 270, 820);
      C.hero(C.VISHNU, { x: 800, y: 560, s: 0.48, t: lt, armR: C.ARM.bless, mouth: 'smile' }); lab('VISHNU', 800, 820);
      C.hero(C.FIRE_BEING, { x: 270, y: 1180, s: 0.48, t: lt, armR: [1.2, 0.5], holdR: (x, y) => C.pot(x, y + 90, 0.45, 1, lt) }); lab('FIRE BEING (hero)', 270, 1440);
      C.devaRow(800, 1290, 0.3, lt, { n: 3, gap: 130 }); lab('DEVAS', 800, 1345);
      C.devaRow(540, 1890, 0.3, lt, { n: 5, gap: 190, raise: true }); lab('INDRA  AGNI  VARUNA  VAYU  KUBERA', 540, 1585);
    } },
    { id: 'family', at: 12, zoom: 0, draw(lt) { ctx.fillStyle = '#F4EDE0'; ctx.fillRect(-300, -300, 1700, 2500);
      C.hero(C.KAUSALYA, { x: 200, y: 560, s: 0.46, armR: C.ARM.bless, mouth: 'smile' }); lab('KAUSALYA', 200, 820);
      C.hero(C.SUMITRA, { x: 540, y: 560, s: 0.46, armR: C.ARM.bless, mouth: 'smile' }); lab('SUMITRA', 540, 820);
      C.hero(C.KAIKEYI, { x: 880, y: 560, s: 0.46, armR: C.ARM.bless, mouth: 'smile' }); lab('KAIKEYI', 880, 820);
      C.hero(C.PRINCE_RAM, { x: 150, y: 1180, s: 0.56, kid: 1, armR: C.ARM.bless, mouth: 'smile' }); lab('RAM', 150, 1440);
      C.hero(C.PRINCE_LAKSHMAN, { x: 420, y: 1180, s: 0.56, kid: 1, armR: C.ARM.bless, mouth: 'smile' }); lab('LAKSHMAN', 420, 1440);
      C.hero(C.BHARAT, { x: 690, y: 1180, s: 0.56, kid: 1, armR: C.ARM.bless, mouth: 'smile' }); lab('BHARAT', 690, 1440);
      C.hero(C.SHATRUGHNA, { x: 940, y: 1180, s: 0.56, kid: 1, armR: C.ARM.bless, mouth: 'smile' }); lab('SHATRUGHNA', 930, 1440);
      C.hero(C.DASHARATHA, { x: 270, y: 1760, s: 0.34, armR: C.ARM.bless, mouth: 'smile' });
      C.hero(C.PRINCE_RAM, { x: 560, y: 1760, s: 0.34, armR: C.ARM.down, mouth: 'smile' }); lab('ADULT vs KID PROPORTIONS', 540, 1900);
    } },
    { id: 'props1', at: 13, zoom: 0, draw(lt) { ctx.fillStyle = '#F4EDE0'; ctx.fillRect(-300, -300, 1700, 2500);
      C.crane(300, 420, 1.0, { t: lt, flap: 0.5 }); lab('CRANE (stand)', 300, 700);
      C.crane(780, 380, 0.9, { pose: 'fly', flap: 0.5 + 0.5 * Math.sin(lt * 9), flip: true }); lab('CRANE (fly, flip)', 780, 700);
      C.crane(300, 1000, 0.9, { fall: 0.8, flap: 0, t: lt }); lab('CRANE (falls)', 300, 1280);
      C.crane(760, 1000, 0.9, { t: lt, flap: 1, call: 1 }); lab('CRANE (dance)', 760, 1280);
      C.veena(150, 1560, 0.3, 0.7); lab('VEENA', 150, 1900);
      C.lotus(400, 1760, 1.0); lab('LOTUS', 400, 1900);
      C.conch(620, 1700, -0.3, 1.0); lab('CONCH', 620, 1900);
      C.discus(860, 1720, 0.8, lt); lab('DISCUS', 860, 1900);
    } },
    { id: 'props2', at: 14, zoom: 0, draw(lt) { ctx.fillStyle = '#F4EDE0'; ctx.fillRect(-300, -300, 1700, 2500);
      C.pot(280, 520, 1.3, 1, lt); lab('GOLDEN POT (glow)', 280, 590);
      C.pot(780, 520, 1.0, 0, lt); lab('POT (plain)', 780, 590);
      C.cradle(540, 1000, 0.9, lt); lab('CRADLE + BABIES', 540, 1090);
      C.havan(300, 1560, 0.8, lt, 1); lab('HAVAN KUND', 300, 1700);
      C.shesha(780, 1700, 0.5, lt); lab('SHESHA', 780, 1780);
    } },
    { id: 'fire', at: 15, zoom: 0, draw(lt) { PL.yajnaShala(lt, { glow: 1 }); C.havan(540, 1280, 1.1, lt, 1); C.fireBeing(540, 1180, 0.9, lt); } },
    { id: 'vishnu', at: 16, zoom: 0, draw(lt) { PL.milkOcean(lt); C.vishnuOnShesha(540, 1180, 1, lt); } },
    { id: 'hermitage', at: 17, zoom: 0, draw(lt) { PL.hermitage(lt); C.crane(300, 700, 0.5, { pose: 'fly', flap: 0.5 + 0.5 * Math.sin(lt * 8), t: lt }); C.hero(C.VALMIKI, { x: 480, y: 1250 - C.FEET * 0.8, s: 0.8, armR: C.ARM.bless, mouth: 'smile' }); } },
    { id: 'heaven', at: 18, zoom: 0, draw(lt) { PL.heaven(lt); C.hero(C.BRAHMA, { x: 540, y: 1280 - C.FEET * 0.8, s: 0.8, t: lt, armR: C.ARM.bless, mouth: 'smile' }); } },
    { id: 'court', at: 19, zoom: 0, draw(lt) { PL.ayodhyaCourt(lt); C.hero(C.DASHARATHA, { x: 540, y: 1330 - C.FEET * 0.75, s: 0.75, armR: C.ARM.bless, mouth: 'smile', eyes: 'sad' }); } },
    { id: 'yajna', at: 20, zoom: 0, draw(lt) { PL.yajnaShala(lt, { glow: 0.2 }); C.hero(C.RISHYASHRINGA, { x: 300, y: 1300 - C.FEET * 0.8, s: 0.8, armR: C.ARM.bless }); } },
    { id: 'chamber', at: 21, zoom: 0, draw(lt) { PL.palaceChamber(lt, { night: true }); C.hero(C.KAUSALYA, { x: 540, y: 1330 - C.FEET * 0.78, s: 0.78, armR: C.ARM.bless, mouth: 'smile' }); } },
  ];
  return { shots: S, cues: [] };
}
