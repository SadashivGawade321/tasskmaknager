import { useState } from 'react';
import { TaskList } from '../components/task/TaskList';
import { TaskModal } from '../components/task/TaskModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PageWrapper } from '../components/layout/PageWrapper';
import { TaskListSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { useTaskContext } from '../context/TaskContext';
import { useTasks } from '../hooks/useTasks';

export default function Overdue() {
  const [editingTask, setEditingTask] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { updateTask, deleteTask, archiveTask, completeTask } = useTaskContext();
  const { tasks, setTasks, loading } = useTasks({ status: 'Overdue', sort: 'dueDate' });

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try { await updateTask(editingTask._id, values); setModalOpen(false); setEditingTask(null); }
    finally { setSubmitting(false); }
  };

  return (
    <PageWrapper>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 4 }}>
          <span style={{ background: 'var(--red)', color: '#fff', border: 'var(--border)', padding: '3px 10px', fontSize: '0.7rem', fontWeight: 800, textTransform: 'uppercase' }}>
            🔴 Urgent
          </span>
          <h2>Overdue Tasks</h2>
        </div>
        <p className="text-muted text-sm">These tasks are past their due date and need your attention now</p>
      </div>

      {loading ? <TaskListSkeleton /> : (
        <TaskList
          tasks={tasks} setTasks={setTasks}
          onEdit={(t) => { setEditingTask(t); setModalOpen(true); }}
          onDelete={(id) => setDeleteId(id)}
          onArchive={(id) => archiveTask(id)}
          onRestore={() => {}}
          onComplete={(id) => completeTask(id)}
          emptyIcon="🎉"
          emptyTitle="No overdue tasks!"
          emptySubtitle="You're on top of everything. Keep it up."
        />
      )}

      <TaskModal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingTask(null); }} task={editingTask} onSubmit={handleSubmit} loading={submitting} />
      <ConfirmDialog isOpen={Boolean(deleteId)} onClose={() => setDeleteId(null)} onConfirm={async () => { await deleteTask(deleteId); setDeleteId(null); }} title="Delete Task" message="Permanently delete this task?" />
    </PageWrapper>
  );
}
