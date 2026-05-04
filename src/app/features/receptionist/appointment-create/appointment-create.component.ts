import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppointmentService } from '../../../core/services/appointment.service';
import { PatientService } from '../../../core/services/patient.service';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
    selector: 'app-appointment-create',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        RouterLink,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatDatepickerModule,
        MatNativeDateModule,
    ],
    templateUrl: './appointment-create.component.html',
    styleUrls: ['./appointment-create.component.scss']
})
export class AppointmentCreateComponent implements OnInit {
    private fb = inject(FormBuilder);
    private appointmentService = inject(AppointmentService);
    private patientService = inject(PatientService);
    private authService = inject(AuthService);
    private router = inject(Router);
    private snackBar = inject(MatSnackBar);

    loading = false;
    patientLookupStatus: 'idle' | 'found' | 'new' = 'idle';
    minDate = new Date();

    form = this.fb.group({
        patientPhone: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
        patientName: ['', Validators.required],
        scheduledDate: [null as Date | null, Validators.required],
        scheduledTime: ['', [Validators.required, Validators.pattern(/^\d{2}:\d{2}$/)]],
    });

    get clinicId(): string { return this.authService.getClinicId()!; }

    ngOnInit(): void {
        this.form.get('patientPhone')!.valueChanges.pipe(
            debounceTime(400),
            distinctUntilChanged()
        ).subscribe(phone => {
            if (phone && phone.replace(/\D/g, '').length === 10) {
                this.lookupPatient(phone);
            } else {
                this.patientLookupStatus = 'idle';
            }
        });
    }

    lookupPatient(phone: string): void {
        this.patientService.searchPatients(this.clinicId, phone).subscribe({
            next: (results) => {
                if (results.length > 0) {
                    const patient = results[0];
                    this.form.get('patientName')!.setValue(patient.name);
                    this.form.get('patientName')!.disable();
                    this.patientLookupStatus = 'found';
                } else {
                    this.form.get('patientName')!.enable();
                    this.patientLookupStatus = 'new';
                }
            }
        });
    }

    submit(): void {
        if (this.form.invalid) { this.form.markAllAsTouched(); return; }
        this.loading = true;

        const raw = this.form.getRawValue();
        const scheduledDate = (raw.scheduledDate as Date).toISOString().split('T')[0];

        this.appointmentService.createAppointment(this.clinicId, {
            patientPhone: raw.patientPhone!,
            patientName: raw.patientName!,
            scheduledDate,
            scheduledTime: raw.scheduledTime!,
        }).subscribe({
            next: () => {
                this.loading = false;
                this.snackBar.open('Appointment created', 'Close', { duration: 3000, panelClass: 'success-snack' });
                this.router.navigate(['/receptionist/appointments']);
            },
            error: (err) => {
                this.loading = false;
                const msg = err?.error?.message ?? 'Failed to create appointment';
                this.snackBar.open(msg, 'Close', { duration: 4000, panelClass: 'error-snack' });
            }
        });
    }
}