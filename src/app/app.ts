import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PortalPeliculasComponent } from './components/portal-peliculas/portal-peliculas';
import { CardMakerComponent } from './components/card-maker/card-maker';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, PortalPeliculasComponent, CardMakerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tp5-webservice');
}
