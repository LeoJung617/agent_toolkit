# AGENTS.md — guide for agents

This repository (**Agent Toolkit**, repo name agent_toolkit, formerly agent_settings) is a one-click setup tool for AI agents (plugin-picker). It picks the plugins, skills and MCP servers from a list (the catalog) that fit a project and installs them into Claude Code, Codex CLI, Antigravity CLI and Grok Build. The human-facing description is `README.md`, and the web page where people pick items themselves is https://leojung617.github.io/agent_toolkit/ (give the user this address if they want to choose by hand). The web page, README, CHANGELOG and catalog descriptions are in Korean; agent instructions are in English. Always reply to the user in the user's own language.

All it needs is Node.js. There are no external packages, so `npm install` is not needed. It works from this repository alone, with no other services or accounts.

Changes are listed in [`CHANGELOG.md`](CHANGELOG.md).

## 1-3-9 Principle (v1, 2026-12-23)
For agents that change this repository. If you only use the tool to set up another project, skip this section. What each line stands on, and its history: [`PRINCIPLE-LOG.md`](PRINCIPLE-LOG.md).

Why: So anyone, with any AI agent, can start the work with fitting tools at once.

What 1: Recommendations that fit the work
- How 1.1: The agent judges first; manual picking is the fallback
- How 1.2: Fewer fitting items; show reasons, confirm before installing
- How 1.3: Plain and short for a first-time reader

What 2: One-step install in any agent
- How 2.1: Fit each agent's own way, favor none
- How 2.2: Stand alone: no other service or account
- How 2.3: Guide, not automate, where things break often

What 3: A living, trustworthy list
- How 3.1: Judge by public numbers; buzz only hints
- How 3.2: Machines check and propose; people decide changes
- How 3.3: Keep all operating rules inside this repository

Rule: Check work against this. On conflict (breaks a How, drops a What, or costly work serving no What): stop, quote the lines, offer keep (adjust work) / change (swap one) / one-time exception, and recommend one by whether the line's reason still holds (see `PRINCIPLE-LOG.md` Grounds). Change this block only on the user's yes (how: `principle.md` in the playbook skill).

### Working on this repository
Also only for agents that change this repository. The steps below come from the project playbook (https://github.com/LeoJung617/project_playbook); you can follow them without having it.

- Documents: `docs/project/`, in Korean (PLAN: why, scope, items R · STUDY: what was found · DESIGN: how it works · PROGRESS: tasks T, where the work stands · OPERATE: what keeps it right after release). The original is here. Start with PROGRESS.md sections 1 and 4, and update the documents in the same commit as the work. What the 1-3-9 lines stand on stays in `PRINCIPLE-LOG.md`.
- Playbook: 8.0.1 (the edition in use)
- Apply: full, why in depth
- Full check: `node installer/build.js` and `node --test installer/test/*.test.js` (CI runs the same tests before a release and before the web pages go out). Single test: `node --test installer/test/<name>.test.js`. Security check: none yet, look through the diff for keys and personal data.
- Proof: before saying that something is done, run the check and report the command with its result. Say what could not be run, and mark what is only a guess.
- Tests: never change, delete or skip a test to make it pass. A test changes only when the wanted behavior changed; if one merely looks wrong, stop and ask.
- Scope: do the task and nothing more; suggest the rest.
- Writing: the main thing first, in full sentences and everyday words. One thing always has one name.

## If you were only given this address (no install needed)

If the user, working in another project, gave you only this repository's address, e.g. "look at https://github.com/LeoJung617/agent_toolkit and set this project up", do this without attaching plugin-picker.

1. Get the tool, or update it if you already have it.
   `git clone --depth 1 https://github.com/LeoJung617/agent_toolkit ~/.agent-toolkit` (if it exists: `git -C ~/.agent-toolkit pull --ff-only`)
2. Read `~/.agent-toolkit/installer/skills/setup/SKILL.md` and follow its procedure exactly. `CLI` is `~/.agent-toolkit/installer/cli.js`, and `--dir` is the user's project folder. Do not skip step 3, where you confirm the plan with the user in a table before installing.
3. If you cannot run commands (a web chat, for example), read the source data directly and only recommend: `https://raw.githubusercontent.com/LeoJung617/agent_toolkit/main/installer/catalog/items.json` (items and install steps) and `.../installer/catalog/rules.yaml` (recommendation rules). Hand the install commands to the user to run in their terminal.

## What you want to do

| Task | Read / run |
| --- | --- |
| Set up a user's project (pick and install items) | Follow `installer/skills/setup/SKILL.md` (if you only got the address, the section above) |
| Just see the list | `node installer/cli.js list --json` |
| Add or change items, categories or agents | `installer/catalog/README.md` (fields, step format, order, "Adding a category or agent") |
| Act on the weekly check issue | "Acting on the weekly check" below |
| Change code (generator, CLI, web pages) | "Layout" below |

## Commands (`installer/cli.js`)

With `--json`, every command prints exactly one JSON object to stdout. Invalid input exits with code 2. Human-readable text in the output (`why`, `next`, install logs, item descriptions) is in Korean; translate it for the user when needed.

```
node installer/cli.js list --json
    → { profiles, modes, items[] }  items: id, name, tier, type, line, what, use, profiles, flags, agents, needs, connector ...
node installer/cli.js recommend --dir <folder> --goal "<one-sentence goal>" --for <agent> --json
    → { items[{id,name,why[], need,without,source (the common requirement it meets, if known)}], more[{id,name,line,flags,why[]}] (nice to have, at most 5; the user picks), profiles, needsReason, overlaps, unsupported, catalogVersion }
node installer/cli.js install --ids a,b --for <agent> --scope user|project --json
    → plan only, nothing runs: { dryRun: true, items, notAutomatic, next }
node installer/cli.js install --ids a,b --for <agent> --scope user|project --yes --json
    → after installing: { done[], failed[], skipped[{name,why}], next[], exitCode }  (install log goes to stderr)
```

- `--for`: any of `claude`, `codex`, `antigravity` (the `agy` command), `grok`, comma-separated. The default `auto` means the CLIs found on this machine.
- `install --yes` does not run steps a person must do, such as logging in; it leaves them in `next`. Pass them on to the user as they are.
- Installing can take a few minutes. Use a timeout of 5 minutes or more.
- If anything fails, `exitCode` is 1. The remaining items are still installed.

## Layout

```
installer/
  catalog/      source data (items.json, rules.yaml, meta.json, released.json) ← the list is edited only here
  build.js      checks catalog/ → generates catalog.js (never edit catalog.js by hand)
  generator.js  selection → bash / PowerShell install script (shared by the web page and the CLI)
  cli.js        command-line tool
  index.html    web picker page; guide.html is the item guide page (both read catalog.js as is)
  site.css      shared look and top menu of both pages (colors, buttons and tags are edited only here)
  skills/setup/SKILL.md   setup procedure for agents (/plugin-picker:setup)
  watch/        weekly check: scan.js (candidates, item health, bundle check → issue body, health scores health.json), sources.json (search terms, thresholds), decisions.json (human decisions), report-prompt.md (schedule and prompt of the 07:30 report task; recreate it if you move), README.md
  test/         node --test installer/test/*.test.js
.claude-plugin/marketplace.json, installer/.claude-plugin/plugin.json   plugin definitions (version is the toolkit version)
CHANGELOG.md   changes per version (top entry = plugin.json version)
docs/project/   project documents: plan, study, design, progress, operation (public; no secrets, no personal data)
PRINCIPLE-LOG.md   grounds (facts and assumptions) and change history of the 1-3-9 above; read it on a conflict or a change
.github/workflows/release.yml   creates release v<version> automatically when a version lands on main
.github/workflows/watch.yml     every Sunday 05:30 KST the 「주간 점검」 (weekly check) issue, 07:30 agent report (history and health.json live on the watch-data branch)
.github/workflows/pages.yml     deploys the web pages to GitHub Pages (when page files change on main, and with health.json after each weekly check)
.github/ISSUE_TEMPLATE/candidate.yml   「후보 제보」 (candidate report) form for tools seen on social media etc.
```

## Acting on the weekly check

Every week GitHub Actions opens a 「주간 점검」 issue (details in `installer/watch/README.md`). The list is also updated weekly. After the issue is up (or when a person asks), do this.

1. Read the two latest 「주간 점검」 issues (last week's is closed) and the open 「후보 제보」 issues. `gh api 'repos/LeoJung617/agent_toolkit/issues?labels=주간 점검&state=all&per_page=5'`
2. Look first at what a person checked or picked in a comment, then at the top 3 to 5 「검토 후보」 (review candidates). If nobody picked anything, report the checks and proposals and stop. In every report, give each proposal its action (add, remove, fix, replace, reject, keep) and a one-sentence reason before asking the person to choose.
3. Check each candidate following "Adding or changing an item" in `installer/catalog/README.md`: confirm the install command in its README, install it for real if possible, and work out the agents it supports (`agents`), its badges (`flags`) and any overlap with existing items (`overlaps`). If it overlaps, propose a replacement rather than an addition. Keep the list at around 40 items.
4. For 「정리 후보」 (cleanup candidates) and 「설치 안내가 바뀐 항목」 (items whose install instructions changed), open the repository and propose fixing or removing the install steps.
5. From 「추천 묶음 점검」 (bundle check), propose changes to the bundles (`rules.yaml` `profiles`, including each area's must-have `items`, nice-to-have `more`, and the `requirements` with public evidence behind them; look for candidates that fill the listed gaps 「빈자리」) and recommendation rules (`signals`, `keywords`). Creating or merging bundles is a human decision.
6. Leave the checks and proposals as one short comment on that week's issue, so check → report → decision → change is visible on GitHub too.
7. Open a PR only for what a person picked (see "Rules" below). In the same PR, add the decision (added, removed, replaced, kept, rejected; a one-line reason; the issue number) to `installer/watch/decisions.json`. It shows up in the next issue's 「지난 점검 뒤 결정과 변화」 section, and rejected candidates do not come back. Comment the PR link on the issue you acted on.

## Rules

- When you change the list or behavior, bump `version` in `installer/.claude-plugin/plugin.json`, add that version at the top of `CHANGELOG.md` (written in Korean), and run `node installer/build.js`. Tests fail if you miss one. Releases and the web pages (GitHub Pages) are created by GitHub Actions after the merge.
- When you change behavior, update the related docs (README, AGENTS.md, SKILL.md, catalog/README.md, CHANGELOG.md) in the same PR.
- Keep agent instructions (AGENTS.md, SKILL.md, catalog/README.md, watch/report-prompt.md) in English. Human-facing text (web pages, README, CHANGELOG, catalog descriptions) stays in Korean.
- After a change, `node --test installer/test/*.test.js` must pass.
- Install targets are only the four terminal AIs. Do not add automatic setup for chat apps (Claude Desktop chat, claude.ai, ChatGPT, Gemini). For chat apps, `guide.html` only explains how to connect a connector.
- Do not connect directly to other services (external memory, sync). The single source is this repository's `installer/catalog/`.
- The web pages live only on GitHub Pages (`.github/workflows/pages.yml`, deployed automatically after merge). There is no Vercel or other deployment.
