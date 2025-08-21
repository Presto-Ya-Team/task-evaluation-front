import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  httclient = inject(HttpClient);
  tasks: any[] = [];
  APIURL = 'http://localhost:3000/tasks';

  constructor(){
    this.getTasks();
  }

  async getTasks() {
    this.httclient.get<any[]>(this.APIURL).subscribe({
      next: (data) => {
        this.tasks = data;
      }
    });
  }
}
