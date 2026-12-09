import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Producto } from '../app';
import { TarjetaProducto } from '../tarjeta-producto/tarjeta-producto';

@Component({
  imports: [TarjetaProducto],
  selector: 'app-catalogo',
  styleUrl: './catalogo.css',
  templateUrl: './catalogo.html',
})
export class Catalogo {
  @Input() productos: Producto[] = [];
  @Output() anadido = new EventEmitter();
}
