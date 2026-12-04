import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmPopoverImports } from '@spartan-ng/helm/popover';
import { Horizontal } from './compartidos/horizontal/horizontal';
import { Pie } from './compartidos/pie/pie';
import { Funciones } from './compartidos/funciones/funciones';
import { Hero } from './compartidos/hero/hero';
import { Procesos } from './compartidos/procesos/procesos';
import { Informativo } from './compartidos/informativo/informativo';
import { Contacto } from './compartidos/contacto/contacto';
import { Seguimiento } from './compartidos/seguimiento/seguimiento';
import { Carrusel } from './compartidos/carrusel/carrusel';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Horizontal, Pie],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('front');
}
