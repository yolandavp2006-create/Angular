import { Tarea } from "./TareaInterface.ts";
export class GestorTareas {
  static tareas: Tarea[] = [
    {
      id: 1,
      titulo: "Programar en Angular",
      completada: false,
      prioridad: "alta",
    },
    {
      id: 2,
      titulo: "Realizar página en Notion",
      completada: false,
      prioridad: "media",
    },
    {
      id: 3,
      titulo: "Limpiar la cocina",
      completada: true,
      prioridad: "baja",
    },
  ];
  static cont: number = this.tareas.length + 1;

  static todas(): Tarea[] {
    return this.tareas;
  }

  static anadir(titulo: string, prioridad?: "baja" | "media" | "alta") {
    this.tareas.push({
      id: this.cont,
      titulo: titulo,
      completada: false,
      prioridad: prioridad,
    });
  }

  static completar(id: number) {
    const tarea = this.tareas.find((p) => p.id == id);
    if (tarea) {
      tarea.completada = true;
    } else {
      console.log("Tarea no encontrada");
    }
  }

  static pendientes(): Tarea[] {
    return this.tareas.filter((t) => t.completada == false);
  }
}
