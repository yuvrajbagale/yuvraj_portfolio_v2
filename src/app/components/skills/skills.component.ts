import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss']
})
export class SkillsComponent {
  skillGroups = [
    { icon: '⚡', category: 'Core Languages', color: '#63B3ED',
      skills: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Python'] },
    { icon: '🔷', category: 'Frameworks & Libraries', color: '#9F7AEA',
      skills: ['Angular 21', 'React', 'Next.js', 'Redux', 'NgRx', 'jQuery', 'Flask', 'Django'] },
    { icon: '🎨', category: 'Styling & UI', color: '#68D391',
      skills: ['Tailwind CSS', 'Bootstrap', 'Material-UI', 'SCSS', 'Responsive Design'] },
    { icon: '📊', category: 'Data Visualization', color: '#F6AD55',
      skills: ['Chart.js', 'D3.js', 'amCharts', 'NumPy'] },
    { icon: '🔌', category: 'API & Integration', color: '#FC8181',
      skills: ['REST APIs', 'Axios', 'Fetch API', 'JSON', 'HttpClient'] },
    { icon: '🧪', category: 'Testing', color: '#76E4F7',
      skills: ['Jasmine', 'Karma', 'Unit Testing', 'Integration Testing'] },
    { icon: '🛠', category: 'Tools & DevOps', color: '#B794F4',
      skills: ['Git', 'GitHub Actions', 'CI/CD', 'Jira', 'Webpack', 'npm', 'PyCharm'] },
    { icon: '📐', category: 'Methodology', color: '#68D391',
      skills: ['Agile/Scrum', 'Code Review', 'Cross-Browser Dev', 'PWA', 'SEO Optimization'] },
  ];
}
