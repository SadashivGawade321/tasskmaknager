export function Badge({ children, variant = 'gray', className = '' }) {
  return (
    <span className={`badge badge-${variant} ${className}`}>
      {children}
    </span>
  );
}

export function PriorityBadge({ priority }) {
  return <Badge variant={priority}>{priority}</Badge>;
}

export function StatusBadge({ status }) {
  const safeVariant = status?.replace(' ', '.') || 'gray';
  return <Badge variant={safeVariant}>{status}</Badge>;
}

export function CategoryBadge({ category }) {
  const icons = {
    Work: '💼', Personal: '👤', Design: '🎨',
    Development: '💻', Marketing: '📣', Research: '🔬', Other: '📌',
  };
  return (
    <Badge variant="gray">
      {icons[category] || '📌'} {category}
    </Badge>
  );
}
