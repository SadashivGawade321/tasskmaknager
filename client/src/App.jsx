import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { TaskModal } from './components/task/TaskModal';
import { useTaskContext } from './context/TaskContext';

// Pages
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import Pending from './pages/Pending';
import Completed from './pages/Completed';
import Overdue from './pages/Overdue';
import Archived from './pages/Archived';
import Settings from './pages/Settings';

function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { tasks, createTask } = useTaskContext();

  // Compute sidebar counts from all tasks
  const counts = {
    'All Tasks':  tasks.length,
    'Pending':    tasks.filter((t) => t.status === 'Pending').length,
    'Completed':  tasks.filter((t) => t.status === 'Completed').length,
    'Overdue':    tasks.filter((t) => {
      if (['Completed', 'Archived'].includes(t.status)) return false;
      return new Date(t.dueDate) < new Date();
    }).length,
    'Archived':   tasks.filter((t) => t.status === 'Archived').length,
  };

  const handleNewTask = async (values) => {
    setSubmitting(true);
    try {
      await createTask(values);
      setModalOpen(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar
        counts={counts}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-content">
        <Header
          title="TaskForge"
          onNewTask={() => setModalOpen(true)}
          onMenuToggle={() => setSidebarOpen(true)}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />

        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<AllTasks />} />
          <Route path="/pending" element={<Pending />} />
          <Route path="/completed" element={<Completed />} />
          <Route path="/overdue" element={<Overdue />} />
          <Route path="/archived" element={<Archived />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </div>

      {/* Global new task modal */}
      <TaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        task={null}
        onSubmit={handleNewTask}
        loading={submitting}
      />
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/*" element={<AppLayout />} />
    </Routes>
  );
}
