# 👑 Mega Bot Empire

![Mega Bot Empire](assets/hero.svg)

**Problem:** one AI agent gets lost on a huge mission. A flat swarm of thousands of agents gets lost even faster — locks, duplicated work, exploding token bills.

**Result:** a boss-led empire. One Supreme Commander commands Division Marshals, Directors, Managers and Squad Leaders, who command thousands of virtual micro-specialists — each with one narrow job, tools, limits, quality/speed scores and a token cost.

**Try it:** open `index.html`, choose **10,000 bots**, write a mission, press **Plan mission**, then **Run simulation**. No account, no API key, no cost.

## What it does

- **Procedural empire generator** — 100 / 1,000 / 10,000 / 25,000 lightweight virtual bots in six ranks: Supreme Commander → Division Marshal → Director → Manager → Squad Leader → Micro-Specialist.
- **Eight domains** — code, video, business, science, life, defensive security, research, design — each split into sub-domains and concrete micro-tasks.
- **Mission decomposition** — a big mission becomes phases (Frame → Discover → Design → Build → Verify → Deliver), parallel work slices, then micro-tasks recruited to matching specialists.
- **Live simulation** — dispatch messages, queues, adversarial verification, escalations, retries, synthesis, audit log, network visualisation and organisation chart.
- **Budget discipline** — estimated tokens, parallelism cap, over-budget gate. Multi-agent systems can use ~15× the tokens of a chat, so the empire plans before it spends.
- **Safety gates** — sensitive actions (send, publish, delete, pay, deploy…) require human approval; injection-like text is treated as data; least-privilege tools per bot.
- **Exports** — organisation JSON/Markdown, plus selected-agent packs for Claude, ChatGPT, Gemini, Muse, Copilot, Cursor, Ollama and generic APIs.
- **Optional real AI, capped** — run at most 12 selected specialists through your own Ollama or a free OpenRouter `:free` model with your key (memory only). The empire simulates thousands; it executes only the chosen few.
- **CLI** — `node tools/megaorg.js generate --size 10000`, `plan`, `simulate`, `export`.

## Honest limits

- The thousands of bots are **virtual**: a deterministic local simulation and planning model, not thousands of real LLM agents. Nobody gives that away free.
- Simulation proves organisation, routing, budgets and gates — not that a real model will succeed at each micro-task.
- Real execution quality depends on the model, tools and context you connect, and on human approval for sensitive steps.
- Hierarchy helps broad, parallelisable work. For small or tightly sequential tasks, one good agent is cheaper and better.

## Quick start

1. Open `index.html` in a browser (or serve the folder / enable GitHub Pages `main` / root).
2. Pick an empire size and write a mission.
3. **Generate empire → Plan mission → Run simulation.**
4. Export the organisation or a selected-agent pack for your AI.

CLI:

```bash
node tools/megaorg.js generate --size 10000
node tools/megaorg.js plan --size 1000 --mission "Build a free app and launch it"
node tools/megaorg.js simulate --size 1000 --mission "Research a market"
node tools/megaorg.js export --format claude --out agents.md
node tests/test_core.js
```

## Docs

- [START_HERE.md](START_HERE.md) — 3-minute beginner guide
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — ranks, routing, budgets, gates
- [docs/RESEARCH.md](docs/RESEARCH.md) — sources, licences, what was actually studied
- [examples/MISSIONS.md](examples/MISSIONS.md) — example missions per domain

MIT licence. Free forever. No personal data, no telemetry, no account.
