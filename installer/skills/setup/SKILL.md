---
name: setup
description: Looks at the current project's goal and code, picks plugins, skills and MCP servers from the catalog, and installs them into the AI agent in use (Claude Code, Codex, Antigravity CLI, Gemini CLI, Grok Build). Use for requests like "set up this project", "install the plugins I need", "agent setup", "one-click setup", "what's in the setup tool?", "install <item name>" (also in Korean, e.g. "이 프로젝트에 맞게 세팅해줘", "필요한 플러그인 깔아줘", "「항목 이름」 설치해줘").
---

# Project-specific agent setup

Follow the same steps whether you run in Claude Code, Codex (OpenAI), Antigravity CLI (Google, the `agy` command), Gemini CLI (Google) or Grok Build (xAI). Talk to the user in the user's own language. Catalog descriptions and CLI messages are in Korean; translate them when the user writes in another language.

## 0. Find the tool and identify yourself

- The tool is `cli.js`. It needs only Node.js, no other dependencies. Below, `CLI` is the absolute path of that file.
  - If `../../cli.js` exists relative to this skill folder, use it (installed as a plugin in Claude Code, Codex, Grok Build or Antigravity CLI).
  - If not (only the skill was installed, as with Gemini CLI), get the tool, or update it if it is already there:
    `git clone --depth 1 https://github.com/LeoJung617/agent_toolkit ~/.agent-toolkit` (if it exists: `git -C ~/.agent-toolkit pull --ff-only`). Then `CLI` is `~/.agent-toolkit/installer/cli.js`.
- `ME` is the agent running this skill: `claude` for Claude Code, `codex` for Codex, `antigravity` for Antigravity CLI, `gemini` for Gemini CLI, `grok` for Grok Build. If the user also wants other agents set up, add them with commas (e.g. `--for codex,claude`). Always pass `--for ME` to the commands below.

## Skipping steps depending on the request

- Only asking what's in the list ("what's in it?", "what can I install?"): read `node CLI list --json` and show names and one-line descriptions grouped by type (plugin, skill, MCP, etc.). Do not install anything. The full list as a web page is `installer/guide.html`.
- Naming a specific item ("install Playwright MCP"): find its id in `list`, skip steps 1 and 2 and start at step 3 (confirm). If the name is not in the list, point to similar items; never install anything that is not in the list.

## 1. Understand the goal

- If the user stated a goal, use it as is. Otherwise skim README, CLAUDE.md, package.json and similar files and sum up in one sentence what this project does. If it is still unclear, ask once.

## 2. Get recommendations

```
node CLI recommend --dir <project folder> --goal "<one-sentence goal>" --for ME --json
node CLI list --json
```

- `recommend` gives a short baseline (`items`), with reasons, from the file layout and the goal sentence. Text in README or CLAUDE.md does not select items, so always pass `--goal`.
- `more` is the baseline for the second group, "nice to have": items that would help but are not essential (at most 5).
- Sort your picks into two groups.
  - **Must have**: start from what the work demands, not from the tool. All three must hold: (1) common requirement: most people doing this work take care of it (many stars is not evidence of this); (2) if missing: users turn away or lose trust (breakage, risk, sloppy finish); (3) the tool's share: this item directly meets that requirement and the base setup alone does not. An item for a technology the project already uses (e.g. Supabase) also counts. A screen and a server have different requirements: a server with no screen does not need the screen items. Keep it small.
  - `need`, `without` and `source` on an item in `items` give the requirement, what happens without it, and public evidence. Use them in the reason you show, in the user's language.
  - **Nice to have**: only some of the three hold: 3 to 5 items that would clearly help this project but that it can start without. Begin with `more`, drop what does not fit, and add from `list` if something fits better. An item whose role partly overlaps a must-have item is fine here if you say so. If fewer than 3 really fit, show fewer; never pad.
- Read `what`, `flags` and `profiles` in `list` and **use your own judgment** to add or remove items. The recommender is a simple rule set and does not fully understand the goal.
- If an item has `agents`, it works only in those agents. `unsupported` in `recommend` lists items dropped because `ME` cannot use them. Tell the user in one line.
- Recommendation order is **1) project file signals (signals) 2) keywords in the goal sentence (keywords)** (`catalog/rules.yaml` `recommend`). In the `recommend` result, `profiles` are work areas and `modes` are add-on modes (e.g. cost saving).
- If `needsReason` in the `recommend` result names a work area (e.g. reverse), ask the user why before adding that area's items, and include the reason in the step 5 report.
- Principles
  - Include the 3 base setup items (`tier: core`) unless there is a specific reason not to.
  - Add items with the badges `hooks`, `paid`, `terms`, `server` or `remote` only when the goal clearly needs them, and say why when you do.
  - Avoid combinations whose roles overlap. They are listed in `overlaps` in the `recommend` result.
  - Start small in must have. If a common requirement has no fitting item in the list, say so in one line instead of filling the gap with a weak match. An item that helps but is not essential goes to nice to have instead of being dropped silently; leave out only what is unrelated to the goal.

## 3. Confirm

Show two tables, must have and nice to have (in Korean: 「꼭 필요한 것」, 「있으면 좋은 것」), each with: item, what it does (one line), why it is needed or how it would help in this project, warning badges. Say that only the must-have items will be installed unless the user names items to add from the second table. Then propose a scope.

- Base setup → `--scope user` (applies to all projects)
- Needed only for this project → `--scope project` (written to the project folder's settings and shared with collaborators)
- Codex and Antigravity CLI cannot split plugins and MCP per project, so they always go to user scope. Gemini CLI extensions and Grok Build plugins are user scope too. Skills and (for Gemini and Grok) MCP servers go to project scope.

If the user said something like "just do it all", go ahead without confirming, but install only the must-have items and include both tables in the final report.

## 4. Install

```
node CLI install --ids <base setup ids> --for ME --scope user --yes --json
node CLI install --ids <project ids> --for ME --scope project --yes --json      # run in the project folder
```

- With `--json`, stdout carries only one result JSON: `done`, `failed`, `skipped` (`name`, `why`), `next` (what the user must do), `exitCode`. The install log goes to stderr; look there for causes of failure.
- Without `--yes`, nothing runs and you get only the plan (`dryRun: true`, `items`, `notAutomatic`). You can use it to build the step 3 table.

- Install targets are only the five terminal AIs. If the user also wants an item in a chat app such as Claude Desktop chat, claude.ai, ChatGPT or Gemini, do not install anything; for items that have a `connector` address in `list`, tell them to add that address on the app's connector settings screen (how: "채팅 앱에서 쓰려면" in `installer/guide.html`). The Code tab of the Desktop app shares Claude Code's settings, so nothing extra is needed.
- How plugins are installed per agent: Claude Code: as a plugin. Codex: the same Claude marketplace as a Codex plugin. Grok Build: the same plugin with `grok plugin install --trust`. Gemini CLI: the Gemini extension if one exists, otherwise only the skills from that repository (hooks and commands are left out). Antigravity CLI: `agy plugin install` with the item's repository address; it converts Claude and Gemini plugins, and some hooks may be left out.
- `install` runs in agent mode: login and interactive steps are not run, and are listed at the end as "run these in your terminal".
- Commands can take a while; give them a generous timeout (5 minutes or more).
- For a failed item, read the error in the output and sum up the cause in one line (missing tool, network, renamed package, etc.). Do not blindly repeat the same command.

## 5. Report

- What was installed, what failed and why, what was skipped.
- What the user must do: login commands, restarting the agent (Claude Code can also use `/reload-plugins`; Codex, Antigravity CLI, Gemini CLI and Grok Build need a new session). Pass on `next` from the result JSON.
- One line per item on how to use it (`use` in `list`).
