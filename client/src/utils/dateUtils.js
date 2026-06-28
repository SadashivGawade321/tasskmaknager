import { format, formatDistanceToNow, isPast, differenceInHours, differenceInMinutes } from 'date-fns';

/**
 * Format a date as "Jan 15, 2025"
 */
export function formatDate(date) {
  if (!date) return '—';
  return format(new Date(date), 'MMM d, yyyy');
}

/**
 * Format as "Jan 15, 2025 at 3:00 PM"
 */
export function formatDateTime(date) {
  if (!date) return '—';
  return format(new Date(date), "MMM d, yyyy 'at' h:mm a");
}

/**
 * Returns a human-readable countdown + urgency flag.
 * @returns {{ label: string, urgent: boolean, overdue: boolean }}
 */
export function getCountdown(dueDate) {
  if (!dueDate) return { label: 'No due date', urgent: false, overdue: false };

  const due = new Date(dueDate);
  const now = new Date();

  if (isPast(due)) {
    return {
      label: `Overdue by ${formatDistanceToNow(due)}`,
      urgent: true,
      overdue: true,
    };
  }

  const hoursLeft = differenceInHours(due, now);
  const minutesLeft = differenceInMinutes(due, now);

  if (minutesLeft < 60) {
    return { label: `${minutesLeft}m left`, urgent: true, overdue: false };
  }

  if (hoursLeft < 24) {
    return { label: `${hoursLeft}h left`, urgent: true, overdue: false };
  }

  const days = Math.floor(hoursLeft / 24);
  const hours = hoursLeft % 24;
  const label = hours > 0 ? `${days}d ${hours}h` : `${days}d`;

  return { label, urgent: days <= 2, overdue: false };
}

/**
 * Returns the progress percentage of time elapsed since task creation vs due date.
 * Used for the SVG progress ring.
 */
export function getTimeProgress(createdAt, dueDate) {
  if (!createdAt || !dueDate) return 0;
  const created = new Date(createdAt).getTime();
  const due = new Date(dueDate).getTime();
  const now = Date.now();
  if (due <= created) return 100;
  const progress = ((now - created) / (due - created)) * 100;
  return Math.min(100, Math.max(0, Math.round(progress)));
}

export function isOverdue(dueDate, status) {
  if (!dueDate) return false;
  if (['Completed', 'Archived'].includes(status)) return false;
  return isPast(new Date(dueDate));
}
