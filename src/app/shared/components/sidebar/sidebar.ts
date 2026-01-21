import { Component, signal } from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, CommonModule,],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  isexpanded = signal(false);

  handlehover(state:boolean){
    this.isexpanded.set(state);
  }
}
