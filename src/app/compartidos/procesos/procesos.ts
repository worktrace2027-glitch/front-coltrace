import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-procesos',
  imports: [],
  templateUrl: './procesos.html',
  styleUrl: './procesos.css',
  host: { class: 'block' },
})
export class Procesos {
  protected readonly steps = [
    { name: 'Idea', text: 'Toda iniciativa empieza como una idea registrada, con su motivo y su responsable.' },
    { name: 'Épica', text: 'La idea se convierte en una épica con objetivo, alcance y fecha estimada.' },
    { name: 'Tarea', text: 'La épica se divide en tareas con responsable, prioridad y estado.' },
    { name: 'Tiempo', text: 'Cada persona registra el tiempo dedicado y se compara con lo estimado.' },
    { name: 'Pruebas', text: 'Las tareas terminadas pasan por pruebas con evidencia adjunta.' },
    { name: 'Calidad', text: 'Se revisan los criterios de calidad antes de dar el trabajo por cerrado.' },
    { name: 'Entrega', text: 'Se entrega con todos los documentos y el historial completo de cambios.' },
  ];
  protected readonly selected = signal(0);
}
