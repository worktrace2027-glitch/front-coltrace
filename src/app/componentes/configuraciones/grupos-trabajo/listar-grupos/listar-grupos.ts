import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzTableModule } from 'ng-zorro-antd/table';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmMenubarImports } from '@spartan-ng/helm/menubar';
import { NgIcon, provideIcons   } from '@ng-icons/core';
import { Router, RouterLink } from '@angular/router';
import { IGrupoTrabajo } from '../../../../interfaces/IGrupoTrabajo';
import { ServicioPeticiones } from '../../../../servicios/servicio-peticiones';
import { IRespuesta } from '../../../../interfaces/IRespuesta';
import { ServicioMensajes } from '../../../../servicios/servicio-mensajes';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-listar-grupos',
  imports: [FormsModule, NzTableModule, NzDropDownModule, NzInputModule, NzButtonModule, NzIconModule, HlmAccordionImports,
    HlmMenubarImports, HlmDropdownMenuImports, NgIcon, RouterLink],
  templateUrl: './listar-grupos.html',
  styleUrl: './listar-grupos.css',
})
export class ListarGrupos implements OnInit {
  private servicioPeticion = inject(ServicioPeticiones)
  private mensaje = inject(ServicioMensajes)
  private router = inject(Router)
  grupos: IGrupoTrabajo[] = []
  grupoSeleccionado = signal<IGrupoTrabajo | null>(null);

  ngOnInit(): void {
    this.mensaje.mostrarCargando("Petición en proceso...")
    this.servicioPeticion.peticionGET<IGrupoTrabajo[]>('/grupos-trabajo/consultar')
    .pipe(finalize(() => this.mensaje.ocultarCargando()))
    .subscribe({
      next: (res)=>{        
        if(res.exito && res.data){
          this.grupos = res.data
          this.gruposFiltrados = res.data
        }else{
          this.mensaje.error("Error:", res.message)
        }
      },
      error: ()=>{
        this.mensaje.ocultarCargando();
      }
    })
  }
  filasPorPagina = 20;
  scroll = { y: '400px' };
  
  protected readonly filtrosGrupo = [
    { text: 'Administrador', value: 'Administrador' },
    { text: 'Desarrollador', value: 'Desarrollador' },
    { text: 'Analista', value: 'Analista' },
  ];

  protected readonly filtrosEstado = [
    { text: 'Activo', value: 'Activo' },
    { text: 'Inactivo', value: 'Inactivo' },
  ];

  protected readonly ordenarNombre = (a: IGrupoTrabajo, b: IGrupoTrabajo) => a.grupo.localeCompare(b.grupo);
  protected readonly filtrarGrupo = (grupos: string[], u: IGrupoTrabajo) => grupos.includes(u.grupo);
  //protected readonly filtrarEstado = (estados: string[], u: IGrupoTrabajo) => estados.includes(u.activo);
  protected readonly filtrarEstado = (estados: string[], u: IGrupoTrabajo) =>
  estados.includes(!u.activo ? 'Activo' : 'Inactivo');

  // Filtro de búsqueda por nombre
  protected valorBusqueda = '';
  protected menuVisible = false;
  protected gruposFiltrados: IGrupoTrabajo[] = [...this.grupos]; 

  protected buscar() {
    const texto = this.valorBusqueda.trim().toLowerCase();
    this.gruposFiltrados = this.grupos.filter((u) => u.grupo.toLowerCase().includes(texto));
    this.menuVisible = false;
  }

  protected limpiar() {
    this.valorBusqueda = '';
    this.buscar();
  }

  eliminar(){
    alert('Eliminar')
  }

  editar(grupo: IGrupoTrabajo){
    this.router.navigate(['/admin/grupos-trabajo/crear-editar-grupo'], 
      { state: {
        datos: grupo
      }
    })
  }

  estado(id: number, activo: boolean): void {
    const nuevoEstado = !activo;

    this.mensaje.mostrarCargando('Petición en proceso...');
    this.servicioPeticion
      .peticionPOST('/grupos-trabajo/estado', { id, activo: nuevoEstado })
      .pipe(finalize(() => this.mensaje.ocultarCargando()))
      .subscribe({
        next: (res) => {
          if (!res.exito) {
            this.mensaje.error('Error:', res.message);
            return;
          }

          const actualizar = (g: IGrupoTrabajo) =>
            g.id === id ? { ...g, activo: nuevoEstado } : g;

          this.grupos = this.grupos.map(actualizar);
          this.gruposFiltrados = this.gruposFiltrados.map(actualizar);
        },
      });
  }
}
