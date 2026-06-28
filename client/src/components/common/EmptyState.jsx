import { Button } from '../ui/Button';

export function EmptyState({ icon = '📭', title, subtitle, action }) {
  return (
    <div className="empty-state" role="status" aria-label={title}>
      <div className="empty-state-icon" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{subtitle}</p>
      {action}
    </div>
  );
}
