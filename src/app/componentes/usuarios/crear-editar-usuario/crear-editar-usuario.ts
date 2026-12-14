import { Component, inject } from '@angular/core';
import { ServicioValidacionCampo } from '../../../servicios/servicio-validacion-campo';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-crear-editar-usuario',
  imports: [ReactiveFormsModule],
  templateUrl: './crear-editar-usuario.html',
  styleUrl: './crear-editar-usuario.css',
})
export class CrearEditarUsuario {
  private fb = inject(FormBuilder).nonNullable;
  Svalidacion = inject(ServicioValidacionCampo)

  readonly formulario = this.fb.group({
    nit: ['00001', [Validators.required, Validators.maxLength(20)]],
    email: ['admin@prueba.com', [Validators.required, Validators.email]],
    password: ['Admin12345', [Validators.required]],
  });
  
  aceptar(){

  }
}
