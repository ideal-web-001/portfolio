import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true, // ✅ Required for standalone components
  imports: [],      // Only add imports if this component needs other components or directives
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'] // ✅ Corrected name
})
export class HeroComponent { } // ✅ Name should end with "Component"

