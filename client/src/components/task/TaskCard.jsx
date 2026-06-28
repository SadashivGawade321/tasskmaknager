import { useState, useEffect, useRef } from 'react';
import { getCountdown, getTimeProgress, formatDate } from '../../utils/dateUtils';
import { PriorityBadge, StatusBadge, CategoryBadge } from '../ui/Badge';
import { Tooltip } from '../ui/Tooltip';
import { Button } from '../ui/Button';
import { isOverdue } from '../../utils/dateUtils';

// SVG Progress Ring
function ProgressRing({ progress, size = 40, strokeWidth = 4 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progress / 100) * circumference;

  const color =
    progress >= 90 ? '#FF006E' :
    progress >= 70 ? '#FF8500' :
    progress >= 40 ? '#FFD60A' : '#06D6A0';

  return (
    <svg width={size} height={size} className="progress-ring" aria-label={`${progress}% time elapsed`}>
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke="var(--bg-secondary)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2} cy={size / 2} r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="square"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        className="progress-ring-circle"
      />
    </svg>
  );
}

export function TaskCard({ task, dragHandleProps, isDragging, onEdit, onDelete, onArchive, onRestore, onComplete }) {
  const [countdown, setCountdown] = useState(() => getCountdown(task.dueDate));
  const progress = getTimeProgress(task.createdAt, task.dueDate);
  const overdue = isOverdue(task.dueDate, task.status);
  const isCompleted = task.status === 'Completed';
  const isArchived = task.status === 'Archived';

  // Refresh countdown every minute
  useEffect(() => {
    const id = setInterval(() => setCountdown(getCountdown(task.dueDate)), 60000);
    return () => clearInterval(id);
  }, [task.dueDate]);

  return (
    <div
      className={`task-card ${isDragging ? 'dragging' : ''} ${overdue ? 'overdue-card' : ''}`}
      style={isCompleted ? { opacity: 0.7 } : {}}
    >
      {/* Drag Handle */}
      <div className="task-card-drag-handle" {...dragHandleProps} aria-label="Drag to reorder">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <rect y="3" width="16" height="2" rx="1" />
          <rect y="7" width="16" height="2" rx="1" />
          <rect y="11" width="16" height="2" rx="1" />
        </svg>
      </div>

      {/* Body */}
      <div className="task-card-body">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
          <span
            className="task-card-title"
            style={{ textDecoration: isCompleted ? 'line-through' : 'none' }}
          >
            {task.title}
          </span>
        </div>

        {task.description && (
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 8, lineHeight: 1.4 }}
             className="truncate">
            {task.description}
          </p>
        )}

        <div className="task-card-meta">
          <PriorityBadge priority={task.priority} />
          <StatusBadge status={overdue && !isCompleted && !isArchived ? 'Overdue' : task.status} />
          <CategoryBadge category={task.category} />

          {!isCompleted && !isArchived && (
            <span className={`task-card-countdown ${countdown.urgent ? 'urgent' : ''}`}>
              📅 {formatDate(task.dueDate)} · {countdown.label}
            </span>
          )}

          {task.reminderEnabled && (
            <Tooltip label="Email reminder enabled">
              <span style={{ fontSize: '0.75rem', cursor: 'default' }}>🔔</span>
            </Tooltip>
          )}
        </div>
      </div>

      {/* Progress Ring + Actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {!isCompleted && !isArchived && (
          <Tooltip label={`${progress}% time elapsed`}>
            <ProgressRing progress={progress} />
          </Tooltip>
        )}

        <div className="task-card-actions">
          {!isCompleted && !isArchived && (
            <Tooltip label="Mark Complete (Enter)">
              <Button
                variant="ghost" size="icon"
                aria-label="Mark complete"
                onClick={() => onComplete(task._id)}
              >✓</Button>
            </Tooltip>
          )}

          <Tooltip label="Edit">
            <Button
              variant="ghost" size="icon"
              aria-label="Edit task"
              onClick={() => onEdit(task)}
            >✏️</Button>
          </Tooltip>

          {!isArchived ? (
            <Tooltip label="Archive">
              <Button
                variant="ghost" size="icon"
                aria-label="Archive task"
                onClick={() => onArchive(task._id)}
              >📦</Button>
            </Tooltip>
          ) : (
            <Tooltip label="Restore">
              <Button
                variant="ghost" size="icon"
                aria-label="Restore task"
                onClick={() => onRestore(task._id)}
              >♻️</Button>
            </Tooltip>
          )}

          <Tooltip label="Delete">
            <Button
              variant="ghost" size="icon"
              aria-label="Delete task"
              onClick={() => onDelete(task._id)}
              style={{ color: 'var(--red)' }}
            >🗑</Button>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
