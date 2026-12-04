import { Component } from '@angular/core';
import { Icon } from '../icon';

@Component({
  selector: 'app-seguimiento',
  imports: [Icon],
  templateUrl: './seguimiento.html',
  styleUrl: './seguimiento.css',
})
export class Seguimiento {
  protected readonly bullets = [
    'Historial de versiones con fecha y autor.',
    'Comentarios y aprobaciones dentro de cada documento.',
    'Búsqueda por épica, tarea, responsable o etiqueta.',
  ];
  protected readonly docs = [
    { name: 'Requisitos_v3.pdf', meta: 'Épica Portal de clientes · actualizado hoy', status: 'Aprobado', tone: 'bg-sage-100 text-sage-700' },
    { name: 'Acta_reunión_14-nov.docx', meta: 'Tarea Conectar con la API · hace 3 días', status: 'En revisión', tone: 'bg-ct-100 text-ct-600' },
    { name: 'Plan_de_pruebas.xlsx', meta: 'Épica App móvil · hace 1 semana', status: 'Borrador', tone: 'bg-ct-50 text-ct-500' },
  ];
}
