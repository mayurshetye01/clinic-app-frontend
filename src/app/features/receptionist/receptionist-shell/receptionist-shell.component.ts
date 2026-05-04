import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';

@Component({
    selector: 'app-receptionist-shell',
    standalone: true,
    imports: [RouterOutlet, RouterLink, RouterLinkActive, MatButtonModule, NavbarComponent],
    template: `
    <app-navbar />
    <nav style="background:#fff;border-bottom:1px solid #e0e0e0;padding:0 16px;">
      <a mat-button routerLink="queue" routerLinkActive="active-link">Queue</a>
      <a mat-button routerLink="appointments" routerLinkActive="active-link">Appointments</a>
      <a mat-button routerLink="patients" routerLinkActive="active-link">Patients</a>
    </nav>
    <router-outlet />
  `,
    styles: [`.active-link { color: #303f9f; font-weight: 600; border-bottom: 2px solid #303f9f; }`]
})
export class ReceptionistShellComponent {}