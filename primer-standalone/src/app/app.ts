import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TarjetaProducto } from './tarjeta-producto/tarjeta-producto';
import { FichaProducto } from './ficha-producto/ficha-producto';
import { AltaRapida } from './alta-rapida/alta-rapida';
import { Cronometro } from './cronometro/cronometro';

@Component({
  imports: [RouterOutlet, TarjetaProducto, FichaProducto, AltaRapida, Cronometro],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('primer-standalone');
  mostrar = true;
}
