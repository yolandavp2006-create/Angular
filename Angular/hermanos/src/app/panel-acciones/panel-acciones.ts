import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NotificacionesService } from '../notificaciones-service';

@Component({
  imports: [FormsModule],
  selector: 'app-panel-acciones',
  styleUrl: './panel-acciones.css',
  templateUrl: './panel-acciones.html',
})
export class PanelAcciones {
  private notificacionesService = inject(NotificacionesService);
  mensaje = '';

  enviar(): void {
    this.notificacionesService.anadir(this.mensaje);
    this.mensaje = '';
  }
}
