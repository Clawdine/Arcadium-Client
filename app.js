import { API_BASE, SKILL_URL } from './config.js';

const el = (id) => document.getElementById(id);

const skillEl = el('skill');
const outputEl = el('output');
const goalEl = el('goal');
const notesEl = el('notes');
const apiStatusEl = el('apiStatus');

async function loadSkill() {
  try {
    const r = await fetch(SKILL_URL);
    if (!r.ok) throw new Error(`Skill fetch failed: ${r.status}`);
    const t = await r.text();
    skillEl.textContent = t;
  } catch (e) {
    skillEl.textContent = String(e?.message || e);
  }
}

async function checkApi() {
  try {
    const r = await fetch(`${API_BASE}/health`);
    apiStatusEl.textContent = r.ok ? `API: OK (${API_BASE})` : `API: error (${r.status})`;
  } catch {
    apiStatusEl.textContent = `API: offline (${API_BASE})`;
  }
}

function fillExample() {
  goalEl.value = 'Ship Arcadium demo + submit before deadline';
  notesEl.value = [
    '- Program builds are flaky. We need to stop dependency churn.',
    '- We need a working demo: paste meeting notes → get execution plan.',
    '- We need a live link + 3-5 minute video.',
    '- We need to update the Colosseum project fields.',
    '- Decide which parts are devnet-only vs mainnet proof.'
  ].join('\n');
}

async function generate() {
  outputEl.textContent = 'Generating…';
  const goal = goalEl.value || '';
  const notes = notesEl.value || '';

  if (!notes.trim()) {
    outputEl.textContent = 'Please paste meeting notes.';
    return;
  }

  try {
    const r = await fetch(`${API_BASE}/generate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ goal, notes })
    });

    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) {
      outputEl.textContent = `Error: ${j.error || r.status}`;
      return;
    }

    outputEl.textContent = j.output || '';
  } catch (e) {
    outputEl.textContent = String(e?.message || e);
  }
}

el('fillExample').addEventListener('click', fillExample);
el('generate').addEventListener('click', generate);

loadSkill();
checkApi();
setInterval(checkApi, 10_000);
