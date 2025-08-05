export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: 'low' | 'medium' | 'high';
  estimatedHours: number;
  status: 'pending' | 'in-progress' | 'done';
}
