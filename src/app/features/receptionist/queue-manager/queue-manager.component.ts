import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { QueueService } from '../../../core/services/queue.service';
import { AuthService } from '../../../core/auth/auth.service';
import { QueueResponse } from '../../../core/models/walkin.model';
import { VisitStatusPipe } from '../../../shared/pipes/visit-status.pipe';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog.component';
import { AddWalkinDialogComponent } from './add-walkin-dialog.component';

@Component({
    selector: 'app-queue-manager',
    standalone: true,
    imports: [
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        VisitStatusPipe,
    ],
    templateUrl: './queue-manager.component.html',
    styleUrls: ['./queue-manager.component.scss']
})
export class QueueManagerComponent implements OnInit {
    private queueService = inject(QueueService);
    private authService = inject(AuthService);
    private dialog = inject(MatDialog);
    private snackBar = inject(MatSnackBar);

    queue: QueueResponse | null = null;
    loading = true;
    advancing = false;

    get clinicId(): string { return this.authService.getClinicId()!; }

    ngOnInit(): void { this.loadQueue(); }

    loadQueue(): void {
        this.queueService.getQueue(this.clinicId).subscribe({
            next: (data) => { this.queue = data; this.loading = false; },
            error: () => { this.loading = false; }
        });
    }

    openAddWalkin(): void {
        const ref = this.dialog.open(AddWalkinDialogComponent, { width: '360px' });
        ref.afterClosed().subscribe(result => {
            if (result) {
                this.queueService.registerWalkin(this.clinicId, result).subscribe({
                    next: () => {
                        this.snackBar.open('Walk-in added', 'Close', { duration: 3000, panelClass: 'success-snack' });
                        this.loadQueue();
                    },
                    error: (err) => {
                        const msg = err?.error?.message ?? 'Failed to add walk-in';
                        this.snackBar.open(msg, 'Close', { duration: 3000, panelClass: 'error-snack' });
                    }
                });
            }
        });
    }

    nextPatient(): void {
        this.advancing = true;
        this.queueService.advanceQueue(this.clinicId).subscribe({
            next: (data) => { this.queue = data; this.advancing = false; },
            error: () => { this.advancing = false; }
        });
    }

    markLeft(walkinId: string, patientName: string): void {
        const ref = this.dialog.open(ConfirmDialogComponent, {
            data: {
                title: 'Mark as Left',
                message: `Mark ${patientName} as left the queue?`,
                confirmLabel: 'Mark Left'
            }
        });
        ref.afterClosed().subscribe(confirmed => {
            if (!confirmed) return;
            this.queueService.updateWalkinStatus(this.clinicId, walkinId, { status: 'LEFT' }).subscribe({
                next: () => this.loadQueue(),
                error: () => this.snackBar.open('Failed to update status', 'Close', { duration: 3000, panelClass: 'error-snack' })
            });
        });
    }
}