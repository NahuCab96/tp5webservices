import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AutosService {
  // Endpoint 1: Lista general de marcas
  private urlMarcas = 'https://car-specs.p.rapidapi.com/v1/cars/makes'; 
  
  // Endpoint 2: Modelos por marca (usamos la v2 del playground)
  private urlModelosBase = 'https://car-specs.p.rapidapi.com/v2/cars/makes';

  private apiKey = 'c046a4d357msha53f4231ea22fc1p195a7ajsn0628b5a05b2d';
  private autosHost = 'car-specs.p.rapidapi.com'; 

  constructor(private http: HttpClient) { }

  // Trae todas las marcas para armar las tarjetas iniciales
  obtenerMarcasAutos(): Observable<any> {
    const headers = new HttpHeaders()
      .set('X-RapidAPI-Key', this.apiKey)
      .set('X-RapidAPI-Host', this.autosHost);
    return this.http.get(this.urlMarcas, { headers });
  }

  // NUEVO MÉTODO: Trae los modelos dinámicamente cuando hacen click
  obtenerModelosPorMarca(makeId: number): Observable<any> {
    const headers = new HttpHeaders()
      .set('X-RapidAPI-Key', this.apiKey)
      .set('X-RapidAPI-Host', this.autosHost);
    
    // Arma la URL tal cual la pide el playground: .../makes/ID/models
    return this.http.get(`${this.urlModelosBase}/${makeId}/models`, { headers });
  }
}
