"""EP51+ in the emotion format Pankaj loved on EP46 (2026-12-23), same rules as emotion_e2.py.
  python3 tools/soundlab/emotion_e3.py  -> episodes/ep51..53-*-e2/ (rewritten lines, shots copied) + script.json of ep54, ep55 (new)
EP51-53 keep the line count and the anchor words of their shots.js (checked below). Each entry: "text | mood intensity [pause_after]"."""
import glob, json, re, shutil
from pathlib import Path
END = "Follow for the next secret of the Ramayan. | calm"
REWRITE = {
 'ep51-kabandha-freed': [
  "A monster's dying words led Ram to his stolen wife. | wonder .8 .8",
  "Ram had just beaten a headless giant. | grave .7",
  "But Kabandha did not beg for his life. | wonder .8",
  "Burn my body. Please. Set me free. | grief 1.0 .9",
  "Once, I was a gandharva. A singer of heaven. | tender .9",
  "But I frightened holy men, and was cursed. | grief .8 .7",
  "So Ram lit the fire. | grave .8 .8",
  "And out of the flames rose a shining man! | wonder 1.0",
  "Free at last! He glowed like the sun. | triumph .9 .7",
  "Now listen to me, Ram. | grave .8",
  "Find Sugriva, a monkey king in hiding. | urgent .8",
  "He hides on Rishyamuka hill, beside Lake Pampa. | whisper .7",
  "Be his friend. And he will find her. | grave .9 .9",
  "His monkeys will search the whole earth! | triumph .9",
  "He pointed to a far hill, and was gone. | wonder .8 .8",
  "Ram looked up. And hope returned. | tender .9",
  "But first, an old woman was waiting for him. | tender .8 .9", END],
 'ep52-shabari': [
  "She waited her whole life for one guest. And he came. | wonder .8 .8",
  "Shabari lived alone in the forest. | tender .7",
  "Her teacher had left this world. | grief .7",
  "But he made her a promise. Ram will come. | whisper .8 .9",
  "So every morning, she swept the path. | tender .8",
  "She gathered sweet fruit. Maybe today? | tender .9 .8",
  "Years passed. Her hair turned white. Still, she waited. | grief .9 .9",
  "One morning, two travelers walked from the trees. | wonder .9",
  "Is it you? Is it really Ram? | grief .9 1.0",
  "Her eyes filled with tears. | tender .9",
  "She bowed, and offered a basket of berries. | tender .8",
  "Some say she tasted each one, to find the sweetest. | tender .8",
  "And Ram, a prince, ate them with joy. | triumph .7 .7",
  "She showed him where her teachers prayed. | calm",
  "My wish is done, she said. Now I can go. | tender 1.0 .9",
  "She stepped into the sacred fire, and rose as light. | wonder .9 .9",
  "Her last words? Find Sugriva. | whisper .8",
  "So Ram walked on, toward a hidden king. | grave .8 .8", END],
 'ep53-sugriva-pact': [
  "One monkey carried two armed princes up a mountain, on his shoulders! | wonder .9 .8",
  "His name was Hanuman. And he served a king in hiding. | tender .7",
  "King Sugriva, hiding from his own brother, Vali. | fear .9 .7",
  "Then came Ram, searching for his stolen wife. | grief .8",
  "Are you spies? asked Hanuman, dressed as a beggar. | wonder .8",
  "But Ram's voice won his heart. He lifted both brothers, and climbed! | triumph .9 .7",
  "At the top, Sugriva was waiting, afraid. | fear .8",
  "Hanuman lit a fire between them. | grave .8 .8",
  "Ram and Sugriva clasped hands. | tender .8",
  "Your friend is my friend. Your enemy is my enemy! | triumph .9 .9",
  "Then Sugriva brought out a small bundle. | whisper .8",
  "Inside were jewels. A woman had dropped them from the sky. | wonder .9 .9",
  "Sita's jewels! Ram could not speak. | grief 1.0 1.0",
  "Lakshman, do you know them? | grief .9 .8",
  "Only the anklets. I bowed at her feet every day. | tender 1.0 .9",
  "Ram wept. But now he had a friend, and a clue. | tender .8 .8", END],
}
NEW = {
 'ep54-seven-trees': dict(title='One Arrow, Seven Trees', episode=54, music_style='cinematic',
  sources=['Valmiki Ramayana, Kishkindha Kanda, sargas 11-12 (Vali and the buffalo demon Dundubhi; Ram flicks the skeleton away with his toe; one arrow pierces seven sal trees and the hill and returns to the quiver)'],
  moods=[(0, 'epic'), (1, 'calm'), (2, 'tense'), (6, 'calm'), (7, 'epic'), (8, 'calm'), (9, 'tense'), (13, 'epic'), (15, 'calm'), (16, 'tense'), (17, 'calm')],
  ambience=[('wind_mountain_loop', 0, 17, -31), ('birds_forest_loop', 1, 9, -31)],
  sfx=[('arrow', 0, 'bow_twang', -26), ('threw', 4, 'leaves_rustle', -27), ('flew', 7, 'sa3_whoosh_air', -27), ('lifted', 10, 'bow_handle', -26),
       ('string', 10, 'arrow_nock', -25), ('One', 11, 'bow_twang', -23), ('Four', 12, 'sa3_branch_snap', -28), ('split', 14, 'sa3_whoosh_air', -28), ('fell', 15, 'cloth_rustle', -27)],
  rows=["One arrow. Seven giant trees. And a king who did not believe. | wonder .9 .8",
  "Sugriva, a monkey king, had lost everything to his brother, Vali. | grief .8",
  "No one can beat my brother, he whispered. | fear .9 .7",
  "He killed a giant buffalo demon with his bare hands. | fear .8",
  "And he threw its body for miles! | urgent .9 .7",
  "Its bones still lay there, big as a hill. | whisper .8 .8",
  "Ram smiled. He touched the bones with one toe. | tender .8",
  "They flew across the sky! | triumph 1.0 .8",
  "But Sugriva shook his head. Dry bones are light. | grave .7",
  "Ram, can you pierce one of these trees? | wonder .8 .8",
  "Ram lifted his bow. He pulled the string. | grave .9 .9",
  "One. Two. Three. | urgent .9",
  "Four. Five. Six. | urgent 1.0",
  "Seven trees! With one arrow! | triumph 1.0 .9",
  "It split the hill behind them, and came back to his side. | wonder .9 .8",
  "Sugriva fell at his feet. Forgive me for doubting you. | grief .9 .8",
  "Now, said Ram, call your brother out to fight. | grave .9 .9", END]),
 'ep55-twin-brothers': dict(title='The Day Ram Could Not Shoot', episode=55, music_style='cinematic',
  sources=['Valmiki Ramayana, Kishkindha Kanda, sargas 12-14 (Sugriva and Vali look alike, so Ram holds his arrow; Sugriva flees and reproaches him; Lakshman ties a flowering gajapushpi creeper on Sugriva; the second challenge)'],
  moods=[(0, 'tense'), (1, 'epic'), (2, 'calm'), (4, 'epic'), (6, 'tense'), (9, 'calm'), (10, 'tense'), (12, 'calm'), (15, 'tense'), (16, 'epic'), (17, 'calm')],
  ambience=[('wind_mountain_loop', 0, 11, -31), ('birds_forest_loop', 9, 17, -31)],
  sfx=[('arrow', 0, 'arrow_nock', -25), ('fighting', 1, 'leaves_rustle', -27), ('Fists', 4, 'cloth_rustle', -26), ('lowered', 9, 'bow_handle', -27),
       ('ran', 10, 'footsteps_leaves', -25), ('picked', 13, 'leaves_rustle', -28), ('tied', 14, 'cloth_rustle', -27), ('walked', 16, 'footsteps_gravel', -26)],
  rows=["Ram had his arrow ready. But he could not shoot. | wonder .9 .9",
  "Two monkey kings were fighting. And they looked exactly the same! | urgent .9",
  "One was Sugriva, his friend. | tender .8",
  "The other was Vali, the brother who stole his throne and his wife. | grave .8",
  "Fists fell like thunder. | urgent .9",
  "Help me, Ram! Where are you? | fear 1.0 .9",
  "Ram looked at one. Then he looked at the other. | grave .8",
  "Which one is my friend? | whisper .9 1.0",
  "One mistake, and he would kill the friend he swore to save. | fear .9 .8",
  "So he lowered his bow. | grief .8 .8",
  "Sugriva ran, beaten and broken. | urgent .8",
  "Why did you not shoot? You promised me! | rage .9 .9",
  "Forgive me, said Ram. I could not tell you apart. | tender 1.0 .8",
  "Then Lakshman picked a vine, full of flowers. | tender .8",
  "He tied it around Sugriva's neck. | tender .8 .7",
  "Now, I will know you. | grave .9 .9",
  "So Sugriva walked back to his brother's gate, and roared. | triumph .9 .9", END]),
}
norm = lambda s: re.sub(r"[^a-z' ]", ' ', s.lower()).split()
def parse(r):
    text, d = [x.strip() for x in r.split('|')]; d = d.split(); ln = {'text': text, 'mood': d[0]}
    if len(d) > 1: ln['intensity'] = float(d[1])
    if len(d) > 2: ln['pause_after'] = float(d[2])
    return ln
def check(ep, i, words, text):
    miss = [w for w in words if not any(t.startswith(norm(w)[0]) for t in norm(text))]
    assert not miss, (ep, i, miss, text)
def finish(dst, s, lines):
    s['lines'] = lines; s.pop('tempo', None); s.pop('caps', None)
    s.update(gap=0.5, music_db=-17, approved=True, sound='v44-e2-2026-12-22', cb={'takes': 3, 'calm_takes': 2, 'seed': 4400})
    (dst / 'script.json').write_text(json.dumps(s, indent=1, ensure_ascii=False) + '\n')
    print(dst, len(lines), 'lines', sum(len(l['text'].split()) for l in lines), 'words')
for ep, rows in REWRITE.items():
    src, dst = Path('episodes') / ep, Path('episodes') / (ep + '-e2'); (dst / 'data').mkdir(parents=True, exist_ok=True)
    s = json.loads((src / 'script.json').read_text()); js = (src / 'shots.js').read_text(); lines = [parse(r) for r in rows]
    assert len(rows) == len(s['lines']), (ep, len(rows), len(s['lines']))
    need = re.findall(r"(?:Wd|at)\('([^']+)', (\d+)", js) + [(b, a) for a, b in re.findall(r"shot\((\d+),\s*'([^']+)'", js)]
    for w, i in need + [(x['word'], x['line']) for x in s.get('sfx', [])]: check(ep, int(i), [w], lines[int(i)]['text'])
    for f in glob.glob(str(src / f"data/music_{s['music_style']}_*")): shutil.copy(f, dst / 'data')
    shutil.copy(src / 'shots.js', dst); shutil.copy(src / 'post.md', dst)
    if 'ep52' in ep: s['sources'].append('Shabari pointing Ram to Sugriva: Ramcharitmanas, Aranya Kand (in Valmiki it is Kabandha who names Sugriva)')
    s['title'] = s['title'].replace(' (voice 44 test)', ''); finish(dst, s, lines)
base = json.loads(Path('episodes/ep50-kabandha-e2/script.json').read_text())
pron = {**json.loads(Path('episodes/ep53-sugriva-pact/script.json').read_text())['pron'], "Sugriva's": "Soogreeva's", "Vali's": "Vaalee's"}
for k, (ep, n) in enumerate((e, NEW[e]) for e in NEW):
    dst = Path('episodes') / ep; (dst / 'data').mkdir(parents=True, exist_ok=True); lines = [parse(r) for r in n['rows']]
    s = {**base, 'title': n['title'], 'episode': n['episode'], 'pron': pron, 'music_style': n['music_style'], 'sources': n['sources'],
         'moods': [{'line': a, 'mood': b} for a, b in n['moods']],
         'ambience': [{'file': f, 'from_line': a, 'to_line': b, 'db': db, **({'fade': 2.0, 'tail': 2.4} if b == 17 else {})} for f, a, b, db in n['ambience']],
         'sfx': [{'word': w, 'line': i, 'dt': -0.1, 'file': f, 'db': db, 'pan': 0.25 * (-1) ** j} for j, (w, i, f, db) in enumerate(n['sfx'])]}
    for x in s['sfx']: check(ep, x['line'], [x['word']], lines[x['line']]['text'])
    for f in glob.glob(f"episodes/ep50-kabandha-e2/data/music_{n['music_style']}_*"): shutil.copy(f, dst / 'data')
    finish(dst, s, lines)
