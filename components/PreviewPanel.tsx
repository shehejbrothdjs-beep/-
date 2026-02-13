import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Task } from '../types';
import { Clock, Lock } from 'lucide-react';
import { useStore } from '../store';
import { translations } from '../utils/translations';

interface PreviewPanelProps {
  task: Task | null;
  position: { x: number; y: number };
  onMouseEnter: () => void;
  onMouseLeave: () => void;
}

export const PreviewPanel: React.FC<PreviewPanelProps> = ({ 
  task, 
  position,
  onMouseEnter,
  onMouseLeave
}) => {
  const { language } = useStore();
  const t = translations[language];

  if (!task) return null;

  const dateStr = new Date(task.createdAt).toLocaleString(language === 'zh' ? 'zh-CN' : 'en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <AnimatePresence>
      {task && (
        <motion.div
          initial={{ opacity: 0, y: -8, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2, ease: [0.19, 1, 0.22, 1] }}
          style={{
            position: 'fixed',
            left: position.x,
            top: position.y,
            transform: 'translate(-50%, 0)',
            zIndex: 50,
          }}
          onMouseEnter={onMouseEnter}
          onMouseLeave={onMouseLeave}
          className="pointer-events-auto cursor-default" 
        >
          <div className="w-64 backdrop-blur-xl bg-white/70 dark:bg-gray-800/80 border border-white/20 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-2xl p-4 text-left">
            <p className="text-[15px] leading-relaxed text-gray-800 dark:text-gray-100 mb-3 break-words font-medium whitespace-pre-wrap">
              {task.content}
            </p>
            
            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 border-t border-gray-200/50 dark:border-gray-700/50 pt-2">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {dateStr}
              </span>
              {task.isLocked && (
                <span className="flex items-center gap-1 text-blue-500 font-medium">
                  <Lock size={12} />
                  {t.actions.lock}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};