import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-lista-compra',
  styleUrl: './lista-compra.css',
  templateUrl: './lista-compra.html',
})
export class ListaCompra {
  artEjemplo = [
    {
      nombre: 'Pan',
      cantidad: 3,
    },
    {
      nombre: 'Leche Semi',
      cantidad: 6,
    },
  ];

  addArt(nombre: string, cantidad: number): void {
    if (this.artEjemplo.length < 5) {
      this.artEjemplo.push({
        nombre: nombre,
        cantidad: cantidad,
      });
    } else {
      alert('Lista de la compra llena.');
    }
  }
}
