import React, { useEffect, useState } from 'react';
import { Matrix } from './components/Matrix';
import { ThemeToggle } from './components/ThemeToggle';
import { ExportMenu } from './components/ExportMenu';
import { useStore } from './store';
import { exportAsImage } from './utils/export';
import { translations } from './utils/translations';
import { BarChart2, Search, Languages, X } from 'lucide-react';
import { StatsModal } from './components/StatsModal';
import { AnimatePresence } from 'framer-motion';

const App: React.FC = () => {
  const { setTheme, language, setLanguage, setSearchQuery, searchQuery } = useStore();
  const [showStats, setShowStats] = useState(false);
  const t = translations[language];

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;
      
      if (isCmdOrCtrl && e.key === 's') {
        e.preventDefault();
        const el = document.getElementById('matrix-container');
        if (el) exportAsImage(el);
      }
      
      if (isCmdOrCtrl && e.key === 'd') {
        e.preventDefault();
        const current = document.documentElement.getAttribute('data-theme');
        setTheme(current === 'dark' ? 'light' : 'dark');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setTheme]);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'zh' : 'en');
  };

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col items-center">
      <header className="w-full max-w-[1400px] flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
            {t.title}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {t.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Search Bar */}
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors" size={16} />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.actions.searchPlaceholder}
              className="pl-9 pr-8 py-1.5 w-40 md:w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
             {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <button 
            onClick={() => setShowStats(true)}
            className="p-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            title={t.actions.stats}
          >
            <BarChart2 size={18} />
          </button>

          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <Languages size={16} />
            {language === 'en' ? 'EN' : '中'}
          </button>

          <ThemeToggle />
          <ExportMenu />
        </div>
      </header>

      <main className="w-full flex-1 flex flex-col justify-center">
        <Matrix />
      </main>

      <footer className="mt-8 text-center text-xs text-gray-400 dark:text-gray-600 pb-4">
        <p>{t.footer}</p>
      </footer>

      <AnimatePresence>
        {showStats && <StatsModal onClose={() => setShowStats(false)} />}
      </AnimatePresence>
    </div>
  );
};

export default App;