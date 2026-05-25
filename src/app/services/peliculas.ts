import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// ---> AGREGA ESTA INTERFAZ QUE SE HABÍA BORRADO:
export interface Pelicula {
  title: string;
  description: string;
  image: string;
  year: number;
  genre: string[];
}

@Injectable({
  providedIn: 'root'
})
export class PeliculasService {
  private urlApi = 'https://imdb-top-100-movies.p.rapidapi.com/';
  private urlAutos = 'https://car-specs.p.rapidapi.com/v1/cars/makes'; 

  private apiKey = 'c046a4d357msha53f4231ea22fc1p195a7ajsn0628b5a05b2d';
  private apiHost = 'imdb-top-100-movies.p.rapidapi.com';
  private autosHost = 'car-specs.p.rapidapi.com'; 

  constructor(private http: HttpClient) { }

  obtenerTopPeliculas(): Observable<any> {
    const headers = new HttpHeaders()
      .set('X-RapidAPI-Key', this.apiKey)
      .set('X-RapidAPI-Host', this.apiHost);
    return this.http.get(this.urlApi, { headers });
  }

  obtenerMarcasAutos(): Observable<any> {
    const headers = new HttpHeaders()
      .set('X-RapidAPI-Key', this.apiKey)
      .set('X-RapidAPI-Host', this.autosHost);
    return this.http.get(this.urlAutos, { headers });
  }
}
