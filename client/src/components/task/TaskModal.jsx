import { Modal } from '../ui/Modal';
import { TaskForm } from './TaskForm';

export function TaskModal({ isOpen, onClose, task, onSubmit, loading }) {
  const isEditing = Boolean(task?._id);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditing ? 'Edit Task' : 'New Task'}
      aria-label={isEditing ? 'Edit task dialog' : 'Create new task dialog'}
    >
      <TaskForm
        initialValues={task || {}}
        onSubmit={onSubmit}
        onCancel={onClose}
        loading={loading}
      />
    </Modal>
  );
}
