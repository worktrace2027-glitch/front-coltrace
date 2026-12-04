import { Component } from '@angular/core';
import { Icon } from '../icon';

@Component({
  selector: 'app-hero',
  imports: [Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  protected readonly tasks = [
    { title: 'Diseñar pantalla de ingreso', status: 'Hecha', dot: 'bg-sage-500', color: 'text-sage-700' },
    { title: 'Conectar con la API', status: 'En curso', dot: 'bg-ct-400', color: 'text-ct-500' },
    { title: 'Pruebas de aceptación', status: 'Pendiente', dot: 'bg-ct-200', color: 'text-ct-400' },
  ];
}
