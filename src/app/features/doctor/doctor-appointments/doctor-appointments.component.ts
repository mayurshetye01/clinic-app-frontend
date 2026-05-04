import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../../core/services/appointment.service';
import { AuthService } from '../../../core/auth/auth.service';
import { AppointmentResponse } from '../../../core/models/appointment.model';
import { VisitStatusPipe } from '../../../shared/pipes/visit-status.pipe';

@Component({
    selector: 'app-doctor-appointments',
    standalone: true,
    imports: [
        FormsModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatDatepickerModule,
        MatFormFieldModule,
        MatInputModule,
        MatNativeDateModule,
        VisitStatusPipe,
    ],
    templateUrl: './doctor-appointments.component.html',
    styleUrls: ['./doctor-appointments.component.scss']
})
export class DoctorAppointmentsComponent implements OnInit {
    private appointmentService = inject(AppointmentService);
    private authService = inject(AuthService);

    appointments: AppointmentResponse[] = [];
    loading = true;
    selectedDate: Date = new Date();

    get clinicId(): string { return this.authService.getClinicId()!; }

    ngOnInit(): void { this.loadAppointments(); }

    loadAppointments(): void {
        this.loading = true;
        const dateStr = this.formatDate(this.selectedDate);
        this.appointmentService.getAppointments(this.clinicId, dateStr).subscribe({
            next: (data) => { this.appointments = data; this.loading = false; },
            error: () => { this.loading = false; }
        });
    }

    onDateChange(): void { this.loadAppointments(); }

    formatDate(date: Date): string {
        return date.toISOString().split('T')[0];
    }
}