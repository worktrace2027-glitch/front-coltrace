import { Component } from '@angular/core';
import { Funciones } from '../funciones/funciones';
import { Hero } from '../hero/hero';
import { Procesos } from '../procesos/procesos';
import { Seguimiento } from '../seguimiento/seguimiento';
import { Informativo } from '../informativo/informativo';
import { Carrusel } from '../carrusel/carrusel';
import { Pasos } from '../pasos/pasos';
import { OtrasFunciones } from '../otras-funciones/otras-funciones';

@Component({
  selector: 'app-inicio',
  imports: [Funciones, Hero, Procesos, Seguimiento, Informativo, Carrusel, Pasos, OtrasFunciones],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {

}
