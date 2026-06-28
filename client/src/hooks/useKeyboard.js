import { useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

/**
 * Global keyboard shortcuts:
 *  N       = open new task modal (calls onNewTask)
 *  Escape  = close modal (calls onClose)
 *  /       = focus search input
 *  D       = toggle dark mode
 */
export function useKeyboard({ onNewTask, onClose, searchRef }) {
  const { toggleTheme } = useTheme();

  useEffect(() => {
    const handler = (e) => {
      const tag = e.target.tagName.toLowerCase();
      const isTyping = ['input', 'textarea', 'select'].includes(tag);

      if (e.key === 'Escape' && onClose) {
        onClose();
        return;
      }

      if (isTyping) return;

      if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        onNewTask?.();
        return;
      }

      if (e.key === '/' ) {
        e.preventDefault();
        searchRef?.current?.focus();
        return;
      }

      if (e.key === 'd' || e.key === 'D') {
        toggleTheme();
        return;
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onNewTask, onClose, searchRef, toggleTheme]);
}
