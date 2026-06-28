import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { TaskCard } from './TaskCard';
import { EmptyState } from '../common/EmptyState';
import { useDragDrop } from '../../hooks/useDragDrop';

export function TaskList({ tasks, setTasks, onEdit, onDelete, onArchive, onRestore, onComplete, emptyIcon, emptyTitle, emptySubtitle, emptyAction }) {
  const { onDragEnd } = useDragDrop(tasks, setTasks);

  if (tasks.length === 0) {
    return (
      <EmptyState
        icon={emptyIcon || '📭'}
        title={emptyTitle || 'No tasks here'}
        subtitle={emptySubtitle || 'Create a new task to get started'}
        action={emptyAction}
      />
    );
  }

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="task-list">
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {tasks.map((task, index) => (
              <Draggable key={task._id} draggableId={task._id} index={index}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                  >
                    <TaskCard
                      task={task}
                      dragHandleProps={provided.dragHandleProps}
                      isDragging={snapshot.isDragging}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onArchive={onArchive}
                      onRestore={onRestore}
                      onComplete={onComplete}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}
