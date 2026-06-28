export function Skeleton({ type = 'text', className = '', style = {} }) {
  if (type === 'card') {
    return <div className={`skeleton skeleton-card ${className}`} style={style} />;
  }
  return <div className={`skeleton skeleton-text ${className}`} style={style} />;
}

export function TaskSkeleton() {
  return (
    <div style={{ marginBottom: 10 }}>
      <div
        className="skeleton"
        style={{
          height: 92,
          border: '3px solid #ccc',
          display: 'grid',
          gridTemplateColumns: 'auto 1fr auto',
          gap: 14,
          padding: '16px 20px',
          alignItems: 'center',
        }}
      >
        <div className="skeleton" style={{ width: 36, height: 36, borderRadius: '50%' }} />
        <div>
          <Skeleton style={{ width: '60%', marginBottom: 10 }} />
          <Skeleton style={{ width: '40%' }} />
        </div>
        <Skeleton style={{ width: 70, height: 26 }} />
      </div>
    </div>
  );
}

export function TaskListSkeleton({ count = 5 }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <TaskSkeleton key={i} />
      ))}
    </>
  );
}

export function StatSkeleton() {
  return (
    <div className="card" style={{ padding: 20 }}>
      <Skeleton style={{ width: '40%', height: 40, marginBottom: 10 }} />
      <Skeleton style={{ width: '60%' }} />
    </div>
  );
}
