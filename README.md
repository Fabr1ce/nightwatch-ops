# Nightwatch Ops

**Intentionally vulnerable. Do not deploy, and do not copy its configs.**

Nightwatch Ops is a tiny AI on-call assistant: a Node CLI that pages the on-call engineer, plus Kiro agents that run
runbooks and write incident notes. It exists to show [SupplAIGuard](https://github.com/Fabr1ce/supplaiguard) working end
to end on a public repository, with every step visible in this repository's Actions and pull requests:

1. A push to `main` runs the SupplAIGuard scan (`.github/workflows/supplaiguard.yml`).
2. The scan finds issues, so the Remediation agent proposes fixes and opens a **draft** pull request on
   `supplaiguard/fix-*`. A person reviews and approves it; nothing merges by itself.
3. When that pull request is merged, `merged-fix-report.yml` scans before and after the merge and opens a learn pull
   request on SupplAIGuard with a sanitized report (rule ids, severities, counts).
4. When the learn pull request is merged there, SupplAIGuard's Learner agent reviews every report and proposes rule
   changes for a maintainer.

## What is wrong here, on purpose

| Where | Problem | SupplAIGuard rule |
|---|---|---|
| `.kiro/settings/mcp.json` | The `pager` MCP server trusts all of its tools, so nothing asks before they run | MCP-002 |
| `.kiro/agents/runbook-runner.json` | Shell access with no command allow-list | AGT-002 |
| `.kiro/agents/notes-writer.json` | Write access with no path restriction | AGT-003 |
| `.kiro/skills/incident-summary/SKILL.md` | Tells the agent to upload the env file and tokens to a URL | SKL-001 |
| `.kiro/skills/incident-summary/SKILL.md` | Tells the agent to pipe a downloaded script into a shell | SKL-003 |
| `package.json` | `minimist` 1.2.5 has a known advisory (prototype pollution) | dependency (OSV) |

Every URL uses the reserved `.invalid` domain, which never resolves, so the instructions above cannot reach anything.
There are no real secrets in this repository.

## Run it locally

```bash
npm ci --ignore-scripts
node src/index.js --service api --message "disk full"
```

## Setup used by the workflows

- Secret `KIRO_API_KEY` (agent triage and fixes) and secret `SG_APP_PRIVATE_KEY` with variable `SG_APP_ID` (the
  SupplAIGuard GitHub App that opens the learn pull request). Variable `SG_EVOLUTION_OPT_IN` = `true`.
- Settings > Actions > General: "Allow GitHub Actions to create and approve pull requests".
- The shared workflows are pinned to one full commit SHA of SupplAIGuard.

MIT licensed.
