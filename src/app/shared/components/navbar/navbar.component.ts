import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
    selector: 'app-navbar',
    standalone: true,
    imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule],
    template: `
    <mat-toolbar color="primary">
      <span>{{ clinicName || 'Clinic Manager' }}</span>
      <span class="spacer"></span>
      <span style="font-size:13px; margin-right:12px;">{{ userName }}</span>
      <button mat-icon-button (click)="logout()" title="Logout">
        <mat-icon>logout</mat-icon>
      </button>
    </mat-toolbar>
  `,
    styles: [`.spacer { flex: 1 1 auto; }`]
})
export class NavbarComponent {
    private authService = inject(AuthService);

    get userName(): string {
        return this.authService.getName() ?? '';
    }

    get clinicName(): string | null {
        const decoded = this.authService.getDecodedToken();
        return decoded ? null : null;
    }

    logout(): void {
        this.authService.logout();
    }
}