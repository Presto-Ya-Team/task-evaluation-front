import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { CommonModule } from "@angular/common";
@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  httclient = inject(HttpClient);
  tasks: any[] = [];
  APIURL = 'http://localhost:3000/tasks';
  loading: boolean = false;
  error: boolean = false;

  constructor(){
    this.getTasks();
  }

  async getTasks() {
    this.loading = true;
    console.log('getting tasks');
    this.httclient.get<any[]>(this.APIURL).subscribe({
      next: (data) => {
        this.tasks = data;
      },
      error: (error) => {
        console.error('Error getting tasks', error);
        this.error =true;
      }
    });
    this.loading = false;
  }
}
