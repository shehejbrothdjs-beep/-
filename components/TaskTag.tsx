import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, Reorder, useDragControls } from 'framer-motion';
import { Task } from '../types';
import { Lock, Unlock, Trash2 } from 'lucide-react';
import { clsx } from 'clsx';
import { useStore } from '../store';
import { translations } from '../utils/translations';

interface TaskTagProps {
  task: Task;
  onDelete: (id: string) => void;
  onToggleLock: (id: string) => void;
  onHoverStart: (task: Task, rect: DOMRect) => void;
  onHoverEnd: () => void;
  isDraggable: boolean;
}

export const TaskTag: React.FC<TaskTagProps> = ({
  task,
  onDelete,
  onToggleLock,
  onHoverStart,
  onHoverEnd,
  isDraggable
}) => {
  const [showContextMenu, setShowContextMenu] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const { language } = useStore();
  const t = translations[language];
  
  const controls = useDragControls();

  const handleMouseEnter = () => {
    // Do not show preview if context menu is open
    if (showContextMenu) return;

    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      onHoverStart(task, rect);
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    // Hide any existing preview panel immediately
    onHoverEnd();
    setShowContextMenu(true);
  };

  useEffect(() => {
    const handleClickOutside = () => setShowContextMenu(false);
    if (showContextMenu) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => document.removeEventListener('click', handleClickOutside);
  }, [showContextMenu]);

  return (
    <Reorder.Item
      value={task}
      id={task.id}
      dragListener={isDraggable && !task.isLocked}
      dragControls={controls}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      ref={ref}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={onHoverEnd}
      onContextMenu={handleContextMenu}
      className={clsx(
        'relative group p-3 mb-2 rounded-xl text-[15px] leading-relaxed break-words select-none transition-shadow duration-200 ease-apple-ease list-none',
        task.isLocked
          ? 'bg-white/95 dark:bg-white/10 ring-2 ring-blue-500/50 shadow-[0_4px_12px_rgba(0,0,0,0.1)]'
          : 'bg-white/90 dark:bg-white/5 hover:shadow-md shadow-sm',
        !isDraggable || task.isLocked ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'
      )}
      style={{ position: 'relative' }}
    >
      <div className="flex items-start gap-2 pointer-events-none">
        {task.isLocked && <Lock size={12} className="mt-1.5 text-blue-500 shrink-0" />}
        <span className={clsx("flex-1 text-left line-clamp-1", task.isLocked ? "text-gray-800 dark:text-gray-100" : "text-gray-800 dark:text-gray-200")}>
            {task.content}
        </span>
      </div>

      <AnimatePresence>
        {showContextMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute right-0 top-full mt-1 z-30 min-w-[120px] bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden cursor-default pointer-events-auto"
            onClick={(e) => e.stopPropagation()} 
          >
            <button
              onClick={() => {
                onToggleLock(task.id);
                setShowContextMenu(false);
              }}
              className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-2"
            >
              {task.isLocked ? <Unlock size={14} /> : <Lock size={14} />}
              {task.isLocked ? t.actions.unlock : t.actions.lock}
            </button>
            <button
              disabled={task.isLocked}
              onClick={() => {
                onDelete(task.id);
                setShowContextMenu(false);
              }}
              className={clsx(
                'w-full text-left px-4 py-2 text-sm flex items-center gap-2',
                task.isLocked
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
              )}
            >
              <Trash2 size={14} />
              {t.actions.delete}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </Reorder.Item>
  );
};