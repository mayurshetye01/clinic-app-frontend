import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ClinicSummary, CreateClinicRequest } from '../models/clinic.model';

@Injectable({ providedIn: 'root' })
export class AdminService {
    private http = inject(HttpClient);

    listClinics(): Observable<ClinicSummary[]> {
        return this.http.get<ClinicSummary[]>(`${environment.apiUrl}/admin/clinics`);
    }

    createClinic(request: CreateClinicRequest): Observable<ClinicSummary> {
        return this.http.post<ClinicSummary>(`${environment.apiUrl}/admin/clinics`, request);
    }

    deactivateClinic(clinicId: string): Observable<ClinicSummary> {
        return this.http.patch<ClinicSummary>(
            `${environment.apiUrl}/admin/clinics/${clinicId}/deactivate`, {}
        );
    }

    activateClinic(clinicId: string): Observable<ClinicSummary> {
        return this.http.patch<ClinicSummary>(
            `${environment.apiUrl}/admin/clinics/${clinicId}/activate`, {}
        );
    }
}