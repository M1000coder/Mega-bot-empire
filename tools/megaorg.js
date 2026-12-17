#!/usr/bin/env node
'use strict';
const fs = require('fs');
const M = require('../core.js');

function arg(name, fallback) {
  const i = process.argv.indexOf('--' + name);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}
const command = process.argv[2] || 'help';
const size = Number(arg('size', '1000'));
const mission = arg('mission', 'Build a free app and launch it safely');
const org = M.generateOrganization({ size, seed: arg('seed', 'cli') });
const plan = M.planMission(org, mission, {
  budgetTokens: Number(arg('budget', '250000')),
  parallelism: Number(arg('parallel', '24'))
});

if (command === 'generate') {
  console.log(JSON.stringify({ name: org.name, size: org.size, counts: org.counts, domains: org.domains }, null, 2));
} else if (command === 'plan') {
  console.log(M.exportOrganization(org, 'markdown', plan));
} else if (command === 'simulate') {
  const sim = M.simulate(org, plan, { seed: 'cli' });
  console.log(JSON.stringify(sim.stats, null, 2));
  sim.events.slice(0, 20).forEach(e => console.log(e.tick, e.type, e.from, '->', e.to, e.text));
} else if (command === 'export') {
  const format = arg('format', 'markdown');
  const out = ['json', 'markdown'].includes(format)
    ? M.exportOrganization(org, format, plan)
    : M.exportAdapter(org, plan, format, Number(arg('limit', '24')));
  const file = arg('out', '');
  if (file) { fs.writeFileSync(file, out); console.log('Wrote ' + file); }
  else console.log(out);
} else {
  console.log([
    'Mega Bot Empire CLI',
    '  node tools/megaorg.js generate --size 10000',
    '  node tools/megaorg.js plan --size 1000 --mission "Build an app"',
    '  node tools/megaorg.js simulate --size 1000 --mission "Research a market"',
    '  node tools/megaorg.js export --format claude --out agents.md',
    'Formats: json, markdown, claude, chatgpt, gemini, muse, copilot, cursor, ollama, api'
  ].join('\n'));
}
