import { Injectable } from '@angular/core';
import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, catchError, finalize, throwError } from 'rxjs';
import { LoaderService } from '../components/shared/loader/loader.service';
import { AlertaService } from '../utils/alerta.service';

@Injectable()
export class HttpLoaderInterceptor implements HttpInterceptor {
  constructor(
    private loaderService: LoaderService,
    private alertaService: AlertaService,
  ) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.loaderService.show();

    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        // Manejo de errores HTTP
        if (error.error?.Message) {
          this.alertaService.mostrarAlerta(error.error.Message);
        } else if (error.message) {
          this.alertaService.mostrarAlerta(error.message);
        }
        else {
          this.alertaService.mostrarAlerta('Error inesperado. Por favor, inténtalo más tarde.');
        }
        return throwError(() => error); 
      }),
      finalize(() => {
        this.loaderService.hide(); 
      })
    );
  }
}
