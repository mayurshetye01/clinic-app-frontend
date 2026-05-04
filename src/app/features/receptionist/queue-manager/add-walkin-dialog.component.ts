import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-add-walkin-dialog',
    standalone: true,
    imports: [ReactiveFormsModule, MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule],
    template: `
    <h2 mat-dialog-title>Add Walk-in</h2>
    <mat-dialog-content>
      <form [formGroup]="form">
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Patient Name</mat-label>
          <input matInput formControlName="patientName" />
          @if (form.get('patientName')?.invalid && form.get('patientName')?.touched) {
            <mat-error>Required</mat-error>
          }
        </mat-form-field>
        <mat-form-field class="full-width" appearance="outline">
          <mat-label>Phone (optional)</mat-label>
          <input matInput formControlName="patientPhone" />
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button mat-dialog-close>Cancel</button>
      <button mat-raised-button color="primary" (click)="submit()">Add</button>
    </mat-dialog-actions>
  `
})
export class AddWalkinDialogComponent {
    private fb = inject(FormBuilder);
    private dialogRef = inject(MatDialogRef<AddWalkinDialogComponent>);

    form = this.fb.group({
        patientName: ['', Validators.required],
        patientPhone: [''],
    });

    submit(): void {
        if (this.form.invalid) { this.form.markAllAsTouched(); return; }
        const { patientName, patientPhone } = this.form.value;
        this.dialogRef.close({ patientName, patientPhone: patientPhone || undefined });
    }
}