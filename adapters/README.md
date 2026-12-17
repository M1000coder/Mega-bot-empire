# Adapters

Use the web app export buttons or the CLI to generate selected-agent packs:

```bash
node tools/megaorg.js export --format claude --out agents.md
node tools/megaorg.js export --format chatgpt
node tools/megaorg.js export --format gemini
node tools/megaorg.js export --format muse
node tools/megaorg.js export --format copilot
node tools/megaorg.js export --format cursor
node tools/megaorg.js export --format ollama
node tools/megaorg.js export --format api
```

Exports contain the Supreme Commander prompt plus a capped set of recruited
specialists (default 24), each with domain, micro-task, tools, limits and the
human-approval rule. They are starting points for your AI, not a claim that
thousands of real LLM agents will run for free.
