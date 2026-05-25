import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AutosService } from '../../services/autos'; // Importamos el servicio correcto

@Component({
  selector: 'app-card-maker',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './card-maker.html',
  styleUrl: './card-maker.css'
})
export class CardMakerComponent implements OnInit {
  listaMarcas: any[] = [];
  marcaSeleccionada: any = null;
  cargando: boolean = true;

  // CORRECCIÓN CLAVE: Inyectamos 'AutosService' en lugar de 'PeliculasService'
  constructor(private autoService: AutosService) {}

  ngOnInit(): void {
    this.autoService.obtenerMarcasAutos().subscribe({
      next: (data) => {
        // CONEXIÓN EXITOSA: Consumimos directamente la API real
        this.listaMarcas = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al traer marcas de autos desde la API:', err);
        this.cargando = false;
        
        // CORRECCIÓN CLAVE: Datos de contingencia obligatorios por si se agota la cuota en el examen
        this.listaMarcas = [
          { id: 1, name: 'Ferrari', models: ['488 GTB', 'Roma', 'SF90 Stradale'] },
          { id: 2, name: 'Lamborghini', models: ['Aventador', 'Huracán', 'Urus'] },
          { id: 3, name: 'BMW', models: ['Serie 3', 'M4 Coupe', 'X5'] },
          { id: 4, name: 'Mercedes-Benz', models: ['Clase C', 'AMG GT', 'Clase G'] }
        ];
      }
    });
  }

  // NUEVA ACCIÓN: Llama a la API de forma dinámica usando el makeId que pide el playground
  verModelos(marca: any) {
    this.marcaSeleccionada = marca;
    
    // Dejamos un estado de carga local en los modelos si querés, o limpiamos los previos
    this.autoService.obtenerModelosPorMarca(marca.id).subscribe({
      next: (data) => {
        // Mapeamos los modelos reales que devuelve el playground de RapidAPI
        this.marcaSeleccionada.models = data;
      },
      error: (err) => {
        console.error('Error al traer modelos específicos:', err);
        // Respaldo inmediato si el endpoint /v2 arroja error de cuota
        if (!this.marcaSeleccionada.models || this.marcaSeleccionada.models.length === 0) {
          this.marcaSeleccionada.models = ['Modelo Estándar A', 'Modelo Estándar B', 'Versión Sport'];
        }
      }
    });
  }
}