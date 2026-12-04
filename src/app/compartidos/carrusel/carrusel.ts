import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Icon, IconName } from '../icon';


@Component({
  selector: 'app-carrusel',
  imports: [Icon],
  templateUrl: './carrusel.html',
  styleUrl: './carrusel.css',
})
export class Carrusel {
  protected readonly slides: { icon: IconName; tone: string; title: string; text: string }[] = [
    { icon: 'layers', tone: 'bg-ct-100 text-ct-500', title: 'Visibilidad de principio a fin', text: 'Directivos y equipos ven el mismo estado de cada épica, sin reuniones solo para pedir avances.' },
    { icon: 'file', tone: 'bg-sage-100 text-sage-700', title: 'Evidencia lista para auditar', text: 'Cada decisión, cambio y documento queda registrado con su fecha y responsable.' },
    { icon: 'chart', tone: 'bg-ct-100 text-ct-500', title: 'Reportes sin esfuerzo', text: 'Tiempo invertido, tareas atrasadas y avance por épica, listos para compartir con un clic.' },
    { icon: 'users', tone: 'bg-sage-100 text-sage-700', title: 'Equipos alineados', text: 'Asigna responsables, comenta en cada tarea y evita que el trabajo se pierda entre chats.' },
  ];
  protected readonly index = signal(0);
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    this.restart();
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));
  }

  protected go(i: number) {
    const n = this.slides.length;
    this.index.set((i + n) % n);
    this.restart();
  }

  private restart() {
    clearInterval(this.timer);
    this.timer = setInterval(() => this.index.update((i) => (i + 1) % this.slides.length), 5000);
  }
}
