import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-contacto',
  imports: [],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class Contacto {
  protected readonly message = signal('');

  // Demostración: solo valida el formato. Aquí se conectaría el registro real.
  protected send(value: string) {
    const email = value.trim();
    this.message.set(/^\S+@\S+\.\S+$/.test(email) ? `Listo, te escribiremos a ${email}.` : 'Escribe un correo válido para continuar.');
  }
}
