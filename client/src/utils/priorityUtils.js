export const PRIORITY_CONFIG = {
  Low:      { color: '#06D6A0', bg: '#06D6A0', label: 'Low',      cssClass: 'badge-Low' },
  Medium:   { color: '#FFD60A', bg: '#FFD60A', label: 'Medium',   cssClass: 'badge-Medium' },
  High:     { color: '#FF8500', bg: '#FF8500', label: 'High',     cssClass: 'badge-High' },
  Critical: { color: '#FF006E', bg: '#FF006E', label: 'Critical', cssClass: 'badge-Critical' },
};

export const STATUS_CONFIG = {
  Pending:     { color: '#FFD60A', label: 'Pending',     icon: '⏳' },
  'In Progress': { color: '#3A86FF', label: 'In Progress', icon: '🔄' },
  Completed:   { color: '#06D6A0', label: 'Completed',   icon: '✅' },
  Archived:    { color: '#888888', label: 'Archived',    icon: '📦' },
  Overdue:     { color: '#FF006E', label: 'Overdue',     icon: '🔴' },
};

export const CATEGORY_CONFIG = {
  Work:        { icon: '💼', color: '#3A86FF' },
  Personal:    { icon: '👤', color: '#06D6A0' },
  Design:      { icon: '🎨', color: '#FF006E' },
  Development: { icon: '💻', color: '#FFD60A' },
  Marketing:   { icon: '📣', color: '#FF8500' },
  Research:    { icon: '🔬', color: '#8338EC' },
  Other:       { icon: '📌', color: '#888888' },
};

export const PRIORITIES = Object.keys(PRIORITY_CONFIG);
export const STATUSES   = ['Pending', 'In Progress', 'Completed', 'Archived'];
export const CATEGORIES = Object.keys(CATEGORY_CONFIG);

export function getPriorityColor(priority) {
  return PRIORITY_CONFIG[priority]?.color || '#888888';
}

export function getStatusIcon(status) {
  return STATUS_CONFIG[status]?.icon || '📌';
}
