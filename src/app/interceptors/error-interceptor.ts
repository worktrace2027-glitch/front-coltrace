import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { NzMessageService } from 'ng-zorro-antd/message';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const mensajes = inject(NzMessageService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 0) {
        mensajes.error('No hay conexión con el servidor');
      } else if (error.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('empresa_id');
        mensajes.warning(error.error?.message ?? 'Sesión no válida o expirada');
        router.navigate(['/ingresar']);
      } else if (error.status === 403) {
        mensajes.error(error.error?.message ?? 'No tiene permisos para realizar esta acción');
      } else if (error.status >= 500) {
        mensajes.error('Error en el servidor, intente de nuevo más tarde');
      }

      return throwError(() => error);
    })
  );
};