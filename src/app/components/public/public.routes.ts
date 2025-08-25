import { Routes } from "@angular/router";
import { Login } from "./login/login";
import { guestGuard } from "../../guards/guestGuard.guard";

export const publicRoutes: Routes = [
    {
        path: 'login',
        component: Login,
        title: 'Iniciar sesión',
        canMatch: [guestGuard]
    },
    {
        path: '',
        redirectTo: '/login',
        pathMatch: 'full'
    }
]