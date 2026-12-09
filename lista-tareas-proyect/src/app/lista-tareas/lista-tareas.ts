import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-lista-tareas',
  styleUrl: './lista-tareas.css',
  templateUrl: './lista-tareas.html',
})
export class ListaTareas {
  tareas = [
    {
      id: 0,
      titulo: 'Hacer la cama',
      prioridad: 'alta',
    },
    {
      id: 1,
      titulo: 'Hacer la comida',
      prioridad: 'media',
    },
    {
      id: 2,
      titulo: 'Reunión',
      prioridad: 'alta',
    },
    {
      id: 3,
      titulo: 'Recoger la casa',
      prioridad: 'baja',
    },
  ];
}
