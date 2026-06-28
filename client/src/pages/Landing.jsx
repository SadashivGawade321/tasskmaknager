import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const FEATURES = [
  { icon: '📧', title: 'Email Automation', desc: '24hr reminders, overdue alerts, daily digests and weekly reports — all via cron jobs.' },
  { icon: '📊', title: 'Analytics Dashboard', desc: 'Real-time charts for status distribution, category breakdown, and completion trends.' },
  { icon: '⚡', title: 'Drag & Drop', desc: 'Reorder tasks with tactile DnD. Optimistic UI — no loading flickers.' },
  { icon: '⌨️', title: 'Keyboard-First UX', desc: 'N = New task · / = Search · D = Dark mode · Esc = Close. Never touch the mouse.' },
];

// Mock tasks for the hero visual
const MOCK_TASKS = [
  { title: 'Ship v2.0 release', priority: 'Critical', status: 'In Progress', time: '4h left' },
  { title: 'Review design mockups', priority: 'High', status: 'Pending', time: '1d 2h' },
  { title: 'Update API documentation', priority: 'Medium', status: 'Completed', time: '—' },
];

const P_COLORS = { Critical: '#FF006E', High: '#FF8500', Medium: '#FFD60A', Low: '#06D6A0' };
const S_COLORS = { 'In Progress': '#3A86FF', Pending: '#FFD60A', Completed: '#06D6A0' };

export default function Landing() {
  return (
    <div className="landing">
      {/* Nav */}
      <nav className="landing-nav">
        <span className="landing-logo">⚡ TaskForge</span>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link to="/dashboard">
            <Button variant="primary" size="lg">Launch App →</Button>
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div>
          <span className="hero-label">🔥 Built for Professionals</span>
          <h1>
            Manage Tasks<br />
            with <span>Brutal</span><br />
            Efficiency
          </h1>
          <p className="hero-sub">
            TaskForge is a no-fluff, production-grade task manager with real email automation,
            analytics, drag-and-drop, and keyboard-first UX. Built for teams shipping on Monday.
          </p>
          <div className="hero-actions">
            <Link to="/dashboard">
              <Button variant="primary" size="lg">Open Dashboard →</Button>
            </Link>
            <Link to="/tasks">
              <Button variant="ghost" size="lg">View Tasks</Button>
            </Link>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 24, marginTop: 40 }}>
            {[['4', 'Cron Jobs'], ['10', 'API Endpoints'], ['∞', 'Tasks'], ['0ms', 'Bloat']].map(([val, lbl]) => (
              <div key={lbl} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.75rem', fontWeight: 900 }}>{val}</div>
                <div style={{ fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Visual — mock task list */}
        <div className="hero-visual">
          <div style={{ background: 'var(--yellow)', border: 'var(--border)', padding: '8px 14px', fontWeight: 900, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16, display: 'inline-block', boxShadow: 'var(--shadow-sm)' }}>
            📋 All Tasks
          </div>
          {MOCK_TASKS.map((t, i) => (
            <div key={i} style={{ border: 'var(--border)', padding: '12px 16px', marginBottom: 10, boxShadow: 'var(--shadow-sm)', background: 'var(--surface)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: 6 }}>{t.title}</div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span style={{ background: P_COLORS[t.priority], border: '2px solid #000', padding: '2px 8px', fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase' }}>
                    {t.priority}
                  </span>
                  <span style={{ background: S_COLORS[t.status] || '#eee', border: '2px solid #000', padding: '2px 8px', fontSize: '0.65rem', fontWeight: 800, textTransform: 'uppercase', color: t.status === 'Pending' ? '#000' : '#fff' }}>
                    {t.status}
                  </span>
                </div>
              </div>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>{t.time}</div>
            </div>
          ))}
          <div style={{ border: 'var(--border)', padding: '10px 16px', background: 'var(--bg-secondary)', display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>
            <div className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />
            Fetching from MongoDB Atlas...
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ background: 'var(--black)', borderTop: 'var(--border-thick)', borderBottom: 'var(--border-thick)', padding: '40px 48px' }}>
        <p style={{ textAlign: 'center', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--bg-secondary)', marginBottom: 4 }}>
          What makes TaskForge different
        </p>
        <h2 style={{ textAlign: 'center', color: 'var(--yellow)', marginBottom: 40 }}>Built for real work</h2>

        <div className="feature-grid" style={{ maxWidth: 1200, margin: '0 auto' }}>
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card" style={{ background: 'var(--surface)' }}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '64px 48px', textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
        <h2 style={{ marginBottom: 16 }}>Ready to forge your tasks?</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: 32, fontSize: '1.05rem' }}>
          No signup required. Start managing your tasks in seconds.
        </p>
        <Link to="/dashboard">
          <Button variant="primary" size="lg" style={{ fontSize: '1.1rem', padding: '16px 40px' }}>
            ⚡ Launch TaskForge
          </Button>
        </Link>
      </section>

      {/* Footer */}
      <footer style={{ borderTop: 'var(--border-thick)', background: 'var(--black)', padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
        <span style={{ fontWeight: 900, color: 'var(--yellow)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>⚡ TaskForge</span>
        <span style={{ fontSize: '0.8rem', color: 'var(--bg-secondary)' }}>MERN · Brutalist Design · Built to Ship</span>
      </footer>
    </div>
  );
}
