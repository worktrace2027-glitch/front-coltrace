import { Component } from '@angular/core';

import { Reveal } from '../reveal';

@Component({
  selector: 'app-otras-funciones',
  imports: [ Reveal ],
  templateUrl: './otras-funciones.html',
  styleUrl: './otras-funciones.css',
  host: { class: 'block' },
})
export class OtrasFunciones {
  protected readonly cards = [
    { key: 'epicas', label: 'Épica con tareas anidadas', title: 'Épicas y tareas', text: 'Organiza objetivos grandes en tareas concretas, con responsables, prioridades y fechas.' },
    { key: 'cronometro', label: 'Cronómetro', title: 'Cronómetro integrado', text: 'Mide el tiempo real de cada tarea sin salir de la plataforma ni usar otra herramienta.' },
    { key: 'tablero', label: 'Tablero con columnas', title: 'Tableros de seguimiento', text: 'Visualiza el avance por estado y detecta bloqueos antes de que afecten la entrega.' },
    { key: 'historial', label: 'Línea de tiempo de estados', title: 'Historial de estados', text: 'Cada cambio queda registrado con fecha y autor, para auditar y aprender del proceso.' },
  ];
}
