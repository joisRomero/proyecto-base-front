import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.prod';
import { Observable } from 'rxjs';
import { PagedResponse } from '../interfaces/pagedResponse';
import { ResponseApi } from '../interfaces/response-api';
import {
  ActualizarClienteRequest,
  CrearClienteRequest,
  EliminarClienteRequest,
  ObtenerPorIdClienteRequest,
  ObtenerPorIdClienteResponse,
  ObtenerTodoClienteRequest,
  ObtenerTodoClienteResponse,
} from '../interfaces/cliente';

@Injectable({
  providedIn: 'root',
})
export class ClienteService {
  private url: string = '';

  constructor(private http: HttpClient) {
    this.url = `${environment.apiUrl}/cliente`;
  }

  public obtenerTodo(
    params: ObtenerTodoClienteRequest
  ): Observable<PagedResponse<ObtenerTodoClienteResponse[]>> {
    return this.http.get<PagedResponse<ObtenerTodoClienteResponse[]>>(`${this.url}/obtenerTodo`, {
      params: params as {},
    });
  }

  public obtenerPorId(
    params: ObtenerPorIdClienteRequest
  ): Observable<ResponseApi<ObtenerPorIdClienteResponse>> {
    return this.http.get<ResponseApi<ObtenerPorIdClienteResponse>>(`${this.url}/ObtenerPorId`, {
      params: params as {},
    });
  }

  public crear(params: CrearClienteRequest): Observable<ResponseApi<number>> {
    return this.http.post<ResponseApi<number>>(`${this.url}/crear`, params);
  }

  public actualizar(params: ActualizarClienteRequest): Observable<ResponseApi<number>> {
    return this.http.put<ResponseApi<number>>(`${this.url}/actualizar`, params);
  }

  public eliminar(params: EliminarClienteRequest): Observable<ResponseApi<number>> {
    return this.http.delete<ResponseApi<number>>(`${this.url}/eliminar`, { params: params as {} });
  }
}
