import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent {
  projects = [
    {
      title: 'TaskFlow — Task Manager with Dashboard',
      description: 'Full-featured Angular 21 task management app with real-time Chart.js dashboard (Doughnut, Bar, Line charts). Features NgRx state management, REST API integration, Jasmine/Karma tests & GitHub Actions CI/CD.',
      icon: '📊',
      featured: true,
      tags: ['Angular 21', 'NgRx', 'Chart.js', 'Tailwind CSS', 'GitHub Actions', 'JSON Server', 'TypeScript'],
      github: 'https://github.com/yuvrajbagale/Task-Manager-with-Dashboard',
      live: null,
      highlights: ['NgRx State Management', 'Chart.js Dashboard', 'CI/CD Pipeline', 'REST API'],
    },
    {
      title: 'Interactive Data Dashboard',
      description: 'Responsive data visualization dashboard consuming RESTful APIs via Axios, featuring real-time D3.js charts and dynamic filtering with Redux state management.',
      icon: '📈',
      featured: false,
      tags: ['React', 'Redux', 'D3.js', 'Axios', 'REST API'],
      github: 'https://github.com/yuvrajbagale',
      live: null,
      highlights: [],
    },
    {
      title: 'Angular Component Library',
      description: '40+ reusable Angular components with Jasmine/Karma unit tests and documentation, adopted across 5 internal enterprise projects.',
      icon: '🧩',
      featured: false,
      tags: ['Angular', 'Tailwind CSS', 'Jasmine', 'Karma', 'TypeScript'],
      github: 'https://github.com/yuvrajbagale',
      live: null,
      highlights: [],
    },
    {
      title: 'Legacy App Migration',
      description: 'Led full migration of a jQuery legacy app to Next.js + Redux, improving page load speed by 40% with automated GitHub Actions CI/CD pipeline.',
      icon: '🚀',
      featured: false,
      tags: ['Next.js', 'React', 'Redux', 'GitHub Actions', 'Performance'],
      github: 'https://github.com/yuvrajbagale',
      live: null,
      highlights: [],
    },
  ];
}
