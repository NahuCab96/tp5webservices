import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TextoVozService {
  // Datos extraídos del playground de RapidAPI
  private urlApi = 'https://open-ai-text-to-speech1.p.rapidapi.com/';
  private apiKey = 'c046a43d57msha53f4231ea22fc1p195a7ajsn0628b5a05b2d';
  private apiHost = 'open-ai-text-to-speech1.p.rapidapi.com';

  constructor(private http: HttpClient) { }

  generarAudio(texto: string, voz: string): Observable<Blob> {
    const headers = new HttpHeaders()
      .set('X-RapidAPI-Key', this.apiKey)
      .set('X-RapidAPI-Host', this.apiHost)
      .set('Content-Type', 'application/json');

    // Cuerpo de la petición que exige la API de OpenAI
    const body = {
      model: 'tts-1',
      input: texto,
      voice: voz
    };

    // MUY IMPORTANTE: responseType: 'blob' para recibir archivos binarios (audio/mp3)
    return this.http.post(this.urlApi, body, { headers, responseType: 'blob' });
  }
}
