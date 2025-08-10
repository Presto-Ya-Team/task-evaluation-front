import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./task-list/task-list').then((m) => m.TaskList),
  },
];
