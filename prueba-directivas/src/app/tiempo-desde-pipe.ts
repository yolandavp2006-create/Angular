import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tiempoDesde',
})
export class TiempoDesdePipe implements PipeTransform {
  transform(fecha: Date): string {
    const diferenciaMs = Date.now() - fecha.getTime();
    const segundos = Math.floor(diferenciaMs / 1000);
    const minutos = Math.floor(diferenciaMs / 60000);
    const horas = Math.floor(diferenciaMs / 3600000);

    if (segundos < 60) {
      return 'Hace menos de un minuto.';
    } else if (minutos < 60) {
      return `Hace ${minutos} minutos.`;
    } else {
      return `Hace ${horas} horas.`;
    }
  }
}
