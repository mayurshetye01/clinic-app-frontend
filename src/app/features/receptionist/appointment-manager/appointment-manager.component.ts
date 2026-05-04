import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppointmentService } from '../../../core/services/appointment.service';
import { AuthService } from '../../../core/auth/auth.service';
import { AppointmentResponse } from '../../../core/models/appointment.model';
import { VisitStatusPipe } from '../../../shared/pipes/visit-status.pipe';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { RescheduleDialogComponent } from './reschedule-dialog.component';

@Component({
    selector: 'app-appointment-manager',
    standalone: true,
    imports: [
        RouterLink,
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
    templateUrl: './appointment-manager.component.html',
    styleUrls: ['./appointment-manager.component.scss']
})
export class AppointmentManagerComponent implements OnInit {
    private appointmentService = inject(AppointmentService);
    private authService = inject(AuthService);
    private dialog = inject(MatDialog);
    private snackBar = inject(MatSnackBar);

    appointments: AppointmentResponse[] = [];
    loading = true;
    selectedDate: Date = new Date();

    get clinicId(): string { return this.authService.getClinicId()!; }

    ngOnInit(): void { this.load(); }

    load(): void {
        this.loading = true;
        const dateStr = this.formatDate(this.selectedDate);
        this.appointmentService.getAppointments(this.clinicId, dateStr).subscribe({
            next: (data) => { this.appointments = data; this.loading = false; },
            error: () => { this.loading = false; }
        });
    }

    onDateChange(): void { this.load(); }

    markShowedUp(appt: AppointmentResponse): void {
        this.appointmentService.updateStatus(this.clinicId, appt.appointmentId, { status: 'SHOWED_UP' }).subscribe({
            next: (updated) => this.replaceInList(updated),
            error: () => this.snackBar.open('Failed to update', 'Close', { duration: 3000, panelClass: 'error-snack' })
        });
    }

    openReschedule(appt: AppointmentResponse): void {
        const ref = this.dialog.open(RescheduleDialogComponent, {
            width: '360px',
            data: appt
        });
        ref.afterClosed().subscribe(result => {
            if (!result) return;
            this.appointmentService.reschedule(this.clinicId, appt.appointmentId, result).subscribe({
                next: () => {
                    this.snackBar.open('Appointment rescheduled', 'Close', { duration: 3000, panelClass: 'success-snack' });
                    this.load();
                },
                error: () => this.snackBar.open('Failed to reschedule', 'Close', { duration: 3000, panelClass: 'error-snack' })
            });
        });
    }

    cancelAppointment(appt: AppointmentResponse): void {
        const ref = this.dialog.open(ConfirmDialogComponent, {
            data: {
                title: 'Cancel Appointment',
                message: `Cancel appointment for ${appt.patientName}?`,
                confirmLabel: 'Cancel Appointment'
            }
        });
        ref.afterClosed().subscribe(confirmed => {
            if (!confirmed) return;
            this.appointmentService.cancel(this.clinicId, appt.appointmentId).subscribe({
                next: () => { this.load(); this.snackBar.open('Appointment cancelled', 'Close', { duration: 3000, panelClass: 'success-snack' }); },
                error: () => this.snackBar.open('Failed to cancel', 'Close', { duration: 3000, panelClass: 'error-snack' })
            });
        });
    }

    private replaceInList(updated: AppointmentResponse): void {
        const idx = this.appointments.findIndex(a => a.appointmentId === updated.appointmentId);
        if (idx !== -1) this.appointments[idx] = updated;
    }

    formatDate(date: Date): string {
        return date.toISOString().split('T')[0];
    }

    isActionable(appt: AppointmentResponse): boolean {
        return appt.status === 'SCHEDULED';
    }
}