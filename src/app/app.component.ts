import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ListaTareasComponent } from './components/lista-tareas/lista-tareas.component'
import { TareasComponent } from './components/tareas/tareas.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ListaTareasComponent, TareasComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'Calidad1';
}
