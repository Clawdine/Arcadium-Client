'use client';

import { useEffect, useMemo, useState } from 'react';
import { API_BASE, SKILL_URL } from '@/lib/config';
import type { GenerateResponse } from '@/lib/types';

export default function Page() {
  const [skillText, setSkillText] = useState<string>('Loading skill…');
  const [apiStatus, setApiStatus] = useState<string>('API: unknown');

  const [goal, setGoal] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [output, setOutput] = useState<string>('(Output will appear here)');
  const [loading, setLoading] = useState<boolean>(false);

  const example = useMemo(
    () => ({
      goal: 'Ship Arcadium demo + submit before deadline',
      notes: [
        '- Program builds are flaky. Stop dependency churn and get one build path stable.',
        '- Need a demo: paste meeting notes → generate execution plan.',
        '- Need a live link + 3–5 min video.',
        '- Need to update the Colosseum project fields (demo link, video link, additional info).',
        '- Decide devnet-only vs mainnet proof.'
      ].join('\n')
    }),
    []
  );

  useEffect(() => {
    (async () => {
      try {
        const r = await fetch(SKILL_URL);
        if (!r.ok) throw new Error(`Skill fetch failed: ${r.status}`);
        setSkillText(await r.text());
      } catch (e: any) {
        setSkillText(String(e?.message || e));
      }
    })();
  }, []);

  useEffect(() => {
    let alive = true;

    async function tick() {
      try {
        const r = await fetch(`${API_BASE}/health`);
        if (!alive) return;
        setApiStatus(r.ok ? `API: OK (${API_BASE})` : `API: error (${r.status})`);
      } catch {
        if (!alive) return;
        setApiStatus(`API: offline (${API_BASE})`);
      }
    }

    tick();
    const t = setInterval(tick, 10_000);
    return () => {
      alive = false;
      clearInterval(t);
    };
  }, []);

  async function onGenerate() {
    setOutput('Generating…');
    if (!notes.trim()) {
      setOutput('Please paste meeting notes.');
      return;
    }

    setLoading(true);
    try {
      const r = await fetch(`${API_BASE}/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ goal, notes })
      });

      const j = (await r.json().catch(() => ({}))) as GenerateResponse;
      if (!r.ok || !j || (j as any).ok === false) {
        setOutput(`Error: ${(j as any)?.error || r.status}`);
        return;
      }

      setOutput((j as any).output || '');
    } catch (e: any) {
      setOutput(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <header>
        <div>
          <h1>Arcadium — OpsMeeting Machine</h1>
          <p className="sub">
            Paste messy meeting notes → get decisions, action items, risks, and a 7/30‑day plan.
          </p>
        </div>
        <div className="pill">
          <span>{apiStatus}</span>
        </div>
      </header>

      <main>
        <div className="grid">
          <section className="card">
            <h2>Skill (read-only)</h2>
            <p className="hint">This is the moat: methodology + examples + templates.</p>
            <pre>{skillText}</pre>
          </section>

          <section className="card">
            <h2>Input</h2>
            <label>
              Goal
              <input value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="e.g., Launch demo by EOD" />
            </label>

            <label>
              Meeting notes / transcript
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={14}
                placeholder="Paste bullets or transcript here…"
              />
            </label>

            <div className="row">
              <button onClick={onGenerate} disabled={loading}>
                {loading ? 'Generating…' : 'Generate plan'}
              </button>
              <button
                className="secondary"
                onClick={() => {
                  setGoal(example.goal);
                  setNotes(example.notes);
                }}
              >
                Fill example
              </button>
            </div>

            <p className="hint">
              Calls <code>/generate</code> on the OpsMeeting agent service.
            </p>
          </section>

          <section className="card">
            <h2>Output</h2>
            <p className="hint">Structured plan for execution. Copy into Notion/Linear/Slack.</p>
            <pre>{output}</pre>
          </section>
        </div>
      </main>

      <footer>
        <span>Arcadium Client — Next.js + TypeScript</span>
        <span className="muted">
          Configure <code>.env</code> (NEXT_PUBLIC_API_BASE / NEXT_PUBLIC_SKILL_URL)
        </span>
      </footer>
    </>
  );
}
