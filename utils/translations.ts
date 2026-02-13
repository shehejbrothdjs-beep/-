import { Language } from '../types';

type Translations = {
  [key in Language]: {
    title: string;
    subtitle: string;
    q1: { title: string; subtitle: string; empty: string };
    q2: { title: string; subtitle: string; empty: string };
    q3: { title: string; subtitle: string; empty: string };
    q4: { title: string; subtitle: string; empty: string };
    actions: {
      add: string;
      delete: string;
      lock: string;
      unlock: string;
      export: string;
      saveImage: string;
      exportCsv: string;
      searchPlaceholder: string;
      stats: string;
    };
    stats: {
      title: string;
      total: string;
      distribution: string;
      empty: string;
    };
    footer: string;
  };
};

export const translations: Translations = {
  en: {
    title: 'Eisenhower Matrix',
    subtitle: 'Prioritize your tasks with clarity and focus.',
    q1: { title: 'Urgent & Important', subtitle: 'DO: Do it now', empty: 'No urgent tasks' },
    q2: { title: 'Important & Not Urgent', subtitle: 'DECIDE: Schedule a time', empty: 'No tasks scheduled' },
    q3: { title: 'Not Urgent & Not Important', subtitle: 'DELETE: Eliminate it', empty: 'Nothing to eliminate' },
    q4: { title: 'Urgent & Not Important', subtitle: 'DELEGATE: Who can do it?', empty: 'Nothing to delegate' },
    actions: {
      add: 'Add task...',
      delete: 'Delete',
      lock: 'Lock',
      unlock: 'Unlock',
      export: 'Export',
      saveImage: 'Save as Image',
      exportCsv: 'Export to CSV/Excel',
      searchPlaceholder: 'Search tasks...',
      stats: 'Statistics',
    },
    stats: {
      title: 'Task Overview',
      total: 'Total Tasks',
      distribution: 'Distribution',
      empty: 'No tasks to analyze',
    },
    footer: 'Press Cmd/Ctrl + S to save • Drag to sort • Right click to lock',
  },
  zh: {
    title: '艾森豪威尔矩阵',
    subtitle: '用清晰和专注的方式排列你的任务优先级。',
    q1: { title: '重要且紧急', subtitle: '马上做', empty: '暂无紧急任务' },
    q2: { title: '重要不紧急', subtitle: '计划做', empty: '暂无计划任务' },
    q3: { title: '不重要不紧急', subtitle: '消除它', empty: '暂无任务' },
    q4: { title: '紧急不重要', subtitle: '授权做', empty: '暂无待授权任务' },
    actions: {
      add: '添加任务...',
      delete: '删除',
      lock: '锁定',
      unlock: '解锁',
      export: '导出',
      saveImage: '保存为图片',
      exportCsv: '导出 Excel/CSV',
      searchPlaceholder: '搜索任务...',
      stats: '数据统计',
    },
    stats: {
      title: '任务概览',
      total: '总任务数',
      distribution: '分布情况',
      empty: '暂无数据分析',
    },
    footer: '按 Cmd/Ctrl + S 保存 • 拖拽排序 • 右键锁定任务',
  },
};