import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductoListComponent } from './components';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ProductoListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('world');
}
