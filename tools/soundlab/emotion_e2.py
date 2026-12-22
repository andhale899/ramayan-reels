"""Emotion remake "e2" of EP46-50 (Pankaj, 2026-12-22: "use the 44 formula from the bake-off ... 5 episodes with emotion, touch, script").
  python3 tools/soundlab/emotion_e2.py      -> episodes/<id>-e2/ (script.json + shots.js + music), ready for the render44 Action
What changes vs the first voice 44 pass: lines rewritten to be ACTED (short sentences, spoken questions, a name called out),
emotion strength at the bake-off level (intensity 0.7-1.0, few "calm" lines), natural speed (no tempo), longer pauses before reveals.
Same line count and the same anchor words per line, so shots.js, sfx and music cues stay valid.
Each entry: "text | mood intensity [pause_after]"."""
import glob, json, re, shutil
from pathlib import Path
END = "Follow for the next secret of the Ramayan. | calm"
E2 = {
 'ep46-empty-hut': [
  "Ram ran home. And the silence told him everything. | fear .9 .8",
  "He was a prince, living in the forest with his wife, Sita. | tender .7",
  "A demon had just cried out in his voice. | urgent .8",
  "Jackals howled. Birds screamed. | fear .9",
  "On the road, he met his brother, Lakshman. | urgent .7",
  "Why did you leave her alone? | rage .8 .9",
  "Lakshman bowed his head. | grief .7",
  "Sita herself had sent him away. | grave .8",
  "It was a trick. And it was too late. | grief .9 .9",
  "They ran back through the dark trees. | urgent .9",
  "The hut stood quiet. | whisper .8",
  "The door was open. | fear .8 1.0",
  "The garden was trampled. Her flowers lay scattered. | grave .8",
  "Sita! Sita! Where are you? | grief 1.0 1.1",
  "The hut was empty. | whisper .9 1.0",
  "Ram's hands began to shake. | grief .8",
  "The strongest man in the forest could not stand. | grief .9",
  "Then he turned to the trees, and began to ask them. | tender .8 .8", END],
 'ep47-ram-asks-trees': [
  "Grief can make the strongest man talk to trees. | grief .8 .8",
  "Ram had lost his wife, Sita. | grave .8",
  "He ran into the forest, calling her name. | urgent .8",
  "Kadamba tree! Have you seen her? | grief .9",
  "Ashoka tree, take my sorrow away. | grief 1.0 .8",
  "He asked the river. He asked the hills. | tender .8",
  "No one spoke. | whisper .9 1.0",
  "Then he saw the deer, standing in a line. | wonder .7",
  "They looked at Ram, and turned south. | wonder .8",
  "On the ground lay flowers. Sita's flowers. | grief .9 .9",
  "Beside them, giant footprints, and a broken bow. | fear .8",
  "A smashed chariot lay in pieces. | grave .8",
  "And Ram's sorrow turned into rage. | urgent .9",
  "I will burn the whole world! | rage .85 .9",
  "The trees shook. The birds fled. | fear .8",
  "His brother Lakshman held his hands. | tender .8",
  "Be calm, brother. Anger will not bring her back. | tender .9 .8",
  "Ram breathed, and lowered his bow. | grave .6",
  "Then, ahead of them, something huge lay breathing. | fear .8 .8", END],
 'ep48-jatayu-last-words': [
  "This bird stayed alive just long enough to say one name. | wonder .8 .8",
  "Ram and Lakshman were searching for Sita. | urgent .7",
  "In the forest, a huge shape lay on the red earth. | fear .8",
  "A demon, Ram thought. | fear .7",
  "He raised his bow. | urgent .9",
  "Who are you? | rage .7 .8",
  "It was Jatayu, the old vulture king. | wonder .7",
  "His wings were cut. | grief .8 .7",
  "Ram feared the worst. | fear .7",
  "But the bird whispered one name. Ravan. | whisper .9 1.0",
  "He carried her south. | grave .9",
  "I fought him. He cut my wings. | grief .9 .8",
  "Ram dropped his bow. | grave .7",
  "He knelt, and held the dying bird. | tender .9",
  "But his breath was leaving him. | grief .8",
  "He had waited, only to say that name. | tender .9",
  "The old bird closed his eyes, in Ram's arms. | whisper .8 1.0",
  "And Ram wept, as if for his own father. | grief 1.0 .9",
  "Then he did what no prince had ever done for a bird. | wonder .8 .8", END],
 'ep49-jatayu-funeral': [
  "A king's son did for a bird what sons do for their fathers. | wonder .8 .8",
  "Ram had lost his wife, Sita. | grave .8",
  "A demon king had stolen her. | fear .7",
  "And the old vulture, Jatayu, died trying to save her. | grief .8 .7",
  "Ram held him close, and wept. | grief .9",
  "This bird is as dear to me as my father. | tender 1.0 .9",
  "He built the pyre with his own hands. | grave .8",
  "Gently, he lifted the great bird onto it. | tender .9",
  "A prince bowed to a bird. | wonder .8 .9",
  "He lit the fire. Smoke rose into a golden sky. | grave .8",
  "He poured water for the bird's spirit. | tender .8",
  "That is what a son does. | whisper .8 1.0",
  "Go, noble friend. Go to the highest worlds. | grief .9 .9",
  "And a bird of light rose from the flames. | wonder 1.0 .8",
  "Ram wiped his tears. | tender .7",
  "Then he and Lakshman turned south. | grave .7",
  "Ahead, a dark forest, where the trees seemed to grab at them. | fear .8 .8", END],
 'ep50-kabandha': [
  "This monster had no head. His mouth was in his stomach. | fear .9 .8",
  "Ram was hunting for his stolen wife, Sita. | grave .7",
  "With Lakshman, he walked into a dark, silent forest. | fear .7",
  "Suddenly, two huge arms swung out of the trees! | urgent 1.0",
  "Each arm stretched for miles. | wonder .8",
  "It was Kabandha. A giant with no head. | fear .9 .7",
  "One glowing eye burned in his chest. | fear .8",
  "A mouth gaped in his belly. | fear .9 .7",
  "He seized both brothers, and dragged them in. | urgent .9",
  "Lakshman cried out. Ram stayed calm. | grave .7",
  "Brother. We must cut his arms. | grave .9 .7",
  "Two swords flashed in the dark. | triumph .9",
  "The giant's arms fell away like shadows. | triumph .8 .8",
  "Who are you, brave ones? | wonder .8",
  "Ram told him his name, and his quest. | calm",
  "A curse had made him this way. | grief .7",
  "Burn my body, he whispered, and I will tell you who can find Sita. | whisper .9 .9", END],
}
norm = lambda s: re.sub(r"[^a-z' ]", ' ', s.lower()).split()
for ep, rows in E2.items():
    src, dst = Path('episodes') / ep, Path('episodes') / (ep + '-e2'); (dst / 'data').mkdir(parents=True, exist_ok=True)
    s = json.loads((src / 'script.json').read_text()); js = (src / 'shots.js').read_text()
    assert len(rows) == len(s['lines']), (ep, len(rows), len(s['lines']))
    keys = {int(a): b for a, b in re.findall(r"shot\((\d+),\s*'([^']+)'", js)}
    lines = []
    for i, r in enumerate(rows):
        text, d = [x.strip() for x in r.split('|')]; d = d.split(); ln = {'text': text, 'mood': d[0]}
        if len(d) > 1: ln['intensity'] = float(d[1])
        if len(d) > 2: ln['pause_after'] = float(d[2])
        need = [keys[i]] + [x['word'] for x in s.get('sfx', []) if x['line'] == i]
        miss = [w for w in need if not any(t.startswith(norm(w)[0]) for t in norm(text))]
        assert not miss, (ep, i, miss, text)
        lines.append(ln)
    s['lines'] = lines; s.pop('tempo', None); s['gap'] = 0.5; s['music_db'] = -17; s['approved'] = False; s['sound'] = 'v44-e2-2026-12-22'
    s['cb'] = {'takes': 3, 'calm_takes': 2, 'seed': 4400}
    (dst / 'script.json').write_text(json.dumps(s, indent=1, ensure_ascii=False) + '\n'); shutil.copy(src / 'shots.js', dst / 'shots.js')
    for f in glob.glob(str(src / 'data/music_*')): shutil.copy(f, dst / 'data')
    if (src / 'post.md').exists(): shutil.copy(src / 'post.md', dst / 'post.md')
    print(dst, len(lines), 'lines', sum(len(l['text'].split()) for l in lines), 'words')
