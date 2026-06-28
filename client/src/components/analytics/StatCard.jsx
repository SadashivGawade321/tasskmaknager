export function StatCard({ value, label, icon, color = 'var(--yellow)', trend }) {
  return (
    <div
      className="card"
      style={{ padding: '20px 24px', borderLeft: `5px solid ${color}` }}
      role="figure"
      aria-label={`${label}: ${value}`}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--text-muted)' }}>
          {label}
        </span>
        <span style={{ fontSize: '1.5rem' }} aria-hidden="true">{icon}</span>
      </div>

      <div style={{ fontSize: 'clamp(2rem, 4vw, 2.5rem)', fontWeight: 900, lineHeight: 1, color: 'var(--text)', marginBottom: 4 }}>
        {value ?? '—'}
      </div>

      {trend !== undefined && (
        <div style={{ fontSize: '0.75rem', fontWeight: 600, color: trend >= 0 ? 'var(--green)' : 'var(--red)' }}>
          {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)} vs last week
        </div>
      )}
    </div>
  );
}
