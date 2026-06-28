import { useRef } from 'react';
import { Button } from '../ui/Button';
import { Tooltip } from '../ui/Tooltip';
import { useKeyboard } from '../../hooks/useKeyboard';

export function Header({ title, onNewTask, onMenuToggle, searchValue, onSearchChange }) {
  const searchRef = useRef(null);

  useKeyboard({ onNewTask, searchRef });

  return (
    <header className="page-header">
      <div className="flex items-center gap-3">
        {/* Hamburger (mobile) */}
        <button
          onClick={onMenuToggle}
          className="btn btn-ghost btn-icon"
          aria-label="Open menu"
          style={{ display: 'none' }}
          id="menu-toggle"
        >
          ☰
        </button>

        <h1 style={{ fontSize: '1.1rem', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="search-wrapper">
          <span className="search-icon" aria-hidden="true">🔍</span>
          <input
            ref={searchRef}
            type="search"
            placeholder="Search tasks... (/)"
            className="search-input"
            value={searchValue || ''}
            onChange={(e) => onSearchChange?.(e.target.value)}
            aria-label="Search tasks"
            id="global-search"
          />
        </div>

        {/* New Task */}
        <Tooltip label="New Task (N)">
          <Button
            variant="primary"
            onClick={onNewTask}
            aria-label="Create new task"
            id="new-task-btn"
          >
            + New Task
          </Button>
        </Tooltip>
      </div>
    </header>
  );
}
