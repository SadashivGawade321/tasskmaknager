import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';

export function ConfirmDialog({ isOpen, onClose, onConfirm, title = 'Are you sure?', message, confirmLabel = 'Delete', loading = false }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirm Action">
      <div className="confirm-dialog" style={{ border: 'none', boxShadow: 'none', padding: 0 }}>
        <h3>{title}</h3>
        <p>{message || 'This action cannot be undone.'}</p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onConfirm} loading={loading}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
