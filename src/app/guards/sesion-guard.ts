import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { ServicioSesion } from '../servicios/servicio-sesion';


export const sesionGuard: CanActivateFn = () => {
  const sesion = inject(ServicioSesion);
  const router = inject(Router);

  return sesion.estaAutenticado() ? true : router.createUrlTree(['/ingresar']);
};
