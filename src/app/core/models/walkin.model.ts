export interface WalkinResponse {
    walkinId: string;
    tokenNumber: number;
    patientName: string;
    queueDate: string;
    status: 'WAITING' | 'SEEN' | 'LEFT';
}

export interface QueueResponse {
    queueDate: string;
    currentToken: number;
    totalWaiting: number;
    totalSeen: number;
    totalLeft: number;
    queue: WalkinResponse[];
}

export interface CreateWalkinRequest {
    patientName: string;
    patientPhone?: string;
}

export interface UpdateWalkinStatusRequest {
    status: string;
}