import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService, Task } from './task.service';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="tasks-container">
      <h2>Lista de Tareas</h2>

      <div *ngIf="loading">Cargando tareas...</div>
      <div *ngIf="error" class="error">{{ error }}</div>

      <table *ngIf="!loading && !error">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let task of tasks">
            <td>{{ task.id }}</td>
            <td>{{ task.name }}</td>
            <td>{{ task.status }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .tasks-container { padding: 1rem; }
    .error { color: red; }
    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th, td { border: 1px solid #ccc; padding: 0.5rem; text-align: left; }
    th { background-color: #f5f5f5; }
  `]
})
export class TaskListComponent implements OnInit {
  private taskService = inject(TaskService);
  tasks: Task[] = [];
  loading = false;
  error = '';

  ngOnInit() {
    this.loading = true;
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al cargar las tareas';
        this.loading = false;
      }
    });
  }
}
