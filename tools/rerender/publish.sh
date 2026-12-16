#!/usr/bin/env bash
# Commit rendered episodes + queue them in autopost.json, open a PR and merge it. Usage: tools/rerender/publish.sh ep26-x ep27-y
set -e
B=claude/project-thread-8p5k4m
git fetch -q origin main && git merge -q --no-edit origin/main
python3 tools/rerender/queue.py "$@"
for E in "$@"; do n=$(echo $E | sed -E 's/^ep([0-9]+)-(.*)/EP\1-\2/')-v18; git add episodes/$E videos/$n.mp4; done
git add schedule/autopost.json tools/rerender tools/mix.py review 2>/dev/null || true
git commit -q -m "Re-render with voice 18 + scene sound: $*

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_018RtiU8ejp1zzhkBX5XNgWd"
for i in 1 2 3 4; do git push -q -u origin $B && break; sleep $((i*3)); done
BODY='<!-- claude-projects-attribution: {"github_login":"andhale899"} -->
_Requested by **Pankaj** · [project thread](https://claude.ai/code/project/chan_01Qe1WFo3PV8HndxNjSqph5a?thread=cmsg_01Qe1WFo3PV8HndxNjSqph5aPD2QWjz6ZvrhnmrLr8sCRb)_

Re-render of not-yet-published episodes with the approved EP53 sound (voice 18 Turbo Indian clone, scene music, SFX, exact-word captions), same slots. YouTube: old id moved to `ytPrev` (set Private in Studio), autopost uploads the `-v18` file. Instagram: old scheduled post replaced via tools/ig-web.

Episodes: '"$*"'

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_018RtiU8ejp1zzhkBX5XNgWd'
N=$(gh api repos/andhale899/ramayan-reels/pulls -f title="Re-render with new sound: $*" -f head=$B -f base=main -f body="$BODY" --jq .number)
gh api -X POST repos/andhale899/ramayan-reels/issues/$N/assignees -f 'assignees[]=andhale899' >/dev/null 2>&1 || true
gh api -X PUT repos/andhale899/ramayan-reels/pulls/$N/merge -f merge_method=merge --jq .merged
echo "PR $N"
# the 15-min cron often lags hours on this repo: start the auto-poster now so YouTube gets the new files
gh api -X POST repos/andhale899/ramayan-reels/actions/workflows/autopost.yml/dispatches -f ref=main && echo "autopost dispatched"
