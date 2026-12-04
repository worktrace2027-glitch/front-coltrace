import { Component, signal } from '@angular/core';
import { Icon } from '../icon';

@Component({
  selector: 'app-horizontal',
  imports: [Icon],
  templateUrl: './horizontal.html',
  styleUrl: './horizontal.css',
  host: { class: 'block', '(window:scroll)': 'onScroll()' },
})
export class Horizontal {
  protected readonly links = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Funciones', href: '#funciones' },
    { label: 'Cómo funciona', href: '#proceso' },
    { label: 'Documentos', href: '#documentos' },
    { label: 'Novedades', href: '#novedades' },
  ];
  protected readonly open = signal(false);
  protected readonly scrolled = signal(false);

  protected onScroll() {
    this.scrolled.set(window.scrollY > 8);
  }
}
