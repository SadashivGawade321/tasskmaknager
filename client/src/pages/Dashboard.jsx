import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAnalytics } from '../services/api';
import { StatCard } from '../components/analytics/StatCard';
import { DonutChart } from '../components/analytics/DonutChart';
import { BarChart } from '../components/analytics/BarChart';
import { LineChart } from '../components/analytics/LineChart';
import { TaskList } from '../components/task/TaskList';
import { TaskModal } from '../components/task/TaskModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PageWrapper } from '../components/layout/PageWrapper';
import { StatSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { useTaskContext } from '../context/TaskContext';
import { useTasks } from '../hooks/useTasks';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [analyticsLoading, setAnalyticsLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const { createTask, updateTask, deleteTask, archiveTask, restoreTask, completeTask } = useTaskContext();

  // Recent tasks
  const { tasks, setTasks, loading: tasksLoading } = useTasks({ sort: 'newest', limit: 5 });

  // Analytics
  useEffect(() => {
    setAnalyticsLoading(true);
    getAnalytics()
      .then((res) => setAnalytics(res.data))
      .catch((err) => toast.error(err.message))
      .finally(() => setAnalyticsLoading(false));
  }, []);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      if (editingTask) {
        await updateTask(editingTask._id, values);
      } else {
        await createTask(values);
      }
      setModalOpen(false);
      setEditingTask(null);
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (task) => { setEditingTask(task); setModalOpen(true); };
  const handleDelete = (id) => setDeleteId(id);
  const confirmDelete = async () => {
    await deleteTask(deleteId);
    setDeleteId(null);
  };

  const statCards = [
    { label: 'Total Tasks', value: analytics?.total, icon: '📋', color: 'var(--blue)' },
    { label: 'Pending', value: analytics?.byStatus?.Pending || 0, icon: '⏳', color: 'var(--yellow)' },
    { label: 'Completed', value: analytics?.byStatus?.Completed || 0, icon: '✅', color: 'var(--green)' },
    { label: 'Overdue', value: analytics?.overdue, icon: '🔴', color: 'var(--red)' },
  ];

  return (
    <PageWrapper>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
        <div>
          <h2 style={{ marginBottom: 4 }}>Dashboard</h2>
          <p className="text-muted text-sm">Overview of all your tasks and activity</p>
        </div>
        <Button variant="primary" onClick={() => { setEditingTask(null); setModalOpen(true); }}>
          + New Task
        </Button>
      </div>

      {/* Stat Cards */}
      <div className="stat-grid">
        {analyticsLoading
          ? [1,2,3,4].map((i) => <StatSkeleton key={i} />)
          : statCards.map((s) => <StatCard key={s.label} {...s} />)
        }
      </div>

      {/* Charts */}
      <div className="chart-grid">
        <DonutChart data={analytics?.byStatus} />
        <BarChart data={analytics?.byCategory} />
      </div>
      <div className="chart-grid" style={{ gridTemplateColumns: '1fr' }}>
        <LineChart data={analytics?.completionTrend || []} />
      </div>

      {/* Recent Tasks */}
      <div style={{ marginTop: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h3 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            Recent Tasks
          </h3>
          <Link to="/tasks" style={{ fontSize: '0.8rem', fontWeight: 700, textDecoration: 'underline' }}>
            View All →
          </Link>
        </div>

        <TaskList
          tasks={tasks}
          setTasks={setTasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onArchive={(id) => archiveTask(id)}
          onRestore={(id) => restoreTask(id)}
          onComplete={(id) => completeTask(id)}
          emptyIcon="📭"
          emptyTitle="No tasks yet"
          emptySubtitle="Create your first task to get started"
          emptyAction={
            <Button variant="primary" onClick={() => setModalOpen(true)}>Create Task</Button>
          }
        />
      </div>

      <TaskModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTask(null); }}
        task={editingTask}
        onSubmit={handleSubmit}
        loading={submitting}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={confirmDelete}
        title="Delete Task"
        message="This task will be permanently deleted. This cannot be undone."
      />
    </PageWrapper>
  );
}
