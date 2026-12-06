// Asset library preview: one shot per sheet (t 0 cast A, 1 cast B, 2..6 places). Render: EP=library node tools/capture.mjs frames review/lib "0.5,1.5,2.5,3.5,4.5,5.5,6.5"
import { ctx } from '../../src/core/lib.js';
import * as C from '../../src/kit/characters.js';
import * as PL from '../../src/kit/places.js';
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
  ];
  return { shots: S, cues: [] };
}
