import type { Task, CreateTaskRequest, UpdateTaskRequest, TaskAnalytics } from '../types';

// Mock API service
export const TaskService = {
  async getTasks(): Promise<Task[]> {
    // Simulated API call
    return Promise.resolve([
      {
        id: '1',
        title: 'Complete Math Assignment',
        description: 'Chapter 5 exercises',
        dueDate: '2024-03-20',
        completed: false,
        category: 'Study',
        priority: 'high',
        userId: '1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Review Physics Notes',
        description: 'Prepare for upcoming test',
        dueDate: '2024-03-21',
        completed: false,
        category: 'Study',
        priority: 'medium',
        userId: '1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ]);
  },

  async createTask(task: CreateTaskRequest): Promise<Task> {
    // Simulated API call
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      ...task,
      completed: false,
      userId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return Promise.resolve(newTask);
  },

  async updateTask(task: UpdateTaskRequest): Promise<Task> {
    // Simulated API call
    const updatedTask: Task = {
      id: task.id,
      title: task.title || '',
      description: task.description || '',
      dueDate: task.dueDate || '',
      completed: task.completed || false,
      category: task.category || '',
      priority: task.priority || 'medium',
      userId: '1',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return Promise.resolve(updatedTask);
  },

  async getTaskAnalytics(): Promise<TaskAnalytics> {
    // Simulated API call
    return Promise.resolve({
      totalTasks: 10,
      completedTasks: 6,
      pendingTasks: 4,
      tasksByCategory: {
        Study: 5,
        Homework: 3,
        Exam: 2
      },
      tasksByPriority: {
        high: 3,
        medium: 5,
        low: 2
      },
      completionRate: 0.6,
      weeklyProgress: [
        { date: '2024-03-14', completed: 2, total: 3 },
        { date: '2024-03-15', completed: 3, total: 4 },
        { date: '2024-03-16', completed: 1, total: 2 },
        { date: '2024-03-17', completed: 4, total: 4 },
        { date: '2024-03-18', completed: 2, total: 3 }
      ]
    });
  }
};