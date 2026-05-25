import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ClimaService {
  // Usamos una API de clima excelente y gratuita en RapidAPI
  private urlApi = 'https://weatherapi-com.p.rapidapi.com/current.json';
  private apiKey = 'c046a43d57msha53f4231ea22fc1p195a7ajsn0628b5a05b2d';
  private apiHost = 'weatherapi-com.p.rapidapi.com';

  constructor(private http: HttpClient) { }

  obtenerClima(ciudad: string): Observable<any> {
    const headers = new HttpHeaders()
      .set('X-RapidAPI-Key', this.apiKey)
      .set('X-RapidAPI-Host', this.apiHost);

    // Pasamos la ciudad como parámetro de consulta (query param 'q')
    // 'lang=es' sirve para que las descripciones del cielo vengan en español
    const params = new HttpParams()
      .set('q', ciudad)
      .set('lang', 'es');

    return this.http.get(this.urlApi, { headers, params });
  }
}
