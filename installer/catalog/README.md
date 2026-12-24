# Catalog source (`installer/catalog/`)

The setup tool's list and rules all live here. The web pages, the guide page and `cli.js` read `installer/catalog.js`, which is built from this data. Never edit `catalog.js` by hand.

Item text shown to people (`name`, `cat`, `line`, `what`, `use`, `after`, and the labels in `meta.json` and `rules.yaml`) is written in Korean, because the web pages are Korean.

| File | Contents |
| --- | --- |
| `items.json` | the item list (fields below) |
| `rules.yaml` | rules: resource types, badges, agents, work areas (profiles), modes, recommendation rules |
| `meta.json` | text shown on the pages: badge tooltips (`flagTips`), warnings in the install summary (`flagWarns`), resource type names and descriptions (`types`), per-agent setup tool command, how to call it and install method (`engineGuide`), prerequisites (`needs`), health score criteria (`health`: each criterion's page text `label`·`rule` and scoring numbers; when you change a number, change the `rule` text too), official marketplaces, sources |
| `released.json` | catalog version shipped with each plugin version. Filled in by `build.js` |

## Adding or changing an item

Candidates come from the weekly 「주간 점검」 issue (`installer/watch/README.md`; the process is "Acting on the weekly check" in AGENTS.md).

1. **Confirm the command.** Do not trust announcements or blog posts; confirm the install command in the tool's own repository README. Run it for real if you can.
2. **Add the item to `items.json`.** Fill in the fields below. `no` is the last number + 1.
3. **Agent scope.** If it installs to a Claude-only path (`~/.claude` etc.) or does not work in some agent, set `agents`. If the connect command differs per agent, split the steps with step-level `agents`.
4. **Recommendation rules (optional).** To recommend it from file signals or goal keywords, add the id to `recommend.signals`·`keywords` in `rules.yaml`. In a signal, `items` are must-have recommendations and `more` are nice-to-have ones, shown with a reason for the user to add if they want (at most `moreMax`, filled in signal order); use `more` when the role overlaps a base setup item, the item installs hooks, or the signal alone does not show the need. For the web page's step 3, also add it to the work area's `items` or `more`: `items` only if all three hold (see "Must have or nice to have" below). If roles overlap, add it to `overlaps`.
5. **Bump the plugin version.** Raise `version` in `installer/.claude-plugin/plugin.json` and add that version to `CHANGELOG.md` at the repository root (in Korean). Existing users only get the new list when the version goes up.
6. **Build and test.** `node installer/build.js` → `node --test installer/test/*.test.js`. Tests fail if the version was not bumped.
7. **PR, merge.** The web pages (GitHub Pages) update automatically after the merge. GitHub Actions also creates the GitHub release `v<version>` after the merge.

## Must have or nice to have

Start from what the work commonly demands, not from the tool. An item is **must have** (`items`) only if all three hold; if only some hold, it is **nice to have** (`more`).

1. **Common requirement**: most people doing this work take care of it. Confirm with public evidence (surveys, widely used checklists). Many stars show the tool is popular, not that the requirement is common.
2. **If missing**: users turn away or stop trusting the result (breakage, risk, sloppy finish).
3. **The tool's share**: it directly meets the requirement, and the base setup alone does not.

Write the requirement in `requirements` in `rules.yaml`: `area`, `need`, `without`, `source` (public URL; optional for modes), `items`. `build.js` rejects a must-have item that no requirement of its area names. If the requirement holds only for part of the area (e.g. only when making video), keep the item in `more` and set `when`; the web page then shows 「영상을 만들면 꼭 필요」, and a goal sentence or file signal that shows that case can still recommend it as must have. If no item fits, leave `items: []`: it is a gap, listed in the weekly check, not a reason to add a weak match.

## Adding a category or agent

Both web pages read categories and agents from `catalog.js`. Fill in only the parts below, without touching page code: the page layout stays the same and only rows, chips and groups are added. If you miss one, `build.js` reports an error.

| What you add | `rules.yaml` | `meta.json` | On the pages |
| --- | --- | --- | --- |
| Work area | `{id, name, hint, items, more}` in `profiles`, and its `requirements` (`items`: must have, checked automatically, no risky badges; `more`: nice to have, at most `moreMax`; `[]` if none) | | one chip in step 3, one collapsed group in 「그 밖의 항목」, one filter chip on the guide page |
| Mode | `modes` (same `items`·`more`) | | one chip in step 3 |
| Resource type | `resource_types` | `{name, desc}` in `types` | guide page count box, type description, filter chip |
| Badge | `flags` | `flagTips`; if it needs a warning (`riskyFlags`), `{title, text}` in `flagWarns` | item tag, install summary warning |
| Agent | `engines` | `{attach, call, installNote}` in `engineGuide` | one checkbox row in step 2, one setup tool tab. The install method also goes in `generator.js` AGENTS and `build.js` AGENT_IDS |

`cat` is not a classification system, just a short label next to the item. Filtering is by work area, resource type, agent and base setup (`tier`).

## `items.json` item fields

| Field | Required | Meaning |
| --- | --- | --- |
| `no` | yes | number shown on the page (unique) |
| `id` | yes | lowercase letters, digits, hyphens. The name used in `cli.js --ids` |
| `name` | yes | display name |
| `cat` | yes | category label (e.g. `개발 방법론`) |
| `tier` | yes | `core` (base setup, checked by default) or `pick` |
| `type` | | one of `resource_types` in `rules.yaml`. If missing, inferred from the steps (plugin → mcp → skill → setting) |
| `line` | yes | one-line description |
| `what` | yes | what it does (a few sentences for beginners) |
| `use` | yes | how to use it after installing |
| `repo` | yes | source repository URL |
| `profiles` | yes | array of work area ids (`rules.yaml` `profiles`). Groups and filters the item on the pages. It does not check or recommend the item; for that, add the id to the area's `items` or `more` in `rules.yaml`. `[]` for items added only by signals or keywords |
| `modes` | | array of mode ids (e.g. `saver`) |
| `needs` | yes | prerequisites: `node`, `uv`, `git`, `python`, `docker` |
| `flags` | yes | badges: `hooks`, `paid`, `login`, `terms`, `remote`, `server`, `manual`. Items with `hooks`·`paid`·`terms`·`server`·`remote` are recommended only with a clear reason |
| `agents` | | only the agents it works in: `claude`, `codex`, `antigravity`, `gemini`, `grok`. If missing, all |
| `steps` | yes | install steps (below) |
| `after` | | sentences shown under "next steps" after installing |
| `connector` | | remote MCP URL (https) to add as a chat app connector |

## Install steps (`steps[]`)

For Antigravity CLI, a `plugin` step becomes `agy plugin install <repo>`, using the item's `repo` field, so `repo` must be the plugin's own repository root.

Any step can carry `agents` to run only in those agents. Write steps for Claude; `generator.js` translates them for each agent.

| `op` | Fields | Example |
| --- | --- | --- |
| `plugin` | `name`, `src` (marketplace `owner/repo`), `id` (`name@marketplace`), `gext` (Gemini extension https URL, optional) | `{"op":"plugin","name":"superpowers","src":"anthropics/claude-plugins-official","id":"superpowers@claude-plugins-official","gext":"https://github.com/obra/superpowers"}` |
| `skills` | `args` (what follows `npx skills add`) | `{"op":"skills","args":"higgsfield-ai/skills"}` |
| `mcp` | `name`, `cmd` (command array) | `{"op":"mcp","name":"blender","cmd":["uvx","mcp-for-blender"]}` |
| `mcphttp` | `name`, `url` | `{"op":"mcphttp","name":"supabase","url":"https://mcp.supabase.com/mcp"}` |
| `clone` | `repo`, `from` (folder in the repo), `match` (glob), `to` (`skills`) | `{"op":"clone","repo":"https://github.com/x/y.git","from":"skills","match":"ig-*","to":"skills"}` |
| `run` | `label`, `sh`, `ps` (PowerShell command, `null` if none), `interactive` (true if a person must do it), `why` (why `ps` is null) | `{"op":"run","label":"초기 설정","sh":"agent-reach setup","ps":"agent-reach setup","interactive":true}` |

Unknown keys make `build.js` fail (catching typos such as `profile` or `agent`).
