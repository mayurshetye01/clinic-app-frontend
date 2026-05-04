import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AdminService } from '../../../core/services/admin.service';

@Component({
    selector: 'app-clinic-create',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        RouterLink,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatProgressSpinnerModule,
        MatDividerModule,
        MatIconModule,
    ],
    templateUrl: './clinic-create.component.html',
    styleUrls: ['./clinic-create.component.scss']
})
export class ClinicCreateComponent {
    private fb = inject(FormBuilder);
    private adminService = inject(AdminService);
    private router = inject(Router);
    private snackBar = inject(MatSnackBar);

    loading = false;

    form = this.fb.group({
        name: ['', Validators.required],
        doctorName: ['', Validators.required],
        address: [''],
        town: [''],
        phone: [''],
        doctorUsername: ['', Validators.required],
        doctorPassword: ['', [Validators.required, Validators.minLength(6)]],
        doctorPhone: [''],
        receptionistName: ['', Validators.required],
        receptionistUsername: ['', Validators.required],
        receptionistPassword: ['', [Validators.required, Validators.minLength(6)]],
        receptionistPhone: [''],
    });

    submit(): void {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        this.loading = true;
        const value = this.form.value as any;

        this.adminService.createClinic(value).subscribe({
            next: () => {
                this.loading = false;
                this.snackBar.open('Clinic created successfully', 'Close', { duration: 3000, panelClass: 'success-snack' });
                this.router.navigate(['/admin/clinics']);
            },
            error: (err) => {
                this.loading = false;
                const msg = err?.error?.message ?? 'Failed to create clinic';
                this.snackBar.open(msg, 'Close', { duration: 4000, panelClass: 'error-snack' });
            }
        });
    }
}