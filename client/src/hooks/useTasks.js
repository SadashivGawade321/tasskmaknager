import { useState, useEffect } from 'react';
import { getTasks } from '../services/api';

export function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const filtersKey = JSON.stringify(filters);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getTasks(filters)
      .then((res) => {
        if (!cancelled) {
          setTasks(res.tasks || []);
          setPagination(res.pagination || null);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtersKey]);

  const appendMore = (moreTasks) => setTasks((prev) => [...prev, ...moreTasks]);

  return { tasks, setTasks, pagination, loading, error, appendMore };
}
