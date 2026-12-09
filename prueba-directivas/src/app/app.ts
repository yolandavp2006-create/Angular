import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TarjetaEstado } from './tarjeta-estado/tarjeta-estado';
import { Resaltado } from './resaltado';
import { ContadorClics } from './contador-clics';
import { TiempoDesdePipe } from './tiempo-desde-pipe';
import { EstrellaValoracion } from './estrella-valoracion/estrella-valoracion';

@Component({
  imports: [
    RouterOutlet,
    TarjetaEstado,
    Resaltado,
    ContadorClics,
    TiempoDesdePipe,
    EstrellaValoracion,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('prueba-directivas');
  color = 'purple';
  minutos = new Date(2026, 11, 9, 19, 30, 15);
}
