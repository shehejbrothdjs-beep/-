export type QuadrantId = 'q1' | 'q2' | 'q3' | 'q4';

export interface Task {
  id: string;
  content: string;
  quadrant: QuadrantId;
  createdAt: number;
  isLocked: boolean;
}

export type Theme = 'light' | 'dark' | 'auto';

export type Language = 'en' | 'zh';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}