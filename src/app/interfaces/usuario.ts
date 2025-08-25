export interface ObtenerTodoUsuarioRequest {
  pageNumber: number;
  pageSize: number;
  busqueda: string | null;
}

export interface ObtenerTodoUsuarioResponse {
  id: number;
  nombre: string | null;
  apellido: string | null;
  email: string | null;
  userName: string | null;
  password: string | null;
  estado: string | null;
  fechaCreacion: Date;
}

export interface CrearUsuarioRequest {
  nombre: string | null;
}

export interface ActualizarUsuarioRequest {
  id: number | null;
  nombre: string | null;
}

export interface ObtenerPorIdUsuarioRequest {
  id: number | null;
}

export interface ObtenerPorIdUsuarioResponse {
  id: number;
  nombre: string | null;
}

export interface EliminarUsuarioRequest {
  id: number | null;
}