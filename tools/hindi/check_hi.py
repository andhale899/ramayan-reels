"""Check Hindi episode copies before voicing (no voice needed).

  python3 tools/hindi/check_hi.py ep01-first-poem-hi [...]      (or: all)

Per episode: same number of lines as the English, no Latin letters left in narration, every script.json "sfx" word
and every shots.js anchor (shot(i, 'w'), Wd('w', i), at('w', i)) is the start of a word in that Hindi line, no
English on-screen text left in shots.js string literals, estimated length (tools/estimate.py at 2.3 words/s,
~0.87 x that is the real Chatterbox length at tempo 1.15) <= 80 s so the reel stays <= ~70 s, then capture.mjs check.
"""
import json, os, re, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
nw = lambda w: re.sub(r"[^\w\u0900-\u097F']+|_", '', str(w).lower())
# string literals that are code, not on-screen text
CODEISH = re.compile(r"^(#[0-9A-Fa-f]{3,8}|[a-z_][a-z0-9_]*|[a-z]+( [a-z]+)*|rgba?\(.*\)|\d.*|[\w./-]+\.(js|png|jpg|wav|mp3))$")

def words_of(text): return [nw(w) for w in text.split() if nw(w)]

def has(line_words, w): w = nw(w); return bool(w) and any(x.startswith(w) for x in line_words)

def check(eid):
    P = ROOT / 'episodes' / eid; errs = []
    S = json.loads((P / 'script.json').read_text())
    E = json.loads((ROOT / 'episodes' / S['en_id'] / 'script.json').read_text())
    if len(S['lines']) != len(E['lines']): errs.append(f"{len(S['lines'])} lines, English has {len(E['lines'])}")
    LW = [words_of(l['text']) for l in S['lines']]
    for i, l in enumerate(S['lines']):
        if re.search(r'[A-Za-z]', l['text']): errs.append(f'line {i} still has Latin letters: {l["text"][:60]}')
    if (m := re.match(r'ep(\d+)', eid)) and int(m[1]) >= 53 and 'सब्सक्राइब' not in S['lines'][-1]['text']:
        errs.append('last line has no spoken subscribe line (docs/HINDI.md, EP53 onwards)')
    if not S.get('title_hi'): errs.append('title_hi empty')
    for c in S.get('sfx', []):
        if c['line'] >= len(LW) or not has(LW[c['line']], c.get('word', '')): errs.append(f"sfx word not in line {c['line']}: {c.get('word')}")
    js = (P / 'shots.js').read_text()
    for m in re.finditer(r"\bshot\(\s*(\d+)\s*,\s*'([^']*)'", js):
        i, w = int(m[1]), m[2]
        if i < len(LW) and w and not has(LW[i], w): errs.append(f'shot {i} anchor not in line: {w}')
    for m in re.finditer(r"\b(?:Wd|at)\(\s*'([^']*)'\s*,\s*(\d+)", js):
        w, i = m[1], int(m[2])
        if i < len(LW) and not has(LW[i], w): errs.append(f'Wd/at anchor not in line {i}: {w}')
    for m in re.finditer(r"(['\"`])((?:(?!\1).){2,}?)\1", js):
        s = m[2]
        if re.search(r'[A-Z]{2,}|[A-Za-z]{3,} [A-Za-z]{3,}', s) and not CODEISH.match(s) and not re.search(r'\bnote:\s*$', js[max(0, m.start() - 8):m.start()]) \
                and not js[max(0, m.start() - 8):m.start()].rstrip().endswith('note:') and '//' not in js[js.rfind('\n', 0, m.start()):m.start()]:
            errs.append(f'English on-screen text? {s[:50]}')
    for f in ('lines.json', 'words.json'): (P / 'data' / f).unlink(missing_ok=True)
    est = subprocess.run([sys.executable, 'tools/estimate.py', str(P), '--wps', '2.3'], cwd=ROOT, capture_output=True, text=True).stdout
    m = re.search(r'([\d.]+) s', est); sec = float(m[1]) if m else 999
    if sec > 80: errs.append(f'too long: estimate {sec:.0f} s (> 80 s = over ~70 s real); shorten lines')
    env = dict(os.environ, EP=eid, NODE_PATH=os.environ.get('NODE_PATH') or subprocess.run(['npm', 'root', '-g'], capture_output=True, text=True).stdout.strip())
    out = subprocess.run(['node', 'tools/capture.mjs', 'check'], cwd=ROOT, env=env, capture_output=True, text=True)
    if 'CHECK OK' not in out.stdout: errs.append('capture check: ' + (out.stdout + out.stderr)[-400:])
    for f in ('lines.json', 'words.json'): (P / 'data' / f).unlink(missing_ok=True)
    try: (P / 'data').rmdir()
    except OSError: pass
    print(f"{eid}: {'OK' if not errs else 'FIX'}  est {sec:.0f} s (~{sec * 0.87:.0f} s real)")
    for e in errs: print('   -', e)
    return not errs

ids = sys.argv[1:]
if ids == ['all']: ids = sorted(p.name for p in (ROOT / 'episodes').glob('ep*-hi') if (p / 'script.json').exists())
sys.exit(0 if all([check(i) for i in ids]) else 1)
