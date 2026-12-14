import { Component, inject } from '@angular/core';
import { ServicioPeticiones } from '../../../servicios/servicio-peticiones';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ServicioMensajes } from '../../../servicios/servicio-mensajes';
import { finalize } from 'rxjs';
import { ServicioValidacionCampo } from '../../../servicios/servicio-validacion-campo';
import { ServicioSesion } from '../../../servicios/servicio-sesion';
import { ISesion } from '../../../interfaces/ISesion';
import { IUsuarioSesion } from '../../../interfaces/IUsuarioSesion';
import { IRespuestaLogin } from '../../../interfaces/IRespuestaLogin';
import { stringify } from 'postcss';

@Component({
  selector: 'app-ingresar',
  imports: [ReactiveFormsModule],
  templateUrl: './ingresar.html',
  styleUrl: './ingresar.css',
})
export class Ingresar {
  private peticion = inject(ServicioPeticiones)
  private readonly router = inject(Router);
  private mensaje = inject(ServicioMensajes)
  private fb = inject(FormBuilder).nonNullable;
  protected Svalidacion = inject(ServicioValidacionCampo)
  private Ssesion = inject(ServicioSesion)

  readonly formulario = this.fb.group({
    nit: ['00001', [Validators.required, Validators.maxLength(20)]],
    email: ['admin@prueba.com', [Validators.required, Validators.email]],
    password: ['Admin12345', [Validators.required]],
  });

  aceptar(): void {
   
    if (this.formulario.invalid) {
      this.formulario.markAllAsTouched(); // muestra los errores de todos los campos
      return;
    }

    //const { nit, email, password } = this.formulario.getRawValue();
    this.mensaje.mostrarCargando('Validando credenciales...')
    let datos = this.formulario.value

    this.peticion
    .peticionPOST<IRespuestaLogin>('/auth/login', datos)
    .pipe(finalize(() => this.mensaje.ocultarCargando()))
    .subscribe({
      next: (res) => {
        this.mensaje.ocultarCargando()
       console.log(res)
        if (res.exito) {
          localStorage.setItem('token', res.data.token)
          localStorage.setItem('empresa_id', String(res.data.empresa_id))
          let usuarioSesion: IUsuarioSesion = {
            id: res.data.usuario.id,
            nombre: res.data.usuario.nombre,
            email: res.data.usuario.email,
            id_rol: res.data.usuario.id_rol,
            rol: res.data.usuario.rol?.rol
          }
          let datosSesion: ISesion = {
            token: res.data.token,
            empresaId: res.data.empresa_id,
            usuario: usuarioSesion
          }
          
          this.Ssesion.iniciar(datosSesion)
          this.mensaje.exitoTemporal("ColTrace", "Bienvenido a ColTrace.")
          this.router.navigate(['/admin'])
        } else {
          setTimeout(()=>{
            this.mensaje.error("Error", res.message)
          },200)
          
        }
      },
      error: () => {
        this.mensaje.ocultarCargando();
      },
    });
  }

  async confirmar(){
    const acepto = await this.mensaje.confirmar('¿Deshabilitar usuario?');
    if (acepto){
      alert('Ejecutado')
    }else{
      alert('No ejecutado')
    }
  }


  


}