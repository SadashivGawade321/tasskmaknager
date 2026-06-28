import { useState, useRef, useEffect } from 'react';
import { TaskList } from '../components/task/TaskList';
import { TaskModal } from '../components/task/TaskModal';
import { ConfirmDialog } from '../components/common/ConfirmDialog';
import { PageWrapper } from '../components/layout/PageWrapper';
import { TaskListSkeleton } from '../components/ui/Skeleton';
import { Button } from '../components/ui/Button';
import { useTaskContext } from '../context/TaskContext';
import { useTasks } from '../hooks/useTasks';
import { useSearch } from '../hooks/useSearch';
import { getTasks } from '../services/api';
import { PRIORITIES, STATUSES, CATEGORIES } from '../utils/priorityUtils';
import toast from 'react-hot-toast';

export default function AllTasks() {
  const [filters, setFilters] = useState({ sort: 'order' });
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const sentinelRef = useRef(null);

  const { query, setQuery, debouncedQuery } = useSearch();
  const { createTask, updateTask, deleteTask, archiveTask, restoreTask, completeTask } = useTaskContext();

  const activeFilters = { ...filters, search: debouncedQuery || undefined, page: 1, limit: 20 };
  const { tasks, setTasks, loading, error, appendMore, pagination } = useTasks(activeFilters);

  // Reset page when filters change
  useEffect(() => { setPage(1); setHasMore(true); }, [JSON.stringify(activeFilters)]);

  // Infinite scroll
  useEffect(() => {
    if (!sentinelRef.current || !hasMore) return;
    const observer = new IntersectionObserver(async ([entry]) => {
      if (entry.isIntersecting && !loading && pagination?.pages > page) {
        const nextPage = page + 1;
        setPage(nextPage);
        try {
          const res = await getTasks({ ...activeFilters, page: nextPage });
          appendMore(res.tasks || []);
          if (nextPage >= res.pagination.pages) setHasMore(false);
        } catch (err) { toast.error(err.message); }
      }
    }, { threshold: 0.1 });
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [loading, hasMore, page, pagination]);

  const setFilter = (key) => (e) => {
    setFilters((f) => ({ ...f, [key]: e.target.value || undefined }));
  };

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      if (editingTask) { await updateTask(editingTask._id, values); }
      else { await createTask(values); }
      setModalOpen(false);
      setEditingTask(null);
    } finally { setSubmitting(false); }
  };

  return (
    <PageWrapper>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
        <h2>All Tasks</h2>
        <Button variant="primary" onClick={() => { setEditingTask(null); setModalOpen(true); }}>+ New Task</Button>
      </div>

      {/* Filters */}
      <div className="filters-bar">
        <input
          type="search"
          className="search-input"
          placeholder="🔍 Search..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search tasks"
          style={{ maxWidth: 220 }}
        />

        {[
          { key: 'status', options: ['', ...STATUSES], label: 'Status' },
          { key: 'priority', options: ['', ...PRIORITIES], label: 'Priority' },
          { key: 'category', options: ['', ...CATEGORIES], label: 'Category' },
          { key: 'sort', options: ['order', 'newest', 'oldest', 'dueDate', 'priority'], label: 'Sort' },
        ].map(({ key, options, label }) => (
          <select key={key} className="input" style={{ width: 'auto', minWidth: 130 }} onChange={setFilter(key)} aria-label={label}>
            {options.map((o) => <option key={o} value={o}>{o || label}</option>)}
          </select>
        ))}

        <button
          className="btn btn-ghost btn-sm"
          onClick={() => { setFilters({ sort: 'order' }); setQuery(''); }}
        >
          Reset
        </button>
      </div>

      {error && (
        <div style={{ background: 'var(--red)', color: '#fff', border: 'var(--border)', padding: '12px 16px', marginBottom: 16, fontWeight: 700 }}>
          ❌ {error}
        </div>
      )}

      {loading && tasks.length === 0 ? (
        <TaskListSkeleton count={6} />
      ) : (
        <>
          <TaskList
            tasks={tasks}
            setTasks={setTasks}
            onEdit={(t) => { setEditingTask(t); setModalOpen(true); }}
            onDelete={(id) => setDeleteId(id)}
            onArchive={(id) => archiveTask(id)}
            onRestore={(id) => restoreTask(id)}
            onComplete={(id) => completeTask(id)}
            emptyIcon="📭"
            emptyTitle="No tasks found"
            emptySubtitle="Try adjusting your filters or create a new task"
            emptyAction={<Button variant="primary" onClick={() => setModalOpen(true)}>Create Task</Button>}
          />

          {/* Infinite scroll sentinel */}
          <div ref={sentinelRef} style={{ height: 20 }} />
          {loading && tasks.length > 0 && (
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', fontWeight: 700, padding: 16 }}>
              Loading more...
            </p>
          )}
        </>
      )}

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
        onConfirm={async () => { await deleteTask(deleteId); setDeleteId(null); }}
        title="Delete Task"
        message="This action is permanent."
      />
    </PageWrapper>
  );
}
