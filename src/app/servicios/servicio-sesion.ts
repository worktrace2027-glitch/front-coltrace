import { Injectable, computed, signal } from '@angular/core';
import { ISesion } from '../interfaces/ISesion';

@Injectable({
  providedIn: 'root',
})
export class ServicioSesion {
  private readonly _sesion = signal<ISesion | null>(null);

  readonly estaAutenticado = computed(() => this._sesion() !== null);
  readonly usuario = computed(() => this._sesion()?.usuario ?? null);

  get token(): string | null {
    return this._sesion()?.token ?? null;
  }

  get empresaId(): number | null {
    return this._sesion()?.empresaId ?? null;
  }

  iniciar(sesion: ISesion): void {
    this._sesion.set(sesion);
  }

  cerrar(): void {
    this._sesion.set(null);
  }

  tieneRol(...roles: number[]): boolean {
    const rol = this._sesion()?.usuario.id_rol;
    return rol !== undefined && roles.includes(rol);
  }
}
