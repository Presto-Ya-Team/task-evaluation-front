export interface Task {
  id: string;
  name: string;
  due_date: Date;
  status: 'pendiente' | 'en progreso' | 'completado';
}
