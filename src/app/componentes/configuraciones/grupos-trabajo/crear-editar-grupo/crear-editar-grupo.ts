import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ServicioSesion } from '../../../../servicios/servicio-sesion';
import { ServicioValidacionCampo } from '../../../../servicios/servicio-validacion-campo';
import { Router, RouterLink } from '@angular/router';
import { ServicioMensajes } from '../../../../servicios/servicio-mensajes';
import { ServicioPeticiones } from '../../../../servicios/servicio-peticiones';
import { M } from '../../../../constantes';
import { ThisReceiver } from '@angular/compiler';
import { finalize, timeInterval } from 'rxjs';
import { IGrupoTrabajo } from '../../../../interfaces/IGrupoTrabajo';


@Component({
  selector: 'app-crear-editar-grupo',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './crear-editar-grupo.html',
  styleUrl: './crear-editar-grupo.css',
})
export class CrearEditarGrupo implements OnInit {
  private fb = inject(FormBuilder).nonNullable;
  private SSesion = inject(ServicioSesion)
  private id_usuario = this.SSesion.usuario()?.id
  private Smensaje = inject(ServicioMensajes)
  protected Svalidacion = inject(ServicioValidacionCampo)
  private Speticion = inject(ServicioPeticiones)
  private router = inject(Router)
  protected titulo: string = ""
  private url:string = ""
  
  readonly formulario = this.fb.group({
    id: [0],
    grupo: ['', [Validators.required]],
    id_usuario: [this.id_usuario]
  })
  
  grupo: IGrupoTrabajo[] = []

  ngOnInit(): void {
    const grupo = history.state?.datos as IGrupoTrabajo | undefined;
    if (grupo){
      this.titulo = 'Editar'
      this.url = "/grupos-trabajo/editar"
      this.formulario.patchValue({
        grupo: grupo.grupo,
        id: grupo.id
      })

    } else {
      this.titulo = 'Crear'
      this.url = "/grupos-trabajo/crear"
    }

  }
  
  aceptar(){
    this.formulario.markAllAsTouched()
    if(this.formulario.invalid){
      this.Smensaje.error(M.titulo , M.datosInconsistentes)
      return
    }
    this.Smensaje.mostrarCargando(M.peticion)
    let datos = this.formulario.value
    this.Speticion.peticionPOST(this.url, datos)
    .pipe(finalize(() => this.Smensaje.ocultarCargando()))
    .subscribe({      
      next: (res)=>{
        console.log(res)
        if(res.exito){
          this.Smensaje.exitoTemporal(M.titulo, res.message)
          .subscribe(()=>{
            this.router.navigateByUrl("/admin/grupos-trabajo/listar-grupos-trabajo")
          })
          
        } else {
          this.Smensaje.error(M.titulo , res.message)
        }
      },
      error: ()=>{
        this.Smensaje.ocultarCargando()
      }
    })
  }

}