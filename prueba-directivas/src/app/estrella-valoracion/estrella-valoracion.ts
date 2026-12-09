import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-estrella-valoracion',
  styleUrl: './estrella-valoracion.css',
  templateUrl: './estrella-valoracion.html',
})
export class EstrellaValoracion {
  @Input() puntuacion: number = 0;
  @Input() nombreProducto?: string = 'Producto';
}
