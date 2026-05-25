import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent {
  // Evento de salida para avisar el cambio de componente al app.component.ts
  @Output() onSeleccionarSeccion = new EventEmitter<string>();

  seleccionar(seccion: string, event: Event): void {
    event.preventDefault(); // Evitamos que la URL recargue con el '#'
    this.onSeleccionarSeccion.emit(seccion);
  }
}
