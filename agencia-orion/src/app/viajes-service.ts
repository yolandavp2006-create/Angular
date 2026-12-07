import { Service } from '@angular/core';

export interface Planeta {
  id: number;
  nombre: string;
  emoji: string;
  distancia: string;
  precio: number; // en créditos galácticos
}

@Service()
export class ViajesService {
  planetas: Planeta[] = [
    {
      id: 1,
      nombre: 'Marte',
      emoji: '🔴',
      distancia: '225 millones de km',
      precio: 1500,
    },
    {
      id: 2,
      nombre: 'Titán',
      emoji: '🪐',
      distancia: '1.400 millones de km',
      precio: 4200,
    },
    {
      id: 3,
      nombre: 'Europa',
      emoji: '🧊',
      distancia: '628 millones de km',
      precio: 3100,
    },
    {
      id: 4,
      nombre: 'Próxima Centauri b',
      emoji: '✨',
      distancia: '4,24 años luz',
      precio: 25000,
    },
    {
      id: 5,
      nombre: 'Kepler-186f',
      emoji: '🌍',
      distancia: '582 años luz',
      precio: 89000,
    },
  ];

  private destino: Planeta | undefined = undefined;

  buscarPorId(id: number): Planeta | undefined {
    return this.planetas.find((p) => p.id === id);
  }

  reservar(planeta: Planeta): void {
    this.destino = planeta;
  }

  cancelar(): void {
    this.destino = undefined;
  }

  tieneBillete(): boolean {
    return this.destino !== undefined;
  }

  billete(): Planeta | undefined {
    return this.destino;
  }
}
