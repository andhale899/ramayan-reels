# New kit assets for episodes 1 to 3

All in `src/kit`, previewed in `episodes/library` (shots at t = 10.5 to 21.5; `data/lines.json` duration raised 10 to 22).

## characters.js
- Characters (use `hero(K.X, {...})`): VALMIKI, NARADA, HUNTER, BRAHMA (3 extra faces, `faces3`), VISHNU (4 arms, `fourArms`), DASHARATHA, KAUSALYA, SUMITRA, KAIKEYI, VISHWAMITRA, RISHYASHRINGA, PRINCE_RAM, PRINCE_LAKSHMAN, BHARAT, SHATRUGHNA, INDRA/AGNI/VARUNA/VAYU/KUBERA (`DEVAS`), FIRE_BEING.
- New person options: `kid` (0..1 bigger head, use with small `s`), `headTilt`. New config flags: `hair:'tiara'`, `horn`, `band`, `plainBelt`, `fourArms`, `faces3`.
- Helpers: `devaRow`, `fireBeing`, `vishnuOnShesha`, `havan`, `shesha`.
- Props/creatures: `veena`, `lotus`, `conch`, `discus`, `pot`, `baby`, `cradle`, `crane` (stand/fly/fall, flip).
## fx.js
`glow`, `flames`, `shards`, `glowText`, `streaks`, `silhouette(fn)` (flat-colour silhouette of anything drawn).
## places.js
`hermitage` (Tamasa riverbank, moods day/dawn/dusk/dark), `heaven`, `milkOcean`, `ayodhyaCourt`, `yajnaShala`, `palaceChamber`; new `dawn` mood.

## Not done well (for the build thread)
- Vishnu reclining is the standing figure rotated, so pose is stiff; Shesha hoods are simple.
- Child proportions are only a bigger head on a shrunken adult; babies are swaddled bundles.
- Crane wings are rigid polygons; no real walk cycle for birds.
- Brahma's side faces float without necks; Fire being is orange recolour plus flame layers.
- No seated pose exists (Dasharatha on throne, Valmiki writing are standing).
- Timing uses placeholder estimates; re-check cuts (esp. ep03 S03b, ep02 S17) after real audio.
