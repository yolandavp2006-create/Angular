import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-tarjeta-producto',
  styleUrl: './tarjeta-producto.css',
  templateUrl: './tarjeta-producto.html',
})
export class TarjetaProducto {
  @Input() nombre = '';
  @Input() precio = 0;
  @Input() disponible = true;
  @Output() anadido = new EventEmitter();

  onAnadir(): void {
    this.anadido.emit(this.nombre);
  }
}
