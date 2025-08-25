import { Routes } from '@angular/router';
import { authGuard } from './guards/authGuard.guard';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./components/public/public.routes').then((m) => m.publicRoutes),
  },
  {
    path: '',
    loadChildren: () => import('./components/private/private.routes').then((m) => m.privateRoutes),
    canMatch: [authGuard]
  },
  {
    path: '**', 
    redirectTo: 'login', 
  }
];
