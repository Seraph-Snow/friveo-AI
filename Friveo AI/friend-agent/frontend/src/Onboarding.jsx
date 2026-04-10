import React, { useState, useEffect, useRef } from "react";

const API = "http://localhost:8000";

// ── Global styles injected once ───────────────────────────────────────────────
const GLOBAL_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:       #0d0d0f;
    --bg2:      #141416;
    --bg3:      #1c1c1f;
    --border:   #2a2a2e;
    --border2:  #222226;
    --text:     #f0ede8;
    --text2:    #9a9793;
    --text3:    #5a5855;
    --accent:   #c8a97e;
    --accent2:  #8b6f4e;
    --danger:   #c97b7b;
    --serif:    'DM Serif Display', Georgia, serif;
    --sans:     'DM Sans', system-ui, sans-serif;
    --radius:   12px;
    --radius-sm: 8px;
  }

  html, body, #root {
    height: 100%;
    background: var(--bg);
    color: var(--text);
    font-family: var(--sans);
    font-size: 15px;
    -webkit-font-smoothing: antialiased;
  }

  input, button, textarea { font-family: var(--sans); }

  input {
    background: var(--bg2);
    border: 1px solid var(--border);
    color: var(--text);
    border-radius: var(--radius-sm);
    padding: 10px 14px;
    font-size: 14px;
    width: 100%;
    outline: none;
    transition: border-color 0.15s;
  }
  input:focus { border-color: var(--accent2); }
  input::placeholder { color: var(--text3); }

  .btn-primary {
    background: var(--accent);
    color: #1a1208;
    border: none;
    border-radius: var(--radius-sm);
    padding: 11px 24px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: opacity 0.15s, transform 0.1s;
    width: 100%;
  }
  .btn-primary:hover:not(:disabled) { opacity: 0.88; }
  .btn-primary:active:not(:disabled) { transform: scale(0.98); }
  .btn-primary:disabled { opacity: 0.35; cursor: default; }

  .btn-ghost {
    background: transparent;
    color: var(--text2);
    border: 1px solid var(--border);
    border-radius: var(--radius-sm);
    padding: 10px 24px;
    font-size: 14px;
    cursor: pointer;
    transition: border-color 0.15s, color 0.15s;
    width: 100%;
  }
  .btn-ghost:hover { border-color: var(--border2); color: var(--text); }

  .card {
    background: var(--bg2);
    border: 1px solid var(--border2);
    border-radius: var(--radius);
  }

  .tag {
    display: inline-block;
    background: var(--bg3);
    border: 1px solid var(--border);
    border-radius: 20px;
    padding: 3px 10px;
    font-size: 11px;
    color: var(--text2);
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }
`;

function GlobalStyle() {
  useEffect(() => {
    const el = document.createElement("style");
    el.textContent = GLOBAL_CSS;
    document.head.appendChild(el);
    return () => document.head.removeChild(el);
  }, []);
  return null;
}

// ── API helper ────────────────────────────────────────────────────────────────
async function apiFetch(path, opts = {}) {
  const token = localStorage.getItem("fa_token");
  const res = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    ...opts,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(typeof data.detail === "string" ? data.detail : JSON.stringify(data.detail));
  return data;
}

// ── Layout wrapper with persistent top-right logout ───────────────────────────
function Shell({ user, onSignOut, children }) {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {user && (
        <header style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", padding: "14px 24px", borderBottom: "1px solid var(--border2)", position: "sticky", top: 0, background: "var(--bg)", zIndex: 10 }}>
          <span style={{ fontSize: 13, color: "var(--text3)", marginRight: 16 }}>{user.display_name || user.email}</span>
          <button onClick={onSignOut} style={{ background: "none", border: "1px solid var(--border)", borderRadius: 6, padding: "5px 12px", color: "var(--text2)", fontSize: 12, cursor: "pointer" }}>
            Sign out
          </button>
        </header>
      )}
      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {children}
      </main>
    </div>
  );
}

// ── Auth screen ───────────────────────────────────────────────────────────────
function AuthScreen({ onAuth }) {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit() {
    if (!email || !password) { setErr("Email and password required"); return; }
    setErr(""); setLoading(true);
    try {
      const path = tab === "login" ? "/auth/login" : "/auth/register";
      const body = tab === "login" ? { email, password } : { email, password, display_name: name || undefined };
      const data = await apiFetch(path, { method: "POST", body: JSON.stringify(body) });
      localStorage.setItem("fa_token", data.access_token);
      onAuth(data.user);
    } catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
      <div style={{ width: "100%", maxWidth: 380 }}>
        <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
          <h1 style={{ fontFamily: "var(--serif)", fontSize: 36, fontWeight: 400, color: "var(--text)", marginBottom: 8 }}>Friend Agent</h1>
          <p style={{ fontSize: 14, color: "var(--text2)" }}>Your AI companion, shaped around you</p>
        </div>

        <div className="card" style={{ padding: "1.75rem" }}>
          <div style={{ display: "flex", marginBottom: "1.5rem", borderBottom: "1px solid var(--border2)" }}>
            {["login", "register"].map(t => (
              <button key={t} onClick={() => { setTab(t); setErr(""); }}
                style={{ flex: 1, padding: "8px 0", background: "none", border: "none", borderBottom: tab === t ? "2px solid var(--accent)" : "2px solid transparent", color: tab === t ? "var(--text)" : "var(--text2)", fontSize: 14, cursor: "pointer", fontWeight: tab === t ? 500 : 400, marginBottom: -1, transition: "color 0.15s" }}>
                {t === "login" ? "Sign in" : "Create account"}
              </button>
            ))}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {tab === "register" && <input placeholder="Display name (optional)" value={name} onChange={e => setName(e.target.value)} />}
            <input placeholder="Email" value={email} type="email" onChange={e => setEmail(e.target.value)} />
            <input placeholder="Password" value={password} type="password" onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && submit()} />
          </div>

          {err && <p style={{ color: "var(--danger)", fontSize: 13, marginTop: 10 }}>{err}</p>}

          <button className="btn-primary" onClick={submit} disabled={loading} style={{ marginTop: "1.25rem" }}>
            {loading ? "…" : tab === "login" ? "Sign in" : "Create account"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Chat screen ───────────────────────────────────────────────────────────────
function ChatScreen({ user }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [sessionId, setSessionId] = useState(null);
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send() {
    if (!input.trim() || loading) return;
    const text = input.trim(); setInput("");
    setMessages(m => [...m, { role: "user", content: text }]);
    setLoading(true);
    try {
      const data = await apiFetch("/chat", { method: "POST", body: JSON.stringify({ content: text, session_id: sessionId }) });
      setSessionId(data.session_id);
      setMessages(m => [...m, { role: "assistant", content: data.content }]);
    } catch (e) {
      const msg = e.message.includes("429") || e.message.includes("quota")
        ? "Rate limit hit — wait 60 seconds and try again."
        : `Something went wrong: ${e.message}`;
      setMessages(m => [...m, { role: "assistant", content: msg }]);
    } finally { setLoading(false); }
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", flex: 1, maxWidth: 680, width: "100%", margin: "0 auto", padding: "0 1.5rem" }}>
      <div style={{ flex: 1, overflowY: "auto", padding: "2rem 0" }}>
        {messages.length === 0 && (
          <div style={{ textAlign: "center", marginTop: "6rem" }}>
            <p style={{ fontFamily: "var(--serif)", fontSize: 28, fontWeight: 400, color: "var(--text)", marginBottom: 8 }}>
              Hey{user.display_name ? `, ${user.display_name}` : ""}
            </p>
            <p style={{ fontSize: 14, color: "var(--text2)" }}>What's on your mind?</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: "1.25rem", display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "72%", padding: "11px 16px", borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px", background: m.role === "user" ? "var(--bg3)" : "var(--bg2)", border: "1px solid var(--border2)", fontSize: 14, lineHeight: 1.65, color: "var(--text)" }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display: "flex", gap: 5, padding: "8px 16px" }}>
            {[0,1,2].map(i => (
              <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text3)", animation: `pulse 1.2s ${i * 0.2}s ease-in-out infinite` }} />
            ))}
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div style={{ padding: "1rem 0", borderTop: "1px solid var(--border2)", display: "flex", gap: 10, alignItems: "flex-end" }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Message…" style={{ flex: 1, resize: "none" }} />
        <button onClick={send} disabled={!input.trim() || loading}
          style={{ padding: "10px 18px", borderRadius: 8, border: "1px solid var(--border)", background: input.trim() ? "var(--accent)" : "var(--bg3)", color: input.trim() ? "#1a1208" : "var(--text3)", fontSize: 16, cursor: input.trim() ? "pointer" : "default", transition: "all 0.15s", flexShrink: 0 }}>
          →
        </button>
      </div>
    </div>
  );
}

// ── Onboarding: Step 1 — Agent cards ──────────────────────────────────────────
function AgentCardStep({ onSelect }) {
  const [roles, setRoles] = useState([]);
  const [selected, setSelected] = useState(null);
  useEffect(() => { apiFetch("/personality/agent-roles").then(d => setRoles(d.roles)).catch(() => {}); }, []);

  return (
    <div style={{ maxWidth: 680, width: "100%", margin: "0 auto", padding: "3rem 1.5rem" }}>
      <span className="tag">Step 1 of 3</span>
      <h2 style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 400, margin: "1rem 0 0.5rem" }}>Who do you want me to be?</h2>
      <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: "2rem", lineHeight: 1.6 }}>This shapes my tone, approach, and how I show up for you.</p>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: 12, marginBottom: "1.5rem" }}>
        {roles.map(r => (
          <div key={r.id} onClick={() => setSelected(r.id)}
            style={{ padding: "1.4rem", borderRadius: 12, cursor: "pointer", border: selected === r.id ? "1px solid var(--accent)" : "1px solid var(--border2)", background: selected === r.id ? "var(--bg3)" : "var(--bg2)", transition: "all 0.15s" }}>
            <div style={{ fontSize: 28, marginBottom: 10 }}>{r.emoji}</div>
            <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 4, color: "var(--text)" }}>{r.name}</div>
            <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.5 }}>{r.tagline}</div>
          </div>
        ))}
      </div>

      {selected && (
        <div style={{ padding: "1rem 1.25rem", borderRadius: 10, background: "var(--bg3)", border: "1px solid var(--border)", marginBottom: "1.5rem", fontSize: 13, lineHeight: 1.7, color: "var(--text2)" }}>
          {roles.find(r => r.id === selected)?.description}
        </div>
      )}

      <button className="btn-primary" onClick={() => selected && onSelect(selected)} disabled={!selected}>
        Continue →
      </button>
    </div>
  );
}

// ── Onboarding: Step 2 — Method choice ───────────────────────────────────────
function MethodStep({ onSelect }) {
  return (
    <div style={{ maxWidth: 560, width: "100%", margin: "0 auto", padding: "3rem 1.5rem" }}>
      <span className="tag">Step 2 of 3</span>
      <h2 style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 400, margin: "1rem 0 0.5rem" }}>How should we get to know you?</h2>
      <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: "2rem", lineHeight: 1.6 }}>Both paths end up in the same place.</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {[
          { id: "quiz", emoji: "📋", title: "Quick quiz", desc: "10 validated Big Five questions used by psychologists.", time: "~2 min" },
          { id: "converse", emoji: "💬", title: "Just talk", desc: "Have a short conversation — I'll figure it out naturally.", time: "~5 min" },
        ].map(m => (
          <div key={m.id} onClick={() => onSelect(m.id)}
            style={{ padding: "1.5rem", borderRadius: 12, border: "1px solid var(--border2)", cursor: "pointer", background: "var(--bg2)", transition: "border-color 0.15s" }}
            onMouseEnter={e => e.currentTarget.style.borderColor = "var(--border)"}
            onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border2)"}>
            <div style={{ fontSize: 28, marginBottom: 12 }}>{m.emoji}</div>
            <div style={{ fontWeight: 500, fontSize: 15, marginBottom: 6, color: "var(--text)" }}>{m.title}</div>
            <div style={{ fontSize: 13, color: "var(--text2)", lineHeight: 1.55, marginBottom: 12 }}>{m.desc}</div>
            <span className="tag">{m.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Onboarding: Step 3a — BFI-10 Quiz ────────────────────────────────────────
const SCALE = { 1: "Strongly disagree", 2: "Disagree", 3: "Neutral", 4: "Agree", 5: "Strongly agree" };

function QuizStep({ agentRole, onComplete }) {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");
  useEffect(() => { apiFetch("/personality/questions").then(d => setQuestions(d.questions)).catch(() => {}); }, []);
  const allAnswered = questions.length > 0 && questions.every(q => answers[q.id]);

  async function submit() {
    setLoading(true); setErr("");
    try {
      const result = await apiFetch("/personality/assess/quiz", { method: "POST", body: JSON.stringify({ agent_role: agentRole, answers }) });
      onComplete(result);
    } catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  }

  return (
    <div style={{ maxWidth: 620, width: "100%", margin: "0 auto", padding: "3rem 1.5rem" }}>
      <span className="tag">Step 3 of 3 — Quiz</span>
      <h2 style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 400, margin: "1rem 0 0.5rem" }}>10 questions</h2>
      <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: "2rem", lineHeight: 1.6 }}>Answer based on how you generally are, not how you wish you were. No right or wrong answers.</p>

      {questions.map((q, i) => (
        <div key={q.id} style={{ marginBottom: "2rem", paddingBottom: "2rem", borderBottom: "1px solid var(--border2)" }}>
          <p style={{ fontSize: 14, fontWeight: 500, marginBottom: 4, lineHeight: 1.6, color: "var(--text)" }}>
            <span style={{ color: "var(--accent)", fontFamily: "var(--serif)", fontSize: 16 }}>{i+1}.</span> {q.text}
          </p>
          {q.example && <p style={{ fontSize: 12, color: "var(--text3)", marginBottom: "0.9rem", fontStyle: "italic" }}>{q.example}</p>}
          <div style={{ display: "flex", gap: 6 }}>
            {[1,2,3,4,5].map(v => (
              <button key={v} onClick={() => setAnswers(a => ({ ...a, [q.id]: v }))}
                style={{ flex: 1, padding: "8px 4px", borderRadius: 8, cursor: "pointer", border: answers[q.id] === v ? "1px solid var(--accent)" : "1px solid var(--border2)", background: answers[q.id] === v ? "rgba(200,169,126,0.1)" : "var(--bg2)", color: answers[q.id] === v ? "var(--accent)" : "var(--text3)", fontSize: 11, lineHeight: 1.4, fontWeight: answers[q.id] === v ? 500 : 400, transition: "all 0.12s" }}>
                {v}<br />{SCALE[v]}
              </button>
            ))}
          </div>
        </div>
      ))}

      {err && <p style={{ color: "var(--danger)", fontSize: 13, marginBottom: 12 }}>{err}</p>}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button className="btn-primary" onClick={submit} disabled={!allAnswered || loading}>
          {loading ? "Matching you…" : "See my results →"}
        </button>
        <span style={{ fontSize: 13, color: "var(--text3)", whiteSpace: "nowrap" }}>
          {Object.keys(answers).length} / {questions.length}
        </span>
      </div>
    </div>
  );
}

// ── Onboarding: Step 3b — Conversational ──────────────────────────────────────
function ConversationalStep({ agentRole, onComplete }) {
  const [assessmentId, setAssessmentId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    apiFetch("/personality/assess/converse/start", { method: "POST" })
      .then(d => { setAssessmentId(d.assessment_id); setMessages([{ role: "assistant", content: d.message }]); })
      .catch(() => {});
  }, []);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  async function send() {
    if (!input.trim() || loading) return;
    const text = input.trim(); setInput("");
    setMessages(m => [...m, { role: "user", content: text }]);
    setLoading(true);
    try {
      const data = await apiFetch("/personality/assess/converse/turn", { method: "POST", body: JSON.stringify({ assessment_id: assessmentId, user_response: text, agent_role: agentRole }) });
      if (data.complete) { onComplete(data); return; }
      setMessages(m => [...m, { role: "assistant", content: data.message }]);
    } catch (e) {
      const msg = e.message.includes("429") ? "Rate limit — wait 60 seconds and try again." : "Something went wrong.";
      setMessages(m => [...m, { role: "assistant", content: msg }]);
    } finally { setLoading(false); }
  }

  return (
    <div style={{ maxWidth: 580, width: "100%", margin: "0 auto", padding: "3rem 1.5rem", display: "flex", flexDirection: "column" }}>
      <span className="tag">Step 3 of 3 — Conversation</span>
      <h2 style={{ fontFamily: "var(--serif)", fontSize: 32, fontWeight: 400, margin: "1rem 0 2rem" }}>Getting to know you</h2>

      <div style={{ flex: 1, minHeight: 300, marginBottom: "1rem" }}>
        {messages.map((m, i) => (
          <div key={i} style={{ marginBottom: "1rem", display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
            <div style={{ maxWidth: "78%", padding: "10px 14px", borderRadius: m.role === "user" ? "14px 14px 4px 14px" : "14px 14px 14px 4px", background: m.role === "user" ? "var(--bg3)" : "var(--bg2)", border: "1px solid var(--border2)", fontSize: 14, lineHeight: 1.65 }}>
              {m.content}
            </div>
          </div>
        ))}
        {loading && <div style={{ display: "flex", gap: 5, padding: "8px 14px" }}>{[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--text3)" }} />)}</div>}
        <div ref={bottomRef} />
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Your response…" style={{ flex: 1 }} />
        <button onClick={send} disabled={!input.trim() || loading} style={{ padding: "10px 18px", borderRadius: 8, border: "1px solid var(--border)", background: input.trim() ? "var(--accent)" : "var(--bg3)", color: input.trim() ? "#1a1208" : "var(--text3)", fontSize: 15, cursor: input.trim() ? "pointer" : "default", transition: "all 0.15s" }}>→</button>
      </div>
    </div>
  );
}

// ── Results screen ────────────────────────────────────────────────────────────
function ResultsScreen({ result, onStartChat }) {
  const ocean = result.ocean_scores || {};
  const dims = [
    { key: "openness", label: "Openness", desc: "curiosity & creativity" },
    { key: "conscientiousness", label: "Conscientiousness", desc: "organization & discipline" },
    { key: "extraversion", label: "Extraversion", desc: "sociability & energy" },
    { key: "agreeableness", label: "Agreeableness", desc: "empathy & cooperation" },
    { key: "neuroticism", label: "Neuroticism", desc: "emotional sensitivity" },
  ];

  return (
    <div style={{ maxWidth: 560, width: "100%", margin: "0 auto", padding: "3rem 1.5rem" }}>
      <span className="tag" style={{ background: "rgba(200,169,126,0.1)", borderColor: "var(--accent2)", color: "var(--accent)" }}>Matched ✓</span>
      <h2 style={{ fontFamily: "var(--serif)", fontSize: 36, fontWeight: 400, margin: "1rem 0 0.5rem" }}>You're all set</h2>
      <p style={{ fontSize: 14, color: "var(--text2)", marginBottom: "2rem", lineHeight: 1.6 }}>{result.compatibility_reason || "Your companion has been matched based on your personality profile."}</p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: "2rem" }}>
        {[
          { label: "Your type", code: result.personality_type?.code, name: result.personality_type?.name },
          { label: "Your companion", code: result.agent_type?.code, name: result.agent_type?.name },
        ].map(c => (
          <div key={c.label} className="card" style={{ padding: "1.25rem" }}>
            <div style={{ fontSize: 11, color: "var(--text3)", marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.06em" }}>{c.label}</div>
            <div style={{ fontFamily: "var(--serif)", fontSize: 24, marginBottom: 4, color: "var(--accent)" }}>{c.code}</div>
            <div style={{ fontSize: 13, color: "var(--text2)" }}>{c.name}</div>
          </div>
        ))}
      </div>

      <p style={{ fontSize: 11, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: "1rem" }}>Big Five profile</p>
      {dims.map(d => {
        const val = Math.round(ocean[d.key] || 50);
        return (
          <div key={d.key} style={{ marginBottom: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--text)" }}>{d.label}</span>
              <span style={{ fontSize: 12, color: "var(--accent)", fontFamily: "var(--serif)" }}>{val}</span>
            </div>
            <div style={{ height: 4, borderRadius: 2, background: "var(--bg3)" }}>
              <div style={{ height: "100%", width: `${val}%`, borderRadius: 2, background: `linear-gradient(90deg, var(--accent2), var(--accent))`, transition: "width 0.8s ease" }} />
            </div>
            <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 3 }}>{d.desc}</div>
          </div>
        );
      })}

      <button className="btn-primary" onClick={onStartChat} style={{ marginTop: "2rem" }}>
        Start chatting →
      </button>
    </div>
  );
}

// ── Root ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);
  const [screen, setScreen] = useState("onboard");
  const [step, setStep] = useState("role");
  const [agentRole, setAgentRole] = useState(null);
  const [method, setMethod] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("fa_token");
    if (!token) { setChecking(false); return; }
    apiFetch("/auth/me")
      .then(u => {
        setUser(u);
        if (u.is_onboarded) setScreen("chat");
        setChecking(false);
      })
      .catch(() => { localStorage.removeItem("fa_token"); setChecking(false); });
  }, []);

  function signOut() {
    localStorage.removeItem("fa_token");
    setUser(null);
    setScreen("onboard");
    setStep("role");
    setResult(null);
    setAgentRole(null);
    setMethod(null);
  }

  if (checking) return (
    <div style={{ height: "100vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <p style={{ color: "var(--text3)", fontSize: 14 }}>Loading…</p>
    </div>
  );

  if (!user) return <><GlobalStyle /><AuthScreen onAuth={u => { setUser(u); if (u.is_onboarded) setScreen("chat"); }} /></>;

  return (
    <>
      <GlobalStyle />
      <Shell user={user} onSignOut={signOut}>
        {screen === "chat" && <ChatScreen user={user} />}
        {screen === "onboard" && !result && step === "role" && <AgentCardStep onSelect={r => { setAgentRole(r); setStep("method"); }} />}
        {screen === "onboard" && !result && step === "method" && <MethodStep onSelect={m => { setMethod(m); setStep("assess"); }} />}
        {screen === "onboard" && !result && step === "assess" && method === "quiz" && <QuizStep agentRole={agentRole} onComplete={r => setResult(r)} />}
        {screen === "onboard" && !result && step === "assess" && method === "converse" && <ConversationalStep agentRole={agentRole} onComplete={r => setResult(r)} />}
        {result && <ResultsScreen result={result} onStartChat={() => { setScreen("chat"); setResult(null); }} />}
      </Shell>
    </>
  );
}