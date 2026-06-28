import { useState } from 'react';
import { TaskList } from '../components/task/TaskList';
import { TaskModal } from '../components/task/TaskModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PageWrapper } from '../components/layout/PageWrapper';
import { TaskListSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { useTaskContext } from '../context/TaskContext';
import { useTasks } from '../hooks/useTasks';

export default function Archived() {
  const [editingTask, setEditingTask] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { updateTask, deleteTask, restoreTask } = useTaskContext();
  const { tasks, setTasks, loading } = useTasks({ status: 'Archived', sort: 'newest' });

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try { await updateTask(editingTask._id, values); setModalOpen(false); setEditingTask(null); }
    finally { setSubmitting(false); }
  };

  return (
    <PageWrapper>
      <div style={{ marginBottom: 24 }}>
        <h2>Archived Tasks</h2>
        <p className="text-muted text-sm">Archived tasks — restore to bring them back to active</p>
      </div>

      {loading ? <TaskListSkeleton /> : (
        <TaskList
          tasks={tasks} setTasks={setTasks}
          onEdit={(t) => { setEditingTask(t); setModalOpen(true); }}
          onDelete={(id) => setDeleteId(id)}
          onArchive={() => {}}
          onRestore={(id) => restoreTask(id)}
          onComplete={() => {}}
          emptyIcon="📦"
          emptyTitle="No archived tasks"
          emptySubtitle="Archive a task to store it here"
        />
      )}

      <TaskModal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingTask(null); }} task={editingTask} onSubmit={handleSubmit} loading={submitting} />
      <ConfirmDialog isOpen={Boolean(deleteId)} onClose={() => setDeleteId(null)} onConfirm={async () => { await deleteTask(deleteId); setDeleteId(null); }} title="Delete Permanently" message="This archived task will be permanently deleted." confirmLabel="Delete Forever" />
    </PageWrapper>
  );
}
