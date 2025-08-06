import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'tasks',
    loadComponent: () =>
      import('./tasks/task.component').then((m) => m.TaskComponent),
  },
    {
    path: '**',
    loadComponent: () =>
      import('./NotFound/not-found.component').then(m => m.NotFoundComponent),
  }
];
