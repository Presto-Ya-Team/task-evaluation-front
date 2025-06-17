import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  private http = inject(HttpClient);

  tasks: any[] = [];
  loading = true;
  error = false;
  readonly API_URL = 'http://localhost:3000/tasks';

  ngOnInit(): void {
    this.http.get<any[]>(this.API_URL).subscribe({
      next: (data) => {
        this.tasks = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error al obtener las tareas:', err);
        this.error = true;
        this.loading = false;
      }
    });
  }
}
