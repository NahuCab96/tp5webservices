import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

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
  private apiKey = 'c046a4d357msha53f4231ea22fc1p195a7ajsn0628b5a05b2d';
  private apiHost = 'imdb-top-100-movies.p.rapidapi.com';

  constructor(private http: HttpClient) { }

  obtenerTopPeliculas(): Observable<any> {
    const headers = new HttpHeaders()
      .set('X-RapidAPI-Key', this.apiKey)
      .set('X-RapidAPI-Host', this.apiHost);
    return this.http.get(this.urlApi, { headers });
  }
}