import { Routes } from '@angular/router';
import { authGuard } from './core/auth/auth.guard';
import { roleGuard } from './core/auth/role.guard';
import { LoginComponent } from './features/auth/login/login.component';
import { AdminShellComponent } from './features/admin/admin-shell/admin-shell.component';
import { ClinicListComponent } from './features/admin/clinic-list/clinic-list.component';
import { ClinicCreateComponent } from './features/admin/clinic-create/clinic-create.component';
import { DoctorShellComponent } from './features/doctor/doctor-shell/doctor-shell.component';
import { DoctorQueueComponent } from './features/doctor/doctor-queue/doctor-queue.component';
import { DoctorAppointmentsComponent } from './features/doctor/doctor-appointments/doctor-appointments.component';
import { DoctorSummariesComponent } from './features/doctor/doctor-summaries/doctor-summaries.component';
import { ReceptionistShellComponent } from './features/receptionist/receptionist-shell/receptionist-shell.component';
import { QueueManagerComponent } from './features/receptionist/queue-manager/queue-manager.component';
import { AppointmentManagerComponent } from './features/receptionist/appointment-manager/appointment-manager.component';
import { AppointmentCreateComponent } from './features/receptionist/appointment-create/appointment-create.component';
import { PatientSearchComponent } from './features/receptionist/patient-search/patient-search.component';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    {
        path: 'admin',
        component: AdminShellComponent,
        canActivate: [authGuard, roleGuard],
        data: { role: 'SUPER_ADMIN' },
        children: [
            { path: '', redirectTo: 'clinics', pathMatch: 'full' },
            { path: 'clinics', component: ClinicListComponent },
            { path: 'clinics/new', component: ClinicCreateComponent },
        ]
    },
    {
        path: 'doctor',
        component: DoctorShellComponent,
        canActivate: [authGuard, roleGuard],
        data: { role: 'DOCTOR' },
        children: [
            { path: '', redirectTo: 'queue', pathMatch: 'full' },
            { path: 'queue', component: DoctorQueueComponent },
            { path: 'appointments', component: DoctorAppointmentsComponent },
            { path: 'summaries', component: DoctorSummariesComponent },
        ]
    },
    {
        path: 'receptionist',
        component: ReceptionistShellComponent,
        canActivate: [authGuard, roleGuard],
        data: { role: 'RECEPTIONIST' },
        children: [
            { path: '', redirectTo: 'queue', pathMatch: 'full' },
            { path: 'queue', component: QueueManagerComponent },
            { path: 'appointments', component: AppointmentManagerComponent },
            { path: 'appointments/new', component: AppointmentCreateComponent },
            { path: 'patients', component: PatientSearchComponent },
        ]
    },
    { path: '**', redirectTo: 'login' }
];