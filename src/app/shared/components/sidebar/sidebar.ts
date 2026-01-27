import { Component, signal, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import {RouterLink, RouterLinkActive} from '@angular/router';
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  
  isexpanded = signal(false);

  @ViewChild('TextAnimated') textElement!: ElementRef;
  ngAfterViewInit(){
    const textEl = this.textElement.nativeElement;
    const str = textEl.innerHTML;
    textEl.innerHTML = '';
    const speed = 120;
    let i = 0;
    const typerWriter = () => {
      if (i < str.length) {
        textEl.innerHTML += str.charAt(i);
        i++;
        setTimeout(typerWriter, speed);
      }
  };
  setTimeout(typerWriter, speed);
}
  handlehover(state:boolean){
    this.isexpanded.set(state);
  }
  
}
