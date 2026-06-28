import { PageWrapper } from '../components/layout/PageWrapper';
import { Button } from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';

const SHORTCUTS = [
  { key: 'N', action: 'Create new task' },
  { key: 'Esc', action: 'Close modal / dialog' },
  { key: '/', action: 'Focus search bar' },
  { key: 'D', action: 'Toggle dark mode' },
];

export default function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <PageWrapper>
      <h2 style={{ marginBottom: 4 }}>Settings</h2>
      <p className="text-muted text-sm" style={{ marginBottom: 32 }}>Preferences and shortcuts</p>

      {/* Theme */}
      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ marginBottom: 4 }}>Appearance</h3>
        <p className="text-muted text-sm" style={{ marginBottom: 16 }}>Toggle between light and dark mode</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ border: 'var(--border)', padding: '8px 16px', fontWeight: 700, background: 'var(--bg-secondary)', fontSize: '0.875rem' }}>
            Current: <strong>{theme === 'light' ? '☀️ Light' : '🌙 Dark'}</strong>
          </div>
          <Button variant="primary" onClick={toggleTheme}>
            Switch to {theme === 'light' ? '🌙 Dark' : '☀️ Light'} Mode
          </Button>
        </div>
      </div>

      {/* Keyboard Shortcuts */}
      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ marginBottom: 4 }}>Keyboard Shortcuts</h3>
        <p className="text-muted text-sm" style={{ marginBottom: 20 }}>Power user shortcuts — available on all pages</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {SHORTCUTS.map(({ key, action }) => (
            <div key={key} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '10px 0', borderBottom: 'var(--border)' }}>
              <kbd style={{
                background: 'var(--yellow)', border: 'var(--border)', padding: '3px 12px',
                fontFamily: 'var(--font)', fontWeight: 900, fontSize: '0.9rem',
                boxShadow: 'var(--shadow-sm)', minWidth: 48, textAlign: 'center',
              }}>
                {key}
              </kbd>
              <span style={{ fontWeight: 600 }}>{action}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Email Setup */}
      <div className="card" style={{ padding: 24, marginBottom: 20 }}>
        <h3 style={{ marginBottom: 4 }}>Email Reminders</h3>
        <p className="text-muted text-sm" style={{ marginBottom: 12 }}>
          Enable email reminders on individual tasks. Requires SMTP configuration in the server <code>.env</code>.
        </p>
        <div style={{ background: 'var(--yellow)', border: 'var(--border)', padding: '12px 16px', boxShadow: 'var(--shadow-sm)', fontSize: '0.875rem', fontWeight: 600 }}>
          ⚙️ Configure <code>EMAIL_USER</code>, <code>EMAIL_PASS</code>, <code>SMTP_HOST</code> in <code>server/.env</code>
        </div>
      </div>

      {/* About */}
      <div className="card" style={{ padding: 24 }}>
        <h3 style={{ marginBottom: 4 }}>About TaskForge</h3>
        <p className="text-muted text-sm" style={{ marginBottom: 12 }}>Production-grade task management with Brutalist design</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {[['Stack', 'MERN'], ['Frontend', 'React 18 + Vite'], ['Backend', 'Node + Express'], ['DB', 'MongoDB Atlas'], ['Design', 'Brutalism']].map(([k, v]) => (
            <div key={k} style={{ border: 'var(--border)', padding: '6px 14px', background: 'var(--bg-secondary)', fontSize: '0.8rem', fontWeight: 700 }}>
              <span style={{ color: 'var(--text-muted)' }}>{k}: </span>{v}
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
}
