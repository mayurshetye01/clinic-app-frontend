import { Component, inject, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { SummaryService } from '../../../core/services/summary.service';
import { AuthService } from '../../../core/auth/auth.service';
import { MonthlySummary } from '../../../core/models/summary.model';

@Component({
    selector: 'app-doctor-summaries',
    standalone: true,
    imports: [MatCardModule, MatProgressSpinnerModule, MatIconModule],
    templateUrl: './doctor-summaries.component.html',
    styleUrls: ['./doctor-summaries.component.scss']
})
export class DoctorSummariesComponent implements OnInit {
    private summaryService = inject(SummaryService);
    private authService = inject(AuthService);

    summaries: MonthlySummary[] = [];
    loading = true;

    readonly monthNames = ['', 'January','February','March','April','May','June',
        'July','August','September','October','November','December'];

    get clinicId(): string { return this.authService.getClinicId()!; }

    ngOnInit(): void {
        this.summaryService.getSummaries(this.clinicId).subscribe({
            next: (data) => { this.summaries = data; this.loading = false; },
            error: () => { this.loading = false; }
        });
    }

    monthLabel(s: MonthlySummary): string {
        return `${this.monthNames[s.month]} ${s.year}`;
    }
}