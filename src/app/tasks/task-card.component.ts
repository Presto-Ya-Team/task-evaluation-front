import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type TaskStatus = 'Por Hacer' | 'En Progreso' | 'Completado';
export type TaskImportance = 'Baja' | 'Media' | 'Alta';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-card.component.html'
})
export class TaskCardComponent {
  @Input() title: string = 'Título de la Tarea';
  @Input() estimatedTime: string = 'N/A';
  @Input() dueDate: string = 'N/A';
  @Input() description: string = 'No hay descripción disponible.';
  @Input({ required: true }) status!: TaskStatus;
  @Input({ required: true }) importance!: TaskImportance;

  readonly statusClasses = {
    'Por Hacer': 'bg-white text-gray-600 border border-gray-200',
    'En Progreso': 'bg-white text-gray-600 border border-gray-200',
    'Completado': 'bg-white text-gray-600 border border-gray-200'
  };

  readonly importanceBorderClasses = {
    'Baja': 'border-l-4 border-l-gray-400',
    'Media': 'border-l-4 border-l-orange-400',
    'Alta': 'border-l-4 border-l-red-500'
  };

  readonly importanceClasses = {
    'Baja': 'bg-gray-400 text-white border-transparent',
    'Media': 'bg-orange-400 text-white border-transparent',
    'Alta': 'bg-red-500 text-white border-transparent'
  };
}
