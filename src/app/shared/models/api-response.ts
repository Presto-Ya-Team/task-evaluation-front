import { Task } from './task.model';

export interface ApiErrorResponse {
  statusCode: string;
  message: string;
}

export interface PagedResult {
  items: Task[];
  total: number;
  page: number;
  limit: number;
}
