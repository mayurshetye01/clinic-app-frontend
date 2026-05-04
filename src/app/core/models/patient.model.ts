export interface PatientResponse {
    patientId: string;
    name: string;
    phone: string;
    firstVisitDate: string;
    lastVisitDate: string;
}

export interface VisitSummary {
    visitId: string;
    visitDate: string;
    visitType: 'APPOINTMENT' | 'WALKIN';
    status: 'COMPLETED' | 'CANCELLED' | 'NO_SHOW' | 'LEFT';
}

export interface PatientDetailResponse {
    patientId: string;
    name: string;
    phone: string;
    firstVisitDate: string;
    lastVisitDate: string;
    visits: VisitSummary[];
}