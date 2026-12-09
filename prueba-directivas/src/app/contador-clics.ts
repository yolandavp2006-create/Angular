import { Directive, ElementRef, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appContadorClics]',
})
export class ContadorClics {
  contador = 0;
  private textoOriginal: string;

  constructor(private el: ElementRef<HTMLElement>) {
    this.textoOriginal = el.nativeElement.textContent;
  }

  @HostListener('click', ['$event'])
  incrementar(evento: MouseEvent) {
    this.contador++;
    console.log(`Clic ${this.contador} en (${evento.clientX}, ${evento.clientY})`);
  }

  @HostBinding('attr.title')
  get titulo() {
    return `${this.textoOriginal.trim()}: pulsado ${this.contador} veces`;
  }
  @HostBinding('class.muy-pulsado')
  get muyPulsado() {
    return this.contador >= 5;
  }

  @HostListener('document:keydown.escape')
  reiniciar() {
    this.contador = 0;
  }
}
