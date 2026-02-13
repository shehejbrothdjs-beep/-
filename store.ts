import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Task, QuadrantId, Theme, Language } from './types';

interface AppState {
  tasks: Task[];
  theme: Theme;
  language: Language;
  searchQuery: string;
  addTask: (content: string, quadrant: QuadrantId) => void;
  removeTask: (id: string) => void;
  toggleLock: (id: string) => void;
  moveTask: (id: string, toQuadrant: QuadrantId) => void;
  reorderQuadrantTasks: (quadrantId: QuadrantId, reorderedTasks: Task[]) => void;
  setTheme: (theme: Theme) => void;
  setLanguage: (lang: Language) => void;
  setSearchQuery: (query: string) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      tasks: [],
      theme: 'auto',
      language: 'en',
      searchQuery: '',
      addTask: (content, quadrant) => {
        const newTask: Task = {
          id: crypto.randomUUID(),
          content,
          quadrant,
          createdAt: Date.now(),
          isLocked: false,
        };
        // Add to the beginning of the list for that quadrant (logic handled by UI sort usually, but for drag and drop we append to global list)
        // To make it appear at the top in a manual sort system without explicit order index, 
        // we can prepend it to the global array or append. 
        // Let's prepend to global array so it appears first by default.
        set((state) => ({ tasks: [newTask, ...state.tasks] }));
      },
      removeTask: (id) => {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        }));
      },
      toggleLock: (id) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, isLocked: !t.isLocked } : t
          ),
        }));
      },
      moveTask: (id, toQuadrant) => {
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, quadrant: toQuadrant } : t
          ),
        }));
      },
      reorderQuadrantTasks: (quadrantId, reorderedTasks) => {
        set((state) => {
          // Keep tasks that are NOT in this quadrant
          const otherTasks = state.tasks.filter(t => t.quadrant !== quadrantId);
          // Combine other tasks + new ordered tasks for this quadrant
          // Note: This effectively moves this quadrant's tasks to the end of the global array 
          // relative to others, but preserves internal order. 
          return { tasks: [...otherTasks, ...reorderedTasks] };
        });
      },
      setTheme: (theme) => set({ theme }),
      setLanguage: (lang) => set({ language: lang }),
      setSearchQuery: (query) => set({ searchQuery: query }),
    }),
    {
      name: 'eisenhower-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ tasks: state.tasks, theme: state.theme, language: state.language }), // Don't persist search query
    }
  )
);