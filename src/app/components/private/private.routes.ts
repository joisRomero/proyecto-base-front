import { Layout } from './layout/layout';
import { Inicio } from './view/inicio/inicio';
import { Cliente } from './view/cliente/cliente';
import { Usuario } from './view/usuario/usuario';
import { Routes } from '@angular/router';
import { menuGuard } from '../../guards/menuGuard.guard';

export const privateRoutes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
        {
        path: '',
        pathMatch: 'full',
        component: Inicio,
        canActivate: [menuGuard]
      },
      {
        path: 'inicio',
        title: 'Inicio',
        component: Inicio,
        canActivate: [menuGuard]
      },
      {
        path: 'clientes',
        title: 'Clientes',
        component: Cliente,
        canActivate: [menuGuard]
      },
      {
        path: 'usuarios',
        title: 'Usuarios',
        component: Usuario,
        canActivate: [menuGuard]
      },
    ],
  },
];
