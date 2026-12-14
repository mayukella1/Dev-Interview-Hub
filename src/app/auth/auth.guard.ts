import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const token = localStorage.getItem('token-key');

  if (token) {
    return true;
  }

  return router.createUrlTree(['/auth/login']);
};
