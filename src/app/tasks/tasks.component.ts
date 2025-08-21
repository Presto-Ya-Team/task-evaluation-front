import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from "@angular/common";
import { Task } from '../models/task.model';
@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent implements OnInit {
  httclient = inject(HttpClient);
  tasks: Task[] = [];
  APIURL = 'http://localhost:3000/tasks';
  loading: boolean = false;
  error: boolean = false;

  ngOnInit() {
    this.getTasks();
  }

  getTasks() {
    this.loading = true;
    //console.log('getting tasks');
    this.httclient.get<Task[]>(this.APIURL).subscribe({
      next: (data) => {
        this.tasks = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error getting tasks', error);
        this.error =true;
        this.loading = false;
      }
    });
  }

  formartDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('es-ES');
  }
}