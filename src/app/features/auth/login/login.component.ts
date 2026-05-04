import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [
        ReactiveFormsModule,
        MatCardModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatProgressSpinnerModule,
    ],
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss']
})
export class LoginComponent {
    private fb = inject(FormBuilder);
    private authService = inject(AuthService);
    private router = inject(Router);
    private snackBar = inject(MatSnackBar);

    loading = false;

    form = this.fb.group({
        username: ['', Validators.required],
        password: ['', Validators.required],
    });

    submit(): void {
        if (this.form.invalid) return;
        this.loading = true;

        const { username, password } = this.form.value;
        this.authService.login({ username: username!, password: password! }).subscribe({
            next: (response) => {
                this.loading = false;
                const role = response.role;
                if (role === 'SUPER_ADMIN') this.router.navigate(['/admin/clinics']);
                else if (role === 'DOCTOR') this.router.navigate(['/doctor/queue']);
                else if (role === 'RECEPTIONIST') this.router.navigate(['/receptionist/queue']);
            },
            error: () => {
                this.loading = false;
                this.snackBar.open('Invalid username or password', 'Close', {
                    duration: 3000,
                    panelClass: 'error-snack'
                });
            }
        });
    }
}