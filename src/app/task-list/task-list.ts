import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { TaskState } from '../store/tasks/tasks.state';
import { Store } from '@ngrx/store';
import { deleteTask, deleteTaskFailure, loadTasks, updateTask } from '../store/tasks/tasks.actions';
import { selectAllTasks, selectTasksLoading } from '../store/tasks/tasks.selectors';
import { Subject, takeUntil } from 'rxjs';
import { MatTableModule } from '@angular/material/table';
import { AsyncPipe, DatePipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCheckboxChange, MatCheckboxModule } from '@angular/material/checkbox';
import { MatTooltip, MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { AddTaskDialog } from '../shared/components/add-task-dialog/add-task-dialog';
import { ViewEditTaskDialog } from '../shared/components/view-edit-task-dialog/view-edit-task-dialog';
import { Task } from '../shared/models/task.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Actions, ofType } from '@ngrx/effects';
import { MatSortModule } from '@angular/material/sort';

@Component({
  selector: 'app-task-list',
  imports: [
    AsyncPipe,
    DatePipe,
    MatTableModule,
    MatSortModule,
    MatProgressSpinnerModule,
    MatCheckboxModule,
    MatTooltipModule,
    MatTooltip,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
  standalone: true,
})
export class TaskList implements OnInit, OnDestroy {
  private readonly store = inject(Store<TaskState>);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);
  private readonly actions$ = inject(Actions);

  private readonly destroy$ = new Subject<void>();
  public readonly tasks$ = this.store.select(selectAllTasks).pipe(takeUntil(this.destroy$));
  public readonly loading$ = this.store
    .select(selectTasksLoading)
    .pipe(takeUntil(this.destroy$))
    .subscribe((loading) => (this.loading = loading));

  public readonly displayColumns = [
    'title',
    'description',
    'createdAt',
    'updatedAt',
    'completed',
    'actions',
  ];

  public loading = false;
  public pendingTaskId: string | null = null;

  public ngOnInit(): void {
    this.store.dispatch(loadTasks());

    this.actions$
      .pipe(ofType(deleteTaskFailure), takeUntil(this.destroy$))
      .subscribe(({ error }) => {
        console.error(error);
        const message = `❌ Failed to delete task: ${error.message}`;
        this.snackBar.open(message, 'Ok', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      });
  }

  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public checkboxToggle(taskId: string, event: MatCheckboxChange) {
    if (this.loading) {
      return;
    }
    this.pendingTaskId = taskId;
    this.store.dispatch(
      updateTask({
        id: taskId,
        task: {
          completed: event.checked,
        },
      }),
    );
  }

  public openAddTaskDialog(): void {
    this.dialog.open<AddTaskDialog>(AddTaskDialog, {
      disableClose: true,
      width: '500px',
      height: '400px',
    });
  }

  public openViewEditDialog(task: Task, viewMode: boolean): void {
    this.dialog.open<ViewEditTaskDialog>(ViewEditTaskDialog, {
      disableClose: true,
      width: '500px',
      height: '500px',
      data: { task, viewMode },
    });
  }

  public deleteTask(id: string): void {
    if (this.loading) {
      return;
    }
    this.pendingTaskId = id;
    this.store.dispatch(deleteTask({ id }));
  }
}
