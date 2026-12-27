# 07:30 check-and-report scheduled task

This scheduled task is the only part of the weekly check that lives outside the repository (the 05:30 scan is `.github/workflows/watch.yml`, which is in the repository). If you move to another environment, recreate it with the schedule and prompt below.

- Schedule: every Sunday 07:30 Korea time (cron `30 7 * * 0`, time zone Asia/Seoul)
- Runner: an agent with access to this repository (currently a Claude Code scheduled task; elsewhere, cron plus the same prompt, e.g. `claude -p "$(sed -n '/^```text$/,/^```$/p' installer/watch/report-prompt.md | sed '1d;$d')"`)
- Permissions needed: repository read and write (PRs, issue comments), GitHub API

Prompt:

```text
Time for the weekly check-and-report (every Sunday 07:30 Korea time). Follow "Acting on the weekly check" in AGENTS.md of LeoJung617/agent_toolkit. Change the list only for what a person picked (no automatic changes). Write the issue comment and the report to the person in Korean.
1. Read today's 05:30 「주간 점검」 issue, last week's issue and the open 「후보 제보」 issues. If there is no issue today, check the watch workflow runs: GitHub sometimes starts the 05:30 run hours late, so if no run has started yet, say so and check again later; if a run failed, report why.
2. If a person checked or picked something in last week's issue, verify it following installer/catalog/README.md and open a PR for it; in the same PR record the decision in installer/watch/decisions.json, and comment the PR link on the issue.
3. Review today's issue: the top 3 to 5 review candidates, cleanup candidates, items whose install instructions changed, and the bundle check.
4. Leave the checks and proposals as one short comment on today's issue.
5. Report to the person before asking anything: what was changed (PR link) and the issue link, then every proposal with its action (add, remove, fix, replace, reject, keep) and the reason in a sentence, for example what gap it fills, what it overlaps, or why it is out of scope. Only after these explanations, ask for decisions as options; never send the options alone.
```

GitHub setting not stored in repository files: Settings → Pages → Source set to "GitHub Actions" (deploys the web pages).
