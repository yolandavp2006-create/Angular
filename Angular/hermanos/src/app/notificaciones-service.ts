import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class NotificacionesService {
  private mensajes: string[] = [];

  anadir(mensaje: string): void {
    this.mensajes.push(mensaje);
  }

  getMsjs(): string[] {
    return this.mensajes;
  }

  actualizar() {}
}
