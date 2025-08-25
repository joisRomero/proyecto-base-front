import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AccountService } from '../services/accountService.service';


@Injectable({
  providedIn: 'root'
})
export class menuGuard implements CanActivate {

  constructor(private accountService: AccountService, private router: Router) {}

  async canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Promise<boolean | UrlTree> {

    const userMenus =  await this.accountService.getMenu(); 
    const routeUrl = route.url[0]?.path; 

    if (!userMenus) {
      this.accountService.logout();
      return false;
    }
    // Verifica si la ruta existe en los menús del usuario
    const hasAccess = userMenus.some(menu => {
      if (menu.url === routeUrl) {
        return true;
      }

      if (menu.subMenus && menu.subMenus.length > 0) {
        return menu.subMenus.some(subMenu => subMenu.url === routeUrl);
      }
      return false;
    });
    
    // Si el usuario tiene acceso, permite la navegación
    if (hasAccess) {
      return true;
    } else {
      // Si no tiene acceso, redirige a una página de inicio 
      this.router.navigate(['/inicio']);
      return false;
    }
  }
}