import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userId = localStorage.getItem('userId');

  if (userId) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }

  router.navigate(['/login'], {
    queryParams: { returnUrl: state.url }
  });
};
