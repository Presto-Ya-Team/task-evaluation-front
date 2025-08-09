export type TaskStatus = 'PENDING' | 'IN_PROGRESS' | 'DONE';
export interface Task {
  id: string;
  name: string;
  dueDate: string;
  status: TaskStatus;
}
