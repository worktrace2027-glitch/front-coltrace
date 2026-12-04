import { Component, afterNextRender, signal } from '@angular/core';

interface Nodo { texto: string; x: number; y: number; yTexto: number; retraso: number; }
const ESTADOS = ['Por hacer', 'En curso', 'Hecho'] as const;

@Component({
  selector: 'app-pasos',
  imports: [],
  templateUrl: './pasos.html',
  styleUrl: './pasos.css',
})
export class Pasos {
 readonly ruta =
  'M40 130 C95 130 122 60 177 60 S258 130 313 130 S395 60 450 60 ' +
  'S532 130 587 130 S668 60 723 60 S805 100 860 100';

  readonly nodos: Nodo[] = [
    { texto: 'Idea',    x: 40,  y: 130, yTexto: 170, retraso: 0.3 },
    { texto: 'Épica',   x: 177, y: 60,  yTexto: 34,  retraso: 0.7 },
    { texto: 'Tarea',   x: 313, y: 130, yTexto: 170, retraso: 1.1 },
    { texto: 'Tiempo',  x: 450, y: 60,  yTexto: 34,  retraso: 1.5 },
    { texto: 'Pruebas', x: 587, y: 130, yTexto: 170, retraso: 1.9 },
    { texto: 'Calidad', x: 723, y: 60,  yTexto: 34,  retraso: 2.3 },
    { texto: 'Entrega', x: 860, y: 100, yTexto: 140, retraso: 2.7 },
  ];

  /** Punto que recorre el hilo; se desactiva si se prefiere reducir el movimiento */
  readonly punto = signal(true);

  constructor() {
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) this.punto.set(false);
    });
  }
}
