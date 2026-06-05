import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
  contacts = [
    { icon: '📧', label: 'Email', value: 'yuvrajbagale123@gmail.com', href: 'mailto:yuvrajbagale123@gmail.com', color: '#63B3ED' },
    { icon: '📱', label: 'Phone', value: '+91 9763854125', href: 'tel:+919763854125', color: '#68D391' },
    { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/yuvraj-bagale', href: 'https://linkedin.com/in/yuvraj-bagale', color: '#9F7AEA' },
    { icon: '🐙', label: 'GitHub', value: 'github.com/yuvrajbagale', href: 'https://github.com/yuvrajbagale', color: '#F6AD55' },
  ];
}
