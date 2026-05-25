import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeliculasService } from '../../services/peliculas'; // Ajustá la ruta si cambia el nombre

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

  constructor(private autoService: PeliculasService) {}

ngOnInit(): void {
    this.autoService.obtenerMarcasAutos().subscribe({
      next: (data) => {
        // CONEXIÓN EXITOSA: Consumimos directamente la API real
        this.listaMarcas = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al traer marcas de autos desde la API:', err);
        
        // CORRECCIÓN CLAVE: Si la API da error, apagamos el spinner de carga
        this.cargando = false; 
        
        // Datos de contingencia obligatorios para que no quede la pantalla en blanco
        this.listaMarcas = [
          { id: 1, name: 'Ferrari', models: ['488 GTB', 'Roma', 'SF90 Stradale'] },
          { id: 2, name: 'Lamborghini', models: ['Aventador', 'Huracán', 'Urus'] },
          { id: 3, name: 'BMW', models: ['Serie 3', 'M4 Coupe', 'X5'] },
          { id: 4, name: 'Mercedes-Benz', models: ['Clase C', 'AMG GT', 'Clase G'] },
          { id: 5, name: 'Audi', models: ['A4', 'R8 Coupe', 'Q7'] },
          { id: 6, name: 'Ford', models: ['Mustang', 'Focus', 'Ranger'] }
        ];
      }
    });
  }

  // Función para capturar el clic y pasar los datos al modal de Bootstrap
  verModelos(marca: any) {
    this.marcaSeleccionada = marca;
  }
}
