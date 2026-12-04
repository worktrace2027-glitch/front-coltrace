import { Component } from '@angular/core';
import { CountUp } from '../count-up';

@Component({
  selector: 'app-informativo',
  imports: [CountUp],
  templateUrl: './informativo.html',
  styleUrl: './informativo.css',
})
export class Informativo {
  protected readonly items = [
    { to: 1200, suffix: '+', label: 'Equipos organizados' },
    { to: 48000, suffix: '', label: 'Tareas completadas' },
    { to: 9500, suffix: '', label: 'Documentos versionados' },
    { to: 98, suffix: ' %', label: 'Entregas a tiempo' },
  ];
}
