import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog } from '@angular/material/dialog';
import { DatePipe } from '@angular/common';
import { AdminService } from '../../../core/services/admin.service';
import { ClinicSummary } from '../../../core/models/clinic.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';

@Component({
    selector: 'app-clinic-list',
    standalone: true,
    imports: [
        RouterLink,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        DatePipe,
    ],
    templateUrl: './clinic-list.component.html',
    styleUrls: ['./clinic-list.component.scss']
})
export class ClinicListComponent implements OnInit {
    private adminService = inject(AdminService);
    private snackBar = inject(MatSnackBar);
    private dialog = inject(MatDialog);

    clinics: ClinicSummary[] = [];
    loading = true;

    ngOnInit(): void {
        this.loadClinics();
    }

    loadClinics(): void {
        this.loading = true;
        this.adminService.listClinics().subscribe({
            next: (data) => { this.clinics = data; this.loading = false; },
            error: () => { this.loading = false; }
        });
    }

    toggleActive(clinic: ClinicSummary): void {
        const action = clinic.active ? 'deactivate' : 'activate';
        const ref = this.dialog.open(ConfirmDialogComponent, {
            data: {
                title: `${clinic.active ? 'Deactivate' : 'Activate'} Clinic`,
                message: `Are you sure you want to ${action} ${clinic.name}?`,
                confirmLabel: clinic.active ? 'Deactivate' : 'Activate'
            }
        });

        ref.afterClosed().subscribe(confirmed => {
            if (!confirmed) return;
            const call = clinic.active
                ? this.adminService.deactivateClinic(clinic.clinicId)
                : this.adminService.activateClinic(clinic.clinicId);

            call.subscribe({
                next: (updated) => {
                    const idx = this.clinics.findIndex(c => c.clinicId === updated.clinicId);
                    if (idx !== -1) this.clinics[idx] = updated;
                    this.snackBar.open(`Clinic ${action}d successfully`, 'Close', { duration: 3000, panelClass: 'success-snack' });
                },
                error: () => {
                    this.snackBar.open(`Failed to ${action} clinic`, 'Close', { duration: 3000, panelClass: 'error-snack' });
                }
            });
        });
    }
}