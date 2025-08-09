import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';
import { Task } from '../../core/models/task.model'; 

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  private base = 'http://localhost:3000/tasks'; 

  list(): Observable<Task[]> {
    return this.http.get<Task[]>(this.base).pipe(
      catchError(err => {
        const msg = err?.error?.message ?? err?.message ?? 'Error al cargar tareas';
        return throwError(() => new Error(msg));
      })
    );
  }
}
