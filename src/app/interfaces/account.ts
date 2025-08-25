export interface AccountRequest {
  email: string | null;
  password: string | null;
}

export interface AccountResponse {
  userName: string | null;
  nombre: string | null;
  email: string | null;
  rol: string | null;
  isVerified: boolean | null;
  token: string | null;
  refreshToken: string | null;
  menus: MenuResponse[] | null;
}

export interface MenuResponse {
  nombre: string | null;
  icono?: string | null;
  url?: string | null;
  color: string | null;
  subMenus: MenuResponse[] | null;
}

export interface Usuario {
  userName: string | null;
  email: string | null;
  rol: string | null;
  nombre: string | null;
}

export interface TokenAccount {
  token: string | null;
  refreshToken: string | null;
}
