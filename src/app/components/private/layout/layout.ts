import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { map, Observable, shareReplay } from 'rxjs';
import { AccountService } from '../../../services/accountService.service';
import { MenuResponse, Usuario } from '../../../interfaces/account';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-layout',
  imports: [
    CommonModule,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatListModule,
    AsyncPipe,
    MatExpansionModule,
    RouterModule,
    MatMenuModule,
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.scss',
})
export class Layout implements OnInit {
  public opened = true;
  private breakpointObserver = inject(BreakpointObserver);
  public usuario: Usuario | null = null;

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map((result) => result.matches),
    shareReplay()
  );

  showSubmenu: boolean = false;
  expandedMenu: string | null =  '';

  menus: MenuResponse[] = [];

  constructor(
    private accountService: AccountService
  ) {}

  async ngOnInit() {
    this.menus = await this.accountService.getMenu() || [];
    this.usuario = await this.accountService.getUsuario();
  }

  toggleSubMenu(menu: MenuResponse) {
    this.expandedMenu = this.expandedMenu === menu.nombre ? null : menu.nombre;
  }

  cerrarSesion(): void {
    this.accountService.logout();
  }
}
