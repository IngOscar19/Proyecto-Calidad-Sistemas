import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { TareaService } from '../../services/tarea.service';
import { Tarea } from '../../Models/tarea.model';

@Component({
  selector: 'app-tareas',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './tareas.component.html',
  styleUrls: ['./tareas.component.scss']
})
export class TareasComponent {
  tareaForm: FormGroup;

  constructor(private fb: FormBuilder, private tareaService: TareaService) {
    this.tareaForm = this.fb.group({
      titulo: ['', Validators.required],
      descripcion: ['', Validators.required]
    });
  }

  addTarea() {
    if (this.tareaForm.valid) {
      const nuevaTarea: Tarea = {
        id: 0,
        titulo: this.tareaForm.value.titulo,
        descripcion: this.tareaForm.value.descripcion,
        completada: false
      };
      this.tareaService.addTarea(nuevaTarea);
      this.tareaForm.reset();
    }
  }
}
