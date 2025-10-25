import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('tarefas-app');
  readonly currentYear = new Date().getFullYear();
  constructor() {
    console.log('[DEBUG] App component constructor');
  }
}
