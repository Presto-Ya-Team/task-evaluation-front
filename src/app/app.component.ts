import { Component } from '@angular/core';


import { RouterOutlet } from '@angular/router';
import { TasksComponent } from './task/task.component';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TasksComponent],
  templateUrl: `./app.component.html`,
})
export class AppComponent {
  title = 'task-evaluation-front';
}