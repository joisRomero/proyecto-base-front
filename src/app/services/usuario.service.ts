import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment.prod';
import { Observable } from 'rxjs';
import { PagedResponse } from '../interfaces/pagedResponse';
import { ResponseApi } from '../interfaces/response-api';
import { ObtenerTodoUsuarioRequest, ObtenerTodoUsuarioResponse } from '../interfaces/usuario';

@Injectable({
  providedIn: 'root',
})
export class UsuarioService {
  private url: string = '';

  constructor(private http: HttpClient) {
    this.url = `${environment.apiUrl}/usuario`;
  }

  public obtenerTodo(params: ObtenerTodoUsuarioRequest): Observable<PagedResponse<ObtenerTodoUsuarioResponse[]>> {
    return this.http.get<PagedResponse<ObtenerTodoUsuarioResponse[]>>(
      `${this.url}/obtenerTodo`,
      { params: params as {} }
    );
  }

  // public obtenerPorId(params: ObtenerPorIdUsuarioRequest): Observable<ResponseApi<ObtenerPorIdUsuarioResponse>> {
  //   return this.http.get<Response<ObtenerPorIdUsuarioResponse>>(
  //     `${this.url}/ObtenerPorId`,
  //     { params: params as {} }
  //   );
  // }

  // public crear(params: CrearUsuarioRequest): Observable<Response<number>> {
  //   return this.http.post<Response<number>>(
  //     `${this.url}/crear`,
  //     params 
  //   )
  // }

  // public actualizar(params: ActualizarUsuarioRequest): Observable<Response<number>> {
  //   return this.http.put<Response<number>>(
  //     `${this.url}/actualizar`,
  //     params 
  //   )
  // }

  // public eliminar(params: EliminarUsuarioRequest): Observable<Response<number>> {
  //   return this.http.delete<Response<number>>(
  //     `${this.url}/eliminar`,
  //     { params: params as {} }
  //   )
  // }
}
