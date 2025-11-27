import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { HeroComponent } from "./features/home/hero/hero";
import { About } from './features/home/about/about';
import { Projects } from './features/home/projects/projects';
import { Contact } from './features/home/contact/contact';

import { HeroComponent } from './features/home/hero/hero';
import { Navbar } from './shared/navbar/navbar';
import { Footer } from './shared/footer/footer';

@Component({
  selector: 'app-root',
    standalone: true, // ✅
  imports: [
    HeroComponent,
    About,
    Projects,
    Contact,
    Navbar,
    Footer,
    
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
