import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// ─── Response Interceptor ─────────────────────────────────────────────────────
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.errors?.[0]?.message ||
      error.message ||
      'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// ─── Tasks ────────────────────────────────────────────────────────────────────
export const getTasks = (params) => api.get('/tasks', { params });
export const getTask = (id) => api.get(`/tasks/${id}`);
export const createTask = (data) => api.post('/tasks', data);
export const updateTask = (id, data) => api.put(`/tasks/${id}`, data);
export const deleteTask = (id) => api.delete(`/tasks/${id}`);
export const archiveTask = (id) => api.patch(`/tasks/${id}/archive`);
export const restoreTask = (id) => api.patch(`/tasks/${id}/restore`);
export const completeTask = (id) => api.patch(`/tasks/${id}/complete`);
export const reorderTasks = (orderedIds) => api.patch('/tasks/reorder', { orderedIds });

// ─── Analytics ────────────────────────────────────────────────────────────────
export const getAnalytics = () => api.get('/tasks/analytics/summary');

export default api;
