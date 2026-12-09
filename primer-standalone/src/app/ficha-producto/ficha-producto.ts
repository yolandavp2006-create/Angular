import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-ficha-producto',
  styleUrl: './ficha-producto.css',
  templateUrl: './ficha-producto.html',
})
export class FichaProducto {
  nombre = 'Sudadera';
  precio = 19.99;
  imagenUrl =
    'https://www.nyankira.com/cdn/shop/files/eb2d38d0-8876-45ce-98ba-0feb21c66d18.jpg?v=1775655702&width=1946';
  disponible = false;
}
