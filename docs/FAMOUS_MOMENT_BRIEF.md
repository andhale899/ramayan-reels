# Brief: shots.js + post.md for a Hindi "famous moment" Short (lane started 2026-12-24)

script.json (Hindi, final) is already in `episodes/<id>/`. Do NOT change its texts. Ids: `fmNN-<slug>-hi`.
1. Copy the structure of `episodes/ep52-shabari-v2-hi/shots.js` (imports, `shot()`, `cut()`, S.push for extra cuts, cues,
   `endFade`). Characters: `src/kit/characters.js` (bottom = configs, ARM poses near line 44), places: `src/kit/places.js`,
   effects: `src/kit/fx.js`. Need something new (squirrel, bear, sea, bridge)? Write a local function; do NOT edit src/.
2. A cut every 1.5-3 s: split long lines into two shots (S.push with `Wd('<word>', i) - 0.08`). Vary scale: close-up, wide, insert.
   Never two figures just standing; every shot shows the action the line says.
3. OPENING (EP3 rule, most important): frame 0 is already an ACTION WITH AN OBJECT, big and bright, moving, never a fade or an
   empty scene. Two cuts in line 0. The key word huge with `FX.glowText` (110-150 px, y ~430) on the word itself.
4. Safe area: logo badge at y 92-164, so text at y >= 260. Captions below y ~1250. No text over faces. Heads not cropped:
   close-up scale <= 1.5 at y ~1520, with the end of the zoom counted. On-screen text Hindi only, short.
5. Respectful: no blood, no gore, no body shown dead. Last shot: calm end card, pill "चैनल को सब्सक्राइब करें", slow fade.
6. post.md: headings as in ep52-shabari-v2-hi. YouTube title "<hook> | रामायण Ramayan" (< 70 chars). No "भाग N". If script.json
   sources say popular retelling, write "लोककथा, वाल्मीकि रामायण में नहीं" in caption and description. CTA = subscribe.
7. Verify from the repo root: `python3 tools/hindi/check_hi.py <id>` prints OK, then
   `python3 tools/estimate.py episodes/<id> --wps 2.6 && EP=<id> NODE_PATH=$(npm root -g) node tools/capture.mjs sheet /tmp/<id>.jpg 1 8`
   and LOOK at the sheet (time 0 first). Fix blank, cropped, overlapping or tiny figures. Then delete `episodes/<id>/data`.
   No git commands. Write only inside `episodes/<id>/`.
