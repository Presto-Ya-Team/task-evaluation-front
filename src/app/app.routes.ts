import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'tasks',
        loadChildren: () => import('./tasks/task.routes').then(m => m.TASK_ROUTES),
    }
];
