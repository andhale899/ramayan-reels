#!/usr/bin/env python3
"""Builds docs/DASHBOARD.md: one page with every episode (script, video, music, slot, links, stats, status).
Inputs (all in the repo, no tokens needed): episodes/*/script.json, schedule/autopost.json,
schedule/extra.json (episodes not in the autopost queue, e.g. EP1), schedule/stats.json (filled by stats checks),
schedule/needs-pankaj.md (open asks), videos/. Run: python3 tools/dashboard.py  (the dashboard Action runs it)."""
import json, glob, os, re, datetime as dt
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def load(p, d):
    p = os.path.join(R, p)
    return json.load(open(p)) if os.path.exists(p) else d
IST, BA = dt.timedelta(hours=5, minutes=30), dt.timedelta(hours=-3)
now = dt.datetime.now(dt.timezone.utc)
sched = {e['id']: e for e in load('schedule/autopost.json', {}).get('episodes', [])}
for k, v in load('schedule/extra.json', {}).get('episodes', {}).items():
    sched.setdefault(k, {}).update(v)
stats = load('schedule/stats.json', {}).get('episodes', {})
videos = sorted(os.listdir(os.path.join(R, 'videos'))) if os.path.isdir(os.path.join(R, 'videos')) else []
STEPS = ['scripted', 'voiced', 'rendered', 'scheduled', 'live']
rows, cal, todo, cards, igman, review = [], [], [], [], [], []
for sj in sorted(glob.glob(os.path.join(R, 'episodes/ep*/script.json'))):
    d = os.path.dirname(sj); eid = os.path.basename(d)
    if eid.startswith('ep00'): continue
    s = json.load(open(sj)); n = s.get('episode', int(re.sub(r'\D', '', eid[:4]) or 0))
    sc = sched.get(eid, {})
    vid = sc.get('video') or next((v for v in reversed(videos) if v.lower().startswith(f'ep{n:02d}-')), None)
    voiced = os.path.exists(f'{d}/data/mix.wav') or os.path.exists(f'{d}/data/lines.json')
    rendered = bool(vid) or bool(glob.glob(f'{d}/renders/*.mp4'))
    slot = sc.get('slot'); t = dt.datetime.fromisoformat(slot.replace('Z', '+00:00')) if slot else None
    yt, ig = sc.get('yt'), sc.get('ig')
    st = 'scripted'
    if voiced: st = 'voiced'
    if rendered: st = 'rendered'
    if t and (yt or ig): st = 'scheduled'
    if t and t <= now and (yt or ig): st = 'live'
    pend = s.get('approved') is False
    bar = ' '.join(('🟢' if STEPS.index(x) <= STEPS.index(st) else '⚪') for x in STEPS)
    slot_s = f"{(t+IST):%a %d %b %I:%M %p} IST<br>{(t+BA):%a %I:%M %p} BA" if t else '-'
    ytl = f"[YT](https://youtube.com/shorts/{yt})" if yt else ('YT pending' if t else '-')
    igv = sc.get('ig_url') or (f"https://instagram.com/reel/{ig}" if ig and ig not in ('manual', 'scheduled') else None)
    igl = f"[IG]({igv})" if igv else ('IG by hand' if ig == 'manual' else 'IG scheduled' if ig == 'scheduled' else '-')
    vl = f"[{vid}](../videos/{vid})" if vid else '-'
    hook = (s.get('lines') or [{}])[0].get('text', '')[:90]
    m = s.get('music_style') or ('devotional' if n <= 4 else '-')
    stt = stats.get(eid, {})
    sv = ' / '.join(f"{k} {stt[k]}" for k in ('ig_views', 'yt_views', 'likes', 'shares', 'avg_watch') if k in stt) or '-'
    rows.append(f"| {n} | [{s.get('title', eid)}](../episodes/{eid}/script.json) · [post](../episodes/{eid}/post.md) | {bar} {st}{' ⏳ needs your OK' if pend else ''} | {m} | {slot_s} | {ytl} · {igl} | {vl} | {sv} |")
    if t: cal.append((t, n, s.get('title', eid), st))
    if t and not yt and t > now: todo.append(f"- EP{n}: YouTube not uploaded yet (slot {(t+IST):%a %I:%M %p} IST). The autopost Action uploads it if the file is in videos/.")
    if ig == 'manual' and t and t > now: igman.append(f"EP{n}")
    thumb = f"![](https://i.ytimg.com/vi/{yt}/mqdefault.jpg)<br>" if yt else ''
    card = (f"<details{' open' if pend else ''}><summary><b>EP{n} · {s.get('title', eid)}</b> ({st}, music: {m})</summary>\n\n{thumb}\n**Hook:** {hook}\n\n"
                 + '\n'.join(f"> {l.get('text','')}" for l in s.get('lines', [])) + "\n\n</details>")
    (review if pend else cards).append(card)
out = [f"# Ramayan Retold dashboard\n\n_Auto-built by `tools/dashboard.py` on {(now+IST):%a %d %b %Y, %I:%M %p} IST "
       f"({(now+BA):%I:%M %p} Buenos Aires). Do not edit by hand: it is rebuilt when episodes, schedule or stats change._\n",
       "Status: 🟢 = done, in order: scripted, voiced, rendered, scheduled, live.\n",
       "## Needs Pankaj\n"]
if igman: todo.append(f"- Instagram is posted by hand for {', '.join(igman)}. Check they are in the IG scheduled list.")
np = os.path.join(R, 'schedule/needs-pankaj.md')
manual = open(np).read().strip() if os.path.exists(np) else ''
out.append((manual + '\n' if manual else '') + ('\n'.join(todo) if todo else '- Nothing automatic is waiting.') + '\n')
if review:
    out.append("## Scripts to approve\n\nFull transcripts below (one line = one spoken sentence). Reply in the project chat with OK, or the episode number and what to change. Nothing is voiced or rendered until you approve.\n")
    out += review
out.append("## Episodes\n\n| # | script | status | music | slot (IST / Buenos Aires) | links | video | stats (views / likes / shares / avg watch) |\n|---|---|---|---|---|---|---|---|")
out += rows
out.append("\n## Calendar (next posts)\n")
up = [c for c in sorted(cal) if c[0] > now - dt.timedelta(hours=24)]
out += [f"- {(t+IST):%a %d %b %I:%M %p} IST · EP{n} {ti} ({st})" for t, n, ti, st in up] or ['- No slots scheduled.']
out.append("\n## What works (music style vs stats)\n")
by = {}
for sj in glob.glob(os.path.join(R, 'episodes/ep*/script.json')):
    eid = os.path.basename(os.path.dirname(sj)); stt = stats.get(eid)
    if stt and ('ig_views' in stt or 'yt_views' in stt):
        m = json.load(open(sj)).get('music_style', 'devotional')
        by.setdefault(m, []).append(stt.get('ig_views', 0) + stt.get('yt_views', 0))
out += [f"- {m}: {len(v)} episodes, avg {sum(v)//len(v)} views" for m, v in sorted(by.items())] or \
       ['- No stats yet. Stats checks write schedule/stats.json, then this fills in.']
out.append("\n## Scripts\n")
out += cards
open(os.path.join(R, 'docs/DASHBOARD.md'), 'w').write('\n'.join(out) + '\n')
print('wrote docs/DASHBOARD.md,', len(rows), 'episodes')
