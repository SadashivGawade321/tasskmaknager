import { NavLink, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { Tooltip } from '../ui/Tooltip';

const NAV_LINKS = [
  { to: '/dashboard',  label: 'Dashboard',  icon: '📊' },
  { to: '/tasks',      label: 'All Tasks',   icon: '📋' },
  { to: '/pending',    label: 'Pending',     icon: '⏳' },
  { to: '/completed',  label: 'Completed',   icon: '✅' },
  { to: '/overdue',    label: 'Overdue',     icon: '🔴' },
  { to: '/archived',   label: 'Archived',    icon: '📦' },
  { to: '/settings',   label: 'Settings',    icon: '⚙️' },
];

export function Sidebar({ counts = {}, isOpen, onClose }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0,
            background: 'rgba(0,0,0,0.5)',
            zIndex: 99,
          }}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        {/* Logo */}
        <div style={{
          padding: '20px',
          borderBottom: 'var(--border-thick)',
          background: 'var(--yellow)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}>
          <span style={{ fontSize: '1.1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.08em', color: '#000' }}>
            ⚡ TaskForge
          </span>
          <button
            onClick={onClose}
            style={{ display: 'none', background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer' }}
            className="sidebar-close"
            aria-label="Close sidebar"
          >
            ✕
          </button>
        </div>

        {/* Nav */}
        <nav style={{ flex: 1, padding: '12px 0', overflowY: 'auto' }}>
          {NAV_LINKS.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              <span>{icon}</span>
              <span>{label}</span>
              {counts[label] !== undefined && (
                <span className="nav-count">{counts[label]}</span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div style={{ borderTop: 'var(--border)', padding: '16px 20px' }}>
          <Tooltip label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode (D)`}>
            <button
              onClick={toggleTheme}
              className="btn btn-ghost w-full"
              style={{ width: '100%', justifyContent: 'center', gap: 8 }}
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
            </button>
          </Tooltip>

          <div style={{ marginTop: 12, fontSize: '0.7rem', color: 'var(--text-muted)', textAlign: 'center', fontWeight: 700, letterSpacing: '0.05em' }}>
            <div>N = New · / = Search · D = Theme</div>
          </div>
        </div>
      </aside>
    </>
  );
}
