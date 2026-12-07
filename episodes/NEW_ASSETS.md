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
## ep08-ganga-falls
- `waterfall`, `splash`, `shiva` (trident, crescent) + `jataStreams`, `horse`, `cave`, `ashMound`, `orbs` (soul lights), `river` (winding), `rathaChariot`, `ghostWoman`, `footprint`, `himalaya`.
- Gap: folded-hands pose (ARM.chest + armL) reads as raised arms.
## ep09-ahalya
- `ashPlace` (hermitage that desaturates/blooms), `ash` and `petals` particles, `eyeSlash`, translucent `unseen` figure, rough `boxCart` teaser.
- Gap: kneeling / touch-feet pose.
## ep10-shiva-bow
- `bowChest` (iron chest on eight wheels, opening lid), `pullers` (rope-pulling men), `field` (ploughed dawn field), `plough`, `KINGS` (four king configs).
- QA: chest reads a bit like a flat train car; kings crowd each other in a couple of shots.
## ep11-bow-breaks
- `giantBow` (snaps in two), `ring` (shockwave), `petals`, `bolt`, `faller` (knocked-flat pose), `mandap` (wedding canopy + fire), `KINGS`.
- QA: in the hook the bow string crosses Ram's chin; couple-shot name pills sit close to heads. Gaps: horse and rider, seated and garlanded poses.
## ep12-parashurama
- `lightning`, `rain`, `axe`, places `stormRoad`, `mahendra` (mountain).
## Sound cues
Drafts used cue names mix.py doesn't have; they were mapped to existing ones (wind/twang/splash/smoke/drone/draw/crack -> whoosh/zip/plop/sizzle/heartbeat/slide/slam). Real `twang`, `crack` (bow snap) and `wind` cues would help ep07, ep11 and ep12.
## Length
Estimated 59-65 s at 2.3 words/s (113-125 words), about the same as ep01 v2 (61 s real). Trim a line if the real voice runs long.
## Episodes 13 to 24 (local to each shots.js, candidates for the kit)
- ep13: lamp, flagString, necklace, shadowCreep; places roofCity, angerRoom. ep14: warChariot, arrowRain, boonOrb; places battleSky, nightHall. ep15: SUMANTRA, crownProp, tear, tealRoom.
- ep16: aura, dusk wall, fallen pose. ep17: glowPath, coins, staffProp, TRIJATA. ep18: sarayu, cow/herd, cloth, cart, bark outfits RAM_B/LAK_B/SITA_B.
- ep19: chariot+horse side view, crowd, sleeper, riverBand, dust, SUMANTRA/GUHA. ep20: boat, mat, campfire. ep21: confluence, raft, hut, peacock, BHARADVAJA.
- ep22: YOUNG_DASHARATHA, BLIND_FATHER/MOTHER, moonRiver, ripples, waterPot. ep23: BHARAT_W, horse+rider (looks like a camel), darkLamps. ep24: GUHA, armyField, kovidaraFlag, branch.
- Gaps: export QUEEN; kneeling/collapsed pose; endCard with comment-question pill (every episode re-implements it).
