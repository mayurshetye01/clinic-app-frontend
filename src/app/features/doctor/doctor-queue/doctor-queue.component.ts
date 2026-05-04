import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { QueueService } from '../../../core/services/queue.service';
import { AuthService } from '../../../core/auth/auth.service';
import { QueueResponse } from '../../../core/models/walkin.model';
import { VisitStatusPipe } from '../../../shared/pipes/visit-status.pipe';

@Component({
    selector: 'app-doctor-queue',
    standalone: true,
    imports: [MatCardModule, MatProgressSpinnerModule, MatIconModule, MatBadgeModule, VisitStatusPipe],
    templateUrl: './doctor-queue.component.html',
    styleUrls: ['./doctor-queue.component.scss']
})
export class DoctorQueueComponent implements OnInit, OnDestroy {
    private queueService = inject(QueueService);
    private authService = inject(AuthService);

    queue: QueueResponse | null = null;
    loading = true;
    private intervalId: ReturnType<typeof setInterval> | null = null;

    get clinicId(): string {
        return this.authService.getClinicId()!;
    }

    ngOnInit(): void {
        this.loadQueue();
        this.intervalId = setInterval(() => this.loadQueue(), 30000);
    }

    ngOnDestroy(): void {
        if (this.intervalId) clearInterval(this.intervalId);
    }

    loadQueue(): void {
        this.queueService.getQueue(this.clinicId).subscribe({
            next: (data) => { this.queue = data; this.loading = false; },
            error: () => { this.loading = false; }
        });
    }
}