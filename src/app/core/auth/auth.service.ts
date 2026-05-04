import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';
import { LoginRequest, LoginResponse, DecodedToken } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
    private http = inject(HttpClient);
    private router = inject(Router);

    private readonly TOKEN_KEY = 'clinic_token';

    login(request: LoginRequest): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, request).pipe(
            tap(response => localStorage.setItem(this.TOKEN_KEY, response.token))
        );
    }

    logout(): void {
        localStorage.removeItem(this.TOKEN_KEY);
        this.router.navigate(['/login']);
    }

    getToken(): string | null {
        return localStorage.getItem(this.TOKEN_KEY);
    }

    isLoggedIn(): boolean {
        const token = this.getToken();
        if (!token) return false;
        const decoded = this.decodeToken(token);
        if (!decoded) return false;
        return decoded.exp * 1000 > Date.now();
    }

    getDecodedToken(): DecodedToken | null {
        const token = this.getToken();
        if (!token) return null;
        return this.decodeToken(token);
    }

    getRole(): string | null {
        return this.getDecodedToken()?.role ?? null;
    }

    getClinicId(): string | null {
        const id = this.getDecodedToken()?.clinicId;
        return id && id !== '' ? id : null;
    }

    getName(): string | null {
        return this.getDecodedToken()?.name ?? null;
    }

    private decodeToken(token: string): DecodedToken | null {
        try {
            const payload = token.split('.')[1];
            return JSON.parse(atob(payload)) as DecodedToken;
        } catch {
            return null;
        }
    }
}