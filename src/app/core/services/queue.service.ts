import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import {
    QueueResponse,
    WalkinResponse,
    CreateWalkinRequest,
    UpdateWalkinStatusRequest
} from '../models/walkin.model';

@Injectable({ providedIn: 'root' })
export class QueueService {
    private http = inject(HttpClient);

    getQueue(clinicId: string): Observable<QueueResponse> {
        return this.http.get<QueueResponse>(
            `${environment.apiUrl}/clinics/${clinicId}/queue`
        );
    }

    registerWalkin(clinicId: string, request: CreateWalkinRequest): Observable<WalkinResponse> {
        return this.http.post<WalkinResponse>(
            `${environment.apiUrl}/clinics/${clinicId}/queue`, request
        );
    }

    advanceQueue(clinicId: string): Observable<QueueResponse> {
        return this.http.patch<QueueResponse>(
            `${environment.apiUrl}/clinics/${clinicId}/queue/next`, {}
        );
    }

    updateWalkinStatus(clinicId: string, walkinId: string, request: UpdateWalkinStatusRequest): Observable<WalkinResponse> {
        return this.http.patch<WalkinResponse>(
            `${environment.apiUrl}/clinics/${clinicId}/queue/${walkinId}/status`, request
        );
    }
}