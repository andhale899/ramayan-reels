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

# Episodes 4 to 12 (scripts 2026-12-07)

Cast colour configs are already in `src/kit/characters.js`: VASHISHTHA, TATAKA, MARICHA, SUBAHU, SHIVA, GANGA, BHAGIRATHA,
GAUTAMA, AHALYA, JANAKA, BRIDE_SITA, URMILA, MANDAVI, SHRUTAKIRTI, PARASHURAMA, MANTHARA. The places and props below are
drawn as local functions inside each episode's shots.js; move them into the kit when they are reused or need polish.

## ep04-two-mantras
- `ribbons` (glowing glyph ribbons from A to B), `cross` (red "no" sign), `bird` (still bird with "..."), places `sarayu` (teal dawn river from PL.hermitage), `silentForest` (dark trunks, red eyes).
- QA: "take my army" soldiers are small; "NOT MY BOY" glow text near 11.5 s may not show.
## ep05-tataka
- Dust-storm place and rock prop (local). Wanted: elephant prop for the hook; a giant-figure framing helper (hero at s > 1.3 crops the head).
- QA: Tataka's head crops in the hook shot; PART 6 card sits close to the caption.
## ep06-divine-weapons
- Weapon spirits with faces and folded hands (`astra`, `ring`: chakra, vajra, brahmastra, trident, mace), `nightSky` (violet, red variant), `tally` (six diyas).
- QA: Ram is large next to the weapon ring in the opening shots.
## ep07-maricha-spared
- `ashRain`, `shield` (golden dome), `sea` (dusk ocean), `splash`, `astra` (arrow with light trail), `fireArrow`.
- QA: kings in the bow shot are small; the bow string reads as a stick. Needed for ep10-11: a proper iron Shiva bow on an eight-wheeled cart, and a seated pose.
