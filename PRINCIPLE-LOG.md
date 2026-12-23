# 1-3-9 log
<!-- Never loaded automatically. Read it on a conflict with the 1-3-9 in AGENTS.md, or before changing it. -->

## Grounds
<!-- What each line stands on. fact = checked; assumption = believed, not checked. Update in place. -->
- Why: fact. The owner runs several projects across the four terminal agents and repeats tool setup for each one; tools are many and change weekly, so choosing and installing them delays the real work (owner, 2026-12-07 and 2026-12-18).
- What 1: assumption. An agent given only this repository picks tools that fit a project at least as well as a person picking from the list. Never measured: no recommendation has been scored against what the person kept.
- What 2: fact for Claude Code, Codex CLI and Gemini CLI (the same items were installed with each agent's own commands, 2026-12-07 and 2026-12-13); assumption for Grok Build (only its documentation was followed, it was never run).
- What 3: fact that tools appear and go stale every week (first weekly check, issue #38: 71 new candidates, cleanup candidates among current items); assumption that public GitHub numbers track quality (stars can be faked: arXiv 2412.13459), which is why stars are one point of five and a person decides.
- Weakest: What 1. Small test: give Codex or Gemini CLI only this repository's address in three different real projects, and count how many recommended items the owner removes from the plan (more than one per project means What 1 does not hold yet).

## How the digging went (2026-12-23, in depth, drafted from the owner's earlier words)
- Five whys: a catalog and installer → so nobody has to find, compare and install tools per project → because tools are many, change weekly and install differently per agent → because the owner works on many projects with several agents and pays that cost each time → root: the setup must not hold back starting the work. The first draft (2026-12-20) named the solution ("get the tools"); the Why now names the reason.
- Fell away: "confirm before installing" was a separate How; it is the same direction as "fewer, fitting items, show reasons", so they were merged into How 1.2 and the freed slot went to the owner's repeated ask for plain, short text (How 1.3).
- Left out as methods or dates, not principles: the four agent names, the Sunday 05:30 / 07:30 schedule, the three places versions are recorded, the page design rules, "about 40 items".

## Changes
<!-- One line per change, exception or ground result, newest last. -->
- v1 2026-12-20 set up (draft). Why: whoever uses whichever AI agent for whatever work gets the tools that fit that work right away.
- v1 2026-12-23 rewritten in the updated 139-principle format (one line per What and How, grounds kept here), still a draft until the owner confirms. Why: So anyone, with any AI agent, can start the work with fitting tools at once.
- v1 2026-12-23 confirmed by the owner with no line changed ("why는 좋아", then "이대로 진행"); draft mark removed. Grounds are unchanged: What 1 is still the weakest and its small test has not been run.
