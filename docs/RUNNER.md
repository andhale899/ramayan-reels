# Public runner repo (free GitHub Actions minutes)

Since 2026-12-11 every Action runs in the **public** repo `andhale899/studio-runner`, because the private repo ran out of
Actions minutes (public repos get unlimited free minutes). The runner holds only workflow files; a source copy is in
`runner/` here (edit there AND push the same change to studio-runner).

How it works: each job checks out this private repo with the secret `PRIVATE_REPO_TOKEN` (fine-grained token, Contents
read/write on ramayan-reels only), runs the same tools as before, and pushes results back here.

| workflow (in studio-runner) | when | what |
|---|---|---|
| autopost | every 15 min + manual | YT upload/schedule; full log saved to `schedule/autopost-last.log` here |
| dashboard | hourly + after autopost + manual | rebuilds `docs/DASHBOARD.md` |
| kaggle-audio | manual (episode ids) | Kaggle GPU voice/music -> `episodes/<id>/data/` |
| cpu-voice | manual / auto fallback | CPU voice -> `episodes/<id>/data/` |

Start a run (agent): `gh api -X POST repos/andhale899/studio-runner/actions/workflows/kaggle-audio.yml/dispatches -f ref=main -f 'inputs[episode]=ep26-x,ep34-y'`
(session must have studio-runner attached with add_repo).

Secrets in studio-runner (Settings > Secrets and variables > Actions): `PRIVATE_REPO` (= andhale899/ramayan-reels, kept
as a secret so logs mask it), `PRIVATE_REPO_TOKEN`, `KAGGLE_API_TOKEN`, `YT_CLIENT_ID`, `YT_CLIENT_SECRET`,
`YT_REFRESH_TOKEN_EN`; optional `KAGGLE_USERNAME`, `IG_USER_ID`, `IG_ACCESS_TOKEN`.

Public-log rules: logs are visible to anyone. Never echo secrets, account names, channel/video ids or file contents.
Tool output goes to a file (or back to this repo); the public log prints only counts/status. The Kaggle username is masked.

Gotchas:
- GitHub turns off scheduled workflows in a public repo after 60 days with no commits **in that repo**. If autopost
  stops, open studio-runner > Actions > autopost > "Enable workflow", or push any small commit there.
- The fine-grained token expires (date chosen when made). When runs fail at checkout with 401/403/"not found", make a
  new token and replace `PRIVATE_REPO_TOKEN`.
- The workflows in this private repo are kept for reference with schedules OFF; don't re-enable them (no minutes).
