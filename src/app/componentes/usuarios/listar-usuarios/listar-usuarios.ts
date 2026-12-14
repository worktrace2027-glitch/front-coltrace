import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HlmAccordionImports } from '@spartan-ng/helm/accordion';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzDropDownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzTableModule } from 'ng-zorro-antd/table';
import { HlmDropdownMenuImports } from '@spartan-ng/helm/dropdown-menu';
import { HlmMenubarImports } from '@spartan-ng/helm/menubar';
import { NgIcon, provideIcons   } from '@ng-icons/core';
import { RouterLink } from '@angular/router';


interface Usuario {
  id: number;
  nombre: string;
  rol: string;
  estado: string;
}

@Component({
  selector: 'app-listar-usuarios',
  imports: [FormsModule, NzTableModule, NzDropDownModule, NzInputModule, NzButtonModule, NzIconModule, HlmAccordionImports,
    HlmMenubarImports, HlmDropdownMenuImports, NgIcon, RouterLink
  ],
  templateUrl: './listar-usuarios.html',
})
export class ListarUsuarios {
  filasPorPagina = 20;
  scroll = { y: '400px' };
  protected readonly usuarios: Usuario[] = [
    { id: 1, nombre: 'Ana Gómez', rol: 'Administrador', estado: 'Activo' },
    { id: 2, nombre: 'Carlos Ruiz', rol: 'Desarrollador', estado: 'Activo' },
    { id: 3, nombre: 'Laura Pérez', rol: 'Analista', estado: 'Inactivo' },
    { id: 4, nombre: 'Mateo Díaz', rol: 'Desarrollador', estado: 'Inactivo' },
    { id: 5, nombre: 'Ana Gómez', rol: 'Administrador', estado: 'Activo' },
    { id: 6, nombre: 'Carlos Ruiz', rol: 'Desarrollador', estado: 'Activo' },
    { id: 7, nombre: 'Laura Pérez', rol: 'Analista', estado: 'Inactivo' },
    { id: 8, nombre: 'Mateo Díaz', rol: 'Desarrollador', estado: 'Inactivo' },
    { id: 9, nombre: 'Ana Gómez', rol: 'Administrador', estado: 'Activo' },
    { id: 10, nombre: 'Carlos Ruiz', rol: 'Desarrollador', estado: 'Activo' },
    { id: 11, nombre: 'Laura Pérez', rol: 'Analista', estado: 'Inactivo' },
    { id: 12, nombre: 'Mateo Díaz', rol: 'Desarrollador', estado: 'Inactivo' },
    { id: 13, nombre: 'Ana Gómez', rol: 'Administrador', estado: 'Activo' },
    { id: 24, nombre: 'Carlos Ruiz', rol: 'Desarrollador', estado: 'Activo' },
    { id: 15, nombre: 'Laura Pérez', rol: 'Analista', estado: 'Inactivo' },
    { id: 16, nombre: 'Mateo Díaz', rol: 'Desarrollador', estado: 'Inactivo' },
    { id: 17, nombre: 'Ana Gómez', rol: 'Administrador', estado: 'Activo' },
    { id: 18, nombre: 'Carlos Ruiz', rol: 'Desarrollador', estado: 'Activo' },
    { id: 19, nombre: 'Laura Pérez', rol: 'Analista', estado: 'Inactivo' },
    { id: 20, nombre: 'Mateo loco', rol: 'Desarrollador', estado: 'Inactivo' },
  ];

  protected readonly filtrosRol = [
    { text: 'Administrador', value: 'Administrador' },
    { text: 'Desarrollador', value: 'Desarrollador' },
    { text: 'Analista', value: 'Analista' },
  ];

  protected readonly filtrosEstado = [
    { text: 'Activo', value: 'Activo' },
    { text: 'Inactivo', value: 'Inactivo' },
  ];

  protected readonly ordenarNombre = (a: Usuario, b: Usuario) => a.nombre.localeCompare(b.nombre);
  protected readonly filtrarRol = (roles: string[], u: Usuario) => roles.includes(u.rol);
  protected readonly filtrarEstado = (estados: string[], u: Usuario) => estados.includes(u.estado);

  // Filtro de búsqueda por nombre
  protected valorBusqueda = '';
  protected menuVisible = false;
  protected usuariosFiltrados: Usuario[] = [...this.usuarios];

  protected buscar() {
    const texto = this.valorBusqueda.trim().toLowerCase();
    this.usuariosFiltrados = this.usuarios.filter((u) => u.nombre.toLowerCase().includes(texto));
    this.menuVisible = false;
  }

  protected limpiar() {
    this.valorBusqueda = '';
    this.buscar();
  }

  eliminar(){
    alert('Eliminar')
  }

}