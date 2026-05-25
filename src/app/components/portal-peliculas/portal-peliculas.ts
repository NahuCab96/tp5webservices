import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PeliculasService, Pelicula } from '../../services/peliculas';

@Component({
  selector: 'app-portal-peliculas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './portal-peliculas.html',
  styleUrl: './portal-peliculas.css'       
})
export class PortalPeliculasComponent implements OnInit {
  listaPeliculas: Pelicula[] = [];

  constructor(private peliculasService: PeliculasService) {}

  ngOnInit(): void {
    this.peliculasService.obtenerTopPeliculas().subscribe({
      next: (data) => {
        this.listaPeliculas = data;
        console.log(this.listaPeliculas); 
      },
      error: (err) => {
        console.error('Error al traer las películas:', err);
      }
    });
  }
}
