import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Bienvenida } from './features/bienvenida/bienvenida';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Bienvenida],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = 'tema2-app';
}