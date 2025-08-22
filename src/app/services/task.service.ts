import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, lastValueFrom, Observable } from 'rxjs';


export interface Task {
  id: number;
  name: string;
  status: string; // como string
}

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly apiUrl = 'http://localhost:3000/tasks';

  constructor(private http: HttpClient) {}

   async getTasks(): Promise<Task[]> {
    const response = await fetch(this.apiUrl);
    if (!response.ok) throw new Error('Error al obtener las tareas');
    return await response.json();
  }
}