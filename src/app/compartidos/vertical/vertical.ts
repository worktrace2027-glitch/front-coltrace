import { Component, output, signal  } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';

interface ItemMenu { etiqueta: string; icono: string; ruta: string; }
interface GrupoMenu { id: string; titulo: string; icono: string; items: ItemMenu[]; }


@Component({
  selector: 'app-vertical',
  imports: [HlmAccordionImports, RouterLink],
  templateUrl: './vertical.html',
  styleUrl: './vertical.css',
})
export class Vertical {
  readonly abierto = signal<string | null>('general'); // grupo abierto al cargar
  readonly visible = signal(false)
  readonly cerrar = output<void>();

  close(): void {
    this.cerrar.emit();
  }


  // Las rutas son provisionales: ajústelas a las reales de su app.routes.ts
  readonly grupos: GrupoMenu[] = [
    {
      id: 'general', titulo: 'General', icono: 'home',
      items: [
        { etiqueta: 'Usuarios', icono: 'users', ruta: '/admin/usuarios/listar-usuarios' },
        { etiqueta: 'Grupos de trabajo', icono: 'grupos', ruta: '/admin/grupos-trabajo/listar-grupos-trabajo' },
      ],
    },
    {
      id: 'epicas', titulo: 'Épicas-Requerimientos', icono: 'epic',
      items: [
        { etiqueta: 'Listar en desarrollo', icono: 'list-desarrollo', ruta: '/admin/epicas/en-desarrollo' },
        { etiqueta: 'Listar entregados', icono: 'list-ok', ruta: '/admin/epicas/entregados' },
        { etiqueta: 'Crear Épica', icono: 'crear-epica', ruta: '/admin/epicas/crear' },
        { etiqueta: 'Mis requerimientos', icono: 'mis-epicas', ruta: '/admin/epicas/mis-requerimientos' },
      ],
    },
    {
      id: 'trazabilidad', titulo: 'Trazabilidad', icono: 'trace',
      items: [
        { etiqueta: 'Seguimiento pendientes', icono: 'seguimiento', ruta: '/admin/trazabilidad/seguimiento' },
        { etiqueta: 'Seguimiento por fechas', icono: 'seguimiento-fecha', ruta: '/admin/trazabilidad/seguimiento-fecha' },
      ],
    },
    {
      id: 'calidad', titulo: 'Calidad', icono: 'qa',
      items: [
        { etiqueta: 'Épicas aprobadas', icono: 'list-ok', ruta: '/admin/calidad/aprobadas-qa' },
        { etiqueta: 'Épicas rechazadas', icono: 'list-error', ruta: '/admin/calidad/rechazadas-qa' },
        { etiqueta: 'Épicas pendientes por aprobar', icono: 'list-pendiente', ruta: '/admin/calidad/pendientes-qa' },
      ],
    },
    {
      id: 'despliegue', titulo: 'Despliegue', icono: 'despliegue',
      items: [
        { etiqueta: 'Épicas aprobadas', icono: 'list-ok', ruta: '/admin/despliegue/aprobadas' },
        { etiqueta: 'Épicas rechazadas', icono: 'list-error', ruta: '/admin/despliegue/rechazadas' },
        { etiqueta: 'Épicas pendientes por aprobar', icono: 'list-pendiente', ruta: '/admin/despliegue/pendientes' },
      ],
    },
    {
      id: 'sistema', titulo: 'Sistema', icono: 'sistema',
      items: [
        { etiqueta: 'Reporte', icono: 'chart', ruta: '/admin/sistema/reporte' },
        { etiqueta: 'Configuraciones', icono: 'gear', ruta: '/admin/sistema/configuraciones' },
      ],
    },
  ];

   
}
