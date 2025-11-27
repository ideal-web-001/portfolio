import { Component,HostListener  } from '@angular/core';
import { CommonModule, NgClass } from '@angular/common';   // ✅ Import this


@Component({
  selector: 'app-navbar',
  imports: [
    CommonModule,
    NgClass
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  isScrolled = false;

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.scrollY > 50;
  }
}
