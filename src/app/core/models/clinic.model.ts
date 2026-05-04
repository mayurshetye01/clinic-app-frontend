export interface ClinicSummary {
    clinicId: string;
    name: string;
    doctorName: string;
    town: string;
    phone: string;
    active: boolean;
    createdAt: string;
}

export interface CreateClinicRequest {
    name: string;
    doctorName: string;
    address: string;
    town: string;
    phone: string;
    doctorUsername: string;
    doctorPassword: string;
    doctorPhone: string;
    receptionistName: string;
    receptionistUsername: string;
    receptionistPassword: string;
    receptionistPhone: string;
}