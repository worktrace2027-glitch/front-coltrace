import { Injectable } from '@angular/core';
import { AbstractControl } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class ServicioValidacionCampo {
  /**
   * Devuelve el mensaje del primer error del campo, o '' si no hay que mostrar nada.
   * @param control  el campo del formulario
   * @param etiqueta nombre con su artículo: 'El NIT', 'La contraseña'
   */
  error(control: AbstractControl | null, etiqueta: string): string {
    if (!control || !control.touched || !control.errors) {
      return '';
    }

    const femenino = /^la\s/i.test(etiqueta);
    const obligatorio = femenino ? 'obligatoria' : 'obligatorio';
    const errores = control.errors;

    if (errores['required']) return `${etiqueta} es ${obligatorio}.`;
    if (errores['email']) return `${etiqueta} no tiene un formato válido.`;
    if (errores['pattern']) return `${etiqueta} no tiene un formato válido.`;

    if (errores['minlength']) {
      return `${etiqueta} debe tener al menos ${errores['minlength'].requiredLength} caracteres.`;
    }
    if (errores['maxlength']) {
      return `${etiqueta} no puede superar los ${errores['maxlength'].requiredLength} caracteres.`;
    }

    if (errores['min']) return `${etiqueta} no puede ser menor que ${errores['min'].min}.`;
    if (errores['max']) return `${etiqueta} no puede ser mayor que ${errores['max'].max}.`;

    return `${etiqueta} no es válido.`;
  }
}
