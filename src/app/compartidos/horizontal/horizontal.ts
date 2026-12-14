import { Component, signal } from '@angular/core';
import { Icon } from '../icon';
import { RouterLink } from '@angular/router';
import { NzDrawerModule, NzDrawerPlacement } from 'ng-zorro-antd/drawer';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NgIcon } from '@ng-icons/core';
import { Vertical } from '../vertical/vertical';

@Component({
  selector: 'app-horizontal',
  imports: [Icon, RouterLink, NzButtonModule, NzDrawerModule, NzIconModule, NgIcon, Vertical],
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

  readonly visible = signal(false);
  readonly placement = signal<NzDrawerPlacement>('left');

  desplegar(): void {
    this.visible.set(true);
  }

  close(): void {
    this.visible.set(false);
  }

  protected onScroll() {
    this.scrolled.set(window.scrollY > 8);
  }
}
