# Research notes — exact coverage

Studied 2026-12-17 via 7 web searches (multi-agent hierarchy/swarm/orchestration, videos, security/evals, and licence checks for CrewAI, LangGraph, AutoGen, Anthropic's multi-agent research). Results were read as titles, descriptions and indexed extracts. **No video was watched in full.** No third-party code, prompt text or assets were copied; patterns were rewritten into original code. This project has zero dependencies.

## Patterns adopted

- **Lead agent + subagents in isolated context** (Anthropic Research): lead decomposes and synthesises, workers return condensed findings. Reported +90.2% on Anthropic's internal research eval, at roughly 15× chat tokens — hence budgets and effort rules here.
- **Planner / worker / judge hierarchy** (Cursor swarm lessons): flat equal agents held locks too long and did little; recursive planners, focused workers and a judge fixed it.
- **Supervisor / hierarchical process** (CrewAI, MIT): manager plans, delegates by capability, validates outputs.
- **Supervisor-of-supervisors graphs** (LangGraph, MIT): a worker node can itself be a whole supervised team; explicit state, checkpoints, human-in-the-loop interrupts.
- **Actor-model message passing + team primitives** (Microsoft AutoGen, MIT code / CC BY 4.0 docs; maintenance mode): RoundRobin, Selector, Swarm handoffs, Magentic-One task/progress ledgers.
- **Four-layer long-running swarms** (video notes/blog extracts): minimal loop → swarm organisation → memory layers → outer verifier loop; subagent-as-tool, team task board, hierarchy/nesting, orchestration-in-code.
- **Security/eval practice**: least-privilege tools, scoped credentials, human approval for irreversible actions, treat retrieved content as data not instructions, trace every run, evaluate on fixed task sets, track cost per completed task.

## Licences checked

| Project | Licence | Use here |
|---|---|---|
| CrewAI | MIT | pattern reference only |
| LangGraph | MIT | pattern reference only |
| Microsoft AutoGen | MIT code, CC BY 4.0 docs | pattern reference only |
| This repo | MIT | original code, no dependencies |

## Honest limits of the research

Search extracts and video descriptions are not full viewing or full-paper review. Vendor numbers (e.g. +90.2%, 15× tokens) are vendor-reported on internal evaluations. Prices, quotas and free-model availability change; recheck on the official site the day you connect a real model.
