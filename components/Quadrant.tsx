import React, { useMemo } from 'react';
import { useStore } from '../store';
import { QuadrantId, Task } from '../types';
import { TaskInput } from './TaskInput';
import { TaskTag } from './TaskTag';
import { AnimatePresence, Reorder } from 'framer-motion';
import { clsx } from 'clsx';
import { translations } from '../utils/translations';

interface QuadrantProps {
  id: QuadrantId;
  className?: string;
  onHoverTask: (task: Task, rect: DOMRect) => void;
  onLeaveTask: () => void;
}

export const Quadrant: React.FC<QuadrantProps> = ({
  id,
  className,
  onHoverTask,
  onLeaveTask,
}) => {
  const { tasks, addTask, removeTask, toggleLock, reorderQuadrantTasks, language, searchQuery } = useStore();
  const t = translations[language];
  const qData = t[id];

  // Filter first by quadrant
  const rawQuadrantTasks = tasks.filter((t) => t.quadrant === id);
  
  // Apply search query
  const displayTasks = useMemo(() => {
    if (!searchQuery.trim()) return rawQuadrantTasks;
    return rawQuadrantTasks.filter(t => 
      t.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [rawQuadrantTasks, searchQuery]);

  // We only allow dragging if NOT searching.
  // Reordering a filtered list causes sync issues with the global store.
  const isDraggable = searchQuery.trim().length === 0;

  const handleReorder = (newOrder: Task[]) => {
    if (!isDraggable) return;
    reorderQuadrantTasks(id, newOrder);
  };

  const handleAddTask = (content: string) => {
    const isDuplicate = rawQuadrantTasks.some(
      (t) => t.content.trim().toLowerCase() === content.trim().toLowerCase()
    );
    
    if (isDuplicate) {
      alert('This task already exists in this quadrant!');
      return;
    }
    addTask(content, id);
  };

  return (
    <div className={clsx("flex flex-col h-full p-5 relative overflow-hidden transition-colors duration-300", className)}>
      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none" />
      
      <header className="mb-4 relative z-10">
        <h2 className="text-2xl font-bold tracking-tight mb-1">{qData.title}</h2>
        <p className="text-sm opacity-80 font-medium">{qData.subtitle}</p>
      </header>

      <div className="flex-1 overflow-y-auto min-h-0 pr-2 -mr-2 relative z-10 scrollbar-thin">
        {displayTasks.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center opacity-40 text-center p-4">
            <span className="text-4xl mb-2 select-none">📌</span>
            <p className="text-sm font-medium">{qData.empty}</p>
          </div>
        ) : (
          <Reorder.Group 
            axis="y" 
            values={displayTasks} 
            onReorder={handleReorder}
            className="flex flex-col"
          >
            <AnimatePresence initial={false}>
              {displayTasks.map((task) => (
                <TaskTag
                  key={task.id}
                  task={task}
                  onDelete={removeTask}
                  onToggleLock={toggleLock}
                  onHoverStart={onHoverTask}
                  onHoverEnd={onLeaveTask}
                  isDraggable={isDraggable}
                />
              ))}
            </AnimatePresence>
          </Reorder.Group>
        )}
      </div>

      <div className="pt-2 relative z-10">
        <TaskInput onAdd={handleAddTask} quadrant={id} />
      </div>
    </div>
  );
};