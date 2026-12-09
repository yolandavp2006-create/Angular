import { Component, OnDestroy, OnInit, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-cronometro',
  styleUrl: './cronometro.css',
  templateUrl: './cronometro.html',
})
export class Cronometro implements OnInit, OnDestroy {
  segundos = signal(0);
  private intervalo: any;

  ngOnInit(): void {
    this.intervalo = setInterval(() => {
      this.segundos.update((s) => s + 1);
      console.log('Tick activo, segundos:', this.segundos());
    }, 1000);
  }

  ngOnDestroy(): void {
    clearInterval(this.intervalo);
    console.log('Cronómetro destruido');
  }
}
