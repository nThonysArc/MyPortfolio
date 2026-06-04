import { Component, signal, ViewChildren, QueryList, ElementRef, effect } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  isexpanded = signal(false);
  @ViewChildren('TextAnimated') textElements!: QueryList<ElementRef>;
  constructor() {
    effect(() => { //deteccion cuando se abre el sidebar
      if (this.isexpanded()) {
        //setTimeout para esperar un tick a que Angular renderice los elementos de *ngIf
        setTimeout(() => {
          this.animateAllTexts();
        }, 50);
      }
    });
  }
  animateAllTexts() {
    this.textElements.forEach((elementRef) => {
      const textEl = elementRef.nativeElement;
      const originalText = textEl.innerText.trim(); 
      if(!originalText) return; 
      textEl.innerHTML = ''; 
      const speed = 100;
      let i = 0;
      const typeWriter = () => {
        if (i < originalText.length && this.isexpanded()) {
          textEl.innerHTML += originalText.charAt(i);
          i++;
          setTimeout(typeWriter, speed);
        }
      };
      typeWriter();
    });
  }
  handlehover(state: boolean) {
    this.isexpanded.set(state);
  }
}