import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.component.html',
  styleUrls: ['./certifications.component.scss']
})
export class CertificationsComponent {
  certifications = [
    { title: 'Angular — The Complete Guide', platform: 'Udemy', icon: '🔷', color: '#63B3ED', year: '2024' },
    { title: '100 Days of Code: Python Pro Bootcamp', platform: 'Udemy', icon: '🐍', color: '#68D391', year: '2023' },
    { title: 'Complete JavaScript, jQuery & React Bootcamp', platform: 'Udemy', icon: '⚛️', color: '#F6AD55', year: '2020' },
    { title: 'CSS, Bootstrap, JavaScript & Python Stack', platform: 'Udemy', icon: '🎨', color: '#9F7AEA', year: '2022' },
  ];

  education = {
    degree: 'Bachelor of Computer Science',
    university: 'Pune University',
    location: 'Pune, Maharashtra, India',
    period: '2012 – 2016',
    icon: '🎓',
  };
}
