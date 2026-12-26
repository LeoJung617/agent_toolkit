# 1-3-9 log
<!-- Never loaded automatically. Read it on a conflict with the 1-3-9 in AGENTS.md, or before changing it. -->

## Grounds
<!-- What each line stands on. fact = checked; assumption = believed, not checked. Update in place. -->
- Why: fact. The owner runs several projects across the four terminal agents and repeats tool setup for each one; tools are many and change weekly, so choosing and installing them delays the real work (owner, 2026-12-07 and 2026-12-18).
- What 1: assumption. An agent given only this repository picks tools that fit a project at least as well as a person picking from the list. Partly tested on 2026-12-24, still not confirmed: a fresh Claude given only the address planned 5 to 6 items for each of three real projects (trading_master, blog_alpha, pixel_smith), while the rule set alone gave 18 to 23. The owner said "지금 추천이 잘못된 건 아닌데 뭔가 너무 적게 쓴 건 아닌가?", so plans now show must have and nice to have; on seeing the new plans the owner said "이 정도로 될 수 있으면 나쁘지 않은 것 같아." Limits: Claude only (no Codex, Gemini CLI or Grok), run inside the project's own workspace, nothing installed or used, and the owner did not pick items to remove.
- What 2: fact for Claude Code and Codex CLI (the same items were installed with each agent's own commands, 2026-12-07 and 2026-12-13); fact for installing into Antigravity CLI (1.6.4 on Linux, 2026-12-24; not signed in, so using the items in a conversation is still unchecked); fact for installing into Grok Build (1.0.116 on Linux, 2026-12-26; 13 plugins, 3 MCP servers and a skill; not signed in, same limit).
- What 3: fact that tools appear and go stale every week (first weekly check, issue #38: 71 new candidates, cleanup candidates among current items); assumption that public GitHub numbers track quality (stars can be faked: arXiv 2412.13459), which is why stars are one point of five and a person decides.
- Weakest: What 1. Small test: give Codex or Antigravity CLI only this repository's address in three different real projects, and count how many recommended items the owner removes from the plan (more than one per project means What 1 does not hold yet). As written, this test has still not been run: the 2026-12-24 run used Claude and has no removal count.

## How the digging went (2026-12-23, in depth, drafted from the owner's earlier words)
- Five whys: a catalog and installer → so nobody has to find, compare and install tools per project → because tools are many, change weekly and install differently per agent → because the owner works on many projects with several agents and pays that cost each time → root: the setup must not hold back starting the work. The first draft (2026-12-20) named the solution ("get the tools"); the Why now names the reason.
- Fell away: "confirm before installing" was a separate How; it is the same direction as "fewer, fitting items, show reasons", so they were merged into How 1.2 and the freed slot went to the owner's repeated ask for plain, short text (How 1.3).
- Left out as methods or dates, not principles: the four agent names, the Sunday 05:30 / 07:30 schedule, the three places versions are recorded, the page design rules, "about 40 items".

## Changes
<!-- One line per change, exception or ground result, newest last. -->
- v1 2026-12-20 set up (draft). Why: whoever uses whichever AI agent for whatever work gets the tools that fit that work right away.
- v1 2026-12-23 rewritten in the updated 139-principle format (one line per What and How, grounds kept here), still a draft until the owner confirms. Why: So anyone, with any AI agent, can start the work with fitting tools at once.
- v1 2026-12-23 confirmed by the owner with no line changed ("why는 좋아", then "이대로 진행"); draft mark removed. Grounds are unchanged: What 1 is still the weakest and its small test has not been run.
- v1 2026-12-24 ground result for What 1 (no line changed): partial test with Claude on three projects, see Grounds. Recommendations became smaller, then split into must have and nice to have (3.7.0 to 3.9.0).
- v1 2026-12-24 no line changed: the owner set how to tell must have from nice to have. Common requirement, what happens without it, the tool's share (3.10.0, `requirements` in `rules.yaml`). In the owner's words, a common requirement is one where "그런 부분을 고려하지 않았을 때 시장에서 배척당하기 쉽다".
- v1 2026-12-26 ground result for What 2 (no line changed): Grok Build moved from assumption to fact for installing, see Grounds. The owner decided that tests with other agents are done only where they are free, so the small test for What 1 with Codex or Gemini CLI is not planned; counting what the owner removes from real plans is proposed in its place (`docs/project/PLAN.md` section 1).
- v1 2026-12-26 no line changed: the owner dropped Gemini CLI from the supported agents ("그냥 빼자"), so What 2 now stands on four agents: Claude Code, Codex CLI, Antigravity CLI and Grok Build (3.12.0). Gemini CLI had been installed for real on 2026-12-07 and is removed from the Grounds.
