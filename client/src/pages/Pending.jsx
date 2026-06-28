import { useState } from 'react';
import { TaskList } from '../components/task/TaskList';
import { TaskModal } from '../components/task/TaskModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PageWrapper } from '../components/layout/PageWrapper';
import { TaskListSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { useTaskContext } from '../context/TaskContext';
import { useTasks } from '../hooks/useTasks';

export default function Pending() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { createTask, updateTask, deleteTask, archiveTask, completeTask } = useTaskContext();
  const { tasks, setTasks, loading } = useTasks({ status: 'Pending', sort: 'dueDate' });

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      if (editingTask) await updateTask(editingTask._id, values);
      else await createTask(values);
      setModalOpen(false); setEditingTask(null);
    } finally { setSubmitting(false); }
  };

  return (
    <PageWrapper>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div>
          <h2>Pending Tasks</h2>
          <p className="text-muted text-sm">Tasks waiting to be started · sorted by due date</p>
        </div>
        <Button variant="primary" onClick={() => { setEditingTask(null); setModalOpen(true); }}>+ New Task</Button>
      </div>

      {loading ? <TaskListSkeleton /> : (
        <TaskList
          tasks={tasks} setTasks={setTasks}
          onEdit={(t) => { setEditingTask(t); setModalOpen(true); }}
          onDelete={(id) => setDeleteId(id)}
          onArchive={(id) => archiveTask(id)}
          onRestore={() => {}}
          onComplete={(id) => completeTask(id)}
          emptyIcon="⏳"
          emptyTitle="No pending tasks"
          emptySubtitle="All caught up! Create a new task when you're ready."
          emptyAction={<Button variant="primary" onClick={() => setModalOpen(true)}>Create Task</Button>}
        />
      )}

      <TaskModal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingTask(null); }} task={editingTask} onSubmit={handleSubmit} loading={submitting} />
      <ConfirmDialog isOpen={Boolean(deleteId)} onClose={() => setDeleteId(null)} onConfirm={async () => { await deleteTask(deleteId); setDeleteId(null); }} title="Delete Task" message="Permanently delete this task?" />
    </PageWrapper>
  );
}
