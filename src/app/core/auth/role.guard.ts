import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (!authService.isLoggedIn()) {
        return router.createUrlTree(['/login']);
    }

    const requiredRole = route.data['role'] as string;
    const userRole = authService.getRole();

    if (userRole === requiredRole) {
        return true;
    }

    return router.createUrlTree(['/login']);
};