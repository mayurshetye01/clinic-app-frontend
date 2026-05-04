export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    role: 'SUPER_ADMIN' | 'DOCTOR' | 'RECEPTIONIST';
    name: string;
    clinicId: string | null;
    clinicName: string | null;
}

export interface DecodedToken {
    sub: string;
    role: string;
    clinicId: string;
    name: string;
    exp: number;
    iat: number;
}