import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { translations } from '../utils/translations';
import { X, PieChart } from 'lucide-react';

interface StatsModalProps {
  onClose: () => void;
}

export const StatsModal: React.FC<StatsModalProps> = ({ onClose }) => {
  const { tasks, language } = useStore();
  const t = translations[language];

  const q1Count = tasks.filter(t => t.quadrant === 'q1').length;
  const q2Count = tasks.filter(t => t.quadrant === 'q2').length;
  const q3Count = tasks.filter(t => t.quadrant === 'q3').length;
  const q4Count = tasks.filter(t => t.quadrant === 'q4').length;
  const total = tasks.length;

  const stats = [
    { id: 'q1', count: q1Count, label: t.q1.title, color: 'bg-q1-bg' },
    { id: 'q2', count: q2Count, label: t.q2.title, color: 'bg-q2-bg' },
    { id: 'q3', count: q3Count, label: t.q3.title, color: 'bg-q3-bg' },
    { id: 'q4', count: q4Count, label: t.q4.title, color: 'bg-q4-bg' },
  ];

  const maxCount = Math.max(q1Count, q2Count, q3Count, q4Count, 1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/20 dark:bg-black/50 backdrop-blur-sm"
      />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-md border border-gray-100 dark:border-gray-700"
      >
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <PieChart className="text-blue-500" size={24} />
            <h2 className="text-xl font-bold dark:text-white">{t.stats.title}</h2>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-6">
          <div className="flex justify-between items-end border-b border-gray-100 dark:border-gray-700 pb-4">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400">{t.stats.total}</p>
              <p className="text-3xl font-bold dark:text-white">{total}</p>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-900 dark:text-gray-200">{t.stats.distribution}</p>
            {total === 0 ? (
                <p className="text-center text-gray-400 py-4 italic">{t.stats.empty}</p>
            ) : (
                stats.map((stat) => (
                <div key={stat.id} className="space-y-1">
                    <div className="flex justify-between text-xs text-gray-600 dark:text-gray-300">
                    <span>{stat.label}</span>
                    <span>{stat.count} ({Math.round((stat.count / total) * 100)}%)</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${(stat.count / total) * 100}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className={`h-full rounded-full ${stat.color} opacity-90`}
                    />
                    </div>
                </div>
                ))
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};