import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {
  experiences = [
    {
      role: 'Frontend Developer',
      company: 'Innspark',
      period: 'Aug 2024 – Present',
      location: 'Pune, Maharashtra',
      current: true,
      summary: 'Leading frontend architecture and development of scalable web applications.',
      achievements: [
        'Architected responsive apps with React, Next.js & Angular — reduced bounce rate by 25%',
        'Implemented NgRx & Redux state management for predictable data flow across large features',
        'Automated CI/CD pipelines with GitHub Actions — eliminated manual deployment effort',
        'Optimized performance via code splitting & lazy loading — reduced load times by 35%',
        'Mentored junior developers through code reviews and best practice workshops',
        'Integrated REST APIs using Axios & Fetch API with seamless backend collaboration',
      ],
      tags: ['React', 'Next.js', 'Angular 21', 'NgRx', 'Redux', 'GitHub Actions', 'Tailwind CSS', 'TypeScript'],
    },
    {
      role: 'Software Developer',
      company: 'Aptara',
      period: 'Mar 2020 – Jul 2024',
      location: 'Pune, Maharashtra',
      current: false,
      summary: 'Full-stack frontend development for large-scale enterprise web applications.',
      achievements: [
        'Built & maintained web apps serving 50,000+ users using React, Angular & JavaScript',
        'Created interactive data visualizations with amCharts, D3.js & Chart.js',
        'Engineered reusable component library — reduced development time by 30% across projects',
        'Wrote Jasmine/Karma unit tests maintaining 80%+ code coverage, reducing bugs by 20%',
        'Migrated 3 legacy jQuery apps to modern React/Angular frameworks',
        'Developed Python scripts with Flask, Django & NumPy for data processing',
      ],
      tags: ['React', 'Angular', 'D3.js', 'amCharts', 'Jasmine', 'Karma', 'Python', 'Redux'],
    },
    {
      role: 'Technical Support Engineer',
      company: 'Hi Tech Informatics (JD-Lenovo)',
      period: 'Jan 2018 – Mar 2020',
      location: 'Pune, Maharashtra',
      current: false,
      summary: 'Enterprise technical support for Lenovo products at JD-Lenovo, Pune.',
      achievements: [
        'Resolved 95%+ of tickets within SLA timelines for Lenovo enterprise clients',
        'Built knowledge base that reduced average ticket resolution time by 20%',
        'Troubleshot complex hardware, software & network issues for enterprise clients',
        'Coordinated with cross-functional teams for critical issue escalation & resolution',
      ],
      tags: ['Technical Support', 'Lenovo', 'Troubleshooting', 'Documentation', 'SLA Management'],
    },
  ];
}
