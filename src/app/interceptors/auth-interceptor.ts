import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { ServicioSesion } from '../servicios/servicio-sesion';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const Ssesion = inject(ServicioSesion)
  const token = Ssesion.token
  const empresaId = Ssesion.empresaId

  if (token && empresaId) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
        'X-Tenant': String(empresaId),
      },
    });
  }

  return next(req);
};