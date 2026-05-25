import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TextoVozService } from '../../services/texto-voz';

@Component({
  selector: 'app-texto-voz',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './texto-voz.html',
  styleUrl: './texto-voz.css'
})
export class TextoVozComponent {
  textoUsuario: string = '¡Hola! Bienvenidos a la presentación de mi trabajo práctico número cinco.';
  vozSeleccionada: string = 'alloy';
  
  audioUrl: string | null = null;
  cargando: boolean = false;
  errorMensaje: string | null = null;

  constructor(private vozService: TextoVozService) {}

  convertirTexto() {
    if (!this.textoUsuario.trim()) return;

    this.cargando = true;
    this.errorMensaje = null;
    this.audioUrl = null;

    this.vozService.generarAudio(this.textoUsuario, this.vozSeleccionada).subscribe({
      next: (blobData: Blob) => {
        // Transformamos el archivo binario binario en una URL local reproducible por el navegador
        this.audioUrl = URL.createObjectURL(blobData);
        this.cargando = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMensaje = 'Límite de peticiones alcanzado o error en el servidor de OpenAI.';
        this.cargando = false;
      }
    });
  }
}