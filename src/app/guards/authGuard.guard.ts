import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AccountService } from '../services/accountService.service';
import { map } from 'rxjs';

export const authGuard: CanMatchFn = () => {
  const auth = inject(AccountService);
  const router = inject(Router);

  return auth.estaAutenticado().pipe(
    map((isAuth: any) => {
      if (!isAuth) {
        auth.logout();
        return false;
      }
      return true;
    })
  );
};