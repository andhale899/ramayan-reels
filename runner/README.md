# studio-runner

Workflow-only runner. Each job checks out a private source repo (secrets `PRIVATE_REPO` + `PRIVATE_REPO_TOKEN`),
runs that repo's tools, and pushes results back to it. No code or data lives here. Logs are kept minimal on purpose.

Secrets: `PRIVATE_REPO` (owner/name), `PRIVATE_REPO_TOKEN` (fine-grained, Contents read/write on that repo only),
`KAGGLE_API_TOKEN`, `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN_EN`. Optional: `KAGGLE_USERNAME`.
