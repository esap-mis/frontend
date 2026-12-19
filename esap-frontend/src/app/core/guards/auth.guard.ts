import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isAuthenticated()) {
    return true;
  }
  router.navigateByUrl('/login');
  return false;
};

export const authGuardMatch: CanMatchFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (auth.isAuthenticated()) {
    return true;
  }
  router.navigateByUrl('/login');
  return false;
};

export const noAuthGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isAuthenticated()) {
    return true;
  }
  router.navigateByUrl('/');
  return false;
};

export const roleGuard =
  (allowedRoles: string[]): CanActivateFn =>
  () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const user = auth.getCurrentUser();
    if (!auth.isAuthenticated() || !user) {
      router.navigateByUrl('/login');
      return false;
    }
    const hasRole = allowedRoles.some((r) => user.roles.includes(r));
    if (hasRole) {
      return true;
    }
    router.navigateByUrl('/');
    return false;
  };

export const roleGuardMatch =
  (allowedRoles: string[]): CanMatchFn =>
  () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    const user = auth.getCurrentUser();
    if (!auth.isAuthenticated() || !user) {
      router.navigateByUrl('/login');
      return false;
    }
    const hasRole = allowedRoles.some((r) => user.roles.includes(r));
    if (hasRole) {
      return true;
    }
    router.navigateByUrl('/');
    return false;
  };
