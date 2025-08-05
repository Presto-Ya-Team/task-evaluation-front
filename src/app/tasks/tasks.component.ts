import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from './task.service';
import { Task } from './task.model';
import { TaskCardComponent, TaskStatus, TaskImportance } from './task-card.component';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, TaskCardComponent],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent implements OnInit {
  tasks: Task[] = [];
  loading = true;
  error = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error cargando tareas';
        this.loading = false;
      }
    });
  }

  get pendingTasks(): Task[] {
    return this.tasks.filter(t => t.status === 'pending');
  }

  get inProgressTasks(): Task[] {
    return this.tasks.filter(t => t.status === 'in-progress');
  }

  get doneTasks(): Task[] {
    return this.tasks.filter(t => t.status === 'done');
  }

  mapStatus(status: Task['status']): TaskStatus {
    switch (status) {
      case 'pending': return 'Por Hacer';
      case 'in-progress': return 'En Progreso';
      case 'done': return 'Completado';
      default: return 'Por Hacer';
    }
  }

  mapImportance(priority: Task['priority']): TaskImportance {
    switch (priority) {
      case 'low': return 'Baja';
      case 'medium': return 'Media';
      case 'high': return 'Alta';
      default: return 'Media';
    }
  }
}
