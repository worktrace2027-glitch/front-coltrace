import { Component } from '@angular/core';
import { Icon, IconName } from '../icon';
import { Reveal } from '../reveal';


@Component({
  selector: 'app-funciones',
  imports: [Icon, Reveal],
  templateUrl: './funciones.html',
  styleUrl: './funciones.css',
})
export class Funciones {
  protected readonly items: { icon: IconName; tone: string; title: string; text: string }[] = [
    { icon: 'check', tone: 'bg-sage-100 text-sage-700', title: 'Tareas claras', text: 'Estados, prioridades y responsables en un tablero que todos entienden.' },
    { icon: 'file', tone: 'bg-ct-100 text-ct-600', title: 'Documentos con versiones', text: 'Adjunta requisitos, actas y entregables a la tarea que los necesita y conserva cada versión.' },
    { icon: 'clock', tone: 'bg-sage-100 text-sage-700', title: 'Cronómetro integrado', text: 'Registra el tiempo dedicado a cada tarea con un clic y compáralo con lo estimado.' },
    { icon: 'shield', tone: 'bg-ct-100 text-ct-600', title: 'Historial de cambios', text: 'Consulta quién cambió un estado, una fecha o un documento, y cuándo lo hizo.' },
  ];
}
