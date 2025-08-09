import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../core/services/task.service';
import { Task } from '../../core/models/task.model';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})

export class TasksComponent {
  private service = inject(TaskService);

  tasks = signal<Task[]>([]);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  constructor() {
    this.load();
  }

  reload() {
    this.load();
  }

  private load() {
    this.loading.set(true);
    this.error.set(null);

    this.service.list().subscribe({
      next: data => {
        this.tasks.set(data ?? []);
        this.loading.set(false);
      },
      error: err => {
        this.error.set(err?.message ?? 'Error desconocido');
        this.loading.set(false);
      }
    });
  }

  trackById = (_: number, t: Task) => t.id;
}
