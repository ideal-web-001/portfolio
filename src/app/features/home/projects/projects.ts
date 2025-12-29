import { Component } from '@angular/core';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  categories: string[];
  technologies: string[];
  liveDemoLink: string;
  sourceCodeLink: string;
}

@Component({
  selector: 'app-projects',
 standalone: true, 
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects {
  activeFilter: string = 'all';
  projects: Project[] = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A modern and innovative e-commerce solution with real-time inventory, secure payments, and advanced user experience features.',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      categories: ['web', 'angular'],
      technologies: ['Angular', 'TypeScript', 'Firebase', 'Stripe'],
      liveDemoLink: '#',
      sourceCodeLink: '#'
    },
    {
      id: 2,
      title: 'Fitness Tracker App',
      description: 'A powerful mobile solution for fitness enthusiasts with workout plans, progress tracking, and social features to keep users motivated.',
      image: 'https://images.unsplash.com/photo-1558655146-364adaf1fcc9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      categories: ['mobile', 'ui'],
      technologies: ['React Native', 'Node.js', 'MongoDB', 'Chart.js'],
      liveDemoLink: '#',
      sourceCodeLink: '#'
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'A clean, fast, and user-friendly dashboard with real-time data visualization, custom reports, and interactive charts.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      categories: ['web', 'ui', 'angular'],
      technologies: ['Angular', 'D3.js', 'REST API', 'Material UI'],
      liveDemoLink: '#',
      sourceCodeLink: '#'
    },
    {
      id: 4,
      title: 'Task Management System',
      description: 'A collaborative project management tool with real-time updates, team collaboration features, and advanced task tracking.',
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      categories: ['web'],
      technologies: ['Vue.js', 'Express', 'PostgreSQL', 'Socket.io'],
      liveDemoLink: '#',
      sourceCodeLink: '#'
    },
    {
      id: 5,
      title: 'Travel Companion App',
      description: 'An intelligent travel assistant with itinerary planning, local recommendations, and offline maps for seamless travel experiences.',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      categories: ['mobile'],
      technologies: ['Flutter', 'Google Maps API', 'Firebase', 'Cloud Functions'],
      liveDemoLink: '#',
      sourceCodeLink: '#'
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'A stunning portfolio website with 3D animations, smooth transitions, and interactive elements to showcase creative work effectively.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400&q=80',
      categories: ['ui', 'angular'],
      technologies: ['Angular', 'Three.js', 'GSAP', 'SASS'],
      liveDemoLink: '#',
      sourceCodeLink: '#'
    }
  ];

  filteredProjects: Project[] = [];

  ngOnInit(): void {
    this.filteredProjects = [...this.projects];
    this.initScrollAnimation();
  }

  filterProjects(category: string): void {
    this.activeFilter = category;
    
    if (category === 'all') {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(project => 
        project.categories.includes(category)
      );
    }
  }

  initScrollAnimation(): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.1 });

    // Use setTimeout to ensure DOM is ready
    setTimeout(() => {
      const fadeElements = document.querySelectorAll('.fade-in-up');
      fadeElements.forEach(el => observer.observe(el));
    }, 100);
  }
}
