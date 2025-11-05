import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { Tarea } from '../../Models/tarea.model';
import { TareaService } from '../../services/tarea.service';

@Component({
  selector: 'app-lista-tareas',
  standalone: true,
  imports: [CommonModule, FormsModule], // 👈 agregamos FormsModule
  templateUrl: './lista-tareas.component.html',
  styleUrls: ['./lista-tareas.component.scss']
})
export class ListaTareasComponent {
  tareas$: Observable<Tarea[]>;
  editandoId: number | null = null;
  tareaEdit: Tarea = { id: 0, titulo: '', descripcion: '', completada: false };

  constructor(private tareaService: TareaService) {
    this.tareas$ = this.tareaService.tareas$;
  }

  toggleCompletion(id: number) {
    this.tareaService.toggleStatus(id);
  }

  deleteTarea(id: number) {
    this.tareaService.deleteTarea(id);
  }

  iniciarEdicion(tarea: Tarea) {
    this.editandoId = tarea.id;
    this.tareaEdit = { ...tarea };
  }

  guardarCambios() {
    this.tareaService.updateTarea(this.tareaEdit);
    this.editandoId = null;
  }
}
