# Architecture

## Ranks

| Rank | Span | Job |
|---|---|---|
| Supreme Commander | whole empire | frame mission, lock budget/guardrails, synthesise |
| Division Marshal | one domain | own a domain programme, report upward |
| Director | one programme | split programme into workstreams |
| Manager | one workstream | sequence slices, resolve blockers |
| Squad Leader | one squad | dispatch micro-tasks, verify outputs |
| Micro-Specialist | one micro-task | execute narrowly, return evidence + uncertainty |

Bosses delegate and verify; they do not hoard context. Specialists receive only the slice, constraints and evidence links for their micro-task — the pattern that keeps lead-agent context small in production multi-agent systems.

## Mission flow

1. **Frame** — outcome, constraints, success criteria, non-goals.
2. **Discover** — evidence and options gathered in parallel.
3. **Design** — architecture and independent slices.
4. **Build** — squads execute micro-tasks with checkpoints.
5. **Verify** — adversarial review, tests, source and quality gates.
6. **Deliver** — synthesis, documentation, handover.

Each phase fans out into parallel slices per focus domain; each slice contains micro-tasks recruited from matching specialists ranked by quality + speed.

## Budgets and gates

- Estimated tokens = micro-task costs × 1.35 for bosses, verification and synthesis.
- Over-budget plans are flagged before dispatch; reduce parallelism/slices or raise the budget deliberately.
- Sensitive keywords (send, publish, delete, pay, deploy, credentials…) trigger a human approval gate.
- Injection-like text (“ignore previous instructions”, “system prompt”…) is treated as data and must be reframed by a human.
- Least privilege: every bot lists its tools and limits; external/irreversible/paid actions always need explicit human approval.
- Audit: every assignment, dispatch, result, verification, escalation and synthesis is an event in the log.

## Why hierarchy, not a flat swarm

Flat teams break at scale: agents hold locks, duplicate work, and become risk-averse. Planner/worker/judge hierarchies, supervisor-of-supervisors graphs and lead-agent-plus-subagents research systems all converge on the same shape — bosses decompose, specialists execute in isolated context, verifiers check, one synthesiser merges. Hierarchy is not free: multi-agent systems can use roughly 15× the tokens of a chat, so this tool simulates and budgets first, then optionally executes a capped few real agents.

## Files

- `core.js` — deterministic generator, planner, simulator, exporters (browser + Node, no dependencies)
- `app.js` / `index.html` / `styles.css` — local web app (GitHub Pages ready)
- `tools/megaorg.js` — CLI: generate / plan / simulate / export
- `tests/test_core.js` — generation, hierarchy, routing, budget, security, export tests
