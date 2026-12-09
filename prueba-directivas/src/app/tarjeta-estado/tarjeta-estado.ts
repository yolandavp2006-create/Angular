import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  imports: [NgClass],
  selector: 'app-tarjeta-estado',
  styleUrl: './tarjeta-estado.css',
  templateUrl: './tarjeta-estado.html',
})
export class TarjetaEstado {
  disponible = false;
  enOferta = true;
  precio = 9.99;
}
