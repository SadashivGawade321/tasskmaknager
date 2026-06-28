import { useCallback } from 'react';
import { reorderTasks } from '../services/api';
import toast from 'react-hot-toast';

/**
 * Handles optimistic drag-and-drop reorder.
 * Pass the current tasks array and a setTasks setter.
 */
export function useDragDrop(tasks, setTasks) {
  const onDragEnd = useCallback(
    async (result) => {
      const { destination, source } = result;

      // Dropped outside or same position
      if (!destination || destination.index === source.index) return;

      // Optimistic update
      const reordered = Array.from(tasks);
      const [moved] = reordered.splice(source.index, 1);
      reordered.splice(destination.index, 0, moved);
      setTasks(reordered);

      // Sync to server
      try {
        await reorderTasks(reordered.map((t) => t._id));
      } catch (err) {
        toast.error('Reorder failed — reverting');
        setTasks(tasks); // Revert on failure
      }
    },
    [tasks, setTasks]
  );

  return { onDragEnd };
}
