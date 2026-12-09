import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Catalogo } from './catalogo/catalogo';

export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  disponible: boolean;
}

@Component({
  imports: [RouterOutlet, Catalogo],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('catalogo-v2');
  productos: Producto[] = [
    {
      id: 0,
      nombre: 'Sudadera',
      precio: 19.95,
      disponible: true,
    },
    {
      id: 1,
      nombre: 'Camiseta',
      precio: 9.95,
      disponible: true,
    },
    {
      id: 2,
      nombre: 'Pantalón',
      precio: 24.95,
      disponible: false,
    },
  ];
  carrito: string[] = [];

  constructor() {
    this.productos.forEach((p) => this.carrito.push(p.nombre));
  }

  anadirCarrito(nombre: string) {
    this.carrito.push(nombre);
  }
}
