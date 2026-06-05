import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  highlights = [
    { icon: '🚀', value: '35%', label: 'Load time reduction at Innspark' },
    { icon: '👥', value: '50K+', label: 'Users served at Aptara' },
    { icon: '⚡', value: '30%', label: 'Dev time saved via component library' },
    { icon: '🛡️', value: '95%+', label: 'SLA resolution at Hi-Tech/Lenovo' },
  ];

  info = [
    { label: 'Location', value: 'Pune, Maharashtra, India' },
    { label: 'Email', value: 'yuvrajbagale123@gmail.com' },
    { label: 'Phone', value: '+91 9763854125' },
    { label: 'Education', value: 'B.Sc Computer Science — Pune University' },
    { label: 'Languages', value: 'English · Hindi · Marathi' },
    { label: 'Status', value: '✅ Open to Opportunities' },
  ];
}
