import { Injectable } from '@angular/core';
import { Tarea } from '../Models/tarea.model'; 
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TareaService {
  private tareas: Tarea[] = []; 
  private tareasSubject = new BehaviorSubject<Tarea[]>([]);

  tareas$ = this.tareasSubject.asObservable();

  addTarea(tarea: Tarea) {
    
    tarea.id = this.tareas.length > 0 ? this.tareas[this.tareas.length - 1].id + 1 : 1;
    
    this.tareas.push(tarea);
    this.tareasSubject.next([...this.tareas]);
  }

  updateTarea(updatedTarea: Tarea) {
    const index = this.tareas.findIndex(t => t.id === updatedTarea.id);
    if (index !== -1) {
      this.tareas[index] = updatedTarea;
      this.tareasSubject.next([...this.tareas]);
    }
  }

  toggleStatus(id: number) {
    const tarea = this.tareas.find(t => t.id === id);
    if (tarea) {
      tarea.completada = !tarea.completada;
      this.tareasSubject.next([...this.tareas]);
    }
  }

  deleteTarea(id: number) {
    this.tareas = this.tareas.filter(t => t.id !== id);
    this.tareasSubject.next([...this.tareas]);
  }
}
