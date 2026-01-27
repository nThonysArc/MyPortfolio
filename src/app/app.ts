import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from './shared/components/sidebar/sidebar';
import { Footer } from './features/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, Sidebar, Footer],
  templateUrl: './app.html', 
  styleUrl: './app.scss'
})
export class App {
  isSidebarVisible = signal(true);
}