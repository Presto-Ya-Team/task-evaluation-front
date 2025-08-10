import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogModule,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatInput } from '@angular/material/input';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { Actions, ofType } from '@ngrx/effects';
import { TaskState } from '../../../store/tasks/tasks.state';
import { Store } from '@ngrx/store';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import {
  createTask,
  createTaskFailure,
  createTaskSuccess,
} from '../../../store/tasks/tasks.actions';
import { Task } from '../../models/task.model';
import { Subject, take, takeUntil } from 'rxjs';
import { selectTasksLoading } from '../../../store/tasks/tasks.selectors';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-task-dialog',
  imports: [
    MatIconModule,
    MatFormFieldModule,
    MatDialogModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatProgressSpinnerModule,
    MatDialogContent,
    MatDialogActions,
    MatDialogTitle,
    MatDialogClose,
    MatLabel,
    MatInput,
  ],
  templateUrl: './add-task-dialog.html',
  styleUrl: './add-task-dialog.css',
  standalone: true,
})
export class AddTaskDialog implements OnInit, OnDestroy {
  private readonly dialogRef = inject(MatDialogRef<AddTaskDialog>);
  private readonly store = inject(Store<TaskState>);
  private readonly formBuilder = inject(FormBuilder);
  private readonly actions$ = inject(Actions);
  private readonly snackBar = inject(MatSnackBar);

  private readonly loading$ = this.store.select(selectTasksLoading);
  private readonly destroy$ = new Subject<void>();

  public readonly taskForm = this.formBuilder.group({
    title: ['', [Validators.required]],
    description: ['', [Validators.required]],
  });

  public loading = false;

  public ngOnInit(): void {
    this.loading$.pipe(takeUntil(this.destroy$)).subscribe((loading) => (this.loading = loading));
    this.actions$.pipe(ofType(createTaskSuccess), take(1)).subscribe(() => this.dialogRef.close());
    this.actions$
      .pipe(ofType(createTaskFailure), takeUntil(this.destroy$))
      .subscribe(({ error }) => {
        this.taskForm.enable();
        console.error(error);
        const message = `❌ Failed to create task: ${error.message}`;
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

  public createTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }
    const { title, description } = this.taskForm.value;

    if (!title || !description) {
      return;
    }

    const newTask: Omit<Task, 'id' | 'createdAt' | 'updatedAt'> = {
      title,
      description,
      completed: false,
    };

    this.taskForm.disable();

    this.store.dispatch(createTask({ task: newTask }));
  }
}
