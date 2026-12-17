'use strict';
const M = window.MegaBotEmpire;
const $ = id => document.getElementById(id);
let org = null, plan = null, sim = null, timer = null, exportName = 'mega-bot-empire.txt';
const active = new Set();

function fmt(n) { return Number(n || 0).toLocaleString('en-US'); }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

function generate() {
  const domain = $('domain').value;
  org = M.generateOrganization({
    size: Number($('size').value),
    domains: domain === 'all' ? Object.keys(M.DOMAINS) : [domain, 'research', 'security'],
    seed: 'empire-' + $('size').value + '-' + domain
  });
  plan = null; sim = null; active.clear();
  $('sizeBadge').textContent = fmt(org.size) + ' bots';
  renderStats(); renderOrg(); drawNetwork(); $('planOut').textContent = 'Empire generated. Plan the mission.';
  $('log').innerHTML = '<li><span class="type">ready</span> ' + fmt(org.size) + ' virtual bots organised under one Supreme Commander.</li>';
}
function makePlan() {
  if (!org) generate();
  plan = M.planMission(org, $('mission').value, {
    budgetTokens: Number($('budget').value), parallelism: Number($('parallel').value)
  });
  active.clear(); plan.activeBotIds.forEach(id => active.add(id));
  renderStats(); drawNetwork();
  $('planOut').innerHTML = '<p><b>Focus:</b> ' + plan.focusDomains.map(d => M.DOMAINS[d].label).join(', ') +
    '<br><b>Estimated tokens:</b> ' + fmt(plan.estimatedTokens) + ' / ' + fmt(plan.budgetTokens) +
    '<br><b>Approval:</b> ' + (plan.approvalRequired ? '⚠️ required' : 'not required for simulation') +
    '<br><b>Verdict:</b> ' + esc(plan.verdict) + '</p>' +
    plan.tasks.map(t => '<div class="task"><b>' + esc(t.title) + '</b><br><small>' + esc(t.goal) + '</small><br>' +
      t.microTasks.map(m => '• ' + esc(m.title) + ' <small>(' + m.botId + ')</small>').join('<br>') + '</div>').join('');
  return plan;
}
function renderStats() {
  const stats = [
    [fmt(org ? org.size : 0), 'virtual bots'],
    [fmt(org ? org.counts.specialist : 0), 'micro-specialists'],
    [fmt(plan ? plan.activeBotIds.length : 0), 'recruited'],
    [fmt(plan ? plan.tasks.length : 0), 'work slices'],
    [fmt(plan ? plan.estimatedTokens : 0), 'estimated tokens'],
    ['$0', 'simulation cost']
  ];
  $('stats').innerHTML = stats.map(s => '<div class="stat"><b>' + s[0] + '</b><span>' + s[1] + '</span></div>').join('');
}
function renderOrg() {
  const max = Math.max(...Object.values(org.counts));
  $('orgChart').innerHTML = M.LEVELS.map(l =>
    '<div class="level"><span>' + l.title + '</span><div class="bar"><i style="width:' +
    Math.max(2, Math.sqrt(org.counts[l.id] / max) * 100) + '%"></i></div><b>' + fmt(org.counts[l.id]) + '</b></div>').join('') +
    '<div class="commanders">' + org.bots.slice(0, 18).map(b =>
      '<button data-bot="' + b.id + '">' + esc(b.title) + ' · ' + esc(b.domainLabel) + '</button>').join('') + '</div>';
  document.querySelectorAll('[data-bot]').forEach(btn => btn.onclick = () => {
    const b = org.bots.find(x => x.id === btn.dataset.bot);
    $('botDetail').textContent = JSON.stringify(b, null, 2) + '\n\nPROMPT\n' + M.agentPrompt(b, $('mission').value);
  });
  $('legend').innerHTML = Object.values(M.DOMAINS).map(d =>
    '<span><i class="dot" style="background:' + d.color + '"></i>' + d.label + '</span>').join('');
}
function drawNetwork(progress) {
  const canvas = $('network'), ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  if (!org) return;
  const shown = org.bots.filter(b => b.levelIndex < 4).slice(0, 90)
    .concat(org.bots.filter(b => active.has(b.id)).slice(0, 160));
  const pos = new Map();
  shown.forEach((b, i) => {
    const levelY = 55 + b.levelIndex * 88;
    const same = shown.filter(x => x.levelIndex === b.levelIndex);
    const idx = same.indexOf(b);
    const x = same.length === 1 ? W / 2 : 45 + (W - 90) * idx / Math.max(1, same.length - 1);
    const jitter = ((i * 37) % 23) - 11;
    pos.set(b.id, { x, y: levelY + jitter, b });
  });
  ctx.lineWidth = 1;
  shown.forEach(b => {
    if (!b.parentId || !pos.has(b.parentId)) return;
    const a = pos.get(b.parentId), c = pos.get(b.id);
    ctx.strokeStyle = active.has(b.id) ? 'rgba(251,191,36,.55)' : 'rgba(120,150,220,.20)';
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y); ctx.stroke();
  });
  shown.forEach(b => {
    const p = pos.get(b.id);
    const r = b.levelIndex === 0 ? 17 : b.levelIndex < 3 ? 9 : 5;
    ctx.fillStyle = b.domain === 'all' ? '#fbbf24' : M.DOMAINS[b.domain].color;
    ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, Math.PI * 2); ctx.fill();
    if (active.has(b.id)) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); }
  });
  ctx.fillStyle = '#eef2ff'; ctx.font = 'bold 15px system-ui';
  ctx.fillText('Supreme Commander', W / 2 - 78, 28);
  if (progress != null) {
    ctx.fillStyle = 'rgba(251,191,36,.9)';
    ctx.fillRect(0, H - 8, W * progress, 8);
  }
}
function runSimulation() {
  if (!plan) makePlan();
  stopSimulation();
  sim = M.simulate(org, plan, { seed: 'ui-' + Date.now() });
  $('log').innerHTML = '';
  let i = 0;
  const step = () => {
    const batch = sim.events.slice(i, i + 6);
    batch.forEach(e => {
      const li = document.createElement('li');
      li.innerHTML = '<span class="type">' + esc(e.type) + '</span> ' + esc(e.from || '') + ' → ' + esc(e.to || '') + ' · ' + esc(e.text);
      $('log').prepend(li);
    });
    i += batch.length;
    drawNetwork(i / sim.events.length);
    if (i < sim.events.length) timer = setTimeout(step, 90);
    else {
      const li = document.createElement('li');
      li.innerHTML = '<span class="type">done</span> ' + fmt(sim.stats.microTasks) + ' micro-tasks · ' +
        fmt(sim.stats.messages) + ' messages · ' + fmt(sim.stats.escalations) + ' escalations · cost $0.';
      $('log').prepend(li);
    }
  };
  step();
}
function stopSimulation() { if (timer) clearTimeout(timer); timer = null; }
function doExport(kind) {
  if (!org) generate();
  if (!plan) makePlan();
  let text, name;
  if (kind === 'json' || kind === 'markdown') {
    text = M.exportOrganization(org, kind, plan);
    name = 'mega-bot-empire.' + (kind === 'json' ? 'json' : 'md');
  } else {
    text = M.exportAdapter(org, plan, kind, 24);
    name = 'mega-bot-empire-' + kind + '.md';
  }
  $('exportOut').value = text; exportName = name;
}
async function runAi() {
  if (!plan) makePlan();
  const count = Math.min(12, Math.max(1, Number($('aiCount').value) || 1));
  const bots = plan.activeBotIds.slice(0, count).map(id => org.bots.find(b => b.id === id));
  const endpoint = $('aiEndpoint').value, model = $('aiModel').value.trim();
  $('aiOut').textContent = 'Running ' + count + ' capped real agent(s)…';
  const results = [];
  for (const bot of bots) {
    const prompt = M.agentPrompt(bot, $('mission').value) + '\nReturn a concise result for your micro-task only.';
    try {
      let res, data, text;
      if (endpoint === 'ollama') {
        res = await fetch('http://localhost:11434/api/generate', {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model, prompt, stream: false })
        });
        data = await res.json(); text = data.response || JSON.stringify(data);
      } else {
        const key = $('aiKey').value;
        if (!key) throw new Error('OpenRouter key required (kept in memory only).');
        if (!model.endsWith(':free')) throw new Error('Refused: model must end with :free for this free-only tool.');
        res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
          body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }] })
        });
        data = await res.json();
        text = data.choices && data.choices[0] ? data.choices[0].message.content : JSON.stringify(data);
      }
      results.push(bot.id + ' · ' + bot.microTask + '\n' + text);
    } catch (err) {
      results.push(bot.id + ' · ERROR: ' + err.message);
    }
  }
  $('aiOut').textContent = results.join('\n\n---\n\n');
}

$('parallel').oninput = e => $('parallelOut').textContent = e.target.value;
$('generate').onclick = generate;
$('plan').onclick = makePlan;
$('run').onclick = runSimulation;
$('stop').onclick = stopSimulation;
$('runAi').onclick = runAi;
document.querySelectorAll('[data-export]').forEach(b => b.onclick = () => doExport(b.dataset.export));
$('copy').onclick = () => navigator.clipboard && navigator.clipboard.writeText($('exportOut').value);
$('download').onclick = () => {
  const blob = new Blob([$('exportOut').value], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = exportName; a.click();
  URL.revokeObjectURL(a.href);
};
generate(); makePlan();
