import { Directive, ElementRef, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appResaltado]',
})
export class Resaltado {
  constructor(private el: ElementRef<HTMLElement>) {
    console.log(el.nativeElement.tagName);
  }

  @Input() appResaltado = 'yellow';

  @HostBinding('style.backgroundColor') fondo = '';

  @HostListener('mouseenter')
  alEntrar() {
    this.fondo = this.appResaltado || 'yellow';
  }

  @HostListener('mouseleave')
  alSalir() {
    this.fondo = '';
  }
}
