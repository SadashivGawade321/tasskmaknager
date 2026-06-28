export function LoadingSpinner({ size = 'md', label = 'Loading...' }) {
  const dim = { sm: 20, md: 32, lg: 48 }[size] || 32;
  return (
    <div
      role="status"
      aria-label={label}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 32 }}
    >
      <div
        className="spinner"
        style={{ width: dim, height: dim, borderWidth: size === 'sm' ? 3 : 4 }}
      />
      <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text-muted)' }}>
        {label}
      </span>
    </div>
  );
}
