import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'tasks',
    loadComponent: () =>
      import('./tasks/task-list.component').then(m => m.TaskListComponent),
  },
  {
    path: '',
    redirectTo: 'tasks',
    pathMatch: 'full',
  }
];
