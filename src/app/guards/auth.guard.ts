import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService); // Inject our security service
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    return true; // Token found, let them in!
  } else {
    // No token found, redirect to login
    router.navigate(['/login']);
    return false; // Block access to the home page
  }
};