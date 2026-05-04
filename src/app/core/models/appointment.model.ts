export interface AppointmentResponse {
    appointmentId: string;
    patientId: string;
    patientName: string;
    patientPhone: string;
    scheduledDate: string;
    scheduledTime: string;
    status: 'SCHEDULED' | 'SHOWED_UP' | 'CANCELLED' | 'RESCHEDULED';
    reminderSent: boolean;
}

export interface CreateAppointmentRequest {
    patientName: string;
    patientPhone: string;
    scheduledDate: string;
    scheduledTime: string;
}

export interface UpdateAppointmentStatusRequest {
    status: string;
}

export interface RescheduleAppointmentRequest {
    newDate: string;
    newTime: string;
}