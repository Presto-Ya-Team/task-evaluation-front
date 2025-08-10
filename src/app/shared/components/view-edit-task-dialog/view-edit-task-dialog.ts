import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogModule,
  MatDialogContent,
  MatDialogActions,
  MatDialogTitle,
  MatDialogClose,
  MatDialogRef,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatInput } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Actions, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { Subject, takeUntil, take } from 'rxjs';
import { TaskState } from 'zone.js/lib/zone-impl';
import {
  updateTask,
  updateTaskSuccess,
  updateTaskFailure,
} from '../../../store/tasks/tasks.actions';
import { selectTasksLoading } from '../../../store/tasks/tasks.selectors';
import { AddTaskDialog } from '../add-task-dialog/add-task-dialog';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-view-edit-task-dialog',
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
    DatePipe,
  ],
  templateUrl: './view-edit-task-dialog.html',
  styleUrl: './view-edit-task-dialog.css',
  standalone: true,
})
export class ViewEditTaskDialog implements OnInit, OnDestroy {
  private readonly dialogRef = inject(MatDialogRef<AddTaskDialog>);
  private readonly store = inject(Store<TaskState>);
  private readonly formBuilder = inject(FormBuilder);
  private readonly actions$ = inject(Actions);
  private readonly snackBar = inject(MatSnackBar);

  private readonly loading$ = this.store.select(selectTasksLoading);
  private readonly destroy$ = new Subject<void>();

  public readonly data = inject(MAT_DIALOG_DATA);
  public readonly taskForm = this.formBuilder.group({
    title: [this.data.task.title, [Validators.required]],
    description: [this.data.task.description, [Validators.required]],
  });

  public loading = false;

  public ngOnInit(): void {
    this.loading$.pipe(takeUntil(this.destroy$)).subscribe((loading) => (this.loading = loading));
    this.actions$.pipe(ofType(updateTaskSuccess), take(1)).subscribe(() => this.dialogRef.close());
    this.actions$
      .pipe(ofType(updateTaskFailure), takeUntil(this.destroy$))
      .subscribe(({ error }) => {
        this.taskForm.enable();
        console.error(error);
        const message = `❌ Failed to update task: ${error.message}`;
        this.snackBar.open(message, 'Ok', {
          duration: 5000,
          horizontalPosition: 'center',
          verticalPosition: 'top',
        });
      });

    if (this.data.viewMode) {
      this.taskForm.controls.description.disable();
      this.taskForm.controls.title.disable();
    }
  }
  public ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  public editTask(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }
    const { title, description } = this.taskForm.value;

    if (!title || !description) {
      return;
    }

    this.taskForm.disable();

    this.store.dispatch(
      updateTask({
        id: this.data.task.id,
        task: {
          ...this.taskForm.value,
        },
      }),
    );
  }
}
