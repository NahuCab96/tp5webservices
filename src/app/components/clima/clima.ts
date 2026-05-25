import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ClimaService } from '../../services/clima';

@Component({
  selector: 'app-clima',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './clima.html',
  styleUrl: './clima.css'
})
export class ClimaComponent {
  ciudadBuscada: string = 'San Salvador de Jujuy';
  datosClima: any | null = null;
  cargando: boolean = false;
  errorMensaje: string | null = null;

  constructor(private climaService: ClimaService) {
    // Ejecutamos una búsqueda inicial para que la pantalla no arranque vacía
    this.buscarClima();
  }

  buscarClima() {
    if (!this.ciudadBuscada.trim()) return;

    this.cargando = true;
    this.errorMensaje = null;
    this.datosClima = null;

    this.climaService.obtenerClima(this.ciudadBuscada).subscribe({
      next: (res) => {
        this.datosClima = res;
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMensaje = 'No se encontró la ciudad o se alcanzó el límite de la API. Intentá con otra (ej: "London", "Buenos Aires").';
        this.cargando = false;
      }
    });
  }
}
