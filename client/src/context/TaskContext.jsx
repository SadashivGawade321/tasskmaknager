import { createContext, useContext, useReducer, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as api from '../services/api';

// ─── Actions ──────────────────────────────────────────────────────────────────
const Actions = {
  SET_ALL: 'SET_ALL',
  ADD: 'ADD',
  UPDATE: 'UPDATE',
  REMOVE: 'REMOVE',
  REORDER: 'REORDER',
};

// ─── Reducer ──────────────────────────────────────────────────────────────────
function taskReducer(state, action) {
  switch (action.type) {
    case Actions.SET_ALL:
      return action.payload;
    case Actions.ADD:
      return [action.payload, ...state];
    case Actions.UPDATE:
      return state.map((t) => (t._id === action.payload._id ? action.payload : t));
    case Actions.REMOVE:
      return state.filter((t) => t._id !== action.payload);
    case Actions.REORDER:
      return action.payload;
    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────
export const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, dispatch] = useReducer(taskReducer, []);

  const setTasks = useCallback((tasksArr) => {
    dispatch({ type: Actions.SET_ALL, payload: tasksArr });
  }, []);

  const createTask = useCallback(async (data) => {
    try {
      const res = await api.createTask(data);
      dispatch({ type: Actions.ADD, payload: res.data });
      toast.success('Task created!');
      return res.data;
    } catch (err) {
      toast.error(err.message);
      throw err;
    }
  }, []);

  const updateTask = useCallback(async (id, data) => {
    try {
      const res = await api.updateTask(id, data);
      dispatch({ type: Actions.UPDATE, payload: res.data });
      toast.success('Task updated!');
      return res.data;
    } catch (err) {
      toast.error(err.message);
      throw err;
    }
  }, []);

  const deleteTask = useCallback(async (id) => {
    try {
      dispatch({ type: Actions.REMOVE, payload: id }); // Optimistic
      await api.deleteTask(id);
      toast.success('Task deleted');
    } catch (err) {
      toast.error(err.message);
    }
  }, []);

  const archiveTask = useCallback(async (id) => {
    try {
      const res = await api.archiveTask(id);
      dispatch({ type: Actions.UPDATE, payload: res.data });
      toast.success('Task archived');
    } catch (err) {
      toast.error(err.message);
    }
  }, []);

  const restoreTask = useCallback(async (id) => {
    try {
      const res = await api.restoreTask(id);
      dispatch({ type: Actions.UPDATE, payload: res.data });
      toast.success('Task restored');
    } catch (err) {
      toast.error(err.message);
    }
  }, []);

  const completeTask = useCallback(async (id) => {
    try {
      const res = await api.completeTask(id);
      dispatch({ type: Actions.UPDATE, payload: res.data });
      toast.success('🎉 Task completed!');
    } catch (err) {
      toast.error(err.message);
    }
  }, []);

  const reorderTasksCtx = useCallback((reordered) => {
    dispatch({ type: Actions.REORDER, payload: reordered });
  }, []);

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        createTask,
        updateTask,
        deleteTask,
        archiveTask,
        restoreTask,
        completeTask,
        reorderTasksCtx,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
};
