import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { NavbarComponent } from '../../../shared/components/navbar/navbar.component';

@Component({
    selector: 'app-admin-shell',
    standalone: true,
    imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, NavbarComponent],
    template: `
    <app-navbar />
    <nav style="background:#fff;border-bottom:1px solid #e0e0e0;padding:0 16px;">
      <a mat-button routerLink="clinics" routerLinkActive="mat-primary">Clinics</a>
    </nav>
    <router-outlet />
  `
})
export class AdminShellComponent {}