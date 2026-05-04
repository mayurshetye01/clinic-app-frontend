export interface MonthlySummary {
    month: number;
    year: number;
    totalPatients: number;
    appointmentNoshows: number;
    busiestDay: string;
    newPatients: number;
    returningPatients: number;
    whatsappSent: boolean;
}