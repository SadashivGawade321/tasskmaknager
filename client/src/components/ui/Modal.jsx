import { useEffect, useRef } from 'react';
import { Button } from './Button';

export function Modal({ isOpen, onClose, title, children, footer }) {
  const overlayRef = useRef(null);
  const firstFocusRef = useRef(null);

  // Focus trap + Esc close
  useEffect(() => {
    if (!isOpen) return;

    const prev = document.activeElement;
    firstFocusRef.current?.focus();

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      prev?.focus();
    };
  }, [isOpen, onClose]);

  // Lock scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div className="modal">
        <div className="modal-header">
          <h2 ref={firstFocusRef} tabIndex={-1}>{title}</h2>
          <button
            aria-label="Close modal"
            onClick={onClose}
            style={{ background: 'none', border: 'none', fontSize: '1.25rem', cursor: 'pointer', color: '#000', fontWeight: 900 }}
          >
            ✕
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer && <div className="modal-footer">{footer}</div>}
      </div>
    </div>
  );
}
