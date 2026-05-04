import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatListModule } from '@angular/material/list';
import { MatDividerModule } from '@angular/material/divider';
import { DatePipe } from '@angular/common';
import { debounceTime, distinctUntilChanged, Subject, switchMap } from 'rxjs';
import { PatientService } from '../../../core/services/patient.service';
import { AuthService } from '../../../core/auth/auth.service';
import { PatientResponse, PatientDetailResponse } from '../../../core/models/patient.model';
import { VisitStatusPipe } from '../../../shared/pipes/visit-status.pipe';

@Component({
    selector: 'app-patient-search',
    standalone: true,
    imports: [
        FormsModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatIconModule,
        MatProgressSpinnerModule,
        MatListModule,
        MatDividerModule,
        DatePipe,
        VisitStatusPipe,
    ],
    templateUrl: './patient-search.component.html',
    styleUrls: ['./patient-search.component.scss']
})
export class PatientSearchComponent {
    private patientService = inject(PatientService);
    private authService = inject(AuthService);

    searchTerm = '';
    results: PatientResponse[] = [];
    selectedPatient: PatientDetailResponse | null = null;
    searching = false;
    loadingDetail = false;

    private searchSubject = new Subject<string>();

    get clinicId(): string { return this.authService.getClinicId()!; }

    constructor() {
        this.searchSubject.pipe(
            debounceTime(350),
            distinctUntilChanged(),
            switchMap(term => {
                this.searching = true;
                this.selectedPatient = null;
                return this.patientService.searchPatients(this.clinicId, term);
            })
        ).subscribe({
            next: (data) => { this.results = data; this.searching = false; },
            error: () => { this.searching = false; }
        });
    }

    onSearchChange(): void {
        if (this.searchTerm.length >= 2) {
            this.searchSubject.next(this.searchTerm);
        } else {
            this.results = [];
            this.selectedPatient = null;
        }
    }

    selectPatient(patient: PatientResponse): void {
        this.loadingDetail = true;
        this.patientService.getPatientDetail(this.clinicId, patient.patientId).subscribe({
            next: (detail) => { this.selectedPatient = detail; this.loadingDetail = false; },
            error: () => { this.loadingDetail = false; }
        });
    }

    clearSelection(): void {
        this.selectedPatient = null;
    }
}