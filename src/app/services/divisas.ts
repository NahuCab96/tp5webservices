import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DivisasService {
  // La URL real del endpoint /convert de APILayer
  private urlBase = 'https://api.apilayer.com/currency_data/convert';
  
  
  private apiKey = 'LeyAizWvn8jcc20MWm3tdT9Q2rEdYW9D';

  constructor(private http: HttpClient) { }

  convertirDivisas(from: string, to: string, amount: number): Observable<any> {
    // APILayer pide la autenticación usando un header llamado "apikey"
    const headers = new HttpHeaders().set('apikey', this.apiKey);
    
    // Los parámetros requeridos por el endpoint /convert: ?from=USD&to=ARS&amount=100
    const urlCompleta = `${this.urlBase}?from=${from}&to=${to}&amount=${amount}`;
    
    return this.http.get(urlCompleta, { headers });
  }
}
