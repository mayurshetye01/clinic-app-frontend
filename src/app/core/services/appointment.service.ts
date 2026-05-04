import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
    AppointmentResponse,
    CreateAppointmentRequest,
    UpdateAppointmentStatusRequest,
    RescheduleAppointmentRequest
} from '../models/appointment.model';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
    private http = inject(HttpClient);

    getAppointments(clinicId: string, date: string): Observable<AppointmentResponse[]> {
        return this.http.get<AppointmentResponse[]>(
            `${environment.apiUrl}/clinics/${clinicId}/appointments?date=${date}`
        );
    }

    createAppointment(clinicId: string, request: CreateAppointmentRequest): Observable<AppointmentResponse> {
        return this.http.post<AppointmentResponse>(
            `${environment.apiUrl}/clinics/${clinicId}/appointments`, request
        );
    }

    updateStatus(clinicId: string, appointmentId: string, request: UpdateAppointmentStatusRequest): Observable<AppointmentResponse> {
        return this.http.patch<AppointmentResponse>(
            `${environment.apiUrl}/clinics/${clinicId}/appointments/${appointmentId}/status`, request
        );
    }

    reschedule(clinicId: string, appointmentId: string, request: RescheduleAppointmentRequest): Observable<AppointmentResponse> {
        return this.http.post<AppointmentResponse>(
            `${environment.apiUrl}/clinics/${clinicId}/appointments/${appointmentId}/reschedule`, request
        );
    }

    cancel(clinicId: string, appointmentId: string): Observable<void> {
        return this.http.delete<void>(
            `${environment.apiUrl}/clinics/${clinicId}/appointments/${appointmentId}`
        );
    }
}