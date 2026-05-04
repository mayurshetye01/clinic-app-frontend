import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { PatientResponse, PatientDetailResponse } from '../models/patient.model';

@Injectable({ providedIn: 'root' })
export class PatientService {
    private http = inject(HttpClient);

    searchPatients(clinicId: string, search: string): Observable<PatientResponse[]> {
        return this.http.get<PatientResponse[]>(
            `${environment.apiUrl}/clinics/${clinicId}/patients?search=${encodeURIComponent(search)}`
        );
    }

    getPatientDetail(clinicId: string, patientId: string): Observable<PatientDetailResponse> {
        return this.http.get<PatientDetailResponse>(
            `${environment.apiUrl}/clinics/${clinicId}/patients/${patientId}`
        );
    }
}