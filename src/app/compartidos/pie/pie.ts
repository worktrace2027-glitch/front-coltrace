import { Component } from '@angular/core';
import { Icon } from '../icon';

@Component({
  selector: 'app-pie',
  imports: [Icon],
  templateUrl: './pie.html',
  styleUrl: './pie.css',
})
export class Pie {
  protected readonly year = new Date().getFullYear();
  protected readonly columns = [
    { title: 'Producto', links: [{ label: 'Funciones', href: '#funciones' }, { label: 'Cómo funciona', href: '#proceso' }, { label: 'Documentos', href: '#documentos' }] },
    { title: 'Empresa', links: [{ label: 'Sobre nosotros', href: '#' }, { label: 'Blog', href: '#' }, { label: 'Contacto', href: '#contacto' }] },
    { title: 'Legal', links: [{ label: 'Términos de uso', href: '#' }, { label: 'Privacidad', href: '#' }] },
  ];
}
