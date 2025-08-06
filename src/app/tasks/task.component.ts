import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from './task.service';
import { AsyncPipe } from '@angular/common';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, AsyncPipe],
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css']
})
export class TaskComponent {
  private taskService = inject(TaskService);
  error = false;

  tasks$ = this.taskService.getTasks().pipe(
    catchError(err => {
      this.error = true;
      console.error('Error al cargar las tareas:', err);
      return of([]);
    })
  );

  getColor(status: string): string {
    switch (status) {
      case 'DONE':
        return 'green';
      case 'IN_PROGRESS':
        return 'orange';
      case 'PENDING':
        return 'red';
      default:
        return 'black';
    }
  }
}
