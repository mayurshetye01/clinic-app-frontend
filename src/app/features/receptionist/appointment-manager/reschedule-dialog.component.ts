import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { AppointmentResponse } from '../../../core/models/appointment.model';

@Component({
    selector: 'app-reschedule-dialog',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatDatepickerModule,
        MatNativeDateModule,
    ],
    template: `
    <h2 mat-dialog-title>Reschedule — {{ data.patientName }}</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>New Date</mat-label>
          <input matInput [matDatepicker]="picker" formControlName="newDate" />
          <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
          <mat-datepicker #picker></mat-datepicker>
          @if (form.get('newDate')?.invalid && form.get('newDate')?.touched) {
            <mat-error>Required</mat-error>
          }
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>New Time (HH:MM)</mat-label>
          <input matInput formControlName="newTime" placeholder="09:30" />
          @if (form.get('newTime')?.invalid && form.get('newTime')?.touched) {
            <mat-error>Required (HH:MM)</mat-error>
          }
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="submit()">Reschedule</button>
    </mat-dialog-actions>
  `
})
export class RescheduleDialogComponent {
    data = inject<AppointmentResponse>(MAT_DIALOG_DATA);
    private fb = inject(FormBuilder);
    private dialogRef = inject(MatDialogRef<RescheduleDialogComponent>);

    form = this.fb.group({
        newDate: [null, Validators.required],
        newTime: ['', [Validators.required, Validators.pattern(/^\d{2}:\d{2}$/)]],
    });

    submit(): void {
        if (this.form.invalid) { this.form.markAllAsTouched(); return; }
        const raw = this.form.value;
        const newDate = (raw.newDate as unknown as Date).toISOString().split('T')[0];
        this.dialogRef.close({ newDate, newTime: raw.newTime });
    }
}