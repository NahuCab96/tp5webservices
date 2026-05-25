import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PortalPeliculasComponent } from './components/portal-peliculas/portal-peliculas';
import { CardMakerComponent } from './components/card-maker/card-maker';
import { ConversorComponent } from './components/conversor/conversor';
import { NavbarComponent } from './components/navbar/navbar';
import { TextoVozComponent } from './components/texto-voz/texto-voz';
import { ClimaComponent } from './components/clima/clima'; 

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, 
    PortalPeliculasComponent, 
    CardMakerComponent, 
    ConversorComponent,
    NavbarComponent,
    TextoVozComponent,
    ClimaComponent
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class AppComponent {
  title = 'tp5-webservice';

  seccionActiva: string = 'peliculas';

  cambiarSeccion(seccion: string): void {
    this.seccionActiva = seccion;
  }
}
