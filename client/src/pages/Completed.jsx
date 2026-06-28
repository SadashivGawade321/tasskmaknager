import { useState } from 'react';
import { TaskList } from '../components/task/TaskList';
import { TaskModal } from '../components/task/TaskModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PageWrapper } from '../components/layout/PageWrapper';
import { TaskListSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { useTaskContext } from '../context/TaskContext';
import { useTasks } from '../hooks/useTasks';

export default function Completed() {
  const [editingTask, setEditingTask] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { updateTask, deleteTask, archiveTask } = useTaskContext();
  const { tasks, setTasks, loading } = useTasks({ status: 'Completed', sort: 'newest' });

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try { await updateTask(editingTask._id, values); setModalOpen(false); setEditingTask(null); }
    finally { setSubmitting(false); }
  };

  return (
    <PageWrapper>
      <div style={{ marginBottom: 24 }}>
        <h2>Completed Tasks</h2>
        <p className="text-muted text-sm">Tasks you've shipped 🎉</p>
      </div>

      {loading ? <TaskListSkeleton /> : (
        <TaskList
          tasks={tasks} setTasks={setTasks}
          onEdit={(t) => { setEditingTask(t); setModalOpen(true); }}
          onDelete={(id) => setDeleteId(id)}
          onArchive={(id) => archiveTask(id)}
          onRestore={() => {}}
          onComplete={() => {}}
          emptyIcon="✅"
          emptyTitle="Nothing completed yet"
          emptySubtitle="Complete a task to see it here"
        />
      )}

      <TaskModal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingTask(null); }} task={editingTask} onSubmit={handleSubmit} loading={submitting} />
      <ConfirmDialog isOpen={Boolean(deleteId)} onClose={() => setDeleteId(null)} onConfirm={async () => { await deleteTask(deleteId); setDeleteId(null); }} title="Delete Task" message="Permanently delete this completed task?" />
    </PageWrapper>
  );
}
