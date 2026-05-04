import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MonthlySummary } from '../models/summary.model';

@Injectable({ providedIn: 'root' })
export class SummaryService {
    private http = inject(HttpClient);

    getSummaries(clinicId: string): Observable<MonthlySummary[]> {
        return this.http.get<MonthlySummary[]>(
            `${environment.apiUrl}/clinics/${clinicId}/summaries`
        );
    }

    getSummary(clinicId: string, year: number, month: number): Observable<MonthlySummary> {
        return this.http.get<MonthlySummary>(
            `${environment.apiUrl}/clinics/${clinicId}/summaries/${year}/${month}`
        );
    }
}