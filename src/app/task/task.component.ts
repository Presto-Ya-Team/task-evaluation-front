import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Task, TaskService } from '../services/task.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: `task.component.html`,
})
export class TasksComponent implements OnInit {
  tasks: { id: number; name: string; status: string }[] = [];
  loading = false;
  error: string | null = null;

  constructor(private taskService: TaskService) {}

  ngOnInit() {
    this.loadTasks();
  }

  async loadTasks() {
  this.loading = true;
  this.error = null;
  try {
    this.tasks = await this.taskService.getTasks();
    console.log('Tasks cargadas:', this.tasks);
  } catch (e) {
    this.error = 'Error cargando tasks';
    console.error(e);
  } finally {
    this.loading = false;
  }
}
}
