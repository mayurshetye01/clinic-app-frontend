import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'visitStatus', standalone: true })
export class VisitStatusPipe implements PipeTransform {
    transform(value: string): string {
        const map: Record<string, string> = {
            COMPLETED: 'Completed',
            CANCELLED: 'Cancelled',
            NO_SHOW: 'No Show',
            LEFT: 'Left Early',
            WAITING: 'Waiting',
            SEEN: 'Seen',
            SCHEDULED: 'Scheduled',
            SHOWED_UP: 'Showed Up',
            RESCHEDULED: 'Rescheduled',
            APPOINTMENT: 'Appointment',
            WALKIN: 'Walk-in',
        };
        return map[value] ?? value;
    }
}