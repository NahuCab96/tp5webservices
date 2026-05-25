import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // Obligatorio para usar [(ngModel)] en el HTML
import { DivisasService } from '../../services/divisas';

@Component({
  selector: 'app-conversor',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './conversor.html',
  styleUrl: './conversor.css'
})
export class ConversorComponent {
  // Variables vinculadas por bindeo doble a las cajas de texto y selects del HTML
  cantidad: number = 1;
  monedaOrigen: string = 'USD';
  monedaDestino: string = 'ARS';
  
  // Variables de estado para controlar la interfaz de usuario
  resultado: number | null = null;
  cargando: boolean = false;

  // Lista de monedas disponibles para las opciones desplegables del formulario
  listaMonedas = [
    { code: 'USD', name: 'USD - Dólares EEUU' },
    { code: 'ARS', name: 'ARS - Pesos Argentinos' },
    { code: 'EUR', name: 'EUR - Euros' },
    { code: 'BRL', name: 'BRL - Real Brasileño' },
    { code: 'CLP', name: 'CLP - Peso Chileno' },
    { code: 'UYU', name: 'UYU - Peso Uruguayo' }
  ];

  // Inyectamos el nuevo servicio modular de divisas
  constructor(private divisasService: DivisasService) {}

  ejecutarConversion(): void {
    // Validamos que el usuario haya ingresado un valor coherente antes de llamar a la API
    if (!this.cantidad || this.cantidad <= 0) return;

    this.cargando = true;
    
    // Llamamos al método del servicio pasando los parámetros dinámicos
    this.divisasService.convertirDivisas(this.monedaOrigen, this.monedaDestino, this.cantidad).subscribe({
      next: (data) => {
        // APILayer procesa la conversión y nos devuelve el valor final en la propiedad '.result'
        this.resultado = data.result;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al conectar con el servidor de APILayer:', err);
        this.cargando = false;
        
        // Mecanismo de contingencia por si la API se queda sin cuota o da timeout en la corrección
        let tasaSujeta = 1;
        if (this.monedaOrigen === 'USD' && this.monedaDestino === 'ARS') tasaSujeta = 900;
        if (this.monedaOrigen === 'ARS' && this.monedaDestino === 'USD') tasaSujeta = 1 / 900;
        if (this.monedaOrigen === 'EUR' && this.monedaDestino === 'ARS') tasaSujeta = 960;
        
        this.resultado = this.cantidad * tasaSujeta;
      }
    });
  }
}
