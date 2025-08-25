import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AccountRequest,
  AccountResponse,
  MenuResponse,
  TokenAccount,
  Usuario,
} from '../interfaces/account';
import { ResponseApi } from '../interfaces/response-api';
import { ConstantLocalStorage } from '../constants/constantes';
import { Router } from '@angular/router';
import { LocalStorageService } from './local-storage.service';
import { LoaderService } from '../components/shared/loader/loader.service';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private url: string = '';
  private password: string = '';

  constructor(
    private http: HttpClient,
    private localStorage: LocalStorageService,
    private router: Router,
    private loaderServices: LoaderService
  ) {
    this.url = `${environment.apiUrl}/account`;

    const token = this.localStorage.get<TokenAccount>(ConstantLocalStorage.JWT_TOKEN);
    const jwt = token?.token;
    if (jwt) {
      const iiui = this.getClaim(jwt, 'iiui');
      this.password = iiui ? iiui.toString() : '';
    }

  }

  public account(params: AccountRequest): Observable<ResponseApi<AccountResponse>> {
    return this.http.post<ResponseApi<AccountResponse>>(`${this.url}/autenticacion`, params);
  }

  public estaAutenticado(): Observable<boolean> {
    const tokenAcc = this.localStorage.get<TokenAccount>(ConstantLocalStorage.JWT_TOKEN);
    const jwt = tokenAcc?.token;
    if (!jwt) {
      return of(false);
    }

    try {
      // 1. Partir el JWT y decodificar la parte del payload
      const payloadBase64 = jwt.split('.')[1];
      const payloadJson = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
      const payload = JSON.parse(payloadJson);

      // 2. Leer la fecha de expiración (exp: en segundos desde epoch)
      const exp = payload.exp;
      if (typeof exp !== 'number') {
        return of(false);
      }

      // 3. Comparar con el tiempo actual
      const nowSec = Math.floor(Date.now() / 1000);
      const valido = nowSec < exp;
      return of(valido);
    } catch (e) {
      console.error('Error validando JWT:', e);
      return of(false);
    }
  }

  public logout(): void {
    this.loaderServices.show();
    this.localStorage.clear();
    this.router.navigate(['login']);
    this.loaderServices.hide();
  }

  public getUser(): Usuario | null {
    let user = this.localStorage.get<Usuario>(ConstantLocalStorage.USUARIO_LOCAL);
    return user;
  }

  getClaim(token: string, claimKey: string): any | null {
    try {
      const payloadBase64 = token.split('.')[1];
      const payloadJson = atob(payloadBase64);
      const payload = JSON.parse(payloadJson);
      return payload[claimKey] ?? null;
    } catch (err) {
      console.error('Error decoding token:', err);
      return null;
    }
  }

  public async iniciarSesion(account: AccountResponse) {
    let usuario: Usuario = {
      email: account.email,
      rol: account.rol,
      userName: account.userName,
      nombre: account.nombre,
    };

    let tokenAccount: TokenAccount = {
      token: account.token,
      refreshToken: account.refreshToken,
    };

    this.localStorage.set<TokenAccount>(ConstantLocalStorage.JWT_TOKEN, tokenAccount);

    const iiui = this.getClaim(account.token!, 'iiui');
    this.password = iiui ? iiui.toString() : this.password;

    await this.localStorage.setEncrypt<MenuResponse[] | null>(
      ConstantLocalStorage.APP,
      account.menus,
      this.password
    );
    await this.localStorage.setEncrypt<Usuario>(
      ConstantLocalStorage.USUARIO_LOCAL,
      usuario,
      this.password
    );
  }

  public async getMenu(): Promise<MenuResponse[] | null> {
    return await this.localStorage.getDecrypt<MenuResponse[] | null>(
      ConstantLocalStorage.APP,
      this.password
    );
  }

  public async getUsuario(): Promise<Usuario | null> {
    return await this.localStorage.getDecrypt<Usuario | null>(
      ConstantLocalStorage.USUARIO_LOCAL,
      this.password
    );
  }
}
