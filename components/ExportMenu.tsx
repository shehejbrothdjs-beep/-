import React, { useState } from 'react';
import { Download, Image, FileSpreadsheet } from 'lucide-react';
import { useStore } from '../store';
import { exportAsImage, exportAsExcel } from '../utils/export';
import { AnimatePresence, motion } from 'framer-motion';
import { translations } from '../utils/translations';

export const ExportMenu: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { tasks, language } = useStore();
  const t = translations[language];

  const handleExportImage = () => {
    const el = document.getElementById('matrix-container');
    if (el) exportAsImage(el);
    setIsOpen(false);
  };

  const handleExportExcel = () => {
    exportAsExcel(tasks);
    setIsOpen(false);
  };

  return (
    <div className="relative z-20">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-sm"
      >
        <Download size={16} />
        <span className="hidden sm:inline">{t.actions.export}</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)} 
            />
            <motion.div
              initial={{ opacity: 0, y: 5, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 5, scale: 0.95 }}
              className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden z-20"
            >
              <button
                onClick={handleExportImage}
                className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3"
              >
                <Image size={16} />
                <span>{t.actions.saveImage}</span>
              </button>
              <button
                onClick={handleExportExcel}
                className="w-full text-left px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 flex items-center gap-3 border-t border-gray-100 dark:border-gray-700"
              >
                <FileSpreadsheet size={16} />
                <span>{t.actions.exportCsv}</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};