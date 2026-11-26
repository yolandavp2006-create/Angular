import { Component, inject } from '@angular/core';
import { NotificacionesService } from '../notificaciones-service';

@Component({
  imports: [],
  selector: 'app-panel-notificaciones',
  styleUrl: './panel-notificaciones.css',
  templateUrl: './panel-notificaciones.html',
})
export class PanelNotificaciones {
  private notificacionesService = inject(NotificacionesService);
  protected mensajes = this.notificacionesService.getMsjs();

  actualizar(): void {
    this.notificacionesService.actualizar();
  }
}
