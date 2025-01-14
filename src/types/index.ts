// Task Types
export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  category: string;
  priority: 'low' | 'medium' | 'high';
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
  dueDate: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
}

export interface UpdateTaskRequest {
  id: string;
  title?: string;
  description?: string;
  dueDate?: string;
  completed?: boolean;
  category?: string;
  priority?: 'low' | 'medium' | 'high';
}

// Analytics Types
export interface TaskAnalytics {
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
  tasksByCategory: Record<string, number>;
  tasksByPriority: Record<string, number>;
  completionRate: number;
  weeklyProgress: WeeklyProgress[];
}

export interface WeeklyProgress {
  date: string;
  completed: number;
  total: number;
}

// Calendar Types
export interface CalendarDay {
  date: string;
  tasks: Task[];
  isToday: boolean;
  isSelected: boolean;
  hasCompletedTasks: boolean;
  hasPendingTasks: boolean;
}