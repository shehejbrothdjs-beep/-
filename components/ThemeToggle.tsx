import React, { useEffect } from 'react';
import { useStore } from '../store';
import { Sun, Moon, Monitor } from 'lucide-react';
import { Theme } from '../types';
import { clsx } from 'clsx';

export const ThemeToggle: React.FC = () => {
  const { theme, setTheme } = useStore();

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (t: Theme) => {
      if (t === 'auto') {
        if (mediaQuery.matches) root.setAttribute('data-theme', 'dark');
        else root.removeAttribute('data-theme');
      } else if (t === 'dark') {
        root.setAttribute('data-theme', 'dark');
      } else {
        root.removeAttribute('data-theme');
      }
    };

    applyTheme(theme);

    const handleSystemChange = () => {
      if (theme === 'auto') applyTheme('auto');
    };

    mediaQuery.addEventListener('change', handleSystemChange);
    return () => mediaQuery.removeEventListener('change', handleSystemChange);
  }, [theme]);

  const items: { value: Theme; icon: React.ReactNode; label: string }[] = [
    { value: 'light', icon: <Sun size={14} />, label: 'Light' },
    { value: 'dark', icon: <Moon size={14} />, label: 'Dark' },
    { value: 'auto', icon: <Monitor size={14} />, label: 'Auto' },
  ];

  return (
    <div className="flex bg-gray-200 dark:bg-gray-800 rounded-lg p-1 shadow-inner gap-1">
      {items.map((item) => (
        <button
          key={item.value}
          onClick={() => setTheme(item.value)}
          className={clsx(
            'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all duration-200',
            theme === item.value
              ? 'bg-white dark:bg-gray-700 text-black dark:text-white shadow-sm'
              : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
          )}
        >
          {item.icon}
          <span className="hidden sm:inline">{item.label}</span>
        </button>
      ))}
    </div>
  );
};