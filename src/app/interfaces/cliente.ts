export interface ObtenerTodoClienteRequest {
  pageNumber: number;
  pageSize: number;
  busqueda: string | null;
}

export interface ObtenerTodoClienteResponse {
  id: number;
  nombres: string | null;
  telefono: string | null;
  email: string | null;
  estado: string | null;
}

export interface CrearClienteRequest {
  nombres: string | null;
  telefono: string | null;
  email: string | null;
}

export interface ActualizarClienteRequest {
  id: number;
  nombres: string | null;
  telefono: string | null;
  email: string | null;
}

export interface ObtenerPorIdClienteRequest {
  id: number | null;
}

export interface ObtenerPorIdClienteResponse {
  id: number;
  nombres: string | null;
  telefono: string | null;
  email: string | null;
  estado: string | null;
}

export interface EliminarClienteRequest {
  id: number | null;
}