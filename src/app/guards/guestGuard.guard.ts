import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AccountService } from '../services/accountService.service';
import { map } from 'rxjs/operators';

export const guestGuard: CanMatchFn = () => {
  const auth = inject(AccountService);
  const router = inject(Router);

  return auth.estaAutenticado().pipe(
    map((isAuth) => {
      if (isAuth) {
        router.navigate(['/inicio']); 
        return false;
      }
      return true;
    })
  );
};
